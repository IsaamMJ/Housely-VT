import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { authService } from '../services/authService';
import { AuthState, LoginWithEmailRequest, LoginWithPhoneRequest, SendOtpRequest, SignupRequest, VerifyOtpRequest } from '../types/auth.types';
import { AuthMethod } from '../types/enums';

// ============================================
// INITIAL STATE
// ============================================

const initialState: AuthState = {
  user: null,
  token: null,
  refreshToken: null,
  authMethod: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,
  hasCompletedOnboarding: false,
  currentOnboardingSlide: 0,
  phoneForOtp: null,
  otpSent: false,
  otpVerified: false,
};

// ============================================
// ASYNC THUNKS (API Calls)
// ============================================

/**
 * Login with email and password
 */
export const loginWithEmail = createAsyncThunk(
  'auth/loginWithEmail',
  async (credentials: LoginWithEmailRequest, { rejectWithValue }) => {
    try {
      const response = await authService.loginWithEmail(credentials);
      return { ...response, authMethod: AuthMethod.EMAIL_PASSWORD };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Login failed');
    }
  }
);

/**
 * Send OTP to phone number
 */
export const sendOtp = createAsyncThunk(
  'auth/sendOtp',
  async (request: SendOtpRequest, { rejectWithValue }) => {
    try {
      const response = await authService.sendOtp(request);
      return { ...response, phoneNumber: request.phoneNumber };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to send OTP');
    }
  }
);

/**
 * Verify OTP
 */
export const verifyOtp = createAsyncThunk(
  'auth/verifyOtp',
  async (request: VerifyOtpRequest, { rejectWithValue }) => {
    try {
      const response = await authService.verifyOtp(request);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Invalid OTP');
    }
  }
);

/**
 * Login with phone (after OTP verification)
 */
export const loginWithPhone = createAsyncThunk(
  'auth/loginWithPhone',
  async (request: LoginWithPhoneRequest, { rejectWithValue }) => {
    try {
      const response = await authService.loginWithPhone(request);
      return { ...response, authMethod: AuthMethod.PHONE_OTP };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Login failed');
    }
  }
);

/**
 * Signup new user
 */
export const signupUser = createAsyncThunk(
  'auth/signup',
  async (userData: SignupRequest, { rejectWithValue }) => {
    try {
      const response = await authService.signup(userData);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Signup failed');
    }
  }
);

/**
 * Logout user
 */
export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authService.logout();
      return {};
    } catch (error: any) {
      return rejectWithValue(error.message || 'Logout failed');
    }
  }
);

// ============================================
// SLICE
// ============================================

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Clear error message
    clearError: (state) => {
      state.error = null;
    },

    // Update onboarding progress
    setOnboardingSlide: (state, action: PayloadAction<number>) => {
      state.currentOnboardingSlide = action.payload;
    },

    // Mark onboarding as completed
    completeOnboarding: (state) => {
      state.hasCompletedOnboarding = true;
    },

    // Skip onboarding
    skipOnboarding: (state) => {
      state.hasCompletedOnboarding = true;
    },

    // Reset OTP state
    resetOtpState: (state) => {
      state.otpSent = false;
      state.otpVerified = false;
      state.phoneForOtp = null;
      state.error = null;
    },

    // Store phone for OTP flow
    setPhoneForOtp: (state, action: PayloadAction<string>) => {
      state.phoneForOtp = action.payload;
    },

    // Manual logout (for clearing state without API call)
    clearAuthState: (state) => {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.authMethod = null;
      state.isAuthenticated = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // ============================================
    // LOGIN WITH EMAIL
    // ============================================
    builder
      .addCase(loginWithEmail.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginWithEmail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.refreshToken = action.payload.refreshToken;
        state.authMethod = action.payload.authMethod;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginWithEmail.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false;
      });

    // ============================================
    // SEND OTP
    // ============================================
    builder
      .addCase(sendOtp.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.otpSent = false;
      })
      .addCase(sendOtp.fulfilled, (state, action) => {
        state.isLoading = false;
        state.otpSent = true;
        state.phoneForOtp = action.payload.phoneNumber;
        state.error = null;
      })
      .addCase(sendOtp.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.otpSent = false;
      });

    // ============================================
    // VERIFY OTP
    // ============================================
    builder
      .addCase(verifyOtp.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state) => {
        state.isLoading = false;
        state.otpVerified = true;
        state.error = null;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.otpVerified = false;
      });

    // ============================================
    // LOGIN WITH PHONE
    // ============================================
    builder
      .addCase(loginWithPhone.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginWithPhone.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.refreshToken = action.payload.refreshToken;
        state.authMethod = action.payload.authMethod;
        state.isAuthenticated = true;
        state.error = null;
        // Reset OTP state after successful login
        state.otpSent = false;
        state.otpVerified = false;
        state.phoneForOtp = null;
      })
      .addCase(loginWithPhone.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false;
      });

    // ============================================
    // SIGNUP
    // ============================================
    builder
      .addCase(signupUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        // Note: After signup, user might need to verify email/phone
        // So we don't automatically log them in
        // They'll need to login after signup
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // ============================================
    // LOGOUT
    // ============================================
    builder
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        // Clear all auth state
        state.user = null;
        state.token = null;
        state.refreshToken = null;
        state.authMethod = null;
        state.isAuthenticated = false;
        state.isLoading = false;
        state.error = null;
        state.otpSent = false;
        state.otpVerified = false;
        state.phoneForOtp = null;
      })
      .addCase(logoutUser.rejected, (state) => {
        // Even if logout fails, clear state
        state.user = null;
        state.token = null;
        state.refreshToken = null;
        state.authMethod = null;
        state.isAuthenticated = false;
        state.isLoading = false;
      });
  },
});

// ============================================
// EXPORTS
// ============================================

export const {
  clearError,
  setOnboardingSlide,
  completeOnboarding,
  skipOnboarding,
  resetOtpState,
  setPhoneForOtp,
  clearAuthState,
} = authSlice.actions;

export default authSlice.reducer;