import React, { useEffect, useState, useCallback } from 'react';
import {
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import BackgroundComponent from '../components/BackgroundComponent';
import Container from '../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MyKeyboardAvoidingView from '../components/MyKeyboardAvoidingView';
import { OTPInput } from '../components/OTPInput';
import CustomButton from '../components/CustomButton';
import { useCustomNavigation } from '../components/useCustomNavigation';
import { verifyOtp, useRegister, useLogin, useResendOtp } from '../request/useRegister';
import Toast from 'react-native-toast-message';
import { SCREENS } from '../components/screen-enums';
import { AsyncStorageService, AsyncStorageServiceReferAndEarn } from '../utills/asyncstorage';
import { useThemeContext } from '../context/ThemeContext';
import BaseText from '../components/BaseText';
import messaging from '@react-native-firebase/messaging';

const OtpScreen: React.FC = ({ route }) => {
  const navigation = useCustomNavigation();
  const { phoneNumber, singupCheck, SingUpValues } = route.params;
  const { registerUser } = useRegister();
  const { loginUser } = useLogin();
  const { Verify_Otp } = verifyOtp();
  const { Resend_Otp } = useResendOtp();
  const { theme, currentThemeApplied } = useThemeContext();

  const [otp, setOtp] = useState<string[]>([]);
  const [isResendDisabled, setIsResendDisabled] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);

  const concatenatedString = otp.join('');

  const handleOTPChange = useCallback((newOtp: string[]) => {
    setOtp(newOtp);
  }, []);

  console.log('route.params in otp screen ======>>>>>', route.params);

  console.log('SingUpValues.SingUpValues.referCode in otp screen ======>>>>>', SingUpValues?.SingUpValues?.refercode);
  console.log('SingUpValues.refercode in otp screen ======>>>>>', SingUpValues?.refercode);
  
  

  const handleVerifyOTP = async () => {
    try {
      const token = await messaging().getToken();
  
      // Verify OTP
      const otpResponse = await Verify_Otp.mutateAsync({
        phoneNumber,
        otp: concatenatedString,
      });
  
      const jsonObject = JSON.parse(otpResponse);
      if (!jsonObject.Success) {
        Toast.show({ type: 'error', text1: jsonObject.Message });
        return;
      }
  
      if (!singupCheck) {
        // If it's not a signup, navigate to create password
        Toast.show({ type: 'success', text1: jsonObject.Message });
        navigation.navigate(SCREENS.CreatePassword, {
          OTP: Number(concatenatedString),
          phoneNumber,
        });
        return;
      }
      // Register User
      const registerResponse = await registerUser.mutateAsync({
        username: SingUpValues.name,
        phoneNumber: SingUpValues.phoneNumber,
        password: SingUpValues.password,
        confirmPassword: SingUpValues.confirmPassword,
        gender: SingUpValues.selectedValue,
        referCode: SingUpValues.refercode,
        fcmToken: token,
      });
  
      if (registerResponse === 'This phoneNumber already registered' || registerResponse === 'Invalid referral code') {
        Toast.show({ type: 'error', text1: registerResponse });
        return;
      }
  
      // Login User
      const loginResponse = await loginUser.mutateAsync({
        username: SingUpValues.phoneNumber,
        password: SingUpValues.password,
      });
  
      await AsyncStorageService.setUser(loginResponse);
      await AsyncStorageServiceReferAndEarn.setReferAndEarn({ referPopupShown: true });
  
      Toast.show({ type: 'success', text1: 'Your account created successfully!' });
  
      setTimeout(() => navigation.navigate('MainBottombar'), 1000);
    } catch (error) {
      Toast.show({ type: 'error', text1: 'Something went wrong. Please try again.' });
    }
  };
  
  const handleResendOtp = () => {
    setIsResendDisabled(true);
    setTimeLeft(120);

    Resend_Otp.mutate(
      { phoneNumber, retryType: 'text' },
      {
        onSuccess: (data) => {
          Toast.show({ type: data.type === 'error' ? 'error' : 'success', text1: data.message });
        },
        onError: () => {
          Toast.show({ type: 'error', text1: 'Failed to resend OTP. Try again!' });
        },
      }
    );
  };

  useEffect(() => {
    if (!isResendDisabled || timeLeft <= 0) {
      setIsResendDisabled(false);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isResendDisabled, timeLeft]);

  return (
    <BackgroundComponent headerShow={false} GoBacktitle="" contentStyles={styles.customContent}>
      <ScrollView style={{ flex: 1 }}>
        <Container style={{ paddingVertical: hp('25%') }}>
          <BaseText
            color={currentThemeApplied === "light" ? theme.colors.blackColor : theme.colors.text}
            style={[styles.titleStyle, { paddingBottom: hp('3%') }]}
            text='Enter One-Time Password'
          />

          <BaseText
            color={currentThemeApplied === "light" ? theme.colors.blackColor : theme.colors.text}
            style={styles.paragraphStyle}
            text={`We have sent a 6-character OTP to ${phoneNumber}. Please enter the code below to continue.`}
          />

          <BaseText
            color={currentThemeApplied === "light" ? theme.colors.blackColor : theme.colors.text}
            style={styles.titleStyle}
            text='Enter OTP'
          />

          <OTPInput length={6} onChangeText={handleOTPChange} />

          <TouchableOpacity activeOpacity={0.8} onPress={handleResendOtp} disabled={isResendDisabled}>
            <BaseText
              color={currentThemeApplied === "light" ? theme.colors.blackColor : theme.colors.text}
              style={{ fontSize: wp("4"), textAlign: "right" }}
              text={isResendDisabled ? `Wait ${timeLeft}s` : 'Resend'}
            />
          </TouchableOpacity>

          <CustomButton
            colors={['#E08C3F', '#D82F8A']}
            onPress={handleVerifyOTP}
            title={
              Verify_Otp.isPending || registerUser.isPending || loginUser.isPending ? (
                <ActivityIndicator size="large" color="#fff" />
              ) : singupCheck ? 'Verify' : 'Submit'
            }
            disabled={Verify_Otp.isPending || registerUser.isPending || loginUser.isPending}
          />
        </Container>
      </ScrollView>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    justifyContent: 'flex-start',
  },
  titleStyle: {
    fontSize: hp('3.5%'),
    fontWeight: '500',
  },
  paragraphStyle: {
    fontSize: hp('3%'),
    marginBottom: hp('4%'),
  },
});

export default OtpScreen;
