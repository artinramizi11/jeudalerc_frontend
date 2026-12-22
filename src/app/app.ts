import {
  Component,
  ElementRef,
  inject,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PushNotificationService } from './services/push-notification.service';
import { DevicesApi } from './api/devices.api';
import { LanguageService } from './services/language.service';

type NotificationStatus = 'CHECKING' | 'ENABLED' | 'DISABLED' | 'BLOCKED' | 'ERROR';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly pushService = inject(PushNotificationService);
  private readonly devicesApi = inject(DevicesApi);
  readonly i18n = inject(LanguageService);

  @ViewChild('pageContent') private pageContent?: ElementRef<HTMLElement>;

  status = signal('');
  notificationStatus = signal<NotificationStatus>('CHECKING');
  deviceToken: string | null = null;
  token = signal<string | null>(null);

  async ngOnInit() {
    await this.checkNotificationStatus();
  }

  onRouteActivated(): void {
    if (this.pageContent) {
      this.pageContent.nativeElement.scrollTop = 0;
    }
  }

  toggleLanguage(): void {
    this.i18n.toggleLanguage();
  }

  async checkNotificationStatus() {
    this.status.set('Checking notification permission...');

    if (!('Notification' in window)) {
      this.notificationStatus.set('ERROR');
      this.status.set('Notifications are not supported.');
      return;
    }

    if (Notification.permission === 'denied') {
      this.notificationStatus.set('BLOCKED');
      this.status.set('Notifications are blocked in browser settings.');
      return;
    }

    if (Notification.permission === 'default') {
      this.notificationStatus.set('DISABLED');
      this.status.set('Notifications have not been enabled yet.');
      return;
    }

    try {
      this.status.set('Getting the existing push token...');
      const token = await this.pushService.getExistingToken();

      if (!token) {
        this.notificationStatus.set('DISABLED');
        return;
      }

      this.deviceToken = token;

      this.status.set('Registering this device...');
      await this.registerDevice(token);

      this.status.set('Starting the notification listener...');
      await this.initializeMessageListener();

      this.notificationStatus.set('ENABLED');
      this.status.set('Notifications are enabled.');
    } catch (error) {
      console.error(error);
      this.notificationStatus.set('ERROR');
      this.status.set('Could not initialize notifications.');
    }
  }

  async enableNotifications() {
    try {
      this.status.set('Requesting permission...');

      const token = await this.pushService.requestPermission();

      if (!token) {
        this.notificationStatus.set(
          Notification.permission === 'denied' ? 'BLOCKED' : 'DISABLED',
        );
        this.status.set('Permission was not granted.');
        return;
      }

      this.notificationStatus.set('CHECKING');
      this.deviceToken = token;

      this.status.set('Registering this device...');
      await this.registerDevice(token);

      this.status.set('Starting the notification listener...');
      await this.initializeMessageListener();

      this.notificationStatus.set('ENABLED');
      this.status.set('Notifications enabled successfully.');
    } catch (error) {
      console.error(error);
      this.notificationStatus.set('ERROR');
      this.status.set(error instanceof Error ? error.message : 'Error enabling notifications.');
    }
  }

  private async registerDevice(token: string) {
    await this.devicesApi.registerDevice({
      fcmToken: token,
      platform: 'WEB',
      deviceType: this.getDeviceType(),
      isPWA: this.isInstalledPWA(),
    });
    this.token.set(token);
    this.status.set('Device registered successfully.');
  }

  private async initializeMessageListener() {
    await this.pushService.listenForMessages((payload) => {
      console.log('Received notification:', payload);
    });
  }

  async sendTestNotification() {
    if (!this.deviceToken) {
      this.status.set('Enable notifications first.');
      return;
    }

    try {
      this.status.set('Sending test notification...');
      const response = await fetch('http://localhost:3000/send-notification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token: this.deviceToken,
          title: 'Test Notification',
          body: 'This is a test notification from the Angular app.',
        }),
      });

      if (!response.ok) {
        throw new Error(`Notification request failed (${response.status}).`);
      }

      this.status.set('Test notification sent.');
    } catch (error) {
      console.error(error);
      this.status.set('Error sending test notification.');
    }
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
      (navigator as any).standalone === true
    );
  }
}
