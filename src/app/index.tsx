import React, { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { hasCompletedOnboarding, initializeUserSession } from '../services/authService';
import { useSpiritualStore } from '../store/useSpiritualStore';
import { useBibleStore } from '../store/useBibleStore';
import { AppLoadingSplash } from '../components/AppLoadingSplash';

export default function EntryPoint() {
  const [loading, setLoading] = useState(true);
  const [targetRoute, setTargetRoute] = useState<'/(tabs)' | '/login'>('/(tabs)');
  const { user } = useSpiritualStore();
  const { themeMode } = useBibleStore();
  const isDark = themeMode === 'dark';

  useEffect(() => {
    let isMounted = true;
    async function determineRoute() {
      const startTime = Date.now();
      try {
        await initializeUserSession();
        const isUserOnboarded = hasCompletedOnboarding() || user.onboarded;

        if (isUserOnboarded) {
          setTargetRoute('/(tabs)');
        } else {
          setTargetRoute('/login');
        }
      } catch (e) {
        setTargetRoute('/login');
      } finally {
        // Guarantee the animated logo loading experience displays gracefully for at least 1200ms
        const elapsed = Date.now() - startTime;
        const delay = Math.max(0, 1200 - elapsed);
        setTimeout(() => {
          if (isMounted) {
            setLoading(false);
          }
        }, delay);
      }
    }

    determineRoute();
    return () => {
      isMounted = false;
    };
  }, [user.onboarded]);

  if (loading) {
    return <AppLoadingSplash isDark={isDark} />;
  }

  return <Redirect href={targetRoute as any} />;
}
