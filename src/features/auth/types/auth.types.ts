import { AuthMethod, UserRole } from './enums';

// ============================================
// INTERNAL MODELS (What our app uses)
// ============================================

export interface User {
  id: string;
  email: string;
  phoneNumber: string;
  countryCode: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  isPhoneVerified: boolean;
  isEmailVerified: boolean;
  createdAt: string;
}

export interface AuthState {
  // User data
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  
  // Auth method being used
  authMethod: AuthMethod | null;
  
  // UI states
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
  
  // Onboarding
  hasCompletedOnboarding: boolean;
  currentOnboardingSlide: number;
  
  // OTP flow states
  phoneForOtp: string | null;
  otpSent: boolean;
  otpVerified: boolean;
}

// ============================================
// API REQUEST TYPES (What we send to backend)
// ============================================

export interface LoginWithEmailRequest {
  email: string;
  password: string;
}

export interface LoginWithPhoneRequest {
  phoneNumber: string;
  countryCode: string;
  otp: string;
}

export interface SignupRequest {
  email: string;
  phoneNumber: string;
  countryCode: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

export interface SendOtpRequest {
  phoneNumber: string;
  countryCode: string;
}

export interface VerifyOtpRequest {
  phoneNumber: string;
  countryCode: string;
  otp: string;
}

// ============================================
// API RESPONSE TYPES (What backend might send)
// Backend format is unknown, so we design flexible structure
// ============================================

// Generic API wrapper
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

// User data from backend (could be different structure)
export interface UserApiData {
  user_id?: string;
  id?: string;
  email_address?: string;
  email?: string;
  phone_number?: string;
  phone?: string;
  country_code?: string;
  first_name?: string;
  firstName?: string;
  last_name?: string;
  lastName?: string;
  user_type?: string;
  role?: string;
  profile_image?: string;
  avatar?: string;
  phone_verified?: boolean;
  email_verified?: boolean;
  created_at?: string;
  createdAt?: string;
}

// Login response
export interface LoginApiResponse {
  access_token?: string;
  accessToken?: string;
  token?: string;
  refresh_token?: string;
  refreshToken?: string;
  user?: UserApiData;
  user_data?: UserApiData;
}

// Signup response
export interface SignupApiResponse {
  user_id?: string;
  userId?: string;
  message?: string;
  requires_verification?: boolean;
}

// OTP response
export interface OtpApiResponse {
  otp_sent?: boolean;
  otpSent?: boolean;
  message?: string;
  expires_in?: number;
}