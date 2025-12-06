import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainBottombar from '../../screens/MainBottombar';
import { RootStackParamList } from '../navigation.types';
import CandidatedetailsScreen from '../../screens/BottomTop/HomeTab/CandidatedetailsScreen';
import MessageScreen from '../../screens/BottomTop/MessageTab/MessageScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MainBottombar" component={MainBottombar} />
    <Stack.Screen name="CandidatedetailsScreen" component={CandidatedetailsScreen} />
    <Stack.Screen name="MessageScreen" component={MessageScreen} />
  </Stack.Navigator>
);

export default AppNavigator;