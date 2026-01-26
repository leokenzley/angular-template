export const environment = {
  production: false,
  keycloak: {
    url: 'http://localhost:8080',
    realm: 'mfa',
    clientId: 'kmfaweb',
    redirectUri: '/login-success',
    redirectLogout: '/logout-success'
  },
  api: {
    baseUrl: 'http://localhost:8082/mfaservice'
  }
};