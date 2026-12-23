import {
  Component,
  ElementRef,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LanguageService } from './services/language.service';
import { NotificationInboxService } from './services/notification-inbox.service';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  readonly i18n = inject(LanguageService);
  private readonly notificationInbox = inject(NotificationInboxService);

  @ViewChild('pageContent') private pageContent?: ElementRef<HTMLElement>;

  ngOnInit(): void {
    void this.notificationInbox.initialize();
  }

  onRouteActivated(): void {
    if (this.pageContent) {
      this.pageContent.nativeElement.scrollTop = 0;
    }
  }

}
