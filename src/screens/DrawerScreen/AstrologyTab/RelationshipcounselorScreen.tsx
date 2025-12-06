import React, { useCallback, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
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
import CustomTextInput from '../../../components/CustomTextInput';
import CustomButton from '../../../components/CustomButton';
import { Picker } from '@react-native-picker/picker';
import { userrelationshipCounslor } from '../../../request/astroServiceApi';
import { useUserDataFetch } from '../../../request/useRegister';
import { useFocusEffect } from '@react-navigation/native';
import BaseText from '../../../components/BaseText';
import Toast from 'react-native-toast-message';
import { relationshipcounselorSchema } from '../../../utills/validationSchemas';
import { useThemeContext } from '../../../context/ThemeContext';

interface RelationshipcounselorScreenProps {
    navigation: any;
}

const RelationshipcounselorScreen: React.FC<RelationshipcounselorScreenProps> = ({ navigation }) => {
    const [selectedsuitable, setSelectedsuitable] = useState('');
    const [selectedmainconcerns, setSelectedmainconcerns] = useState('');
    const { data: userInformation } = useUserDataFetch();


    const { user_relationshipCounslor } = userrelationshipCounslor();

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

    const { theme, toggleTheme, currentThemeApplied, setTheme } = useThemeContext();


    return (
        <BackgroundComponent
            IconName=""
            GoBacktitle="Relationship Counsellor"
            headerShow={false}
            onPressBack={() => {
                navigation.goBack();
                navigation.openDrawer();
            }}
            contentStyles={styles.customContent}>
            <Container style={{ paddingVertical: hp('5%'), marginBottom: hp('10') }}>
                <Formik
                    initialValues={{
                        email: '',
                        contactNumber: '',
                    }}
                    validationSchema={relationshipcounselorSchema}
                    onSubmit={(values, { resetForm }) => {
                        const currentDate = new Date();
                        const formattedDate = currentDate.toISOString().split('T')[0];
                        user_relationshipCounslor.mutate(
                            {
                                userId: userInformation?.userId,
                                "email": values.email,
                                "username": userInformation?.username,
                                "date": `${formattedDate}`,
                                "phoneNumber": values.contactNumber,
                                "suitableTimeForCall": `${selectedsuitable}`,
                                "concerns": `${selectedmainconcerns}`
                            },

                            {
                                onSuccess: data => {
                                    Toast.show({
                                        type: 'success',
                                        text1: `${data}`,
                                    });
                                    setSelectedmainconcerns("");
                                    setSelectedsuitable("");
                                    navigation.navigate('Home', {
                                        screen: 'HomeScreen',
                                    });
                                    resetForm();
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
                            <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Email"} />
                            <CustomTextInput
                                placeholder="Email"
                                onChangeText={handleChange('email')}
                                onBlur={handleBlur('email')}
                                value={values.email}
                                keyboardType="email-address"
                            />
                            {touched.email && errors.email && (
                                <Text style={styles.errorText}>{errors.email}</Text>
                            )}
                            <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Contact Number"} />
                            <CustomTextInput
                                placeholder="Contact Number"
                                onChangeText={handleChange('contactNumber')}
                                onBlur={handleBlur('contactNumber')}
                                value={values.contactNumber}
                                keyboardType="numeric"
                                maxLength={10}
                            />
                            {touched.contactNumber && errors.contactNumber && (
                                <Text style={styles.errorText}>{errors.contactNumber}</Text>
                            )}
                            <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Suitable Time to call you "} />
                            <View style={[styles.customPickerContainer]}>
                                <View style={styles.customPicker}>
                                    <Picker
                                        style={{
                                            width: '100%',
                                            color: selectedsuitable ? '#000' : '#000',
                                        }}
                                        selectedValue={selectedsuitable}
                                        onValueChange={(itemValue) =>
                                            setSelectedsuitable(itemValue)
                                        }>
                                        <Picker.Item
                                            label="-- Select --"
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
                            <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Main Concerns"} />

                            <View style={[styles.customPickerContainer]}>
                                <View style={styles.customPicker}>
                                    <Picker
                                        style={{
                                            width: '100%',
                                            color: selectedmainconcerns ? '#000' : '#000',
                                        }}
                                        selectedValue={selectedmainconcerns}
                                        onValueChange={(itemValue, itemIndex) =>
                                            setSelectedmainconcerns(itemValue)
                                        }>
                                        <Picker.Item
                                            label="-- Select --"
                                            value=""
                                            enabled
                                        />
                                        <Picker.Item label="Communication Issues" value="Communication Issues" />
                                        <Picker.Item label="Trust Issues" value="Compatibility Concerns" />
                                        <Picker.Item label="Emotional Support" value="Emotional Support" />
                                        <Picker.Item label="Family or Cultural Conflicts" value="Family or Cultural Conflicts" />
                                        <Picker.Item label="Other (Please specify)" value="Other (Please specify)" />
                                    </Picker>
                                </View>
                            </View>
                            <Text style={styles.errorText}></Text>
                            <CustomButton
                                colors={['#E08C3F', '#D82F8A']}
                                onPress={handleSubmit}
                                title={
                                    user_relationshipCounslor.isPending ? (
                                        <ActivityIndicator size="large" color="#fff" />
                                    ) : (
                                        'Submit'
                                    )
                                }
                                disabled={
                                    user_relationshipCounslor.isPending ||
                                    !selectedsuitable ||
                                    !selectedmainconcerns
                                }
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
        marginBottom: hp('10%'),
        paddingTop: hp('3%'),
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
        elevation: 5,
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
    labelStyle: {
        fontSize: hp('2%'),
        fontWeight: '500',
        marginBottom: hp('1'),
        marginTop: hp('2'),

    },
});

export default RelationshipcounselorScreen;
