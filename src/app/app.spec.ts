import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { NotificationInboxService } from './services/notification-inbox.service';

describe('App', () => {
  beforeEach(async () => {
    Object.defineProperty(window, 'Notification', {
      configurable: true,
      value: { permission: 'default' },
    });

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes),
        {
          provide: NotificationInboxService,
          useValue: { initialize: async () => undefined },
        },
      ],
    }).compileComponents();
  });

  it('renders the route outlet and fixed navigation tabs', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const app = fixture.componentInstance;

    expect(app).toBeTruthy();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('main.page-content router-outlet')).toBeTruthy();
    expect(compiled.querySelectorAll('nav a.tab')).toHaveLength(5);
  });
});
