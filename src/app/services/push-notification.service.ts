import { Injectable } from '@angular/core';
import {
  getMessaging,
  getToken,
  isSupported,
  onMessage,
  type MessagePayload,
  type Messaging,
} from 'firebase/messaging';
import { firebaseApp, vapidKey } from '../firebase/firebase.config';

@Injectable({
  providedIn: 'root',
})
export class PushNotificationService {
  private messaging: Messaging | null = null;
  private listenerInitialized = false;

  private getMessaging(): Messaging {
    this.messaging ??= getMessaging(firebaseApp);
    return this.messaging;
  }

  private withTimeout<T>(promise: Promise<T>, milliseconds: number, message: string): Promise<T> {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error(message)), milliseconds);

      promise.then(
        (value) => {
          clearTimeout(timeout);
          resolve(value);
        },
        (error: unknown) => {
          clearTimeout(timeout);
          reject(error);
        },
      );
    });
  }

  private async getServiceWorker(): Promise<ServiceWorkerRegistration> {
    const registration = await this.withTimeout(
      navigator.serviceWorker.register('/firebase/firebase-messaging-sw.js'),
      15000,
      'Firebase service worker registration timed out. Reload the app and try again.',
    );

    if (registration.active) {
      return registration;
    }

    return new Promise((resolve, reject) => {
      if (registration.active) {
        resolve(registration);
        return;
      }

      const timeout = setTimeout(() => {
        reject(new Error('Firebase service worker activation timed out. Reload the app and try again.'));
      }, 15000);

      const worker = registration.installing ?? registration.waiting;
      if (!worker) {
        clearTimeout(timeout);
        reject(new Error('Firebase service worker did not start installing.'));
        return;
      }

      const checkWorkerState = () => {
        if (worker.state === 'activated') {
          clearTimeout(timeout);
          resolve(registration);
        } else if (worker.state === 'redundant') {
          clearTimeout(timeout);
          reject(new Error('Firebase service worker installation failed.'));
        }
      };

      worker.addEventListener('statechange', checkWorkerState);
      checkWorkerState();
    });
  }

  async getExistingToken(): Promise<string | null> {
    if (!(await isSupported())) {
      return null;
    }

    if (Notification.permission !== 'granted') {
      return null;
    }

    const registration = await this.getServiceWorker();

    const token = await this.withTimeout(
      getToken(this.getMessaging(), {
        vapidKey,
        serviceWorkerRegistration: registration,
      }),
      20000,
      'Getting the push token timed out. Check the phone connection and Firebase setup.',
    );

    return token || null;
  }

  async requestPermission(): Promise<string | null> {
    if (!('Notification' in window)) {
      throw new Error('Notifications are not supported by this browser.');
    }

    if (!window.isSecureContext) {
      throw new Error('Notifications require HTTPS. Open the secure site on your phone.');
    }

    // Call this before awaiting anything so iOS still recognizes the button tap.
    const permissionRequest =
      Notification.permission === 'default'
        ? Notification.requestPermission()
        : Promise.resolve(Notification.permission);
    const permission = await permissionRequest;

    if (permission !== 'granted') {
      return null;
    }

    if (!(await isSupported())) {
      throw new Error(
        'Push notifications are not supported here. On iPhone or iPad, use iOS 16.4 or later and open the Home Screen app.',
      );
    }

    return this.getExistingToken();
  }

  async listenForMessages(callback: (payload: MessagePayload) => void): Promise<void> {
    if (!(await isSupported()) || this.listenerInitialized) {
      return;
    }

    this.listenerInitialized = true;

    onMessage(this.getMessaging(), (payload) => {
      callback(payload);

      // Foreground messages can be handled by your Angular UI.
      // Avoid showing duplicate notifications if FCM already
      // displays a notification.
    });
  }
}
