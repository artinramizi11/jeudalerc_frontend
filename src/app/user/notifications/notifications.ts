import { Component, inject } from '@angular/core';
import type { TranslationKey } from '../../i18n/translations';
import { LanguageService } from '../../services/language.service';
import { NotificationInboxService } from '../../services/notification-inbox.service';

@Component({
  imports: [],
  selector: 'app-notifications',
  styleUrl: './notifications.css',
  templateUrl: './notifications.html',
})
export class Notifications {
  readonly i18n = inject(LanguageService);
  readonly inbox = inject(NotificationInboxService);
  readonly featuredNotifications: { title: TranslationKey; body: TranslationKey }[] = [
    {
      title: 'notifications.featured.suggestions.title',
      body: 'notifications.featured.suggestions.body',
    },
    {
      title: 'notifications.featured.booking.title',
      body: 'notifications.featured.booking.body',
    },
    {
      title: 'notifications.featured.groups.title',
      body: 'notifications.featured.groups.body',
    },
  ];

  enableNotifications(): void {
    void this.inbox.enableNotifications();
  }

  formatDate(date: Date): string {
    const locale = this.i18n.language() === 'fr' ? 'fr-CH' : 'en-GB';
    return new Intl.DateTimeFormat(locale, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
  }
}
