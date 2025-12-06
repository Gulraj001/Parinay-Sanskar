import React, { useCallback, useState } from 'react';
import {
  Text,
  StyleSheet,
  ActivityIndicator,
  BackHandler,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Container from '../../../components/Container';
import CustomTextInput from '../../../components/CustomTextInput';
import { Formik } from 'formik';
import { passwordValidationSchema } from '../../../utills/validationSchemas';
import CustomButton from '../../../components/CustomButton';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import { UpdatePassword } from '../../../request/useRegister';
import Toast from 'react-native-toast-message';
import { useFocusEffect } from '@react-navigation/native';
import BaseText from '../../../components/BaseText';
import { AsyncStorageService } from '../../../utills/asyncstorage';
import RNRestart from 'react-native-restart';
import { useThemeContext } from '../../../context/ThemeContext';

interface ChangePasswordScreen {
  navigation: any; // Adjust type according to navigation prop type
}

const ChangePasswordScreen: React.FC<ChangePasswordScreen> = ({ navigation }) => {
  const { updatePassword } = UpdatePassword();
  const [formSubmitted, setFormSubmitted] = useState(false);


  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        navigation.navigate('SettingsScreen');
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', handleBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
      };
    }, [navigation]),
  );

  const { theme, currentThemeApplied } = useThemeContext()

  return (
    <BackgroundComponent
      GoBacktitle="Change Password"
      headerShow={false}
      onPressBack={() => {
        navigation.navigate('SettingsScreen');
      }}
      contentStyles={styles.customContent}>
      <MyKeyboardAvoidingView>
        <Container style={{ paddingVertical: hp('10%') }}>
          <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} text='Change Password' style={styles.titleStyle} />
          <Formik
            initialValues={{
              oldpassword: '',
              password: '',
              confirmPassword: '',
            }}
            validationSchema={passwordValidationSchema}
            onSubmit={(values, { setSubmitting, setTouched }) => {
              setFormSubmitted(true);
              updatePassword.mutate(
                {
                  oldPassword: values.oldpassword,
                  newPassword: values.password,
                },
                {
                  onSuccess: data => {
                    if (data == "Please check your old password and try again.") {
                      Toast.show({
                        type: 'success',
                        text1: `${data}`,
                      });
                    } else {
                      Toast.show({
                        type: 'success',
                        text1: `${data}`,
                      });
                      AsyncStorageService.clearUser();
                      setTimeout(() => {
                        RNRestart.restart();
                      }, 1000);
                    }
                  },
                  onSettled: () => {
                    setSubmitting(false);
                    setTouched({});
                  },
                },
              );
            }}>
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
              isSubmitting,
              submitCount,
            }) => (
              <>
                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} text='Old Password' style={styles.labelStyle} />

                <CustomTextInput
                  placeholder="Old Password"
                  onChangeText={handleChange('oldpassword')}
                  onBlur={handleBlur('oldpassword')}
                  value={values.oldpassword}
                  secureTextEntry={true}
                  maxLength={12}
                />
                {(touched.oldpassword || formSubmitted) && errors.oldpassword && (
                  <Text style={styles.errorText}>{errors.oldpassword}</Text>
                )}
                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} text='Password' style={styles.labelStyle} />

                <CustomTextInput
                  placeholder="Password"
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  value={values.password}
                  secureTextEntry={true}
                  maxLength={12}
                />
                {(touched.password || formSubmitted) && errors.password && (
                  <Text style={styles.errorText}>{errors.password}</Text>
                )}
                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} text='Confirm Password' style={styles.labelStyle} />
                <CustomTextInput
                  placeholder="Confirm Password"
                  onChangeText={handleChange('confirmPassword')}
                  onBlur={handleBlur('confirmPassword')}
                  value={values.confirmPassword}
                  secureTextEntry={true}
                  maxLength={12}
                />
                {(touched.confirmPassword || formSubmitted) && errors.confirmPassword && (
                  <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                )}
                <CustomButton
                  colors={['#E08C3F', '#D82F8A']}
                  onPress={() => {
                    setFormSubmitted(true);
                    handleSubmit();
                  }}
                  title={
                    isSubmitting ? (
                      <ActivityIndicator size="large" color="#fff" />
                    ) : (
                      'Submit'
                    )
                  }
                  disabled={isSubmitting}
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
  },
  titleStyle: {
    fontSize: hp('4%'),
    fontWeight: '500',
    paddingBottom: hp('3%'),
    textAlign: 'left',
  },
  errorText: {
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
});

export default ChangePasswordScreen;
