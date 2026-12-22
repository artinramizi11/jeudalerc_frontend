import { Component, computed, inject } from '@angular/core';
import { DomSanitizer, type SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';

@Component({
  imports: [RouterLink],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  private readonly sanitizer = inject(DomSanitizer);
  readonly i18n = inject(LanguageService);
  readonly mapUrl = computed<SafeResourceUrl>(() => {
    const url = `https://www.google.com/maps?q=Jeu+de+l%27Arc+-+Restaurant+Italien+Gen%C3%A8ve&output=embed&hl=${this.i18n.language()}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });
}
