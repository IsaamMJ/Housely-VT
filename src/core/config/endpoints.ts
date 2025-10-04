export const ENDPOINTS = {
  AUTH: {
    LOGIN_EMAIL: '/auth/login/email',
    LOGIN_PHONE: '/auth/login/phone',
    SIGNUP: '/auth/signup',
    SEND_OTP: '/auth/otp/send',
    VERIFY_OTP: '/auth/otp/verify',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh',
  },
  // Add other endpoints later
  PROPERTIES: {
    LIST: '/properties',
    DETAIL: (id: string) => `/properties/${id}`,
  },
};