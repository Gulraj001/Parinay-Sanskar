import React, {useEffect, useRef, useState} from 'react';
import {
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import BackgroundComponent from '../components/BackgroundComponent';
import Container from '../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomTextInput from '../components/CustomTextInput';
import CustomButton from '../components/CustomButton';
import {Formik} from 'formik';
import {loginValidationSchema} from '../utills/validationSchemas';
import {useCustomNavigation} from '../components/useCustomNavigation';
import {SCREENS} from '../components/screen-enums';
import {useLogin} from '../request/useRegister';
import PhoneInput from 'react-native-phone-number-input';
import {AsyncStorageService} from '../utills/asyncstorage';
import Toast from 'react-native-toast-message';
import RNRestart from 'react-native-restart';
import messaging from '@react-native-firebase/messaging';
import BaseText from '../components/BaseText';
import {useThemeContext} from '../context/ThemeContext';
import {useAuth} from '../context/AuthContext';

const LoginScreen: React.FC = () => {
  const navigation = useCustomNavigation();
  const {loginUser} = useLogin();
  const {login: authLogin} = useAuth();
  const [phoneNumber, setPhoneNumber] = useState('');
  const phoneInput = useRef(null);

  const validatePhoneNumber = () => {
    if (phoneInput.current?.isValidNumber(phoneNumber)) {
      return '';
    } else {
      return phoneNumber == ''
        ? 'Phone Number is required'
        : 'Invalid phone number';
    }
  };

  const loginSubmit = async ({ phoneNumber, password }: { phoneNumber: string; password: string }) => {
    try {
      const token = await messaging().getToken();
      if (!token) throw new Error('Failed to get FCM token');
  
      const data = await loginUser.mutateAsync({ username: phoneNumber, password, fcmToken: token });
  
      if (data.message === 'Please check password' || data.message === 'Account not found') {
        return Toast.show({ type: 'error', text1: data.message });
      }
  
      authLogin(data); // Now using authContext's login
    } catch (error) {
      console.error('Login error:', error);
      Toast.show({ type: 'error', text1: 'Please check your phone number and password!' });
    }
  };
  

  const {theme, toggleTheme, currentThemeApplied, setTheme} = useThemeContext();

  return (
    <BackgroundComponent
      headerShow={false}
      GoBacktitle=""
      contentStyles={styles.customContent}>
      <>
        <Container style={{paddingVertical: hp('25%')}}>
          <BaseText
            color={
              currentThemeApplied == 'light'
                ? theme.colors.blackColor
                : theme.colors.text
            }
            style={styles.titleStyle}
            text="Login"
          />

          <Formik
            initialValues={{phoneNumber: '', password: ''}}
            validationSchema={loginValidationSchema}
            validate={() => {
              const errors: any = {};
              const phoneError = validatePhoneNumber();
              if (phoneError) {
                errors.phoneNumber = phoneError;
              }
              return errors;
            }}
            onSubmit={(values, {setSubmitting}) => {
              values.phoneNumber = phoneNumber;

              console.log(values, 'values');

              setTimeout(() => {
                setSubmitting(false);
                loginSubmit(values);
              }, 300);
            }}>
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
              isSubmitting,
            }) => (
              <>
                <BaseText
                  color={
                    currentThemeApplied == 'light'
                      ? theme.colors.blackColor
                      : theme.colors.text
                  }
                  style={styles.labelStyle}
                  text="Phone Number"
                />
                <PhoneInput
                  placeholder="Enter Your Number"
                  ref={phoneInput}
                  defaultValue={phoneNumber}
                  defaultCountry={'IN'}
                  autoFocus
                  containerStyle={styles.phoneNumberView}
                  textContainerStyle={{
                    paddingVertical: 0,
                    backgroundColor: 'none',
                  }}
                  phoneInputContainer={true}
                  textInputProps={{
                    placeholderTextColor: '#000',
                    maxLength: 10,
                  }}
                  onChangeFormattedText={text => {
                    setPhoneNumber(text);
                  }}
                />
                {touched.phoneNumber && errors.phoneNumber && (
                  <Text style={styles.errorText}>{errors.phoneNumber}</Text>
                )}
                <BaseText
                  color={
                    currentThemeApplied == 'light'
                      ? theme.colors.blackColor
                      : theme.colors.text
                  }
                  style={styles.labelStyle}
                  text="Password"
                />
                <CustomTextInput
                  placeholder="Enter Your Password"
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  value={values.password}
                  maxLength={12}
                  secureTextEntry={true}
                />
                {touched.password && errors.password && (
                  <Text style={styles.errorText}>{errors.password}</Text>
                )}
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    navigation.navigate(SCREENS.Forgot);
                  }}>
                  <BaseText
                    color={
                      currentThemeApplied == 'light'
                        ? theme.colors.blackColor
                        : theme.colors.text
                    }
                    style={styles.paragraphStyle}
                    text="Forgot Password?"
                  />
                </TouchableOpacity>
                <CustomButton
                  colors={['#E08C3F', '#D82F8A']}
                  onPress={handleSubmit}
                  title={
                    loginUser.isPending ? (
                      <ActivityIndicator size="large" color="#fff" />
                    ) : (
                      'Login'
                    )
                  }
                  disabled={loginUser.isPending}
                />
              </>
            )}
          </Formik>
        </Container>
      </>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    justifyContent: 'flex-start',
  },
  titleStyle: {
    fontSize: hp('4%'),
    fontWeight: '500',
    paddingBottom: hp('5%'),
    textAlign: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: hp('1.8%'),
    marginVertical: hp('0.4%'),
    left: wp('1'),
  },
  paragraphStyle: {
    fontSize: hp('1.8%'),
    textAlign: 'right',
    marginTop: hp('1'),
  },
  labelStyle: {
    fontSize: hp('2.5%'),
    fontWeight: '500',
    marginBottom: hp('1'),
    marginTop: hp('1'),
  },
  phoneNumberView: {
    width: wp('90%'),
    height: hp('6.5%'),
    borderBottomColor: '#fff',
    borderBottomWidth: 0.7,
    borderRadius: wp('3%'),
    backgroundColor: '#fff',
    borderWidth: wp('0.1'), // 2.95px
    borderColor: '#00000091',
  },
});
export default LoginScreen;
