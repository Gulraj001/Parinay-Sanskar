import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  BackHandler,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import { Formik } from 'formik';
import {
  AstrologyValidationSchema,
  loginValidationSchema,
} from '../../../utills/validationSchemas';
import CustomTextInput from '../../../components/CustomTextInput';
import CustomButton from '../../../components/CustomButton';
import { Box, CheckIcon, Select } from 'native-base';
import { Picker } from '@react-native-picker/picker';
import { userastroService } from '../../../request/astroServiceApi';
import { useUserDataFetch } from '../../../request/useRegister';
import Toast from 'react-native-toast-message';
import { useFocusEffect } from '@react-navigation/native';

interface AstrologyScreenProps {
  navigation: any; // Adjust type according to navigation prop type
}

const AstrologyScreen: React.FC<AstrologyScreenProps> = ({ navigation }) => {
  const [selectedValue, setSelectedValue] = useState('');
  const { user_astroService } = userastroService();
  const { data: userInformation } = useUserDataFetch();

  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        navigation.navigate('Home', {
          screen: 'HomeScreen',
        });
        navigation.openDrawer();
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', handleBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
      };
    }, [navigation]),
  );
  return (
    <BackgroundComponent
      IconName=""
      GoBacktitle="Astro Service"
      headerShow={false}
      onPressBack={() => {
        navigation.goBack();
        navigation.openDrawer();
      }}
      contentStyles={styles.customContent}>
      <>
        <Container style={{ marginBottom: hp('4%'), marginTop: hp("1") }}>
          <Formik
            initialValues={{
              email: '',
              contactNumber: '',
              details: '',
            }}
            validationSchema={AstrologyValidationSchema}
            onSubmit={(values, { resetForm }) => {

              console.log({
                userId: userInformation?.userId,
                phoneNumber: values.contactNumber,
                suitableTimeForCall: `${selectedValue}`,
                content: values.details,
              },);
              user_astroService.mutate(
                {
                  userId: userInformation?.userId,
                  phoneNumber: values.contactNumber,
                  suitableTimeForCall: `${selectedValue}`,
                  content: values.details,
                },
                {
                  onSuccess: data => {
                    Toast.show({
                      type: 'success',
                      text1: `${data}`,
                    });
                    navigation.navigate('Home', {
                      screen: 'HomeScreen',
                    });
                    resetForm();
                    setSelectedValue('');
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
            }) => (
              <>
                <CustomTextInput
                  placeholder="Email"
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  value={values.email}
                  keyboardType="email-address"
                />
                <Text style={styles.errorText}>
                  {touched.email && errors.email}
                </Text>
                <CustomTextInput
                  placeholder="Contact Number"
                  onChangeText={handleChange('contactNumber')}
                  onBlur={handleBlur('contactNumber')}
                  value={values.contactNumber}
                  keyboardType="numeric"
                  maxLength={10}
                />
                <Text style={styles.errorText}>
                  {touched.contactNumber && errors.contactNumber}
                </Text>
                <View style={[styles.customPickerContainer]}>
                  <View style={styles.customPicker}>
                    <Picker
                      style={{
                        width: '100%',
                        color: selectedValue ? '#000' : '#000',
                      }}
                      selectedValue={selectedValue}
                      onValueChange={(itemValue, itemIndex) =>
                        setSelectedValue(itemValue)
                      }>
                      <Picker.Item
                        label="Suitable Time to call you "
                        value=""
                        enabled
                      />
                      <Picker.Item label="10 am -11 am" value="10 am -11 am" />
                      <Picker.Item label="11 am -12 pm" value="11 am -12 pm" />
                      <Picker.Item label="12 am -1 pm" value="12 am -1 pm" />
                      <Picker.Item label="1 am -2 pm" value="1 am -2 pm" />
                      <Picker.Item label="2 am -3 pm" value="2 am -3 pm" />
                      <Picker.Item label="3 am -4 pm" value="3 am -4 pm" />
                      <Picker.Item label="4 am -5 pm" value="4 am -5 pm" />
                    </Picker>
                  </View>
                </View>
                <Text style={styles.errorText}></Text>
                <CustomTextInput
                  style={{
                    height: hp(20),
                    textAlignVertical: 'top',
                    color: '#000',
                  }}
                  placeholder="How can we help you today? "
                  onChangeText={handleChange('details')}
                  onBlur={handleBlur('details')}
                  value={values.details}
                  multiline={true}
                />
                <Text style={styles.errorText}>
                  {touched.details && errors.details}
                </Text>
                <CustomButton
                  colors={['#E08C3F', '#D82F8A']}
                  onPress={handleSubmit}
                  title={
                    user_astroService.isPending ? (
                      <ActivityIndicator size="large" color="#fff" />
                    ) : (
                      'Submit'
                    )
                  }
                  disabled={user_astroService.isPending}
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
    paddingTop: hp('5%'),
  },
  titleStyle: {
    fontSize: hp('3%'),
    fontWeight: '500',
    color: '#ffff', // Example color
    paddingBottom: hp('4%'),
  },
  tabtitleStyle: {
    fontSize: hp('2.5%'),
    color: '#ffff', // Example color
  },
  errorText: {
    color: 'red',
    fontSize: hp('2%'), // Adjust the font size as needed
    marginVertical: hp('0.4%'), // Adjust the margin bottom as needed
    left: wp('1'),
  },
  paragraphStyle: {
    fontSize: hp('2.5%'),
    color: '#fff',
    textAlign: 'right',
  },
  customPickerContainer: {
    backgroundColor: '#fff',
    borderRadius: wp('2'),
    paddingHorizontal: wp('4'),
    borderWidth: wp('0.1%'), // 2.95px
    borderColor: '#00000091',
  },
  customPickerLabel: {
    fontSize: 18,
    color: '#000',
  },
  customPicker: {
    width: '100%',
  },
  customPickerError: {
    color: 'red',
    fontSize: hp('2%'),
    marginVertical: hp('0.4%'),
    left: wp('1'),
  },
});

export default AstrologyScreen;
