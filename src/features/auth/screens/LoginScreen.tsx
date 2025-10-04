import { useAppDispatch, useAppSelector } from '@/core/redux/hooks';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { LoginForm } from '../components/LoginForm';
import { clearError, loginWithEmail } from '../redux/authSlice';

export const LoginScreen = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isLoading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  // Navigate to home when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      // Clear any errors
      dispatch(clearError());
      
      // Navigate to home/landing page
      router.replace('/(tabs)');
    }
  }, [isAuthenticated]);

  const handleLogin = (email: string, password: string) => {
    dispatch(loginWithEmail({ email, password }));
  };

  const handleForgotPassword = () => {
    // TODO: Navigate to forgot password screen
    console.log('Forgot password');
  };

  const handleSignupNavigation = () => {
    router.push('/auth/signup');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>Housely</Text>
          <Text style={styles.title}>Login</Text>
          <Text style={styles.subtitle}>Welcome back! Please login to continue</Text>
        </View>

        {/* Login Form */}
        <LoginForm
          onSubmit={handleLogin}
          onForgotPassword={handleForgotPassword}
          isLoading={isLoading}
          error={error}
        />

        {/* Sign Up Link */}
        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>Already registered? </Text>
          <TouchableOpacity onPress={handleSignupNavigation}>
            <Text style={styles.signupLink}>Sign up</Text>
          </TouchableOpacity>
        </View>

        {/* Test Credentials (Remove in production) */}
        <View style={styles.testCredentials}>
          <Text style={styles.testTitle}>Test Credentials:</Text>
          <Text style={styles.testText}>Buyer: buyer@housely.com / password</Text>
          <Text style={styles.testText}>Seller: seller@housely.com / password</Text>
          <Text style={styles.testText}>Service: service@housely.com / password</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 40,
  },
  logo: {
    fontSize: 28,
    fontWeight: '700',
    color: '#00A3A3',
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  signupText: {
    fontSize: 14,
    color: '#666',
  },
  signupLink: {
    fontSize: 14,
    color: '#00A3A3',
    fontWeight: '600',
  },
  testCredentials: {
    marginTop: 32,
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#00A3A3',
  },
  testTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  testText: {
    fontSize: 11,
    color: '#666',
    marginBottom: 4,
  },
});