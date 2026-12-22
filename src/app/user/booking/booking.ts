import { Component, inject } from '@angular/core';
import { DomSanitizer, type SafeResourceUrl } from '@angular/platform-browser';

@Component({
  imports: [],
  selector: 'app-booking',
  styleUrl: './booking.css',
  templateUrl: './booking.html',
})
export class Booking {
  private readonly sanitizer = inject(DomSanitizer);

  readonly widgetUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    'https://module.lafourchette.com/fr_CH/module/367323-e52fa',
  );
}
