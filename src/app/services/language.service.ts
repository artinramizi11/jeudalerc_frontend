import { Injectable, signal } from '@angular/core';
import { translations, type Language, type TranslationKey } from '../i18n/translations';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly activeLanguage = signal<Language>('fr');
  readonly language = this.activeLanguage.asReadonly();

  translate(key: TranslationKey): string {
    return translations[this.activeLanguage()][key];
  }

  formatPrice(amount: number): string {
    const locale = this.activeLanguage() === 'fr' ? 'fr-CH' : 'en-GB';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR',
    }).format(amount);
  }

  toggleLanguage(): void {
    this.activeLanguage.update((language) => (language === 'fr' ? 'en' : 'fr'));
  }
}
