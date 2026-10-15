import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Platform, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
  FadeIn,
  interpolate,
} from 'react-native-reanimated';

interface AppLoadingSplashProps {
  isDark?: boolean;
}

export function AppLoadingSplash({ isDark = true }: AppLoadingSplashProps) {
  // 1. Logo Scale and Opacity Breathing Animation
  const scale = useSharedValue(0.94);
  const glowOpacity = useSharedValue(0.35);
  const glowScale = useSharedValue(0.9);
  
  // 2. Animated rotation for subtle halo aura
  const rotation = useSharedValue(0);

  // 3. Staggered loading dots
  const dot1 = useSharedValue(0.2);
  const dot2 = useSharedValue(0.2);
  const dot3 = useSharedValue(0.2);

  useEffect(() => {
    // Logo breathing
    scale.value = withRepeat(
      withSequence(
        withTiming(1.06, { duration: 1100, easing: Easing.bezier(0.4, 0, 0.2, 1) }),
        withTiming(0.94, { duration: 1100, easing: Easing.bezier(0.4, 0, 0.2, 1) })
      ),
      -1,
      true
    );

    // Glowing aura pulse
    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(0.75, { duration: 1100, easing: Easing.bezier(0.4, 0, 0.2, 1) }),
        withTiming(0.3, { duration: 1100, easing: Easing.bezier(0.4, 0, 0.2, 1) })
      ),
      -1,
      true
    );

    glowScale.value = withRepeat(
      withSequence(
        withTiming(1.22, { duration: 1100, easing: Easing.bezier(0.4, 0, 0.2, 1) }),
        withTiming(0.95, { duration: 1100, easing: Easing.bezier(0.4, 0, 0.2, 1) })
      ),
      -1,
      true
    );

    // Continuous smooth aura rotation
    rotation.value = withRepeat(
      withTiming(360, { duration: 6000, easing: Easing.linear }),
      -1,
      false
    );

    // Sequential pulsing dots
    dot1.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 400 }),
        withTiming(0.2, { duration: 400 }),
        withTiming(0.2, { duration: 400 })
      ),
      -1,
      false
    );

    setTimeout(() => {
      dot2.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 400 }),
          withTiming(0.2, { duration: 400 }),
          withTiming(0.2, { duration: 400 })
        ),
        -1,
        false
      );
    }, 200);

    setTimeout(() => {
      dot3.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 400 }),
          withTiming(0.2, { duration: 400 }),
          withTiming(0.2, { duration: 400 })
        ),
        -1,
        false
      );
    }, 400);
  }, []);

  const animatedLogoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const animatedGlowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowScale.value }],
    opacity: glowOpacity.value,
  }));

  const animatedRingStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const animatedDot1Style = useAnimatedStyle(() => ({ opacity: dot1.value }));
  const animatedDot2Style = useAnimatedStyle(() => ({ opacity: dot2.value }));
  const animatedDot3Style = useAnimatedStyle(() => ({ opacity: dot3.value }));

  const bg = isDark ? '#0D0F12' : '#FAF7F2';
  const textColor = isDark ? '#FFFFFF' : '#2D2823';
  const subtextColor = isDark ? '#9CA3AF' : '#8C827A';
  const accentGold = '#D97706';

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <Animated.View entering={FadeIn.duration(350)} style={styles.content}>
        
        {/* Animated SELA Logo with Glowing Sanctuary Halo */}
        <View style={styles.logoOuterContainer}>
          {/* Ambient Glowing Halo */}
          <Animated.View
            style={[
              styles.ambientGlowHalo,
              {
                backgroundColor: isDark ? 'rgba(217, 119, 6, 0.28)' : 'rgba(217, 119, 6, 0.2)',
              },
              animatedGlowStyle,
            ]}
          />

          {/* Rotating Subtle Sacred Gold Ring */}
          <Animated.View style={[styles.sacredRing, animatedRingStyle]}>
            <View style={styles.sacredRingAccent} />
          </Animated.View>

          {/* Core SELA Logo with Scaled Breathing Pulse */}
          <Animated.View style={[styles.logoWrapper, animatedLogoStyle]}>
            <Image
              source={require('../../assets/images/sela_logo.png')}
              style={styles.logo}
              contentFit="cover"
              priority="high"
            />
          </Animated.View>
        </View>

        {/* Brand Text & Sacred Identity */}
        <View style={styles.textContainer}>
          <Text style={[styles.appName, { color: textColor }]}>SELA</Text>
          <View style={[styles.goldLine, { backgroundColor: accentGold }]} />
          <Text style={[styles.tagline, { color: accentGold }]}>
            PAUSE • PRAY • GROW • BELONG
          </Text>
          <Text style={[styles.subTagline, { color: subtextColor }]}>
            A Sacred Space for Scripture & Prayer
          </Text>
        </View>

        {/* Sacred Loading Animation Indicator */}
        <View style={styles.loadingContainer}>
          <View style={styles.dotsRow}>
            <Animated.View style={[styles.loadingDot, { backgroundColor: accentGold }, animatedDot1Style]} />
            <Animated.View style={[styles.loadingDot, { backgroundColor: accentGold }, animatedDot2Style]} />
            <Animated.View style={[styles.loadingDot, { backgroundColor: accentGold }, animatedDot3Style]} />
          </View>
          <Text style={[styles.loadingStatusText, { color: subtextColor }]}>
            Opening your daily sanctuary...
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
    paddingHorizontal: 28,
  },
  logoOuterContainer: {
    width: 170,
    height: 170,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    position: 'relative',
  },
  ambientGlowHalo: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    ...(Platform.OS === 'web'
      ? { filter: 'blur(28px)' }
      : {
          shadowColor: '#D97706',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: 30,
          elevation: 10,
        }),
  },
  sacredRing: {
    position: 'absolute',
    width: 154,
    height: 154,
    borderRadius: 77,
    borderWidth: 1.5,
    borderColor: 'rgba(217, 119, 6, 0.25)',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  sacredRingAccent: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D97706',
    top: -3,
  },
  logoWrapper: {
    width: 124,
    height: 124,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#0D0F12',
    borderWidth: 2,
    borderColor: 'rgba(217, 119, 6, 0.4)',
    ...(Platform.OS === 'web'
      ? {
          filter: 'drop-shadow(0px 10px 24px rgba(217, 119, 6, 0.25))',
        }
      : {
          shadowColor: '#D97706',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.35,
          shadowRadius: 16,
          elevation: 8,
        }),
  },
  logo: {
    width: '100%',
    height: '100%',
    borderRadius: 26,
  },
  textContainer: {
    alignItems: 'center',
  },
  appName: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 6,
  },
  goldLine: {
    width: 36,
    height: 2.5,
    borderRadius: 2,
    marginVertical: 10,
  },
  tagline: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 6,
    textAlign: 'center',
  },
  subTagline: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.4,
    textAlign: 'center',
  },
  loadingContainer: {
    marginTop: 36,
    alignItems: 'center',
    gap: 10,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  loadingDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  loadingStatusText: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
});
