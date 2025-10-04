import { useAppSelector } from '@/core/redux/hooks';
import { Redirect } from 'expo-router';

export default function Index() {
  const { isAuthenticated, hasCompletedOnboarding } = useAppSelector(
    (state) => state.auth
  );

  // Not authenticated - redirect to onboarding or login
  if (!isAuthenticated) {
    if (!hasCompletedOnboarding) {
      return <Redirect href="/auth/onboarding" />;
    }
    return <Redirect href="/auth/login" />;
  }

  // Authenticated - redirect to main app
  return <Redirect href="/(tabs)" />;
}