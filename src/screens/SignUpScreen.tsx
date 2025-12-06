import React, { useEffect, useRef, useState } from 'react';
import {
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
  TouchableOpacity,
  View,
} from 'react-native';
import BackgroundComponent from '../components/BackgroundComponent';
import Container from '../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomTextInput from '../components/CustomTextInput';
import CustomButton from '../components/CustomButton';
import { Formik } from 'formik';
import MyKeyboardAvoidingView from '../components/MyKeyboardAvoidingView';
import { signUpValidationSchema } from '../utills/validationSchemas';
import { useCustomNavigation } from '../components/useCustomNavigation';
import { SignupPhone, useRegister } from '../request/useRegister';
import { SCREENS } from '../components/screen-enums';
import { Picker } from '@react-native-picker/picker';
import PhoneInput from 'react-native-phone-number-input';
import Toast from 'react-native-toast-message';
import { useThemeContext } from '../context/ThemeContext';
import BaseText from '../components/BaseText';

const SignUpScreen: React.FC = () => {
  const navigation = useCustomNavigation();

  const { theme, toggleTheme, currentThemeApplied, setTheme } = useThemeContext();


  const { signupphoneNumber } = SignupPhone();

  const [selectedValue, setSelectedValue] = useState('Male');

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
  const handlePhoneNumberVerification = async (values: {
    [x: string]: string;
    name: any;
    phoneNumber: any;
    password: any;
    confirmPassword: any;
    refercode: any
  }) => {
    const data1 = values;
    console.log('data1 before going to otp screen ======>>>>>', data1);
    
    data1.selectedValue = selectedValue;
    signupphoneNumber.mutate(values.phoneNumber, {
      onSuccess: data => {
        const jsonObject = JSON.parse(data);
        console.log('jsonObject in onsuccess ======>>>>>', jsonObject);
        
        if (jsonObject.Success) {
          navigation.navigate(SCREENS.Otp, {
            phoneNumber: values.phoneNumber,
            singupCheck: true,
            SingUpValues: data1,
          });
        } else {
          Toast.show({
            type: 'error',
            text1: jsonObject.Message,
          });
        }
      },
    });
  };

  return (
    <BackgroundComponent
      headerShow={false}
      GoBacktitle=""
      contentStyles={styles.customContent}>
      <MyKeyboardAvoidingView>
        <Container style={{ paddingVertical: hp('5') }}>

          <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.titleStyle} text='Sign Up' />

          <Formik
            validate={() => {
              const errors: any = {};
              const phoneError = validatePhoneNumber();
              if (phoneError) {
                errors.phoneNumber = phoneError;
              }
              return errors;
            }}
            initialValues={{
              name: '',
              phoneNumber: '',
              password: '',
              confirmPassword: '',
              refercode: "",
            }}
            validationSchema={signUpValidationSchema}
            onSubmit={(values, { setSubmitting }) => {
              values.phoneNumber = phoneNumber;
              handlePhoneNumberVerification(values);
              setSubmitting(false);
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

                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text='Username' />
                <CustomTextInput
                  placeholder="Enter your name"
                  onChangeText={handleChange('name')}
                  onBlur={handleBlur('name')}
                  value={values.name}
                />
                {touched.name && errors.name && (
                  <Text style={styles.errorText}>{errors.name}</Text>
                )}

                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={[styles.labelStyle]} text='Gender' />

                <View style={{
                  backgroundColor: '#fff',
                  borderRadius: wp('2'),
                  borderWidth: wp('0.1'),
                  borderColor: '#00000091',
                  justifyContent: "center",
                  alignItems: "center",
                  height: hp('6.5%'),
                }}>
                  <View style={styles.customPicker}>
                    <Picker
                      style={{
                        width: '100%',
                        color: '#000',
                      }}
                      dropdownIconColor={'#fff'}
                      selectedValue={selectedValue}
                      onValueChange={(itemValue) => setSelectedValue(itemValue)}
                    >
                      <Picker.Item label="Male" value="Male" />
                      <Picker.Item label="Female" value="Female" />
                    </Picker>
                  </View>
                </View>
                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text='Phone Number' />

                <PhoneInput
                  placeholder="Phone-number"
                  ref={phoneInput}
                  defaultValue={phoneNumber}
                  defaultCountry={'IN'}
                  containerStyle={styles.phoneNumberView}
                  textContainerStyle={{
                    paddingVertical: 0,
                    backgroundColor: 'none',
                  }}
                  phoneInputContainer={true}
                  textInputProps={{
                    placeholderTextColor: '#000',
                    maxLength: 15,
                  }}
                  onChangeFormattedText={text => {
                    setPhoneNumber(text);
                  }}
                />
                {touched.phoneNumber && errors.phoneNumber && (
                  <Text style={styles.errorText}>{errors.phoneNumber}</Text>
                )}
                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text='Password' />

                <CustomTextInput
                  placeholder="Password"
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  value={values.password}
                  secureTextEntry={true}
                  maxLength={12}
                />

                {touched.password && errors.password && (
                  <Text style={styles.errorText}>{errors.password}</Text>
                )}
                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text='Confirm Password' />

                <CustomTextInput
                  placeholder="Confirm Password"
                  onChangeText={handleChange('confirmPassword')}
                  onBlur={handleBlur('confirmPassword')}
                  value={values.confirmPassword}
                  secureTextEntry={true}
                  maxLength={12}
                />
                {touched.confirmPassword && errors.confirmPassword && (
                  <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                )}
                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text='Refer Code' />

                <CustomTextInput
                  placeholder="Enter Referral Code"
                  onChangeText={handleChange('refercode')}
                  onBlur={handleBlur('refercode')}
                  value={values.refercode}
                  secureTextEntry={false}
                  maxLength={10}
                />
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    navigation.navigate('Login');
                  }}>


                  <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.paragraphStyle} text='Already a member? Login' />

                </TouchableOpacity>
                <CustomButton
                  colors={['#E08C3F', '#D82F8A']}
                  onPress={handleSubmit}
                  title={
                    signupphoneNumber.isPending ? (
                      <ActivityIndicator size="large" color="#fff" />
                    ) : (
                      'Sign up'
                    )
                  }
                  disabled={signupphoneNumber.isPending}
                />
              </>
            )}
          </Formik>
        </Container>
      </MyKeyboardAvoidingView>
    </BackgroundComponent >
  );
};

const styles = StyleSheet.create({
  customContent: {
    justifyContent: 'flex-start',
  },
  titleStyle: {
    fontSize: hp('4%'),
    fontWeight: '500',
    paddingBottom: hp('1%'),
    textAlign: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: hp('2%'), // Adjust the font size as needed
    marginVertical: hp('0.4%'), // Adjust the margin bottom as needed
    left: wp('1'),
  },
  paragraphStyle: {
    fontSize: hp('2.5%'),
    textAlign: 'center',
    marginTop: hp('2'),
  },
  customPickerContainer: {
    backgroundColor: '#EBF3FF',
    borderRadius: wp('2'),
    paddingHorizontal: wp('4'),
  },
  customPickerLabel: {
    fontSize: 18,
    color: '#000',
  },
  customPicker: {
    width: '100%',
    marginVertical:1
  },
  customPickerError: {
    color: 'red',
    fontSize: hp('2%'),
    marginVertical: hp('0.4%'),
    left: wp('1'),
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

export default SignUpScreen;
