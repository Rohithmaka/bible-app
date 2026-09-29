import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Image } from 'expo-image';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
  FadeIn,
} from 'react-native-reanimated';

interface AppLoadingSplashProps {
  isDark?: boolean;
}

export function AppLoadingSplash({ isDark = false }: AppLoadingSplashProps) {
  const scale = useSharedValue(0.95);
  const opacity = useSharedValue(0.7);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.95, { duration: 1200, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.7, { duration: 1200, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, [opacity, scale]);

  const animatedLogoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const bg = isDark ? '#121417' : '#FAF7F2';
  const textColor = isDark ? '#FFFFFF' : '#2D2823';
  const subtextColor = isDark ? '#9CA3AF' : '#8C827A';

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <Animated.View entering={FadeIn.duration(400)} style={styles.content}>
        {/* Animated Logo Container */}
        <Animated.View style={[styles.logoWrapper, animatedLogoStyle]}>
          <Image
            source={require('../../assets/images/splash-icon.png')}
            style={styles.logo}
            contentFit="contain"
            priority="high"
          />
        </Animated.View>

        {/* Brand Text */}
        <View style={styles.textContainer}>
          <Text style={[styles.appName, { color: textColor }]}>SELA</Text>
          <View style={styles.goldLine} />
          <Text style={[styles.tagline, { color: subtextColor }]}>
            A Sacred Space for Scripture & Prayer
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  logoWrapper: {
    width: 130,
    height: 130,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    ...(Platform.OS === 'web'
      ? {
          filter: 'drop-shadow(0px 8px 16px rgba(212, 175, 55, 0.15))',
        }
      : {
          shadowColor: '#D4AF37',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.2,
          shadowRadius: 12,
          elevation: 6,
        }),
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 24,
  },
  textContainer: {
    alignItems: 'center',
  },
  appName: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 4,
  },
  goldLine: {
    width: 32,
    height: 2,
    backgroundColor: '#D4AF37',
    borderRadius: 1,
    marginVertical: 8,
  },
  tagline: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
});
