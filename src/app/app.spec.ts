import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { DevicesApi } from './api/devices.api';
import { PushNotificationService } from './services/push-notification.service';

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
          provide: PushNotificationService,
          useValue: { getExistingToken: async () => null },
        },
        {
          provide: DevicesApi,
          useValue: { registerDevice: async () => undefined },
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
    expect(compiled.querySelectorAll('nav a.tab')).toHaveLength(4);
  });
});
