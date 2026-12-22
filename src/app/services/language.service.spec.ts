import { TestBed } from '@angular/core/testing';
import { LanguageService } from './language.service';

describe('LanguageService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('starts in French and switches the translated labels to English', () => {
    const language = TestBed.inject(LanguageService);

    expect(language.language()).toBe('fr');
    expect(language.translate('nav.home')).toBe('Accueil');

    language.toggleLanguage();

    expect(language.language()).toBe('en');
    expect(language.translate('nav.home')).toBe('Home');
  });
});
