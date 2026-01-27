import 'react-native-gesture-handler';

import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppNavigator } from './src/navigation/AppNavigator';
import { BrandedLaunchOverlay } from './src/components/BrandedLaunchOverlay';
import { MMErrorBoundary } from './src/components/MMErrorBoundary';
import { useAppStore } from './src/store/appStore';
import { appTheme } from './src/theme/appTheme';

export default function App() {
  const reduceMotion = useAppStore((s) => s.settings.reduceMotion);
  return (
    <SafeAreaProvider>
      <NavigationContainer
        theme={{
          ...DefaultTheme,
          colors: {
            ...DefaultTheme.colors,
            background: appTheme.colors.bg,
            card: appTheme.colors.surface,
            text: appTheme.colors.text,
            border: appTheme.colors.border,
            primary: appTheme.colors.accent,
          },
        }}
      >
        <StatusBar style={appTheme.mode === 'dark' ? 'light' : 'dark'} />
        <MMErrorBoundary>
          <AppNavigator />
        </MMErrorBoundary>
        <BrandedLaunchOverlay reduceMotion={reduceMotion} />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

