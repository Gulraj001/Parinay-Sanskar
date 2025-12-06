import AnimatedTabs from '../../../components/AnimatedTabs';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  Platform,
  BackHandler,
  ScrollView,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {ImageUtils} from '../../../utills/ImageUtils';
import CustomTextInput from '../../../components/CustomTextInput';
import BirthdayPicker from '../../../components/BirthdayPicker';
import CustomButton from '../../../components/CustomButton';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import moment from 'moment';
import * as DropdownValues from './DropdownValues';
import CustomPicker from '../../../components/CustomPicker';
import {UserUpdate, useUserDataFetch} from '../../../request/useRegister';
import Toast from 'react-native-toast-message';
import {useQueryClient} from '@tanstack/react-query';
import CircularProgress from 'react-native-circular-progress-indicator';
import EditIcon from 'react-native-vector-icons/MaterialIcons';
import CustomModal from '../../../components/CustomModal';
import MultipleSelectCheckbox from '../../../components/MultipleSelectCheckbox';
import globalStyles from '../../../utills/globalStyles';
import {useFocusEffect} from '@react-navigation/native';
import MultipleSelectCheckbox1 from '../../../components/MultipleSelectCheckbox1';
import Countries_States_Cities from '../../../helpers/countries_states_cities.json';
import BaseText from '../../../components/BaseText';
import {useThemeContext} from '../../../context/ThemeContext';
import CircularProgressIndicator from '../../../components/CircularProgressIndicator';
import {getSelectedReligionsCastes} from '../../../utills/religionsData';

