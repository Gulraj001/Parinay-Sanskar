import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useThemeContext } from '../../context/ThemeContext';
import SplashScreen from '../../screens/SplashScreen';
import Toast, { ToastConfig } from 'react-native-toast-message';
import toastConfig from '../../components/toastConfig';
import { LogBox, Platform } from 'react-native';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import { useAuth, AuthProvider } from '../../context/AuthContext';
import { navigationRef } from './NavigationService';

const RoutesInner = () => {
  const { theme } = useThemeContext();
  const { isLoggedIn, loading } = useAuth();

  useEffect(() => {
    LogBox.ignoreLogs([
      'In React 18, SSRProvider is not necessary and is a noop. You can remove it from your app.',
    ]);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer theme={theme} ref={navigationRef}>
      {isLoggedIn ? <AppNavigator /> : <AuthNavigator />}
      <Toast
        visibilityTime={4000}
        topOffset={Platform.OS === 'ios' ? 38 : 0}
        config={toastConfig as ToastConfig}
      />
    </NavigationContainer>
  );
};

const Routes = () => (
  <AuthProvider>
    <RoutesInner />
  </AuthProvider>
);

export default Routes;
