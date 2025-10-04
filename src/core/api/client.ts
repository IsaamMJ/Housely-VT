import axios from 'axios';
import { ENV } from '../config/env';

export const apiClient = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: ENV.API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});
// Request interceptor (for JWT tokens later)
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token when available
    // const token = store.getState().auth.token;
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor (for global error handling)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401, 403, etc.
    return Promise.reject(error);
  }
);