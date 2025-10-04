import { useAppDispatch, useAppSelector } from '@/core/redux/hooks';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { OnboardingCarousel } from '../components/OnboardingCarousel';
import { completeOnboarding, setPhoneForOtp, skipOnboarding } from '../redux/authSlice';

export const OnboardingScreen = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isLoading } = useAppSelector((state) => state.auth);

  const handleContinue = (phoneNumber: string) => {
    // Store phone number for later use
    dispatch(setPhoneForOtp(phoneNumber));
    
    // Mark onboarding as complete
    dispatch(completeOnboarding());
    
    // Navigate to login/signup choice or directly to signup
    // For now, let's go to login
    router.push('/auth/login');
  };

  const handleSkip = () => {
    dispatch(skipOnboarding());
    
    // Navigate to login
    router.push('/auth/login');
  };

  return (
    <View style={styles.container}>
      <OnboardingCarousel
        onContinue={handleContinue}
        onSkip={handleSkip}
        isLoading={isLoading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});