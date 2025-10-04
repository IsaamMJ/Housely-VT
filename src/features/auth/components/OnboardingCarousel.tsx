import React, { useRef, useState } from 'react';
import {
    Dimensions,
    FlatList,
    NativeScrollEvent,
    NativeSyntheticEvent,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { PhoneInput } from './PhoneInput';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface OnboardingSlide {
  id: number;
  title: string;
  subtitle: string;
  highlights: string[];
  icon: string;
  backgroundColor: string;
}

interface OnboardingCarouselProps {
  onContinue: (phoneNumber: string) => void;
  onSkip: () => void;
  isLoading?: boolean;
}

const SLIDES: OnboardingSlide[] = [
  {
    id: 0,
    title: 'Are you a property owner looking to rent out a room, PG, Commercial PG, Commercial space?',
    subtitle: '',
    highlights: [
      '💰 Zero Brokerage',
      '✅ Genuine and Verified Leads',
      '📞 Direct contact with tenants',
    ],
    icon: '🏠',
    backgroundColor: '#00A3A3',
  },
  {
    id: 1,
    title: 'Looking for an affordable flat, room, PG, Commercial space?',
    subtitle: '',
    highlights: [
      '💰 Zero Brokerage',
      '✅ Verified Listings Only',
      '🤝 Direct Property -to- Owner',
    ],
    icon: '🔍',
    backgroundColor: '#00A3A3',
  },
  {
    id: 2,
    title: 'Need home or maintenance services?',
    subtitle: '',
    highlights: [
      '🔧 Service provider directory',
      '📞 Direct contact with services providers',
    ],
    icon: '🛠️',
    backgroundColor: '#00A3A3',
  },
  {
    id: 3,
    title: 'Are you a service provider looking for more clients?',
    subtitle: '',
    highlights: [
      '✅ Verified user base',
      '💬 Get direct client inquiries',
      '📝 List your service for free',
    ],
    icon: '⭐',
    backgroundColor: '#00A3A3',
  },
];

export const OnboardingCarousel: React.FC<OnboardingCarouselProps> = ({
  onContinue,
  onSkip,
  isLoading = false,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phoneNumber, setPhoneNumber] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / SCREEN_WIDTH);
    setCurrentIndex(index);
  };

  const handleContinue = () => {
    if (phoneNumber.trim().length === 10) {
      onContinue(phoneNumber.trim());
    }
  };

  const renderSlide = ({ item }: { item: OnboardingSlide }) => (
    <View style={[styles.slide, { backgroundColor: item.backgroundColor }]}>
      <View style={styles.slideContent}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>Housely</Text>
        </View>

        {/* Icon */}
        <Text style={styles.icon}>{item.icon}</Text>

        {/* Title */}
        <Text style={styles.title}>{item.title}</Text>

        {/* Highlights */}
        <View style={styles.highlightsContainer}>
          {item.highlights.map((highlight, index) => (
            <View key={index} style={styles.highlightItem}>
              <Text style={styles.highlightText}>{highlight}</Text>
            </View>
          ))}
        </View>

        {/* CTA Button (only on slide) */}
        {item.id === 0 && (
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>List your Property</Text>
            <Text style={styles.ctaFreeText}>Free</Text>
          </TouchableOpacity>
        )}
        {item.id === 1 && (
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>Find your Space</Text>
          </TouchableOpacity>
        )}
        {item.id === 2 && (
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>Explore Services</Text>
          </TouchableOpacity>
        )}
        {item.id === 3 && (
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>List Your Services</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const isPhoneValid = phoneNumber.trim().length === 10;

  return (
    <View style={styles.container}>
      {/* Carousel */}
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      />

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        {/* Pagination Dots */}
        <View style={styles.pagination}>
          {SLIDES.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentIndex && styles.dotActive,
              ]}
            />
          ))}
        </View>

        {/* Login/Register Text */}
        <Text style={styles.authPrompt}>
          login or Register to get started
        </Text>
        <Text style={styles.authSubtext}>
          Access all content & get latest personalized updates
        </Text>

        {/* Phone Input */}
        <PhoneInput
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          placeholder="Enter phone number"
          editable={!isLoading}
        />

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.continueButton,
            (!isPhoneValid || isLoading) && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!isPhoneValid || isLoading}
        >
          <Text style={styles.continueButtonText}>
            {isLoading ? 'Please wait...' : 'Continue'}
          </Text>
        </TouchableOpacity>

        {/* Do it later */}
        <TouchableOpacity onPress={onSkip} disabled={isLoading}>
          <Text style={styles.skipText}>Do it later</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  slide: {
    width: SCREEN_WIDTH,
    flex: 1,
  },
  slideContent: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  logoContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 40,
  },
  logo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#00A3A3',
  },
  icon: {
    fontSize: 64,
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 32,
    lineHeight: 32,
  },
  highlightsContainer: {
    gap: 16,
    marginBottom: 32,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  highlightText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  ctaButton: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 25,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ctaButtonText: {
    color: '#00A3A3',
    fontSize: 16,
    fontWeight: '600',
  },
  ctaFreeText: {
    backgroundColor: '#FFC107',
    color: '#000',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    fontSize: 12,
    fontWeight: '700',
  },
  bottomSection: {
    backgroundColor: '#F5E6B3',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 24,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
  },
  dotActive: {
    backgroundColor: '#00A3A3',
    width: 24,
  },
  authPrompt: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  authSubtext: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  continueButton: {
    backgroundColor: '#00A3A3',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  continueButtonDisabled: {
    backgroundColor: '#ccc',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  skipText: {
    textAlign: 'center',
    color: '#00A3A3',
    fontSize: 14,
    fontWeight: '500',
  },
});