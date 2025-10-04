import type { LoginApiResponse, UserApiData } from '../types/auth.types';
import { User } from '../types/auth.types';
import { UserRole } from '../types/enums';

/**
 * Maps various possible backend user formats to our internal User model
 * Handles different naming conventions from backend
 */
export const mapUserFromApi = (apiUser: UserApiData): User => {
  // Extract ID (backend might use user_id, id, or userId)
  const id = apiUser.user_id || apiUser.id || '';

  // Extract email (might be email or email_address)
  const email = apiUser.email || apiUser.email_address || '';

  // Extract phone (might be phone, phone_number, phoneNumber)
  const phoneNumber = apiUser.phone_number || apiUser.phone || '';
  const countryCode = apiUser.country_code || '+91';

  // Extract name (might be first_name or firstName)
  const firstName = apiUser.first_name || apiUser.firstName || '';
  const lastName = apiUser.last_name || apiUser.lastName || '';

  // Extract role (might be user_type, role, userType)
  const roleString = apiUser.user_type || apiUser.role || 'buyer';
  const role = mapRoleFromApi(roleString);

  // Extract avatar
  const avatar = apiUser.profile_image || apiUser.avatar;

  // Extract verification status
  const isPhoneVerified = apiUser.phone_verified ?? false;
  const isEmailVerified = apiUser.email_verified ?? false;

  // Extract timestamp
  const createdAt = apiUser.created_at || apiUser.createdAt || new Date().toISOString();

  return {
    id,
    email,
    phoneNumber,
    countryCode,
    firstName,
    lastName,
    role,
    avatar,
    isPhoneVerified,
    isEmailVerified,
    createdAt,
  };
};

/**
 * Maps backend role string to our UserRole enum
 */
const mapRoleFromApi = (roleString: string): UserRole => {
  const normalized = roleString.toLowerCase().replace(/[-_\s]/g, '');

  switch (normalized) {
    case 'buyer':
      return UserRole.BUYER;
    case 'seller':
    case 'propertyowner':
      return UserRole.SELLER;
    case 'serviceprovider':
    case 'service':
      return UserRole.SERVICE_PROVIDER;
    default:
      return UserRole.BUYER; // Default fallback
  }
};

/**
 * Extracts token from various possible response formats
 */
export const extractTokenFromResponse = (response: LoginApiResponse): {
  token: string;
  refreshToken: string | null;
} => {
  const token = response.access_token || response.accessToken || response.token || '';
  const refreshToken = response.refresh_token || response.refreshToken || null;

  return { token, refreshToken };
};

/**
 * Maps complete login response to our internal format
 */
export const mapLoginResponse = (response: LoginApiResponse) => {
  const userData = response.user || response.user_data;
  
  if (!userData) {
    throw new Error('Invalid login response: missing user data');
  }

  const user = mapUserFromApi(userData);
  const { token, refreshToken } = extractTokenFromResponse(response);

  return { user, token, refreshToken };
};