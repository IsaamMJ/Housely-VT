import { RootState } from '@/core/redux/store';

// Basic selectors
export const selectAuth = (state: RootState) => state.auth;
export const selectUser = (state: RootState) => state.auth.user;
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
export const selectAuthLoading = (state: RootState) => state.auth.isLoading;
export const selectAuthError = (state: RootState) => state.auth.error;
export const selectAuthToken = (state: RootState) => state.auth.token;

// Onboarding selectors
export const selectHasCompletedOnboarding = (state: RootState) => 
  state.auth.hasCompletedOnboarding;
export const selectCurrentOnboardingSlide = (state: RootState) => 
  state.auth.currentOnboardingSlide;

// OTP selectors
export const selectOtpSent = (state: RootState) => state.auth.otpSent;
export const selectOtpVerified = (state: RootState) => state.auth.otpVerified;
export const selectPhoneForOtp = (state: RootState) => state.auth.phoneForOtp;

// User role selector
export const selectUserRole = (state: RootState) => state.auth.user?.role;

// Computed selectors
export const selectUserFullName = (state: RootState) => {
  const user = state.auth.user;
  if (!user) return null;
  return `${user.firstName} ${user.lastName}`.trim();
};

export const selectUserInitials = (state: RootState) => {
  const user = state.auth.user;
  if (!user) return '';
  return `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();
};