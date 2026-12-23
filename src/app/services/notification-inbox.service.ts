import { inject, Injectable, signal } from '@angular/core';
import type { MessagePayload } from 'firebase/messaging';
import { DevicesApi } from '../api/devices.api';
import { PushNotificationService } from './push-notification.service';

export type NotificationStatus = 'CHECKING' | 'ENABLED' | 'DISABLED' | 'BLOCKED' | 'ERROR';

export interface RestaurantNotification {
  id: string;
  title: string;
  body: string;
  receivedAt: Date;
}

@Injectable({ providedIn: 'root' })
export class NotificationInboxService {
  private readonly pushService = inject(PushNotificationService);
  private readonly devicesApi = inject(DevicesApi);
  private readonly notificationList = signal<RestaurantNotification[]>([]);

  readonly notifications = this.notificationList.asReadonly();
  readonly status = signal<NotificationStatus>('CHECKING');

  async initialize(): Promise<void> {
    if (!('Notification' in window)) {
      this.status.set('ERROR');
      return;
    }

    if (Notification.permission === 'denied') {
      this.status.set('BLOCKED');
      return;
    }

    if (Notification.permission !== 'granted') {
      this.status.set('DISABLED');
      return;
    }

    try {
      const token = await this.pushService.getExistingToken();
      if (!token) {
        this.status.set('DISABLED');
        return;
      }

      await this.startListening(token);
    } catch (error) {
      console.error(error);
      this.status.set('ERROR');
    }
  }

  async enableNotifications(): Promise<void> {
    try {
      const token = await this.pushService.requestPermission();
      if (!token) {
        this.status.set(Notification.permission === 'denied' ? 'BLOCKED' : 'DISABLED');
        return;
      }

      await this.startListening(token);
    } catch (error) {
      console.error(error);
      this.status.set('ERROR');
    }
  }

  private async startListening(token: string): Promise<void> {
    await this.devicesApi.registerDevice({
      fcmToken: token,
      platform: 'WEB',
      deviceType: this.getDeviceType(),
      isPWA: this.isInstalledPWA(),
    });

    await this.pushService.listenForMessages((payload) => this.addNotification(payload));
    this.status.set('ENABLED');
  }

  private addNotification(payload: MessagePayload): void {
    const title = payload.notification?.title ?? payload.data?.['title'] ?? '';
    const body = payload.notification?.body ?? payload.data?.['body'] ?? '';

    if (!title && !body) {
      return;
    }

    this.notificationList.update((notifications) => [
      {
        id: `${Date.now()}-${notifications.length}`,
        title,
        body,
        receivedAt: new Date(),
      },
      ...notifications,
    ]);
  }

  private getDeviceType(): 'MOBILE' | 'TABLET' | 'DESKTOP' {
    const ua = navigator.userAgent;

    if (/iPad|Tablet/i.test(ua)) return 'TABLET';
    if (/Mobi|Android|iPhone/i.test(ua)) return 'MOBILE';

    return 'DESKTOP';
  }

  private isInstalledPWA(): boolean {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      ('standalone' in navigator && navigator.standalone === true)
    );
  }
}
