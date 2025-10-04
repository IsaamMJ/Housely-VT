import { apiClient } from '@/core/api/client';
import { ENDPOINTS } from '@/core/config/endpoints';
import {
    ApiResponse,
    LoginApiResponse,
    LoginWithEmailRequest,
    LoginWithPhoneRequest,
    OtpApiResponse,
    SendOtpRequest,
    SignupApiResponse,
    SignupRequest,
    VerifyOtpRequest,
} from '../types/auth.types';
import { mapLoginResponse, mapUserFromApi } from './authMapper';

// Mock data imports
import mockResponses from '../mocks/auth-responses.json';
import mockUsers from '../mocks/users.json';

// Toggle this when backend is ready
const USE_MOCKS = true;

/**
 * Simulates network delay for realistic mock behavior
 */
const simulateNetworkDelay = (ms: number = 1000) => 
  new Promise(resolve => setTimeout(resolve, ms));

/**
 * Auth Service
 * Handles all authentication-related API calls
 * Switches between mock and real API based on USE_MOCKS flag
 */
export const authService = {
  /**
   * Login with email and password
   */
  loginWithEmail: async (credentials: LoginWithEmailRequest) => {
    if (USE_MOCKS) {
      await simulateNetworkDelay(1200);

      // Simple mock validation
      if (credentials.email === 'buyer@housely.com' && credentials.password === 'password') {
        const response = mockResponses.loginWithEmail as LoginApiResponse;
        return mapLoginResponse(response);
      }

      if (credentials.email === 'seller@housely.com' && credentials.password === 'password') {
        const mockData = {
          ...mockResponses.loginWithEmail,
          user: mockUsers.seller,
        } as LoginApiResponse;
        return mapLoginResponse(mockData);
      }

      if (credentials.email === 'service@housely.com' && credentials.password === 'password') {
        const mockData = {
          ...mockResponses.loginWithEmail,
          user: mockUsers.serviceProvider,
        } as LoginApiResponse;
        return mapLoginResponse(mockData);
      }

      // Invalid credentials
      throw new Error(mockResponses.errors.invalidCredentials.error);
    }

    // Real API call
    const { data } = await apiClient.post<ApiResponse<LoginApiResponse>>(
      ENDPOINTS.AUTH.LOGIN_EMAIL,
      credentials
    );

    if (!data.success || !data.data) {
      throw new Error(data.error || 'Login failed');
    }

    return mapLoginResponse(data.data);
  },

  /**
   * Send OTP to phone number
   */
  sendOtp: async (request: SendOtpRequest) => {
    if (USE_MOCKS) {
      await simulateNetworkDelay(800);

      // Mock: Always successful
      return {
        success: true,
        message: mockResponses.sendOtp.message,
        expiresIn: mockResponses.sendOtp.expires_in,
      };
    }

    // Real API call
    const { data } = await apiClient.post<ApiResponse<OtpApiResponse>>(
      ENDPOINTS.AUTH.SEND_OTP,
      request
    );

    if (!data.success) {
      throw new Error(data.error || 'Failed to send OTP');
    }

    return {
      success: true,
      message: data.data?.message || 'OTP sent',
      expiresIn: data.data?.expires_in || 300,
    };
  },

  /**
   * Verify OTP
   */
  verifyOtp: async (request: VerifyOtpRequest) => {
    if (USE_MOCKS) {
      await simulateNetworkDelay(1000);

      // Mock: Accept "123456" as valid OTP
      if (request.otp === '123456') {
        return {
          success: true,
          message: mockResponses.verifyOtp.message,
        };
      }

      throw new Error(mockResponses.errors.invalidOtp.error);
    }

    // Real API call
    const { data } = await apiClient.post<ApiResponse<OtpApiResponse>>(
      ENDPOINTS.AUTH.VERIFY_OTP,
      request
    );

    if (!data.success) {
      throw new Error(data.error || 'Invalid OTP');
    }

    return {
      success: true,
      message: data.data?.message || 'Verified',
    };
  },

  /**
   * Login with phone number (after OTP verification)
   */
  loginWithPhone: async (request: LoginWithPhoneRequest) => {
    if (USE_MOCKS) {
      await simulateNetworkDelay(1200);

      // Find user by phone
      const userKey = Object.keys(mockUsers).find(
        key => mockUsers[key as keyof typeof mockUsers].phone === request.phoneNumber
      );

      if (userKey) {
        const response = {
          ...mockResponses.loginWithPhone,
          user_data: mockUsers[userKey as keyof typeof mockUsers],
        } as LoginApiResponse;
        return mapLoginResponse(response);
      }

      throw new Error('User not found');
    }

    // Real API call
    const { data } = await apiClient.post<ApiResponse<LoginApiResponse>>(
      ENDPOINTS.AUTH.LOGIN_PHONE,
      request
    );

    if (!data.success || !data.data) {
      throw new Error(data.error || 'Login failed');
    }

    return mapLoginResponse(data.data);
  },

  /**
   * Signup new user
   */
  signup: async (userData: SignupRequest) => {
    if (USE_MOCKS) {
      await simulateNetworkDelay(1500);

      // Mock: Check if email already exists
      const emailExists = Object.values(mockUsers).some(
        user => user.email === userData.email
      );

      if (emailExists) {
        throw new Error(mockResponses.errors.userExists.error);
      }

      // Mock successful signup
      const mockUser = {
        user_id: `new-${Date.now()}`,
        email: userData.email,
        phone: userData.phoneNumber,
        country_code: userData.countryCode,
        first_name: userData.firstName,
        last_name: userData.lastName,
        user_type: userData.role,
        phone_verified: false,
        email_verified: false,
        created_at: new Date().toISOString(),
      };

      return {
        user: mapUserFromApi(mockUser),
        userId: mockUser.user_id,
        message: mockResponses.signup.message,
        requiresVerification: mockResponses.signup.requires_verification,
      };
    }

    // Real API call
    const { data } = await apiClient.post<ApiResponse<SignupApiResponse>>(
      ENDPOINTS.AUTH.SIGNUP,
      userData
    );

    if (!data.success || !data.data) {
      throw new Error(data.error || 'Signup failed');
    }

    return {
      userId: data.data.user_id || data.data.userId || '',
      message: data.data.message || 'Account created',
      requiresVerification: data.data.requires_verification ?? false,
    };
  },

  /**
   * Logout (clear token from backend if needed)
   */
  logout: async () => {
    if (USE_MOCKS) {
      await simulateNetworkDelay(300);
      return { success: true };
    }

    // Real API call (if backend tracks sessions)
    try {
      await apiClient.post(ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      // Logout should succeed even if API call fails
      console.warn('Logout API call failed:', error);
    }

    return { success: true };
  },
};