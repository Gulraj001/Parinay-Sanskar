import React, { useCallback, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    BackHandler,
    Platform,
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
    weddingPlannerSchema,
} from '../../../utills/validationSchemas';
import CustomTextInput from '../../../components/CustomTextInput';
import CustomButton from '../../../components/CustomButton';
import { Picker } from '@react-native-picker/picker';
import { userastroService, userweddingPlanner } from '../../../request/astroServiceApi';
import { useUserDataFetch } from '../../../request/useRegister';
import Toast from 'react-native-toast-message';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';
import BirthdayPicker from '../../../components/BirthdayPicker';
import BaseText from '../../../components/BaseText';
import { useThemeContext } from '../../../context/ThemeContext';

interface WeddingplannerScreenProps {
    navigation: any; // Adjust type according to navigation prop type
}

const WeddingplannerScreen: React.FC<WeddingplannerScreenProps> = ({ navigation }) => {
    const [selectedsuitable, setSelectedsuitable] = useState('');
    const [selectedVenueType, setSelectedVenueType] = useState('');

    const [selectedpreferredlanguage, setselectedpreferredlanguage] = useState('');


    const [selectedbudget, setSelectedbudget] = useState('');
    const { data: userInformation } = useUserDataFetch();


    const [selectedpreferredwedding, setSelectedpreferredwedding] = useState('');


    const { user_weddingPlanner } = userweddingPlanner();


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

    // Start of state declarations
    const [selectedweddingDate, setSelectedweddingDate] = useState<Date | null>(null);

    const handleConfirmweddingDate = (date: Date) => {
        setSelectedweddingDate(date);
    };

    const { theme,currentThemeApplied } = useThemeContext()




    return (
        <BackgroundComponent
            IconName=""
            GoBacktitle="Wedding Planner Service"
            headerShow={false}
            onPressBack={() => {
                navigation.goBack();
                navigation.openDrawer();
            }}
            contentStyles={styles.customContent}>
            <MyKeyboardAvoidingView>
                <Container style={{ paddingVertical: hp('5%'), marginBottom: hp('10') }}>
                    <Formik
                        validationSchema={weddingPlannerSchema}

                        initialValues={{
                            fullName: "",
                            phoneNumber: "",
                            Location: "",
                            numberOfGuests: "",
                        }}
                        onSubmit={(values, { resetForm }) => {
                            const currentDate = new Date();
                            const formattedDate = currentDate.toISOString().split('T')[0];
                            user_weddingPlanner.mutate(
                                {
                                    "userId": userInformation?.userId,
                                    "name": values?.fullName,
                                    "phoneNumber": values?.phoneNumber,
                                    "cityLocation": values?.Location,
                                    "weddingDate": `${selectedweddingDate}`,
                                    "numberOfGuests": Number(values.numberOfGuests),
                                    "suitableTimeForCall": selectedsuitable,
                                    "date": `${formattedDate}`,
                                    "preferredWeddingTheme": `${selectedpreferredwedding}`,
                                    "venueType": selectedVenueType,
                                    "budgetRange": selectedbudget,
                                    "preferredLanguage": selectedpreferredlanguage
                                },
                                {
                                    onSuccess: data => {
                                        Toast.show({
                                            type: 'success',
                                            text1: `${data}`,
                                        });
                                        setSelectedweddingDate(null)
                                        setSelectedsuitable("");
                                        setSelectedpreferredwedding("");
                                        setSelectedVenueType("");
                                        setSelectedbudget("");
                                        setselectedpreferredlanguage("");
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
                                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Full Name"} />
                                <CustomTextInput
                                    placeholder="Full Name"
                                    onChangeText={handleChange('fullName')}
                                    onBlur={handleBlur('fullName')}
                                    value={values.fullName}
                                />
                                {touched.fullName && errors.fullName && (
                                    <Text style={styles.errorText}>{errors.fullName}</Text>
                                )}
                                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Phone Number"} />

                                <CustomTextInput
                                    placeholder="Phone Number"
                                    onChangeText={handleChange('phoneNumber')}
                                    onBlur={handleBlur('phoneNumber')}
                                    value={values.phoneNumber}
                                    maxLength={10}
                                    keyboardType="numeric"
                                />
                                {touched.phoneNumber && errors.phoneNumber && (
                                    <Text style={styles.errorText}>{errors.phoneNumber}</Text>
                                )}
                                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Location"} />

                                <CustomTextInput
                                    placeholder="Location"
                                    onChangeText={handleChange('Location')}
                                    onBlur={handleBlur('Location')}
                                    value={values.Location}
                                    maxLength={10}
                                />
                                {touched.Location && errors.Location && (
                                    <Text style={styles.errorText}>{errors.Location}</Text>
                                )}

                                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Number of Guests"} />
                                <CustomTextInput
                                    placeholder="Enter the number of guests"
                                    onChangeText={handleChange('numberOfGuests')}
                                    onBlur={handleBlur('numberOfGuests')}
                                    value={values.numberOfGuests}
                                    maxLength={3}
                                />
                                {touched.numberOfGuests && errors.numberOfGuests && (
                                    <Text style={styles.errorText}>{errors.numberOfGuests}</Text>
                                )}
                                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Wedding Date (if decided)"} />

                                <BirthdayPicker
                                    selectedPickerDate={selectedweddingDate}
                                    mode={'date'}
                                    style={{
                                        height: hp('7%'),
                                        width: wp('90%'),
                                        paddingHorizontal: wp('4%'),
                                        borderBottomWidth: wp('0.3%'),
                                        borderColor: '#00000091',
                                        borderRadius: 10,
                                        backgroundColor: '#fff',
                                        borderWidth: wp('0.1'), // 2.95px
                                        ...Platform.select({
                                            ios: {
                                                shadowColor: '#000',
                                                shadowOffset: { width: 0, height: 2 },
                                                shadowOpacity: 0.3,
                                                shadowRadius: 3,
                                            },
                                            android: {
                                            },
                                        }),
                                    }}
                                    selectedDate={selectedweddingDate}
                                    onDateChange={handleConfirmweddingDate}
                                    birthdaytext={
                                        `${selectedweddingDate == null ? "-- Select --" : moment(selectedweddingDate).format('YYYY-MM-DD')}`
                                    }
                                />
                                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Preferred Wedding Theme/Style"} />
                                <View style={[styles.customPickerContainer]}>
                                    <View style={styles.customPicker}>
                                        <Picker
                                            style={{
                                                width: '100%',
                                                color: selectedpreferredwedding ? '#000' : '#000',
                                            }}
                                            selectedValue={selectedpreferredwedding}
                                            onValueChange={(itemValue, itemIndex) =>
                                                setSelectedpreferredwedding(itemValue)
                                            }>
                                            <Picker.Item
                                                label="-- Select --"
                                                value=""
                                                enabled
                                            />
                                            <Picker.Item label="Traditional" value="Traditional" />
                                            <Picker.Item label="Modern" value="Modern" />
                                            <Picker.Item label="Destination" value="Destination" />
                                            <Picker.Item label="Other" value="Other" />
                                        </Picker>
                                    </View>
                                </View>
                                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Venue Type"} />

                                <View style={[styles.customPickerContainer]}>
                                    <View style={styles.customPicker}>
                                        <Picker

                                            style={{
                                                width: '100%',
                                                color: selectedVenueType ? '#000' : '#000',
                                            }}
                                            selectedValue={selectedVenueType}
                                            onValueChange={(itemValue, itemIndex) =>
                                                setSelectedVenueType(itemValue)
                                            }>
                                            <Picker.Item
                                                label="-- Select --"
                                                value=""
                                                enabled
                                            />
                                            <Picker.Item label="Banquet Hall" value="Banquet Hall" />
                                            <Picker.Item label="Outdoor" value="Outdoor" />
                                            <Picker.Item label="Hotel" value="Hotel" />
                                            <Picker.Item label="Destination Wedding" value="Destination Wedding" />
                                            <Picker.Item label="Other" value="Other" />
                                        </Picker>
                                    </View>
                                </View>

                                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Budget Range (in ₹)"} />

                                <View style={[styles.customPickerContainer]}>
                                    <View style={styles.customPicker}>
                                        <Picker

                                            style={{
                                                width: '100%',
                                                color: selectedbudget ? '#000' : '#000',
                                            }}
                                            selectedValue={selectedbudget}
                                            onValueChange={(itemValue, itemIndex) =>
                                                setSelectedbudget(itemValue)
                                            }>
                                            <Picker.Item
                                                label="-- Select --"
                                                value=""
                                                enabled
                                            />
                                            <Picker.Item label="Under 5 lakhs" value="Under 5 lakhs" />
                                            <Picker.Item label="5-10 lakhs" value="5-10 lakhs" />
                                            <Picker.Item label="10-20 lakhs" value="10-20 lakhs" />
                                            <Picker.Item label="20-50 lakhs" value="20-50 lakhs" />
                                            <Picker.Item label="50 lakhs and above" value="50 lakhs and above" />
                                        </Picker>
                                    </View>
                                </View>

                                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Best Time to Contact"} />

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



                                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.labelStyle} text={"Preferred Language for Communication"} />

                                <View style={[styles.customPickerContainer]}>
                                    <View style={styles.customPicker}>
                                        <Picker

                                            style={{
                                                width: '100%',
                                                color: selectedpreferredlanguage ? '#000' : '#000',
                                            }}
                                            selectedValue={selectedpreferredlanguage}
                                            onValueChange={(itemValue, itemIndex) =>
                                                setselectedpreferredlanguage(itemValue)
                                            }>
                                            <Picker.Item
                                                label="-- Select --"
                                                value=""
                                                enabled
                                            />
                                            <Picker.Item label="Hindi" value="Hindi" />
                                            <Picker.Item label="English" value="English" />
                                        </Picker>
                                    </View>
                                </View>
                                <View style={{ marginTop: hp("2") }}>
                                    <CustomButton
                                        colors={['#E08C3F', '#D82F8A']}
                                        onPress={handleSubmit}
                                        title={
                                            user_weddingPlanner.isPending ? (
                                                <ActivityIndicator size="large" color="#fff" />
                                            ) : (
                                                'Submit'
                                            )
                                        }
                                        disabled={
                                            user_weddingPlanner.isPending ||
                                            !selectedsuitable ||
                                            !selectedVenueType ||
                                            !selectedpreferredlanguage ||
                                            !selectedbudget ||
                                            !selectedweddingDate
                                        }
                                    />
                                </View>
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
        // paddingTop:10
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
        height: hp('7'),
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
        marginTop: hp('2')

    },
});

export default WeddingplannerScreen;
