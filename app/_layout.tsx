import React, { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider, Snackbar } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { justGrowwDarkTheme, justGrowwLightTheme } from '../src/theme/md3Theme';
import { useAppStore } from '../src/store/useAppStore';

function AuthNavigator() {
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    const inAuthGroup = segments[0] === '(auth)';
    if (!isAuthenticated && !inAuthGroup) {
      router.replace('/(auth)/signup');
    } else if (isAuthenticated && inAuthGroup) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, segments]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)/signup" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="shop/[id]" />
      <Stack.Screen name="user/[id]" />
      <Stack.Screen name="scan" />
      <Stack.Screen name="notifications" />
    </Stack>
  );
}

export default function RootLayout() {
  const isDarkMode = useAppStore((s) => s.isDarkMode);
  const snackbarMessage = useAppStore((s) => s.snackbarMessage);
  const clearSnackbar = useAppStore((s) => s.clearSnackbar);

  const theme = isDarkMode ? justGrowwDarkTheme : justGrowwLightTheme;

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <StatusBar style={isDarkMode ? 'light' : 'dark'} />
        <AuthNavigator />
        <Snackbar visible={!!snackbarMessage} onDismiss={clearSnackbar} duration={2800}>
          {snackbarMessage ?? ''}
        </Snackbar>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
