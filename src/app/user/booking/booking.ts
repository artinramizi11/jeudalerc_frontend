import { Component, computed, inject } from '@angular/core';
import { DomSanitizer, type SafeResourceUrl } from '@angular/platform-browser';
import { LanguageService } from '../../services/language.service';

@Component({
  imports: [],
  selector: 'app-booking',
  styleUrl: './booking.css',
  templateUrl: './booking.html',
})
export class Booking {
  private readonly sanitizer = inject(DomSanitizer);
  readonly i18n = inject(LanguageService);

  readonly widgetUrl = computed(() => {
    const locale = this.i18n.language() === 'fr' ? 'fr_CH' : 'en_GB';
    const url = `https://module.lafourchette.com/${locale}/module/367323-e52fa`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });
}
