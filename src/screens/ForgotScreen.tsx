import React, { useRef } from 'react';
import {
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import BackgroundComponent from '../components/BackgroundComponent';
import Container from '../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomButton from '../components/CustomButton';
import { Formik } from 'formik';
import MyKeyboardAvoidingView from '../components/MyKeyboardAvoidingView';
import { forgotValidationSchema } from '../utills/validationSchemas';
import { useCustomNavigation } from '../components/useCustomNavigation';
import { SCREENS } from '../components/screen-enums';
import { phonesendOtp } from '../request/useRegister';
import Toast from 'react-native-toast-message';
import PhoneInput from 'react-native-phone-number-input';
import { useThemeContext } from '../context/ThemeContext';
import BaseText from '../components/BaseText';

const ForgotScreen: React.FC = () => {
  const { sendOTP } = phonesendOtp();
  const navigation = useCustomNavigation();
  const phoneInput = useRef<PhoneInput>(null);
  const { theme, currentThemeApplied } = useThemeContext();

  const validatePhoneNumber = (phoneNumber: string) => {
    if (phoneInput.current?.isValidNumber(phoneNumber)) {
      return '';
    } else {
      return phoneNumber === ''
        ? 'Phone Number is required'
        : 'Invalid phone number';
    }
  };

  const handleSendOTP = async (phoneNumber: string) => {
    try {
      const response = await sendOTP.mutateAsync(phoneNumber);
      const jsonObject = JSON.parse(response);

      Toast.show({
        type: jsonObject.Success ? 'success' : 'error',
        text1: jsonObject.Message,
      });

      if (jsonObject.Success) {
        navigation.navigate(SCREENS.Otp, {
          phoneNumber,
          singupCheck: false,
          SingUpValues: '',
        });
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Something went wrong. Please try again.',
      });
    }
  };

  return (
    <BackgroundComponent
      headerShow={false}
      GoBacktitle=""
      contentStyles={styles.customContent}>
      <Container style={{ paddingVertical: hp('25%') }}>
        <BaseText 
          color={currentThemeApplied === 'light' ? theme.colors.blackColor : theme.colors.text}
          style={styles.titleStyle}
          text="Forgot Password"
        />

        <BaseText 
          color={currentThemeApplied === 'light' ? theme.colors.blackColor : theme.colors.text}
          style={styles.paragraphStyle}
          text="Please enter your phone number to reset your password"
        />

        <Formik
          initialValues={{ phoneNumber: '' }}
          validationSchema={forgotValidationSchema}
          validate={values => {
            const errors: any = {};
            const phoneError = validatePhoneNumber(values.phoneNumber);
            if (phoneError) errors.phoneNumber = phoneError;
            return errors;
          }}
          onSubmit={async values => {
            await handleSendOTP(values.phoneNumber);
          }}>
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
          }) => (
            <>
              <PhoneInput
                placeholder="Enter Your Number"
                ref={phoneInput}
                defaultValue={values.phoneNumber}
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
                onChangeFormattedText={handleChange('phoneNumber')}
                onBlur={handleBlur('phoneNumber')}
              />

              {touched.phoneNumber && errors.phoneNumber && (
                <Text style={styles.errorText}>{errors.phoneNumber}</Text>
              )}

              <CustomButton
                colors={['#E08C3F', '#D82F8A']}
                onPress={handleSubmit}
                title={
                  sendOTP.isPending ? (
                    <ActivityIndicator size="large" color="#fff" />
                  ) : (
                    'Send OTP'
                  )
                }
                disabled={sendOTP.isPending}
              />
            </>
          )}
        </Formik>
      </Container>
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
    paddingBottom: hp('5%'),
    textAlign: 'center',
  },
  paragraphStyle: {
    fontSize: hp('3%'),
    textAlign: 'center',
    marginBottom: hp('4%'),
  },
  errorText: {
    color: 'red',
    fontSize: hp('1.8%'),
    marginVertical: hp('0.4%'),
    left: wp('1%'),
  },
  phoneNumberView: {
    width: wp('90%'),
    height: hp('6.5%'),
    borderBottomColor: '#fff',
    borderBottomWidth: 0.7,
    borderRadius: wp('3%'),
    backgroundColor: '#fff',
    borderWidth: wp('0.1%'),
    borderColor: '#00000091',
  },
});

export default ForgotScreen;
