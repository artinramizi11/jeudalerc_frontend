import { Injectable } from '@angular/core';
import { getMessaging, getToken, isSupported, onMessage } from 'firebase/messaging';
import { firebaseApp, vapidKey } from '../firebase/firebase.config';

@Injectable({
  providedIn: 'root',
})
export class PushNotificationService {
  async requestPermission(): Promise<string | null> {
    if (!(await isSupported())) {
      throw new Error('Firebase messaging is not supported');
    }

    const permission = await Notification.requestPermission();

    if (permission !== 'granted') {
      return null;
    }

    const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');

    const messaging = getMessaging(firebaseApp);

    const token = await getToken(messaging, {
      vapidKey,
      serviceWorkerRegistration: registration,
    });

    return token || null;
  }

  async listenForMessages(callback: (payload: any) => void) {
    if (!(await isSupported())) return;

    const messaging = getMessaging(firebaseApp);

    onMessage(messaging, callback);
  }
}
