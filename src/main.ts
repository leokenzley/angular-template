import { bootstrapApplication } from '@angular/platform-browser';
import { inject } from '@angular/core';
import { AppComponent } from './app.component';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { appConfig } from './app.config';
import { KeycloakService } from './app/security/keycloak.service';
import { from } from 'rxjs';
import { switchMap } from 'rxjs/operators';

bootstrapApplication(AppComponent, {
  providers: [
    ...appConfig.providers,
    provideHttpClient(
      withInterceptors([
        (req, next) => {
          const keycloak = inject(KeycloakService).keycloak;

          return from(keycloak.updateToken(30)).pipe(
            switchMap(() => {
              const token = keycloak.token;
              const authReq = token
                ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
                : req;
              return next(authReq);
            })
          );
        }
      ])
    )
  ]
}).catch(err => console.error(err));
