import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { I18nProvider } from '@/src/context/I18nContext';
import { SubscriptionProvider } from '@/src/context/SubscriptionContext';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

const FitnessDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#8B5CF6',
    background: '#0A0A0F',
    card: '#13131A',
    text: '#F1F1F6',
    border: '#2A2A3A',
    notification: '#8B5CF6',
  },
};

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) return null;

  return (
    <I18nProvider>
      <SubscriptionProvider>
        <ThemeProvider value={FitnessDarkTheme}>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: '#0A0A0F' },
              headerTintColor: '#F1F1F6',
              headerTitleStyle: { fontWeight: '700' },
              contentStyle: { backgroundColor: '#0A0A0F' },
            }}
          >
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="month/[id]"
              options={{
                headerBackTitle: '',
                headerTransparent: true,
                headerBlurEffect: 'dark',
                title: '',
              }}
            />
            <Stack.Screen
              name="video/[id]"
              options={{
                headerShown: false,
                presentation: 'fullScreenModal',
              }}
            />
            <Stack.Screen
              name="subscribe/[monthId]"
              options={{
                presentation: 'modal',
                headerShown: false,
              }}
            />
          </Stack>
        </ThemeProvider>
      </SubscriptionProvider>
    </I18nProvider>
  );
}
