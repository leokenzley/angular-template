export const environment = {
  production: false,
  keycloak: {
    url: 'http://localhost:8080',
    realm: 'sowhitelabel',
    clientId: 'SO_ADMIN_WEB',
    redirectUri: '/login-success',
    redirectLogout: '/logout-success'
  },
  api: {
    baseUrl: 'http://localhost:8081/api'
  }
};