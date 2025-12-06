import React, { useState } from 'react';
import { Text, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import BackgroundComponent from '../components/BackgroundComponent';
import Container from '../components/Container';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import MyKeyboardAvoidingView from '../components/MyKeyboardAvoidingView';
import { OTPInput } from '../components/OTPInput';
import CustomButton from '../components/CustomButton';
import CustomTextInput from '../components/CustomTextInput';
import { createpasswordValidationSchema } from '../utills/validationSchemas';
import { Formik } from 'formik';
import { useCustomNavigation } from '../components/useCustomNavigation';
import { SCREENS } from '../components/screen-enums';
import { ChangePassword } from '../request/useRegister';
import Toast from 'react-native-toast-message';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../utills/navigation.types';
import { useThemeContext } from '../context/ThemeContext';
import BaseText from '../components/BaseText';

type CreatePasswordScreenRouteProp = RouteProp<RootStackParamList, 'CreatePassword'>;

interface CreatePasswordScreenProps {
  route: CreatePasswordScreenRouteProp;
}

const CreatePasswordScreen: React.FC<CreatePasswordScreenProps> = ({ route }) => {
  const navigation = useCustomNavigation();
  const { OTP, phoneNumber } = route.params;




  const { change_Password } = ChangePassword();


  async function handleChangePassword(values: { password: any; confirmPassword?: string; }) {
    change_Password.mutate({
      "phoneNumber": `${phoneNumber}`,
      "newPassword": values.password
    })
  }

  const { theme, toggleTheme, currentThemeApplied, setTheme } = useThemeContext();


  return (
    <BackgroundComponent headerShow={false} GoBacktitle="" contentStyles={styles.customContent}>
      <MyKeyboardAvoidingView>
        <Container style={{ paddingVertical: hp('25%') }}>

          <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={[styles.titleStyle, { paddingBottom: hp('3%') }]} text='Create Password' />

          <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={[styles.paragraphStyle, { paddingBottom: hp('3%') }]} text='Your password must contain at least 8 characters.' />

          <Formik
            initialValues={{ password: '', confirmPassword: '' }}
            validationSchema={createpasswordValidationSchema}
            onSubmit={(values) => {
              handleChangePassword(values)
            }}
          >
            {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
              <>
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
                  <Text style={styles.errorText}>{touched.password && errors.password}</Text>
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
                <CustomButton
                  colors={['#E08C3F', '#D82F8A']}
                  onPress={handleSubmit}
                  title={change_Password.isPending ? <ActivityIndicator size="large" color="#fff" /> : 'Submit'}
                  disabled={change_Password.isPending}
                />
              </>
            )}
          </Formik>
        </Container>
      </MyKeyboardAvoidingView>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    justifyContent: "flex-start",
  },
  titleStyle: {
    fontSize: hp('3.5%'),
    fontWeight: '500',

  },
  paragraphStyle: {
    fontSize: hp('3%'),
    marginBottom: hp("4")
  },
  labelStyle: {
    fontSize: hp('2.5%'),
    fontWeight: '500',
    marginBottom: hp('1'),
    marginTop: hp('1'),
  },
  errorText: {
    color: 'red',
    fontSize: hp('2%'),
    marginVertical: hp('0.4%'),
    left: wp("1")
  },
});
export default CreatePasswordScreen;
