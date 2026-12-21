import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PushNotificationService } from './services/push-notification.service';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  pushNotificationService = inject(PushNotificationService);
  protected readonly title = signal('frontend');

  status = '';

  constructor(private pushService: PushNotificationService) {}

  async enableNotifications() {
    try {
      this.status = 'Requesting permission...';

      const token = await this.pushService.requestPermission();

      if (!token) {
        this.status = 'Permission not granted';
        return;
      }

      console.log('FCM DEVICE TOKEN:', token);

      this.status = 'Notifications enabled!';

      await this.pushService.listenForMessages((payload) => {
        console.log('Received notification:', payload);
      });
    } catch (error) {
      console.error(error);
      this.status = 'Error enabling notifications';
    }
  }
}
