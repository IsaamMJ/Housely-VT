export const ENV = {
  API_BASE_URL: process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000/api',
  API_TIMEOUT: parseInt(process.env.EXPO_PUBLIC_API_TIMEOUT || '10000', 10),
  USE_MOCKS: process.env.EXPO_PUBLIC_USE_MOCKS === 'true',
  APP_NAME: process.env.EXPO_PUBLIC_APP_NAME || 'Housely',
};