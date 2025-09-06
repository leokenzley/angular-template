import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';
import { UserProfile } from '@/security/user-profile';
import { TokenService } from '@/storage/token/token.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class KeycloakService {
 
  private _keycloak: Keycloak | undefined
  private _profile: UserProfile | undefined;


  get keycloak() {
    if(!this._keycloak) {
      this._keycloak = new Keycloak({
        url: environment.keycloak?.url,
        realm: environment.keycloak?.realm,
        clientId: environment.keycloak?.clientId
      })
    }
    return this._keycloak;
  }

  get profile():  UserProfile | undefined {
    return this._profile;
  }

public initPromise: Promise<boolean> = Promise.resolve(false);

async init() {
  this.initPromise = this.keycloak?.init({
    onLoad: 'login-required',
    pkceMethod: 'S256',
    flow: 'standard',
    checkLoginIframe: false,
    redirectUri: window.location.origin + environment.keycloak?.redirectUri
  }) ?? Promise.resolve(false);

  const authenticated = await this.initPromise;

  if (authenticated) {
    this._profile = (await this.keycloak?.loadUserProfile()) as UserProfile;
    this._profile.token = this.keycloak?.token;
  }

  return authenticated;
}

  login(){
    return this.keycloak?.login();
  }

  logout(){
    return this.keycloak?.logout({
      redirectUri: window.location.origin+environment.keycloak?.redirectLogout
    });
  }

}
