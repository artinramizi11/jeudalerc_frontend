import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { environment } from '../../environments/environment.dev';
import { createLink } from '../../functions/createLink.function';

const API_URL = createLink(environment.server, 'devices')

@Injectable({ providedIn: 'root' })
export class DevicesApi {
  private readonly httpClient = inject(HttpClient);

  registerDevice(body: {
    fcmToken: string;
    platform: string;
    deviceType: string;
    isPWA: boolean;
  }): Promise<unknown> {
    return firstValueFrom(
      this.httpClient.post(createLink(API_URL), body).pipe(
        timeout({
          first: 10000,
          with: () => {
            throw new Error('Backend registration timed out. Check the API address and HTTPS setup.');
          },
        }),
      ),
    );
  }
}