const ProfileEditScreen: React.FC = ({navigation}) => {
  const {user_Update} = UserUpdate();
  const queryClient = useQueryClient();
  const {data: userData, isLoading, refetch} = useUserDataFetch();
  const base64ProfileImage = `${userData?.profilePhoto}`;
  // Start of state declarations
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const dobDate = moment(selectedDate).format('YYYY-MM-DD');

  const [email, setEmail] = useState();
  const [instagram, setInstagram] = useState();
  const [gothra, setGothra] = useState('');

  const [age, setAge] = useState<string>();
  const handleConfirm = (date: Date) => {
    setSelectedDate(date);
    calculateAge(date);
  };
  const calculateAge = (birthday: Date) => {
    const today = new Date();
    const birthDate = new Date(birthday);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    setAge(`${age}`);
  };

  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        navigation.navigate('AboutMeScreen');
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', handleBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
      };
    }, [navigation]),
  );

  // End of calculateAge function
  const [selectedHeight, setSelectedHeight] = useState<string>();
  const [selectedProfilehandleBy, setSelectedProfilehandleBy] =
    useState<string>('');
  const [selectedReligion, setSelectedReligion] = useState<string>('');
  const [selectedMotherTongue, setSelectedMotherTongue] = useState<string>();
  const [selectedEthnicity, setSelectedEthnicity] = useState<string>();
  const [selectebirthplace, setbirthplace] = useState();

  const [selectedDateDot, setSelectedDateDot] = useState<Date | null>();

  const formattedDot = moment(selectedDateDot).format('hh:mm A');

  const [selectedManglik, setSelectedManglik] = useState<string>('');
  const [selectedResidential, setSelectedResidential] = useState<string>();

  const [selectedMaritalStatus, setSelectedMaritalStatus] =
    useState<string>('');

  const [selectedFamilyType, setSelectedFamilyType] = useState<string>('');
  const [selectedFamilySize, setSelectedFamilySize] = useState<string>();
  const [selectedSistersCount, setSelectedSistersCount] = useState<string>();
  const [selectedBrothersCount, setSelectedBrothersCount] = useState<string>();

  const [selectedSubcaste, setSelectedSubcaste] = useState<string>('');
  const [selectedCaste, setSelectedCaste] = useState<string>('');
  const [selectedcasteNoBar, setSelectedcasteNoBar] = useState<string>('');
  const [selectedkids, setSelectedkids] = useState<string>('');
  const [selectedAdoptKids, setSelectedAdoptKids] = useState<string>('');
  const [selectedHaveChildren, setSelectedHaveChildren] = useState<string>('');

  const [selectedfamilybasedout, setSelectedfamilybasedout] = useState<any>([]);

  const familyBasedOutInputValue = selectedfamilybasedout
    ?.slice(0, 1)
    ?.map((item: {label: any}) => item?.label)
    ?.join(',');

  // Subcaste start

  const filterBrahminData = () => {
    const brahminData =
      DropdownValues.casteAndSubCaste[selectedCaste || userData?.casteGroup];
    return brahminData || [];
  };
  const filteredSubCaste = filterBrahminData();

  const [selectedEducation, setSelectedEducation] = useState<string>('');
  const [selectedDegree, setSelectedDegree] = useState<any>([]);

  const getDegreesByEducation = (educationLevel: string): string[] => {
    return DropdownValues.degreeList[educationLevel] || [];
  };

  const selecteddegreesList = getDegreesByEducation(selectedEducation);

  // Usage example:
  const [selectedOccupation, setSelectedOccupation] = useState<any>([]);
  const [selectedEmployedIn, setSelectedEmployedIn] = useState<string>('');
  const [selectednoworking, setSelectednoWorking] = useState<string>('');

  const [selectedorgnization, setSelectedorgnization] = useState<string>('');
  const [selectedfiledbusiness, setselectedfiledbusiness] =
    useState<string>('');

  const [selectedgovernmentDepartments, setgovernmentDepartments] =
    useState<string>('');

  const [selectedMinincome, setselectedMinincome] = useState<string>();
  const [selectedSettleInAbroad, setSelectedSettleInAbroad] =
    useState<string>();
  const [selectedTransferLocation, setSelectedTransferLocation] = useState<any>(
    [],
  );

  const occupationInputValue = selectedOccupation?.slice(0, 1);
  const degreeInputValue = selectedDegree?.slice(0, 1)?.join?.(', ');
  const [selectedfpreferred, setSelectedfpreferred] = useState<any>([]);

  const preferredInputValue = selectedfpreferred
    ?.slice(0, 1)
    ?.map((item: {label: any}) => item?.label)
    ?.join(',');

  const transferLocationInputValue = selectedTransferLocation
    ?.slice(0, 1)
    ?.map((item: {label: any}) => item?.label)
    ?.join(',');

  const [selectedSmoke, setSelectedSmoke] = useState<string>('');
  const [selectedDrink, setSelectedDrink] = useState<string>();
  const [selectedDiet, setSelectedDiet] = useState<string>('');
  const [selectedDressingSense, setSelectedDressingSense] = useState<any>([]);

  const [selectedHobbies, setSelectedHobbies] = useState<any>([]);

  const [selectedFaceCut, setSelectedFaceCut] = useState<string>();
  const [selectedBodyType, setSelectedBodyType] = useState<string>();
  const [selectedExpectedPeriodMarriage, setSelectedExpectedPeriodMarriage] =
    useState<string>('');

  const [selectedHealthIssues, setSelectedHealthIssues] = useState<string>();
  const [eyesightRequirement, setEyesightRequirement] = useState<string>();

  const dressingSenseInputValue = selectedDressingSense;

  const hobbiesInputValue = selectedHobbies;

  const [selectedCountry, setSelectedCountry] = useState<any>([]);
  const countryInputValue = selectedCountry
    ?.slice(0, 1)
    ?.map((item: {label: any}) => item?.label)
    ?.join?.(',');

  const [selectedState, setSelectedState] = useState([]);

  const stateInputValue = selectedState
    ?.slice(0, 1)
    ?.map((item: {label: any}) => item?.label)
    ?.join?.(',');

  const [selectedCity, setSelectedCity] = useState([]);

  const cityInputValue = selectedCity
    ?.slice(0, 1)
    ?.map((item: {label: any}) => item?.label)
    ?.join?.(',');

  const getAllCitiesForCountries = (countries: string[]): string[] => {
    const citiesResult: string[] = [];

    // Filter through the specified countries
    Countries_States_Cities.forEach(
      (country: {name: string; states: any[]}) => {
        if (countries.includes(country.name)) {
          // Collect cities from states for the matched country
          country.states.forEach((state: {cities: string[]}) => {
            citiesResult.push(...state.cities);
          });
        }
      },
    );

    return citiesResult;
  };

  const citiesList = getAllCitiesForCountries([userData?.country]);

  const country_State = Countries_States_Cities?.find(
    (c: {name: string}) => c.name === countryInputValue,
  );

  const country_City = country_State?.states?.find(
    (c: {name: string}) => c.name === stateInputValue,
  );

  const [inputType, setinputType] = useState('');
  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleCancel = () => {
    toggleModal();
  };

  const handleOk = () => {
    toggleModal();
  };

  const renderMultipleSelectCheckbox = () => {
    switch (inputType) {
      case 'country':
        return (
          <MultipleSelectCheckbox1
            searchInput={true}
            singleSelect={true}
            options={Countries_States_Cities?.map((val: any) => ({
              value: val.name,
              label: val.name,
            }))}
            selectedItems={selectedCountry}
            onSelectedItemsChange={selectedItems => {
              setSelectedCountry(selectedItems);
            }}
          />
        );
      case 'state':
        return (
          <MultipleSelectCheckbox1
            searchInput={true}
            singleSelect={true}
            options={country_State?.states.map((val: any) => ({
              value: val.name,
              label: val.name,
            }))}
            selectedItems={selectedState}
            onSelectedItemsChange={(selectedItems: any) => {
              setSelectedState(selectedItems);
            }}
          />
        );

      case 'city':
        return (
          <MultipleSelectCheckbox1
            searchInput={true}
            singleSelect={true}
            options={country_City?.cities.map((val: any) => ({
              value: val.name,
              label: val.name,
            }))}
            selectedItems={selectedCity}
            onSelectedItemsChange={(selectedItems: any) => {
              setSelectedCity(selectedItems);
            }}
          />
        );
      case 'Family Based Out':
        return (
          <MultipleSelectCheckbox1
            searchInput={true}
            singleSelect={true}
            options={citiesList?.map((val: any) => ({
              value: val.name,
              label: val.name,
            }))}
            selectedItems={selectedfamilybasedout}
            onSelectedItemsChange={selectedItems => {
              setSelectedfamilybasedout(selectedItems);
            }}
            defaultSelectedItems={[userData?.familyBasedOut]}
          />
        );
      case 'Occupation':
        return (
          <>
            <MultipleSelectCheckbox
              defaultSelectedItems={userData?.occupation}
              singleSelect={true}
              options={DropdownValues.occupation.map(value => ({
                label: value,
                value: value,
              }))}
              selectedItems={selectedOccupation}
              onSelectedItemsChange={selectedItems => {
                setSelectedOccupation(selectedItems);
              }}
              headings={[
                'Administration',
                'Advertising, Media & Entertainment',
                'Agricultural',
                'Airline & Aviation',
                'Architecture',
                'Banking & Finance',
                'BPO & Customer Service',
                'Corporate Management Professionals',
                'Doctor',
                'Education & Training',
                'Engineering',
                'Hospitality',
                'Law Enforcement',
                'Legal',
                'Merchant Navy',
                'Other Medical & Healthcare',
                'Others',
                'Science & Reserch',
                'Software & IT',
                'Social Media Infuencer',
              ]}
              lengths={[
                4, 4, 2, 3, 1, 5, 2, 17, 3, 6, 4, 1, 2, 1, 2, 3, 8, 5, 6, 3,
              ]}
            />
          </>
        );
      case 'Degree':
        return (
          <MultipleSelectCheckbox
            singleSelect={true}
            options={selecteddegreesList?.map((value: any) => ({
              label: value,
              value: value,
            }))}
            selectedItems={selectedDegree}
            onSelectedItemsChange={(selectedItems: any) => {
              setSelectedDegree(selectedItems);
            }}
            defaultSelectedItems={userData?.degree}
            // headings={[selectedEducation
            // ]}
            // lengths={[22, 5, 29, 30, 4, 36]}
          />
        );
      case 'Preferred City':
        return (
          <MultipleSelectCheckbox1
            searchInput={true}
            singleSelect={true}
            options={citiesList?.map((val: any) => ({
              value: val.name,
              label: val.name,
            }))}
            selectedItems={selectedfpreferred}
            onSelectedItemsChange={selectedItems => {
              setSelectedfpreferred(selectedItems);
            }}
            defaultSelectedItems={[userData?.preferredCity]}
          />
        );

      case 'Transfer Location':
        return (
          <MultipleSelectCheckbox1
            searchInput={true}
            singleSelect={true}
            options={citiesList?.map((val: any) => ({
              value: val.name,
              label: val.name,
            }))}
            selectedItems={selectedTransferLocation}
            onSelectedItemsChange={selectedItems => {
              setSelectedTransferLocation(selectedItems);
            }}
            defaultSelectedItems={[userData?.transferLocation]}
          />
        );

        case 'Dressing Sense':
          // Choose options based on gender
          const dressingOptions =
            userData?.gender === 'Male'
              ? DropdownValues.dressingSenseMale
              : DropdownValues.dressingSenseFemale;
        
          return (
            <MultipleSelectCheckbox
              options={dressingOptions.map(value => ({
                label: value,
                value: value,
              }))}
              selectedItems={selectedDressingSense}
              onSelectedItemsChange={selectedItems => {
                setSelectedDressingSense(selectedItems);
              }}
              defaultSelectedItems={userData?.dressingSense}
            />
          );
        

      case 'Hobbies':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.hobbiesList.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={selectedHobbies}
            onSelectedItemsChange={selectedItems => {
              setSelectedHobbies(selectedItems);
            }}
            defaultSelectedItems={userData?.hobbies}
          />
        );
      default:
        return null;
    }
  };

  const handleSubmit = () => {
    user_Update.mutate(
      {
        id: userData.id,
        userId: userData.userId,
        username: userData.username,
        religion: selectedReligion || userData.religion,
        motherTongue: selectedMotherTongue || userData.motherTongue,
        ethnicity: selectedEthnicity || userData.ethnicity,
        country: countryInputValue || userData?.country,
        city: cityInputValue || userData?.city,
        state: stateInputValue || userData?.state,
        diet: selectedDiet || userData.diet,
        education: selectedEducation || userData?.education,
        degree: `${degreeInputValue}` || userData?.degree,
        gender: userData?.gender,
        age: userData?.age,
        dob: dobDate == 'Invalid date' ? userData?.dob : dobDate,
        dot: formattedDot || userData?.dot,
        birthplace:
          selectebirthplace == undefined
            ? userData?.birthplace || ''
            : selectebirthplace,
        height: selectedHeight || userData?.height,
        incomeRange: selectedMinincome || userData.incomeRange,
        occupation: `${occupationInputValue}` || userData?.occupation,
        profilePhotoid: 123456789,
        employedIn:
          selectedEmployedIn == '' ? userData?.employedIn : selectedEmployedIn,
        orgnizationType:
          selectedorgnization == '' || selectedorgnization
            ? selectedorgnization
            : userData?.orgnizationType,
        departmentName:
          selectedgovernmentDepartments == '' || selectedgovernmentDepartments
            ? selectedgovernmentDepartments
            : userData?.departmentName,
        notWorking:
          selectednoworking == '' || selectednoworking
            ? selectednoworking
            : userData?.notWorking,
        orgnizationName: selectedfiledbusiness || userData?.orgnizationName,
        familyBasedOut:
          familyBasedOutInputValue == ''
            ? userData?.familyBasedOut || ''
            : familyBasedOutInputValue,
        familySize: selectedFamilySize || userData?.familySize,
        manglikStatus: selectedManglik || userData?.manglikStatus,
        activityOnSite: 'Active',
        maritalStatus: selectedMaritalStatus || `${userData?.maritalStatus}`,
        casteGroup:
          selectedcasteNoBar == 'Yes'
            ? ''
            : selectedCaste || userData?.casteGroup,
        subCaste:
          selectedcasteNoBar == 'Yes'
            ? ''
            : selectedSubcaste || userData?.subCaste,
        kids: selectedkids || userData?.kids,
        adoptKids: selectedAdoptKids || userData?.adoptKids,
        casteNoBar: selectedcasteNoBar || userData?.casteNoBar,
        handledBy: selectedProfilehandleBy || userData?.handledBy,
        isRecentlyJoined: 'Yes',
        isOnline: 'Yes',
        viewedProfiles: 100,
        notViewedProfiles: 50,
        faceCut: selectedFaceCut || userData?.faceCut,
        bodyType: selectedBodyType || userData?.bodyType,
        transferLocation:
          transferLocationInputValue == ''
            ? userData?.transferLocation
            : transferLocationInputValue,
        hobbies:
          hobbiesInputValue == '' ? userData?.hobbies : hobbiesInputValue,
        isInterestedInSettlingAbroad:
          selectedSettleInAbroad || userData?.isInterestedInSettlingAbroad,
        healthIssues: selectedHealthIssues || userData?.healthIssues,
        profileCompletionPercentage: 90,
        eyesightRequirement:
          eyesightRequirement || userData?.eyesightRequirement,
        sistersCount: selectedSistersCount || userData?.sistersCount,
        brothersCount: selectedBrothersCount || userData?.brothersCount,
        preferredCity:
          preferredInputValue == ''
            ? userData?.preferredCity
            : preferredInputValue,
        familyBackground: 'Traditional',
        dressingSense:
          dressingSenseInputValue == ''
            ? userData?.dressingSense
            : dressingSenseInputValue,
        familyType: selectedFamilyType || userData?.familyType,
        smoke: selectedSmoke || userData?.smoke,
        drink: selectedDrink || userData?.drink,
        residentStatus: selectedResidential || userData?.residentStatus,
        periodofMarriage:
          selectedExpectedPeriodMarriage || userData?.periodofMarriage,
        instagramId: instagram || userData?.instagramId,
        email: email || userData?.email,
        haveChildren: selectedHaveChildren || userData?.haveChildren,
        gotra: gothra || userData?.gothra,
      },
      {
        onSuccess: (data: any) => {
          if (data) {
            Toast.show({
              type: 'success',
              text1: 'Updated profile Successfully',
            });
            queryClient.invalidateQueries({queryKey: ['userdata']});
            navigation.navigate('AboutMeScreen');
          }
        },
        onError: error => {
          console.log(error, 'SyntaxError');
        },
      },
    );
  };
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const selectedReligions = [selectedReligion];

  const religionsWithCastes = getSelectedReligionsCastes(selectedReligions);

  const tabs = [
    {
      label: 'About Me',
      content: (
        <>
          <View style={{backgroundColor: '#fff', flex: 1}}>
            <View style={{flex: 1}}>
              <MyKeyboardAvoidingView style={{paddingTop: hp('2')}}>
                <Text
                  style={[
                    globalStyles.customPickerLabel,
                    {marginLeft: wp('4'), marginBottom: 0},
                  ]}>
                  User Name
                </Text>
                <CustomTextInput
                  editable={false}
                  selectTextOnFocus={false}
                  style={[
                    globalStyles.customInput,
                    {
                      color: '#808080',
                      height: hp('7%'),
                      borderRadius: wp('0%'),
                    },
                  ]}
                  value={userData?.username}
                />
                <Text
                  style={[
                    globalStyles.customPickerLabel,
                    {marginLeft: wp('4'), marginBottom: 0},
                  ]}>
                  Birthday
                </Text>
                <View style={{marginBottom: hp('2')}}>
                  <BirthdayPicker
                    selectedPickerDate={selectedDate}
                    mode={'date'}
                    style={{
                      height: hp('7%'),
                      width: wp('90%'),
                      paddingHorizontal: wp('4%'),
                      borderBottomWidth: wp('0.3%'),
                      borderColor: '#00000091',
                      backgroundColor: '#fff',
                      ...Platform.select({
                        ios: {
                          shadowColor: '#000',
                          shadowOffset: {width: 0, height: 2},
                          shadowOpacity: 0.3,
                          shadowRadius: 3,
                        },
                        android: {
                          elevation: 0,
                        },
                      }),
                    }}
                    selectedDate={selectedDate}
                    onDateChange={handleConfirm}
                    birthdaytext={
                      selectedDate == null
                        ? userData?.dob
                          ? `${moment(userData?.dob).format('D MMMM YYYY')}`
                          : `Enter your Birthday`
                        : `${moment(selectedDate).format('D MMMM YYYY')}`
                    }
                  />
                </View>
                <Text
                  style={[
                    globalStyles.customPickerLabel,
                    {marginLeft: wp('4'), marginBottom: 0},
                  ]}>
                  Horoscope
                </Text>
                <View style={{flexDirection: 'row', width: '100%'}}>
                  <BirthdayPicker
                    style={{
                      bottom: hp('1'),
                      height: hp('7%'),
                      width: wp('45%'),
                      paddingHorizontal: wp('4%'),
                      borderBottomWidth: wp('0.3%'),
                      borderColor: '#00000091',
                      backgroundColor: '#fff',
                      ...Platform.select({
                        ios: {
                          shadowColor: '#000',
                          shadowOffset: {width: 0, height: 2},
                          shadowOpacity: 0.3,
                          shadowRadius: 3,
                        },
                        android: {
                          elevation: 0,
                        },
                      }),
                    }}
                    mode="time"
                    selectedDate={selectedDateDot}
                    onDateChange={(date: Date) => {
                      setSelectedDateDot(date);
                    }}
                    birthdaytext={formattedDot || 'BirthTime'}
                  />
                  <CustomTextInput
                    defaultValue={userData?.birthplace}
                    placeholder="BirthPlace"
                    onChangeText={(val: any) => {
                      setbirthplace(val);
                    }}
                    style={[
                      globalStyles.customInput,
                      {
                        width: wp('45'),
                        color: '#000',
                        height: hp('7'),
                        fontSize: responsiveFontSize(1.8),
                        marginHorizontal: 10,
                      },
                    ]}
                    value={selectebirthplace}
                  />
                </View>

                <Text
                  style={[
                    globalStyles.customPickerLabel,
                    {marginLeft: wp('4'), marginBottom: 0},
                  ]}>
                  Gender
                </Text>
                <CustomTextInput
                  editable={false}
                  selectTextOnFocus={false}
                  placeholder="Gender"
                  style={[
                    globalStyles.customInput,
                    {
                      color: '#808080',
                      height: hp('7%'),
                      borderRadius: wp('0%'),
                    },
                  ]}
                  value={userData?.gender}
                />
                <CustomPicker
                  label="Profile Handle By"
                  selectedValue={selectedProfilehandleBy || userData?.handledBy}
                  onValueChange={itemValue =>
                    setSelectedProfilehandleBy(itemValue)
                  }
                  options={DropdownValues.profilehandleBy}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={`${userData?.handledBy}`}
                />
                <Text
                  style={[
                    globalStyles.customPickerLabel,
                    {marginLeft: wp('4'), marginBottom: 0},
                  ]}>
                  Age
                </Text>
                <CustomTextInput
                  editable={false}
                  selectTextOnFocus={false}
                  placeholder="Age"
                  style={[
                    globalStyles.customInput,
                    {height: hp('7%'), borderRadius: wp('0%')},
                  ]}
                  value={`${age || `${userData?.age || 'Age'}`} Years`}
                />
                <CustomPicker
                  label="Height"
                  selectedValue={selectedHeight || `${userData?.height}`}
                  onValueChange={itemValue => setSelectedHeight(itemValue)}
                  options={DropdownValues.heightOptions}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={`${userData?.height}`}
                />
                <CustomPicker
                  label="Religion"
                  selectedValue={selectedReligion || userData?.religion}
                  onValueChange={itemValue => setSelectedReligion(itemValue)}
                  options={DropdownValues.religionData1}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={`${userData?.religion}`}
                />
                {(selectedReligion || userData?.religion) && (
                  <CustomPicker
                    customPickerContainer={globalStyles.customPickerContainer}
                    label="Caste"
                    selectedValue={selectedCaste || userData?.casteGroup}
                    onValueChange={itemValue => {
                      setSelectedCaste(itemValue);
                    }}
                    options={DropdownValues.Caste_Group}
                    error={undefined}
                    placeholder="-- Select --"
                    defaultSelectedValue={`${userData?.casteGroup}`}
                  />
                )}
                {(selectedCaste || userData?.casteGroup)  ? (
                  <CustomPicker
                    customPickerContainer={globalStyles.customPickerContainer}
                    label="Subcaste"
                    selectedValue={selectedSubcaste || userData?.subCaste}
                    onValueChange={itemValue => setSelectedSubcaste(itemValue)}
                    options={DropdownValues.subcasteOptions}
                    error={undefined}
                    placeholder="-- Select --"
                    defaultSelectedValue={`${userData?.subCaste}`}
                  />
                ) : null}
                <CustomPicker
                  label="Mother Tongue"
                  selectedValue={selectedMotherTongue || userData?.motherTongue}
                  onValueChange={itemValue =>
                    setSelectedMotherTongue(itemValue)
                  }
                  options={DropdownValues.motherTongueData1}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={`${userData?.motherTongue}`}
                />
                 <CustomPicker
                  label="Ethnicity"
                  selectedValue={selectedEthnicity || userData?.ethnicity}
                  onValueChange={itemValue =>
                    setSelectedEthnicity(itemValue)
                  }
                  options={DropdownValues.EthnicityData}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={`${userData?.ethnicity}`}
                />
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    toggleModal();
                    setinputType('country');
                  }}>
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Country</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        countryInputValue?.length > 0 ? null : {color: '#000'},
                      ]}>
                      {countryInputValue?.length > 0
                        ? countryInputValue
                        : userData?.country || '-- Select --'}
                    </Text>
                  </View>
                </TouchableOpacity>

                {countryInputValue == '' ? null : (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                      toggleModal();
                      setinputType('state');
                    }}>
                    <View style={globalStyles.containerInput}>
                      <Text style={globalStyles.titleInput}>State</Text>
                      <Text
                        style={[
                          globalStyles.inputValue,
                          stateInputValue?.length > 0 ? null : {color: '#000'},
                        ]}>
                        {stateInputValue?.length > 0
                          ? stateInputValue
                          : userData?.state || '-- Select --'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                )}

                {stateInputValue?.length == 0 ? null : (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                      toggleModal();
                      setinputType('city');
                    }}>
                    <View style={globalStyles.containerInput}>
                      <Text style={globalStyles.titleInput}>City</Text>
                      <Text
                        style={[
                          globalStyles.inputValue,
                          cityInputValue.length > 0 ? null : {color: '#000'},
                        ]}>
                        {cityInputValue.length > 0
                          ? cityInputValue
                          : userData?.city || '-- Select --'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                )}

                <Text
                  style={[
                    globalStyles.customPickerLabel,
                    {marginLeft: wp('4'), marginBottom: 0},
                  ]}>
                  Email
                </Text>
                <CustomTextInput
                  placeholder="Enter your email"
                  style={[
                    globalStyles.customInput,
                    {color: '#000', height: hp('7%'), borderRadius: wp('0%')},
                  ]}
                  value={email}
                  onChangeText={text => setEmail(text)}
                  defaultValue={userData?.email == ' ' ? '' : userData?.email}
                />

                <Text
                  style={[
                    globalStyles.customPickerLabel,
                    {marginLeft: wp('4'), marginBottom: 0},
                  ]}>
                  Insta Id
                </Text>
                <CustomTextInput
                  placeholderTextColor={'red'}
                  placeholder="Enter your Insta Id"
                  style={[
                    globalStyles.customInput,
                    {color: '#000', height: hp('7%'), borderRadius: wp('0%')},
                  ]}
                  value={instagram}
                  onChangeText={text => setInstagram(text)}
                  defaultValue={
                    userData?.instagramId == ' ' ? '' : userData?.instagramId
                  }
                />
              </MyKeyboardAvoidingView>
            </View>
          </View>
        </>
      ),
    },
    {
      label: 'Family',
      content: (
        <View style={{flex: 1, backgroundColor: '#fff'}}>
          <View style={{flex: 1}}>
            <ScrollView style={{flex: 1, paddingTop: hp('2')}}>
              <CustomPicker
                label="Marital Status"
                selectedValue={
                  selectedMaritalStatus || `${userData?.maritalStatus}`
                }
                onValueChange={itemValue => setSelectedMaritalStatus(itemValue)}
                options={DropdownValues.maritalStatusOptions?.filter(
                  status => status !== "Doesn't Matter",
                )}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.maritalStatus}`}
              />

              <CustomPicker
                label="Have Children"
                selectedValue={selectedHaveChildren}
                onValueChange={setSelectedHaveChildren}
                options={DropdownValues.CasteNoBarList}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue=""
              />

              <CustomPicker
                label="Manglik Status"
                selectedValue={selectedManglik || userData?.manglikStatus}
                onValueChange={itemValue => setSelectedManglik(itemValue)}
                options={DropdownValues.ManglikItems}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.manglikStatus}`}
              />
              {userData?.country && (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={async () => {
                    toggleModal();
                    setinputType('Family Based Out');
                  }}>
                  <View style={globalStyles.multipleselectInput}>
                    <Text style={globalStyles.titleInput}>
                      Family Based Out
                    </Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        familyBasedOutInputValue ? null : {color: '#000'},
                      ]}>
                      {familyBasedOutInputValue
                        ? familyBasedOutInputValue
                        : userData?.familyBasedOut || '-- Select --'}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
              <CustomPicker
                label="Family Type"
                selectedValue={selectedFamilyType || userData?.familyType}
                onValueChange={itemValue => setSelectedFamilyType(itemValue)}
                options={DropdownValues.familyType}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.familyType}`}
              />

              <CustomPicker
                label="Family Size"
                selectedValue={selectedFamilySize || userData?.familySize}
                onValueChange={itemValue => setSelectedFamilySize(itemValue)}
                options={DropdownValues.familySize}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.familySize}`}
              />
              <CustomPicker
                label="Brothers"
                selectedValue={
                  selectedBrothersCount || userData?.brothersCount?.toString()
                }
                onValueChange={itemValue => setSelectedBrothersCount(itemValue)}
                options={DropdownValues.brotherCount}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.brothersCount?.toString()}`}
              />
              <CustomPicker
                label="Sisters"
                selectedValue={
                  selectedSistersCount || userData?.sistersCount?.toString()
                }
                onValueChange={itemValue => setSelectedSistersCount(itemValue)}
                options={DropdownValues.sisterCount}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.sistersCount?.toString()}`}
              />

              <CustomPicker
                label="CasteNoBar"
                selectedValue={selectedcasteNoBar || userData.casteNoBar}
                onValueChange={itemValue => setSelectedcasteNoBar(itemValue)}
                options={DropdownValues.CasteNoBarList}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.subCaste}`}
              />
              <CustomPicker
                label="Do you want kids ?"
                selectedValue={selectedkids || userData?.kids}
                onValueChange={itemValue => setSelectedkids(itemValue)}
                options={DropdownValues.kidsList}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.kids}`}
              />
              {(selectedkids === 'No' || userData?.kids === "No") && selectedAdoptKids !== 'Yes' && (
                <CustomPicker
                  label="Do you want to adopt kids ?"
                  selectedValue={selectedAdoptKids || userData?.adoptKids}
                  onValueChange={itemValue => setSelectedAdoptKids(itemValue)}
                  options={DropdownValues.AdoptkidsList}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={`${userData?.adoptKids}`}
                />
              )}
              <Text
                style={[
                  globalStyles.customPickerLabel,
                  {marginLeft: wp('4'), marginBottom: 0},
                ]}>
                Gothra
              </Text>
              <CustomTextInput
                placeholder="Enter Gothra"
                style={[
                  globalStyles.customInput,
                  {color: '#000', height: hp('7%'), borderRadius: wp('0%')},
                ]}
                value={gothra}
                onChangeText={text => setGothra(text)}
                defaultValue={userData?.gothra}
              />
            </ScrollView>
          </View>
        </View>
      ),
    },
    {
      label: 'Career',
      content: (
        <View style={{flex: 1, backgroundColor: '#fff'}}>
          <View style={{flex: 1}}>
            <MyKeyboardAvoidingView style={{flex: 1, paddingTop: hp('2')}}>
              <CustomPicker
                label="Education"
                selectedValue={selectedEducation || userData?.education}
                onValueChange={itemValue => {
                  setSelectedEducation(itemValue);
                }}
                options={DropdownValues.education}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.education}`}
              />

              {selectedEducation ==
              'Other' ? null : selecteddegreesList.length == 0 ? null : (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    toggleModal();
                    setinputType('Degree');
                  }}>
                  <View style={globalStyles.multipleselectInput}>
                    <Text style={globalStyles.titleInput}>Degree</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        degreeInputValue?.length > 0 ? null : {color: '#000'},
                      ]}>
                      {degreeInputValue?.length > 0
                        ? degreeInputValue
                        : userData?.degree || '-- Select --'}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}

              <CustomPicker
                label="Employed In"
                selectedValue={selectedEmployedIn || userData?.employedIn?.[0]}
                onValueChange={itemValue => {
                  if (itemValue == 'Private Sector') {
                    setgovernmentDepartments('');
                    setSelectednoWorking('');
                    setSelectedEmployedIn(itemValue);
                  } else {
                    setSelectedEmployedIn(itemValue);
                  }
                }}
                options={DropdownValues.employedIn}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.employedIn}`}
              />

              {selectedEmployedIn == 'Not Working' ? (
                <CustomPicker
                  label="Reason"
                  selectedValue={selectednoworking}
                  onValueChange={itemValue => {
                    setgovernmentDepartments('');
                    setSelectedorgnization('');
                    setSelectednoWorking(itemValue);
                  }}
                  options={DropdownValues.notWorkingType}
                  error={undefined}
                  placeholder="-- Select --"
                />
              ) : null}

              {selectedEmployedIn == 'Government/Public Sector' ? (
                <CustomPicker
                  label="Orgnization Type"
                  selectedValue={selectedorgnization}
                  onValueChange={itemValue => setSelectedorgnization(itemValue)}
                  options={DropdownValues.orgnizationType}
                  error={undefined}
                  placeholder="-- Select --"
                />
              ) : null}

              {selectedEmployedIn == 'Private Sector' ? (
                <CustomPicker
                  label="Orgnization Name"
                  selectedValue={selectedorgnization}
                  onValueChange={itemValue => setSelectedorgnization(itemValue)}
                  options={DropdownValues.orgnizationName}
                  error={undefined}
                  placeholder="-- Select --"
                />
              ) : null}

              {selectedEmployedIn == 'Business/Self Employed' ? (
                <CustomPicker
                  label="Orgnization Name"
                  selectedValue={selectedorgnization}
                  onValueChange={itemValue => {
                    setSelectednoWorking('');
                    setgovernmentDepartments('');
                    setSelectedorgnization(itemValue);
                  }}
                  options={DropdownValues.indianBusinessFields}
                  error={undefined}
                  placeholder="-- Select --"
                />
              ) : null}

              {selectedEmployedIn ==
              'Not Working' ? null : selectedorgnization == 'Central Govt' ||
                selectedorgnization == 'State Govt' ? (
                <CustomPicker
                  label="Department Name"
                  selectedValue={selectedgovernmentDepartments}
                  onValueChange={itemValue => {
                    setSelectednoWorking('');
                    setgovernmentDepartments(itemValue);
                  }}
                  options={DropdownValues.stateGovernmentDepartments}
                  error={undefined}
                  placeholder="-- Select --"
                />
              ) : null}

              {selectedgovernmentDepartments == 'Others' ? (
                <>
                  <Text
                    style={[
                      globalStyles.customPickerLabel,
                      {marginLeft: wp('4'), marginBottom: 0},
                    ]}>
                    Enter your Organization
                  </Text>
                  <CustomTextInput
                    placeholder="Enter you Type"
                    editable={false}
                    selectTextOnFocus={false}
                    style={[
                      globalStyles.customInput,
                      {
                        color: '#808080',
                        height: hp('7%'),
                        borderRadius: wp('0%'),
                      },
                    ]}
                    value={''}
                  />
                </>
              ) : null}

                {selectedEmployedIn == 'Not Working' ? null : (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    toggleModal();
                    setinputType('Occupation');
                  }}>
                  <View style={globalStyles.multipleselectInput}>
                    <Text style={globalStyles.titleInput}>Occupation</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        occupationInputValue.length > 0
                          ? null
                          : {color: '#000'},
                      ]}>
                      {occupationInputValue.length > 0
                        ? occupationInputValue
                        : userData?.occupation || '-- Select --'}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}

              <CustomPicker
                label="Annual Income"
                selectedValue={selectedMinincome || userData.incomeRange}
                onValueChange={itemValue => setselectedMinincome(itemValue)}
                options={DropdownValues.incomeRanges.map(val => val.min)}
                error={'' || undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.incomeRange}`}
              />
              {userData?.country && (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={async () => {
                    toggleModal();
                    setinputType('Preferred City');
                  }}>
                  <View style={globalStyles.multipleselectInput}>
                    <Text style={globalStyles.titleInput}>Preferred City</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        preferredInputValue ? null : {color: '#000'},
                      ]}>
                      {preferredInputValue
                        ? preferredInputValue
                        : userData.preferredCity || '-- Select --'}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}

              {userData?.country && (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={async () => {
                    toggleModal();
                    setinputType('Transfer Location');
                  }}>
                  <View style={globalStyles.multipleselectInput}>
                    <Text style={globalStyles.titleInput}>
                      Possible Transfer Location
                    </Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        transferLocationInputValue ? null : {color: '#000'},
                      ]}>
                      {transferLocationInputValue
                        ? transferLocationInputValue
                        : userData.transferLocation || '-- Select --'}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}

              <CustomPicker
                label="Interested Settling In Abroad"
                selectedValue={
                  selectedSettleInAbroad ||
                  userData?.isInterestedInSettlingAbroad
                }
                onValueChange={itemValue =>
                  setSelectedSettleInAbroad(itemValue)
                }
                options={DropdownValues.settleInAbroad}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.isInterestedInSettlingAbroad}`}
              />
            </MyKeyboardAvoidingView>
          </View>
        </View>
      ),
    },
    {
      label: 'Lifestyle',
      content: (
        <View style={{flex: 1, backgroundColor: '#fff'}}>
          <View style={{flex: 1}}>
            <MyKeyboardAvoidingView style={{flex: 1, paddingTop: hp('2')}}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  toggleModal();
                  setinputType('Hobbies');
                }}>
                <View style={globalStyles.containerInput}>
                  <Text style={globalStyles.titleInput}>
                    Hobbies & Activities
                  </Text>
                  <Text
                    style={[
                      globalStyles.inputValue,
                      hobbiesInputValue?.length > 0 ? null : {color: '#000'},
                    ]}>
                    {hobbiesInputValue?.length > 0
                      ? hobbiesInputValue.length > 2
                        ? `${hobbiesInputValue.slice(0, 2).join(', ')}${
                            hobbiesInputValue.length > 2
                              ? ` + ${hobbiesInputValue.length - 2} More`
                              : ''
                          }`
                        : hobbiesInputValue.join(', ')
                      : userData?.hobbies == ''
                      ? '-- Select --'
                      : `${userData?.hobbies.slice(0, 2).join(', ')}${
                          userData?.hobbies.length > 2
                            ? ` + ${userData?.hobbies.length - 2} More`
                            : ''
                        }`}
                  </Text>
                </View>
              </TouchableOpacity>
              <CustomPicker
                label="Smoke"
                selectedValue={selectedSmoke || userData?.smoke?.toString()}
                onValueChange={itemValue => setSelectedSmoke(itemValue)}
                options={DropdownValues.smoke}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={userData?.smoke?.toString()}
              />
              <CustomPicker
                label="Drink"
                selectedValue={selectedDrink || userData?.drink?.toString()}
                onValueChange={itemValue => setSelectedDrink(itemValue)}
                options={DropdownValues.drink}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={userData?.drink?.toString()}
              />

              <CustomPicker
                label="Diet"
                selectedValue={selectedDiet || userData?.diet}
                onValueChange={itemValue => setSelectedDiet(itemValue)}
                options={DropdownValues.diet}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.diet}`}
              />

              <CustomPicker
                label="Body Type"
                selectedValue={selectedBodyType || userData?.bodyType}
                onValueChange={itemValue => setSelectedBodyType(itemValue)}
                options={DropdownValues.bodyType}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.bodyType}`}
              />
              <CustomPicker
                label="Face Cut"
                selectedValue={selectedFaceCut || userData?.faceCut}
                onValueChange={itemValue => setSelectedFaceCut(itemValue)}
                options={DropdownValues.faceCut}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.faceCut}`}
              />
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  toggleModal();
                  setinputType('Dressing Sense');
                }}>
                <View style={globalStyles.containerInput}>
                  <Text style={globalStyles.titleInput}>Dressing Sense</Text>
                  <Text
                    style={[
                      globalStyles.inputValue,
                      dressingSenseInputValue?.length > 0
                        ? null
                        : {color: '#000'},
                    ]}>
                    {dressingSenseInputValue?.length > 0
                      ? dressingSenseInputValue.length > 2
                        ? `${dressingSenseInputValue.slice(0, 2).join(', ')}${
                            dressingSenseInputValue.length > 2
                              ? ` + ${dressingSenseInputValue.length - 2} More`
                              : ''
                          }`
                        : dressingSenseInputValue.join(', ')
                      : userData?.dressingSense == ''
                      ? '-- Select --'
                      : `${userData?.dressingSense.slice(0, 2).join(', ')}${
                          userData?.dressingSense.length > 2
                            ? ` + ${userData?.dressingSense.length - 2} More`
                            : ''
                        }`}
                  </Text>
                </View>
              </TouchableOpacity>
              <CustomPicker
                label="Health Issues"
                selectedValue={selectedHealthIssues || userData.healthIssues}
                onValueChange={itemValue => setSelectedHealthIssues(itemValue)}
                options={DropdownValues.healthIssues}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.healthIssues}`}
              />
              <CustomPicker
                label="Eye Sight Requirement"
                selectedValue={
                  eyesightRequirement || userData.eyesightRequirement
                }
                onValueChange={itemValue => setEyesightRequirement(itemValue)}
                options={DropdownValues.eyesightRequirementList}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.eyesightRequirement}`}
              />
              <CustomPicker
                label="Expected Period of Marriage"
                selectedValue={
                  selectedExpectedPeriodMarriage || userData?.periodofMarriage
                }
                onValueChange={itemValue =>
                  setSelectedExpectedPeriodMarriage(itemValue)
                }
                options={DropdownValues.expectedPeriodMarriage}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${userData?.periodofMarriage}`}
              />
            </MyKeyboardAvoidingView>
          </View>
        </View>
      ),
    },
  ];

  const {
    orgnizationName: _,
    orgnizationType: __,
    departmentName: ___,
    notWorking: ____,
    ...updatedDaat1
  } = userData;

  const totalKeys = Object.keys(updatedDaat1).length;
  const filledKeys = Object.values(updatedDaat1).filter(
    value => value !== null && value !== '',
  ).length;

  const percentageComplete = (filledKeys / totalKeys) * 100;

  const roundedPercentage = Math.floor(percentageComplete);

  const {theme, currentThemeApplied} = useThemeContext();

  return (
    <BackgroundComponent
      GoBacktitle="Edit Profile"
      headerShow={false}
      contentStyles={styles.customContent}
      onPressBack={() => {
        navigation.navigate('AboutMeScreen');
      }}>
      <CustomModal
        isVisible={isModalVisible}
        toggleModal={toggleModal}
        onCancelPress={handleCancel}
        onOkPress={handleOk}>
        {renderMultipleSelectCheckbox()}
      </CustomModal>
      {false ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      ) : (
        <Container style={{marginHorizontal: wp('0'), flex: 1}}>
          <View
            style={{
              alignItems: 'center',
            }}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('MyProfileScreen', {
                  routesName: 'ProfileEditScreen',
                })
              }>
              <Image
                style={{
                  width: wp('30%'),
                  height: hp('14%'),
                  borderRadius: wp('15%'),
                  alignItems: 'center',
                }}
                source={
                  userData?.profilePhoto
                    ? {uri: base64ProfileImage}
                    : userData?.gender == 'Male'
                    ? ImageUtils.Img.DEFAUT_PROFILE_BOY
                    : ImageUtils.Img.DEFAUT_PROFILE_WOMAN
                }
              />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                navigation.navigate('MyProfileScreen', {
                  routesName: 'ProfileEditScreen',
                })
              }
              style={{
                bottom: hp('0'),
                position: 'absolute',
                paddingLeft: wp('10'),
              }}>
              <EditIcon name={'edit'} size={wp('6')} color={'#fff'} />
            </TouchableOpacity>
          </View>
          <View
            style={{
              marginTop: hp('2'),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: hp('1'),
                marginLeft: wp('3'),
              }}>
              <BaseText
                color={
                  currentThemeApplied == 'light'
                    ? theme.colors.blackColor
                    : theme.colors.text
                }
                style={styles.titleStyle}
                text={'Personal Details'}
              />
            </View>
            <View style={{marginRight: wp('5'), bottom: hp('4')}}>
              <CircularProgressIndicator progressValue={roundedPercentage} />
            </View>
          </View>
          <>
            <AnimatedTabs
              tabs={tabs}
              activeTabIndex={activeTabIndex}
              onTabChange={setActiveTabIndex} // Update active tab index
            />
            <View style={{flex: 0.3, backgroundColor: '#fff'}}>
              <View style={{marginBottom: hp(4), marginHorizontal: wp('5')}}>
                <CustomButton
                  colors={['#E08C3F', '#D82F8A']}
                  onPress={handleSubmit}
                  title={
                    user_Update.isPending ? (
                      <ActivityIndicator size="large" color={'#fff'} />
                    ) : (
                      'Save'
                    )
                  }
                  disabled={user_Update.isPending}
                />
              </View>
            </View>
          </>
        </Container>
      )}
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('5%'),
    flex: 1,
  },
  titleStyle: {
    fontSize: hp('3%'),
    fontWeight: '500',
    paddingBottom: hp('4%'),
  },

  tabLabel: {
    fontSize: responsiveFontSize(2),
    textTransform: 'none',
  },
  tabStyle: {
    paddingHorizontal: wp('2%'),
  },

  tabBar: {
    backgroundColor: '#e64272',
    marginBottom: hp('2'),
  },
  indicator: {
    backgroundColor: '#ffeb3b',
  },
});
export default ProfileEditScreen;
