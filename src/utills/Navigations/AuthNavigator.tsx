import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../../screens/WelcomeScreen';
import LoginScreen from '../../screens/LoginScreen';
import SignUpScreen from '../../screens/SignUpScreen';
import ForgotScreen from '../../screens/ForgotScreen';
import OtpScreen from '../../screens/OtpScreen';
import CreatePasswordScreen from '../../screens/CreatePasswordScreen';
import { RootStackParamList } from '../navigation.types';
import MainBottombar from '../../screens/MainBottombar';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AuthNavigator: React.FC = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Welcome" component={WelcomeScreen} />
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="SignUp" component={SignUpScreen} />
    <Stack.Screen name="Forgot" component={ForgotScreen} />
    <Stack.Screen name="Otp" component={OtpScreen} />
    <Stack.Screen name="CreatePassword" component={CreatePasswordScreen} />
    <Stack.Screen name="MainBottombar" component={MainBottombar} />
  </Stack.Navigator>
);

export default AuthNavigator;
