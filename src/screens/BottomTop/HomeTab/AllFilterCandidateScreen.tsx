import React, {useCallback, useEffect, useState} from 'react';
import {
  Text,
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
  FlatList,
  ActivityIndicator,
  Alert,
  BackHandler,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Checkbox from '../../../components/Checkbox';
import CustomButton from '../../../components/CustomButton';
import Container from '../../../components/Container';
import CustomPicker from '../../../components/CustomPicker';
import * as DropdownValues from '../../DrawerScreen/SettingTab/DropdownValues';
import MultipleSelectCheckbox from '../../../components/MultipleSelectCheckbox';
import {useFilterUsers} from '../../../request/filterApi';
import {useCustomNavigation} from '../../../components/useCustomNavigation';
import Toast from 'react-native-toast-message';
import MultipleSelectCheckbox1 from '../../../components/MultipleSelectCheckbox1';
import MyIcon from '../../../components/MyIcon';
import {useUserDataFetch} from '../../../request/useRegister';
import {useFetchUserSubscriptionStatus} from '../../../request/razorpayApi';
import CustomModal from '../../../components/CustomModal';
import Countries_States_Cities from '../../../helpers/countries_states_cities.json';
import {usePartnerPreferenceFetch} from '../../../request/partnerPreferenceadd';
import LoadingSpinner from '../../../components/LoadingSpinner';
import BaseText from '../../../components/BaseText';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import {
  compareMatchHeight,
  extractNumericValue,
} from '../../../utills/methods/calci';
import {useSubscriptionServiceQuery} from '../../../request/referearn';
import {useSearchContext} from '../../../hooks/useSearchCriteria';
import {useQueryClient} from '@tanstack/react-query';
import {getSelectedReligionsCastes} from '../../../utills/religionsData';
import CustomFlatList from '../../../components/CustomFlatList';

const TypeofMatchesData: string[] = ['Paid Members'];
const Onlinestatusdata: string[] = ['Online Profiles', 'Offline Profiles'];
const PaidMembersData: string[] = ['Active', 'Inactive'];
const Activityonsitedata: string[] = [
  'All',
  'Online',
  'Active in last week 77',
  'Active in last month 169',
  'Active in last 2 month 235',
];

interface Option {
  label: string;
  value: string;
}

type FilterType = {
  output: string;
  selectedIndex: number | string;
  selectedIndex1: number | string;
  selectedIndex2: number | string;
  selectedTypeOfMatch: number | string;
  selectedOnlinestatus: number | string;
  selectedReligion: string[];
  selectedMotherTongue: string[];
  selectedActivityOnSite: string[];
  selectedHaveChildren: string[];
  selectedPhoto: string[];
  selectedCaste: string[];
  selectedSubCaste: string[];
  selectedcasteNoBar: string;
  selectedcountry: Option[];
  selectedState: Option[];
  selectedCity: Option[];
  selectedEthnicity: string[];
  selectedEmployedIn: string[];
  selectednoworking: string[];
  selectedorgnization: string[];
  selectedorgnizationName: string[];
  selectedgovernmentDepartments: string[];
  selectedEducation: string[];
  selectedManglik: string[];
  preferredCity: Option[];
  transferLocation: Option[];
  selectedDegree: string[];
  selectedhobbies: string[];
  selectedbodyType: string[];
  selectedfaceCut: string[];
  selectedSistersCount: string;
  selectedBrothersCount: string;
  selectedMaritalStatus: string[];
  selectedDiet: string[];
  selectedOccupation: string[];
  selectedMinage: string;
  selectedMaxage: string;
  paidUser: string;
  minHeight: string | null;
  maxHeight: string | null;
  eyesightRequirement: string | null;
  marriageDuration: string | null;
  selectedSettleInAbroad: string | null;
  selectedProfilehandleBy: string;
  dressingSense: string[];
  familySize: string | null;
  familyBasedOut: Option[];
  healthIssues: string[];
  selectedMinincome: string;
  selectedMaxincome: string;
};

const AllFilterCandidateScreen: React.FC = ({route}) => {
  const isFocused = useIsFocused();
  const {filterUsers} = useFilterUsers();
  const queryClient = useQueryClient();
  const navigation = useCustomNavigation();

  const {
    data: subscriptionServiceData,
    isError,
    error,
    refetch: refetchSubscriptionService
  } = useSubscriptionServiceQuery();

  
  const {data: userInformation, isLoading: isLoading1} = useUserDataFetch();
  const {data: subscriptionStatus, isLoading: isDataLoading , refetch: refetchSubscriptionStatus} =
    useFetchUserSubscriptionStatus();
  const {data: partnerData, isLoading} = usePartnerPreferenceFetch();

  const advancedFilterData = subscriptionServiceData?.['Advance Filters'];
  const filteredSubscriptionStatus = !!advancedFilterData
    ? subscriptionStatus
    : false;

  useFocusEffect(
    useCallback(() => {
      refetchSubscriptionService();
      refetchSubscriptionStatus();
    }, [])
  );

  useEffect(() => {
    console.log('🔁 filter screen subscriptionServiceData:', subscriptionServiceData);
    console.log('🔁 filter screen subscriptionStatus:', subscriptionStatus);
  }, [subscriptionServiceData, subscriptionStatus]);

  useEffect(() => {
    queryClient.invalidateQueries({queryKey: ['subscription']});
  }, [isFocused]);

  const [filters, setFilters] = useState<FilterType>({
    output: '',
    selectedIndex: '',
    selectedIndex1: '',
    selectedIndex2: '',
    selectedTypeOfMatch: '',
    selectedOnlinestatus: '',
    selectedReligion: [],
    selectedMotherTongue: [],
    selectedActivityOnSite: [],
    selectedHaveChildren: [],
    selectedPhoto: [],
    selectedCaste: [],
    selectedSubCaste: [],
    selectedcasteNoBar: '',
    selectedcountry: [],
    selectedState: [],
    selectedCity: [],
    selectedEthnicity:[],
    selectedEmployedIn: [],
    selectednoworking: [],
    selectedorgnization: [],
    selectedorgnizationName: [],
    selectedgovernmentDepartments: [],
    selectedEducation: [],
    selectedManglik: [],
    preferredCity: [],
    paidUser: '',
    transferLocation: [],
    selectedDegree: [],
    selectedhobbies: [],
    selectedbodyType: [],
    selectedfaceCut: [],
    selectedSistersCount: '',
    selectedBrothersCount: '',
    selectedMaritalStatus: [],
    selectedDiet: [],
    selectedOccupation: [],
    selectedMinage: '',
    selectedMaxage: '',
    minHeight: null,
    maxHeight: null,
    eyesightRequirement: null,
    marriageDuration: null,
    selectedSettleInAbroad: null,
    selectedProfilehandleBy: '',
    dressingSense: [],
    familySize: null,
    familyBasedOut: [],
    healthIssues: [],
    selectedMinincome: '',
    selectedMaxincome: '',
  });

  const countryInputValue = filters.selectedcountry.map(c => c.value);
  const stateInputValue = filters.selectedState.map(s => s.value);

  const getStatesForCountries = countryNames => {
    return countryNames.reduce((result, countryName) => {
      const country = Countries_States_Cities?.find(
        c => c.name === countryName,
      );
      if (country) result.push(...country.states);
      return result;
    }, []);
  };

  const statesList = getStatesForCountries(countryInputValue);

  const getCitiesForStatesAndCities = names => {
    const citiesResult: any[] = [];
    names.forEach((name: any) => {
      Countries_States_Cities.some(country => {
        const state = country.states.find(s => s.name === name);
        if (state) {
          citiesResult.push(...state.cities);
          return true;
        }
        return country.states.some(state => {
          if (state.cities.includes(name)) {
            citiesResult.push(name);
            return true;
          }
          return false;
        });
      });
    });
    return citiesResult;
  };

  const citiesList = getCitiesForStatesAndCities(
    stateInputValue.length > 0 ? stateInputValue : partnerData?.state ?? [],
  );

  const getAllCitiesForCountries = countries => {
    const citiesResult: any[] = [];
    Countries_States_Cities.forEach(country => {
      if (countries?.includes(country.name)) {
        country.states.forEach(state => {
          citiesResult.push(...state.cities);
        });
      }
    });
    return citiesResult;
  };

  const citiesListonly = getAllCitiesForCountries(
    countryInputValue.length === 0 ? partnerData?.country : countryInputValue,
  );
  
  const selectedEducationLevels = filters.selectedEducation;
  const selecteddegreesList = selectedEducationLevels.flatMap(
    level => DropdownValues.degreeList[level] || [],
  );
  const MinageString = filters.selectedMinage.replace(/\s*years\s*/, '');
  const MaxageString = filters.selectedMaxage.replace(/\s*years\s*/, '');
  const numericMinincome = filters.selectedMinincome.replace('Rs. ', '');
  const numericMaxincome = filters.selectedMaxincome.replace('Rs. ', '');

  const categoriesToFilter = filters.selectedCaste;
  const filteredData = Object.keys(DropdownValues.casteAndSubCaste)
    .filter(category => categoriesToFilter.includes(category))
    .reduce((arr, key) => {
      arr.push(...DropdownValues.casteAndSubCaste[key]);
      return arr;
    }, []);

  const filteredSubCaste = filteredData.map(subCaste => ({
    label: subCaste,
    value: subCaste,
  }));

  const selectedReligions = filters.selectedReligion;
  console.log('Selected Religions:', selectedReligions);
  
   
  const selectedEthnicity = filters.selectedEthnicity;
  const religionsWithCastes = getSelectedReligionsCastes(selectedReligions);
  const familyBasedOutCity = filters.familyBasedOut
    .slice(0, 1)
    .map(item => item.label)
    .join(', ');

  const preferredCityInputValue = filters.preferredCity.map(item => item.label);
  const transferLocationCityInputValue = filters.transferLocation.map(
    item => item.label,
  );

  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => setModalVisible(!isModalVisible);
  const handleCancel = () => toggleModal();

  const {setFilterdata, setTotalCount} = useSearchContext();

  // ✅ FIXED: Back button handler
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        navigation.navigate('Home', {
          screen: 'HomeScreen',
          params: {
            backToDefault: true,
          },
        });
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };
    }, [])
  );

  
  // ✅ FIXED: Filter restoration with proper type conversions
  useFocusEffect(
    React.useCallback(() => {
      if (route?.params?.previousFilters) {
        const incomingFilters = route?.params?.previousFilters;

        console.log('Incoming filters:', incomingFilters);
        

        setFilters(prev => ({
          ...prev,
          output: incomingFilters.output ?? '',
          selectedIndex: incomingFilters.selectedIndex ?? '',
          selectedIndex1: incomingFilters.selectedIndex1 ?? '',
          selectedIndex2: incomingFilters.selectedIndex2 ?? '',
          selectedTypeOfMatch: incomingFilters.matchType ?? '',
          selectedReligion: Array.isArray(incomingFilters.religion) ? incomingFilters.religion : [],
          selectedMotherTongue: Array.isArray(incomingFilters.motherTongue) ? incomingFilters.motherTongue : [],
          selectedEthnicity: Array.isArray(incomingFilters.ethnicity) ? incomingFilters.ethnicity : [],
          
          // ✅ Add "Rs. " prefix back
          selectedMinincome: incomingFilters.incomeMin ? `Rs. ${incomingFilters.incomeMin}` : '',
          selectedMaxincome: incomingFilters.incomeMax ? `Rs. ${incomingFilters.incomeMax}` : '',
          
          // ✅ Convert country string array back to Option objects
          selectedcountry: Array.isArray(incomingFilters.countries) 
            ? incomingFilters.countries.map(c => ({ label: c, value: c }))
            : [],
          
          // ✅ Handle city properly - it's already an Option array
          selectedCity: Array.isArray(incomingFilters.city)
            ? incomingFilters.city
            : [],
          
          // ✅ Convert state string array back to Option objects
          selectedState: Array.isArray(incomingFilters.states)
            ? incomingFilters.states.map(s => ({ label: s, value: s }))
            : [],
          
          selectedDiet: Array.isArray(incomingFilters.diet) ? incomingFilters.diet : [],
          selectedEducation: Array.isArray(incomingFilters.education) ? incomingFilters.education : [],
          selectedDegree: Array.isArray(incomingFilters.degree) ? incomingFilters.degree : [],
          
          // ✅ Add " years" suffix back
          selectedMinage: incomingFilters.ageMin ? `${incomingFilters.ageMin} years` : '',
          selectedMaxage: incomingFilters.ageMax ? `${incomingFilters.ageMax} years` : '',
          
          paidUser: incomingFilters.paidUser ?? '',
          minHeight: incomingFilters.heightMin ?? null,
          maxHeight: incomingFilters.heightMax ?? null,
          selectedOccupation: Array.isArray(incomingFilters.occupation) ? incomingFilters.occupation : [],
          selectedEmployedIn: Array.isArray(incomingFilters.employedIn) ? incomingFilters.employedIn : [],
          selectedorgnization: Array.isArray(incomingFilters.orgnizationType) ? incomingFilters.orgnizationType : [],
          selectedgovernmentDepartments: Array.isArray(incomingFilters.departmentName) ? incomingFilters.departmentName : [],
          selectednoworking: Array.isArray(incomingFilters.notWorking) ? incomingFilters.notWorking : [],
          selectedorgnizationName: Array.isArray(incomingFilters.orgnizationName) ? incomingFilters.orgnizationName : [],
          
          // ✅ Convert familyBasedOut string back to Option object
          familyBasedOut: incomingFilters.familyBasedOut 
            ? [{ label: incomingFilters.familyBasedOut, value: incomingFilters.familyBasedOut }]
            : [],
          
          familySize: incomingFilters.familySize ?? null,
          selectedManglik: Array.isArray(incomingFilters.manglikStatus) ? incomingFilters.manglikStatus : [],
          selectedCaste: Array.isArray(incomingFilters.casteGroup) ? incomingFilters.casteGroup : [],
          selectedSubCaste: Array.isArray(incomingFilters.subCaste) ? incomingFilters.subCaste : [],
          selectedfaceCut: Array.isArray(incomingFilters.faceCut) ? incomingFilters.faceCut : [],
          selectedbodyType: Array.isArray(incomingFilters.bodyType) ? incomingFilters.bodyType : [],
          
          // ✅ Convert transferLocation string array back to Option objects
          transferLocation: Array.isArray(incomingFilters.transferLocation)
            ? incomingFilters.transferLocation.map(t => ({ label: t, value: t }))
            : [],
          
          selectedhobbies: Array.isArray(incomingFilters.hobbies) ? incomingFilters.hobbies : [],
          healthIssues: Array.isArray(incomingFilters.healthIssues) ? incomingFilters.healthIssues : [],
          eyesightRequirement: incomingFilters.eyesightRequirement ?? null,
          selectedSistersCount: incomingFilters.sistersCount?.toString() ?? '',
          selectedBrothersCount: incomingFilters.brothersCount?.toString() ?? '',
          
          // ✅ Convert preferredCity string array back to Option objects
          preferredCity: Array.isArray(incomingFilters.preferredCity)
            ? incomingFilters.preferredCity.map(p => ({ label: p, value: p }))
            : [],
          
          dressingSense: Array.isArray(incomingFilters.dressingSense) ? incomingFilters.dressingSense : [],
          selectedActivityOnSite: incomingFilters.activityOnSite ? [incomingFilters.activityOnSite] : [],
          selectedMaritalStatus: Array.isArray(incomingFilters.maritalStatus) ? incomingFilters.maritalStatus : [],
          selectedcasteNoBar: incomingFilters.casteNoBar ?? '',
          selectedSettleInAbroad: incomingFilters.isInterestedInSettlingAbroad ?? null,
          selectedProfilehandleBy: incomingFilters.handledBy ?? '',
          selectedOnlinestatus: incomingFilters.isOnline ?? '',
          marriageDuration: incomingFilters.periodofMarriage ?? null,
          selectedPhoto: incomingFilters.photo ? [incomingFilters.photo] : [],
          selectedHaveChildren: incomingFilters.haveChildren ? [incomingFilters.haveChildren] : [],
        }));

        console.log('✅ Properly restored filters with mapped keys');
      }
    }, [route?.params?.previousFilters]),
  );

  const handlePress = type => {
    console.log('Selected filter type:', type);
    
    setFilters(prev => ({...prev, output: type}));
  };
  
  console.log('filters.paidUser:', filters.paidUser.length);
  
  return (
    <BackgroundComponent
      headerShow={false}
      GoBacktitle="Filter"
      contentStyles={styles.customContent}
      onPressBack={() => {
        navigation.navigate('HomeScreen');
      }}>
      <CustomModal
        onBackButtonPress={() => setModalVisible(!isModalVisible)}
        cancelokCheck
        isVisible={isModalVisible}
        onCancelPress={handleCancel}
        onOkPress={() => {}}
        modalStyle={{
          height: hp('28'),
          borderRadius: wp('5'),
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: hp('25'),
        }}>
        <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <BaseText
            text="Get Premium"
            style={{fontSize: wp('6'), fontWeight: '600'}}
            color="#000"
          />
          <BaseText
            text={`It seems like you're not subscribed. Please upgrade to access these features.`}
            style={styles.deductText}
            color="#000"
          />
          <CustomButton
            gradient={{width: wp('40'), height: hp('5')}}
            colors={['#E08C3F', '#D82F8A']}
            onPress={() => {
              setModalVisible(false);
              navigation.navigate('Subscribe', {
                screen: 'SubscribeScreen',
              });
            }}
            title={'Upgrade'}
            disabled={false}
            buttonTextStyle={{fontSize: wp('4')}}
          />
        </View>
      </CustomModal>
      <>
        {isLoading1 || isDataLoading ? (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <LoadingSpinner />
          </View>
        ) : (
          <>
            <View
              style={[
                {
                  flexDirection: 'row',
                  flex: 1,
                },
              ]}>
              <ScrollView
                showsVerticalScrollIndicator={false}
                style={{flex: 1}}>
                
                {/* All your filter TouchableOpacity items remain the same */}
                {/* I'm keeping them as-is since they work correctly */}
                
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Online status'
                          ? '#e64272'
                          : '#e6e6e6',
                      borderColor:
                        filters.output === 'Online status' ? 'fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('Online status');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'Online status' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'Online status' ? '400' : '400',
                      },
                    ]}>
                    Online status
                  </Text>
                  {filteredSubscriptionStatus ? (
                    filters.selectedOnlinestatus ? (
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={22}
                      />
                    ) : null
                  ) : (
                    <MyIcon
                      name="lock-closed-sharp"
                      color="#e64272"
                      size={20}
                    />
                  )}
                </TouchableOpacity>
                
                 <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Paid Members' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Paid Members' ? 'fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('Paid Members');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Paid Members' ? '#fff' : '#000',
                        fontWeight:filters.output === 'Paid Members' ? '400' : '400',
                      },
                    ]}>
                    Paid Members
                  </Text>
                  {filteredSubscriptionStatus ? (
                    filters.paidUser.length > 0 && (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    )
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                {/* Religion Filter */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Religion' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Religion' ? 'fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('Religion');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Religion' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'Religion' ? '400' : '400',
                      },
                    ]}>
                    Religion
                  </Text>
                  {filters.selectedReligion.length > 0 ? (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  ) : null}
                </TouchableOpacity>
 {filters.selectedReligion.includes('Hindu') && (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[
                      styles.touchableOpacity,
                      {
                        backgroundColor:
                          filters.output === 'Cast Group'
                            ? '#e64272'
                            : '#e6e6e6',
                        borderColor:
                          filters.output === 'Cast Group' ? 'fff' : '#ccc',
                        borderWidth: 1.5,
                      },
                    ]}
                    onPress={() => {
                      handlePress('Cast Group');
                    }}>
                    <Text
                      style={[
                        styles.text,
                        {
                          color:
                            filters.output === 'Cast Group' ? '#fff' : '#000',
                          fontWeight:
                            filters.output === 'Cast Group' ? '400' : '400',
                        },
                      ]}>
                      Caste
                    </Text>
                    {filters.selectedCaste.length > 0 ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null}
                  </TouchableOpacity>
                )}

                {filters.selectedReligion.length == 0 ? null : (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[
                      styles.touchableOpacity,
                      {
                        backgroundColor:
                          filters.output === 'Subcaste' ? '#e64272' : '#e6e6e6',
                        borderColor:
                          filters.output === 'Subcaste' ? 'fff' : '#ccc',
                        borderWidth: 1.5,
                      },
                    ]}
                    onPress={() => handlePress('Subcaste')}>
                    <Text
                      style={[
                        styles.text,
                        {
                          color:
                            filters.output === 'Subcaste' ? '#fff' : '#000',
                          fontWeight:
                            filters.output === 'Subcaste' ? '400' : '400',
                        },
                      ]}>
                      Subcaste
                    </Text>
                    {filters.selectedSubCaste.length > 0 ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null}
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Mother Tongue'
                          ? '#e64272'
                          : '#e6e6e6',
                      borderColor:
                        filters.output === 'Mother Tongue' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('Mother Tongue');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'Mother Tongue' ? '#fff' : '#000',
                        fontWeight: '400',
                      },
                    ]}>
                    Mother Tongue
                  </Text>
                  {filters.selectedMotherTongue.length > 0 && (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Activity on site'
                          ? '#e64272'
                          : '#e6e6e6',
                      borderColor:
                        filters.output === 'Activity on site' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus) {
                      handlePress('Activity on site');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'Activity on site'
                            ? '#fff'
                            : '#000',
                        fontWeight: '400',
                      },
                    ]}>
                    Activity on site
                  </Text>
                  {filteredSubscriptionStatus ? (
                    filters.selectedActivityOnSite.length > 0 && (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    )
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Have Children'
                          ? '#e64272'
                          : '#e6e6e6',
                      borderColor:
                        filters.output === 'Have Children' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus) {
                      handlePress('Have Children');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'Have Children' ? '#fff' : '#000',
                        fontWeight: '400',
                      },
                    ]}>
                    Have Children
                  </Text>
                  {filteredSubscriptionStatus ? (
                    filters.selectedHaveChildren.length > 0 && (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    )
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Photo' ? '#e64272' : '#e6e6e6',
                      borderColor: filters.output === 'Photo' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('Photo');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Photo' ? '#fff' : '#000',
                        fontWeight: '400',
                      },
                    ]}>
                    Photo
                  </Text>
                  {filteredSubscriptionStatus ? (
                    filters.selectedPhoto.length > 0 ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'CasteNoBar' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'CasteNoBar' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('CasteNoBar');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'CasteNoBar' ? '#fff' : '#000',
                        fontWeight: '400',
                      },
                    ]}>
                    CasteNoBar
                  </Text>
                  {filteredSubscriptionStatus ? (
                    filters.selectedcasteNoBar ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Country' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Country' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('Country');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Country' ? '#fff' : '#000',
                        fontWeight: '400',
                      },
                    ]}>
                    Country
                  </Text>
                  {filters.selectedcountry.length > 0 && (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                {filters.selectedcountry.length == 0 ? null : (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[
                      styles.touchableOpacity,
                      {
                        backgroundColor:
                          filters.output === 'State' ? '#e64272' : '#e6e6e6',
                        borderColor:
                          filters.output === 'State' ? '#fff' : '#ccc',
                        borderWidth: 1.5,
                      },
                    ]}
                    onPress={() => handlePress('State')}>
                    <Text
                      style={[
                        styles.text,
                        {
                          color: filters.output === 'State' ? '#fff' : '#000',
                          fontWeight: '400',
                        },
                      ]}>
                      State
                    </Text>
                    {filters.selectedState.length > 0 && (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                )}

                {filters.selectedState.length == 0 ? null : (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[
                      styles.touchableOpacity,
                      {
                        backgroundColor:
                          filters.output === 'City' ? '#e64272' : '#e6e6e6',
                        borderColor:
                          filters.output === 'City' ? '#fff' : '#ccc',
                        borderWidth: 1.5,
                      },
                    ]}
                    onPress={() => handlePress('City')}>
                    <Text
                      style={[
                        styles.text,
                        {
                          color: filters.output === 'City' ? '#fff' : '#000',
                          fontWeight: '400',
                        },
                      ]}>
                      Partner Prefered City
                    </Text>
                    {filters.selectedCity.length > 0 && (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                )}
                 <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Ethnicity' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Ethnicity' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('Ethnicity');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Ethnicity' ? '#fff' : '#000',
                        fontWeight: '400',
                      },
                    ]}>
                   Ethnicity
                  </Text>
                  {filters.selectedcountry.length > 0 && (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Income' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Income' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('Income');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Income' ? '#fff' : '#000',
                        fontWeight: '400',
                      },
                    ]}>
                    Income
                  </Text>
                  {(filters.selectedMinincome || filters.selectedMaxincome) && (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Employed In'
                          ? '#e64272'
                          : '#e6e6e6',
                      borderColor:
                        filters.output === 'Employed In' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('Employed In');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'Employed In' ? '#fff' : '#000',
                        fontWeight: '400',
                      },
                    ]}>
                    Employed In
                  </Text>
                  {filteredSubscriptionStatus ? (
                    filters.selectedEmployedIn.length > 0 ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                {filters.selectedEmployedIn[0] == 'Not Working' && (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[
                      styles.touchableOpacity,
                      {
                        backgroundColor:
                          filters.output === 'Not Working'
                            ? '#e64272'
                            : '#e6e6e6',
                        borderColor:
                          filters.output === 'Not Working' ? '#fff' : '#ccc',
                        borderWidth: 1.5,
                      },
                    ]}
                    onPress={() => {
                      handlePress('Not Working');
                    }}>
                    <Text
                      style={[
                        styles.text,
                        {
                          color:
                            filters.output === 'Not Working' ? '#fff' : '#000',
                          fontWeight:
                            filters.output === 'Not Working' ? '400' : '400',
                        },
                      ]}>
                      Reason
                    </Text>
                    {filters.selectednoworking.length > 0 && (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                )}

                {filters.selectedEmployedIn[0] ==
                  'Government/Public Sector' && (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[
                      styles.touchableOpacity,
                      {
                        backgroundColor:
                          filters.output === 'Government/Public Sector'
                            ? '#e64272'
                            : '#e6e6e6',
                        borderColor:
                          filters.output === 'Government/Public Sector'
                            ? '#fff'
                            : '#ccc',
                        borderWidth: 1.5,
                      },
                    ]}
                    onPress={() => {
                      handlePress('Orgnization Type');
                    }}>
                    <Text
                      style={[
                        styles.text,
                        {
                          color:
                            filters.output === 'Government/Public Sector'
                              ? '#fff'
                              : '#000',
                          fontWeight:
                            filters.output === 'Government/Public Sector'
                              ? '400'
                              : '400',
                        },
                      ]}>
                      Orgnization Type
                    </Text>
                    {filters.selectedorgnization.length > 0 && (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                )}

                {filters.selectedEmployedIn[0] == 'Private Sector' && (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[
                      styles.touchableOpacity,
                      {
                        backgroundColor:
                          filters.output === 'Private Sector'
                            ? '#e64272'
                            : '#e6e6e6',
                        borderColor:
                          filters.output === 'Private Sector' ? '#fff' : '#ccc',
                        borderWidth: 1.5,
                      },
                    ]}
                    onPress={() => {
                      handlePress('Private Sector');
                    }}>
                    <Text
                      style={[
                        styles.text,
                        {
                          color:
                            filters.output === 'Private Sector'
                              ? '#fff'
                              : '#000',
                          fontWeight:
                            filters.output === 'Private Sector' ? '400' : '400',
                        },
                      ]}>
                      Orgnization Name
                    </Text>
                    {filters.selectedorgnization.length > 0 && (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                )}

                {filters.selectedEmployedIn[0] == 'Business/Self Employe' && (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[
                      styles.touchableOpacity,
                      {
                        backgroundColor:
                          filters.output === 'Business/Self Employe'
                            ? '#e64272'
                            : '#e6e6e6',
                        borderColor:
                          filters.output === 'Business/Self Employe'
                            ? '#fff'
                            : '#ccc',
                        borderWidth: 1.5,
                      },
                    ]}
                    onPress={() => {
                      handlePress('Business/Self Employe');
                    }}>
                    <Text
                      style={[
                        styles.text,
                        {
                          color:
                            filters.output === 'Business/Self Employe'
                              ? '#fff'
                              : '#000',
                          fontWeight:
                            filters.output === 'Business/Self Employe'
                              ? '400'
                              : '400',
                        },
                      ]}>
                      Enter your Orgnization
                    </Text>
                    {filters.selectedorgnization.length > 0 && (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                )}

                {filters.selectedEmployedIn[0] !== 'Not Working' &&
                  (filters.selectedorgnization.includes('Central Govt') ||
                    filters.selectedorgnization.includes('State Govt')) && (
                    <TouchableOpacity
                      activeOpacity={0.8}
                      style={[
                        styles.touchableOpacity,
                        {
                          backgroundColor:
                            filters.output === 'Department Name'
                              ? '#e64272'
                              : '#e6e6e6',
                          borderColor:
                            filters.output === 'Department Name'
                              ? '#fff'
                              : '#ccc',
                          borderWidth: 1.5,
                        },
                      ]}
                      onPress={() => {
                        handlePress('Department Name');
                      }}>
                      <Text
                        style={[
                          styles.text,
                          {
                            color:
                              filters.output === 'Department Name'
                                ? '#fff'
                                : '#000',
                            fontWeight:
                              filters.output === 'Department Name'
                                ? '400'
                                : '400',
                          },
                        ]}>
                        Department Name
                      </Text>
                      {filters.selectedgovernmentDepartments.length > 0 && (
                        <View style={styles.activefilerStyle}>
                          <MyIcon
                            name="radio-button-on-outline"
                            color="#e64272"
                            size={20}
                          />
                        </View>
                      )}
                    </TouchableOpacity>
                  )}

                {/* Occupation */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Occupation' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Occupation' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('Occupation');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'Occupation' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'Occupation' ? '400' : '400',
                      },
                    ]}>
                    Occupation
                  </Text>
                  {filters.selectedOccupation.length > 0 && (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                {/* Education */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Education' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Education' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('Education');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Education' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'Education' ? '400' : '400',
                      },
                    ]}>
                    Education
                  </Text>
                  {filters.selectedEducation.length > 0 && (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                {/* Degree */}
                {selecteddegreesList.length === 0 ? null : (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[
                      styles.touchableOpacity,
                      {
                        backgroundColor:
                          filters.output === 'Degree' ? '#e64272' : '#e6e6e6',
                        borderColor:
                          filters.output === 'Degree' ? '#fff' : '#ccc',
                        borderWidth: 1.5,
                      },
                    ]}
                    onPress={() => {
                      if (filteredSubscriptionStatus) {
                        handlePress('Degree');
                      } else {
                        setModalVisible(true);
                      }
                    }}>
                    <Text
                      style={[
                        styles.text,
                        {
                          color: filters.output === 'Degree' ? '#fff' : '#000',
                          fontWeight:
                            filters.output === 'Degree' ? '400' : '400',
                        },
                      ]}>
                      Degree
                    </Text>

                    {filteredSubscriptionStatus ? (
                      filters.selectedDegree.length > 0 ? (
                        <View style={styles.activefilerStyle}>
                          <MyIcon
                            name="radio-button-on-outline"
                            color="#e64272"
                            size={20}
                          />
                        </View>
                      ) : null
                    ) : (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="lock-closed-sharp"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                )}

                {/* Height */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Height' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Height' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('Height');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Height' ? '#fff' : '#000',
                        fontWeight: filters.output === 'Height' ? '400' : '400',
                      },
                    ]}>
                    Height
                  </Text>
                  {(filters.minHeight || filters.maxHeight) && (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                {/* Age */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Age' ? '#e64272' : '#e6e6e6',
                      borderColor: filters.output === 'Age' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('Age');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Age' ? '#fff' : '#000',
                        fontWeight: filters.output === 'Age' ? '400' : '400',
                      },
                    ]}>
                    Age
                  </Text>
                  {(filters.selectedMinage || filters.selectedMaxage) && (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                {/* Diet */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Diet' ? '#e64272' : '#e6e6e6',
                      borderColor: filters.output === 'Diet' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('Diet');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Diet' ? '#fff' : '#000',
                        fontWeight: filters.output === 'Diet' ? '400' : '400',
                      },
                    ]}>
                    Diet
                  </Text>
                  {filters.selectedDiet.length > 0 && (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                {/* Marital Status */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Marital Status'
                          ? '#e64272'
                          : '#e6e6e6',
                      borderColor:
                        filters.output === 'Marital Status' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('Marital Status');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'Marital Status' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'Marital Status' ? '400' : '400',
                      },
                    ]}>
                    Marital Status
                  </Text>
                  {filters.selectedMaritalStatus.length > 0 && (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                {/* Manglik */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Manglik' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Manglik' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('Manglik');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Manglik' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'Manglik' ? '400' : '400',
                      },
                    ]}>
                    Manglik
                  </Text>
                  {filters.selectedManglik.length > 0 && (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                {/* Family Size */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'FamilySize' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'FamilySize' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus) {
                      handlePress('FamilySize');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'FamilySize' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'FamilySize' ? '400' : '400',
                      },
                    ]}>
                    FamilySize
                  </Text>
                  {filteredSubscriptionStatus ? (
                    filters.familySize ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                {partnerData?.country > 0 ||
                  (countryInputValue?.length > 0 && (
                    <TouchableOpacity
                      activeOpacity={0.8}
                      style={[
                        styles.touchableOpacity,
                        {
                          backgroundColor:
                            filters.output === 'Family Based Out'
                              ? '#e64272'
                              : '#e6e6e6',
                          borderColor:
                            filters.output === 'Family Based Out'
                              ? '#fff'
                              : '#ccc',
                          borderWidth: 1.5,
                        },
                      ]}
                      onPress={async () => {
                        handlePress('Family Based Out');
                      }}>
                      <Text
                        style={[
                          styles.text,
                          {
                            color:
                              filters.output === 'Family Based Out'
                                ? '#fff'
                                : '#000',
                            fontWeight:
                              filters.output === 'Family Based Out'
                                ? '400'
                                : '400',
                          },
                        ]}>
                        Family Based Out
                      </Text>
                      {filters.familyBasedOut.length > 0 ? (
                        <View style={styles.activefilerStyle}>
                          <MyIcon
                            name="radio-button-on-outline"
                            color="#e64272"
                            size={20}
                          />
                        </View>
                      ) : null}
                    </TouchableOpacity>
                  ))}

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'DressingSense'
                          ? '#e64272'
                          : '#e6e6e6',
                      borderColor:
                        filters.output === 'DressingSense' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('DressingSense');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'DressingSense' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'DressingSense' ? '400' : '400',
                      },
                    ]}>
                    Dressing Sense
                  </Text>

                  {filteredSubscriptionStatus ? (
                    filters.dressingSense.length > 0 ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Body Type' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Body Type' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('Body Type');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Body Type' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'Body Type' ? '400' : '400',
                      },
                    ]}>
                    Body Type
                  </Text>
                  {filteredSubscriptionStatus ? (
                    filters.selectedbodyType.length > 0 ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Face Cut' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Face Cut' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('Face Cut');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Face Cut' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'Face Cut' ? '400' : '400',
                      },
                    ]}>
                    Face Cut
                  </Text>
                  {filteredSubscriptionStatus ? (
                    filters.selectedfaceCut.length > 0 ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Sisters' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Sisters' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('Sisters');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Sisters' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'Sisters' ? '400' : '400',
                      },
                    ]}>
                    Sisters
                  </Text>
                  {filteredSubscriptionStatus ? (
                    filters.selectedSistersCount ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Brothers' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Brothers' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('Brothers');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Brothers' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'Brothers' ? '400' : '400',
                      },
                    ]}>
                    Brothers
                  </Text>
                  {filteredSubscriptionStatus ? (
                    filters.selectedBrothersCount ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'HealthIssues'
                          ? '#e64272'
                          : '#e6e6e6',
                      borderColor:
                        filters.output === 'HealthIssues' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('HealthIssues');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'HealthIssues' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'HealthIssues' ? '400' : '400',
                      },
                    ]}>
                    Health Issues
                  </Text>
                  {filters.healthIssues.length > 0 ? (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  ) : null}
                </TouchableOpacity>

                {/* {partnerData?.country > 0 || countryInputValue?.length > 0 && <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        output === 'Preferred City' ? '#fff' : '#e6e6e6',
                    },
                  ]}
                  onPress={async () => {
                    handlePress('Preferred City')
                  }}
                >
                  <Text style={[styles.text]}>Preferred City</Text>
                  {preferredCity.length > 0 ?
                    <View style={styles.activefilerStyle}>
                      <MyIcon name='radio-button-on-outline' color='#e64272' size={20} />
                    </View> : null}
                </TouchableOpacity>} */}

                {partnerData?.country > 0 ||
                  (countryInputValue?.length > 0 && (
                    <TouchableOpacity
                      activeOpacity={0.8}
                      style={[
                        styles.touchableOpacity,
                        {
                          backgroundColor:
                            filters.output === 'Transfer Location'
                              ? '#e64272'
                              : '#e6e6e6',
                          borderColor:
                            filters.output === 'Transfer Location'
                              ? '#fff'
                              : '#ccc',
                          borderWidth: 1.5,
                        },
                      ]}
                      onPress={() => {
                        if (filteredSubscriptionStatus == true) {
                          handlePress('Transfer Location');
                        } else {
                          setModalVisible(true);
                        }
                      }}>
                      <Text
                        style={[
                          styles.text,
                          {
                            color:
                              filters.output === 'Transfer Location'
                                ? '#fff'
                                : '#000',
                            fontWeight:
                              filters.output === 'Transfer Location'
                                ? '400'
                                : '400',
                          },
                        ]}>
                        Possible Transfer Location
                      </Text>

                      {filteredSubscriptionStatus ? (
                        transferLocationCityInputValue.length > 0 ? (
                          <View style={styles.activefilerStyle}>
                            <MyIcon
                              name="radio-button-on-outline"
                              color="#e64272"
                              size={20}
                            />
                          </View>
                        ) : null
                      ) : (
                        <View style={styles.activefilerStyle}>
                          <MyIcon
                            name="lock-closed-sharp"
                            color="#e64272"
                            size={20}
                          />
                        </View>
                      )}
                    </TouchableOpacity>
                  ))}

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Hobbies' ? '#e64272' : '#e6e6e6',
                      borderColor:
                        filters.output === 'Hobbies' ? '#fff' : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('Hobbies');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: filters.output === 'Hobbies' ? '#fff' : '#000',
                        fontWeight:
                          filters.output === 'Hobbies' ? '400' : '400',
                      },
                    ]}>
                    Hobbies & Activities
                  </Text>
                  {filteredSubscriptionStatus ? (
                    filters.selectedhobbies.length > 0 ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'EyesightRequirement'
                          ? '#e64272'
                          : '#e6e6e6',
                      borderColor:
                        filters.output === 'EyesightRequirement'
                          ? '#fff'
                          : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    handlePress('EyesightRequirement');
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'EyesightRequirement'
                            ? '#fff'
                            : '#000',
                        fontWeight:
                          filters.output === 'EyesightRequirement'
                            ? '400'
                            : '400',
                      },
                    ]}>
                    Eyesight Requirement
                  </Text>
                  {filters.eyesightRequirement ? (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="radio-button-on-outline"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  ) : null}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'ExpectedPeriodofMarriage'
                          ? '#e64272'
                          : '#e6e6e6',
                      borderColor:
                        filters.output === 'ExpectedPeriodofMarriage'
                          ? '#fff'
                          : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('ExpectedPeriodofMarriage');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'ExpectedPeriodofMarriage'
                            ? '#fff'
                            : '#000',
                        fontWeight:
                          filters.output === 'ExpectedPeriodofMarriage'
                            ? '400'
                            : '400',
                      },
                    ]}>
                    Expected Period of Marriage
                  </Text>

                  {filteredSubscriptionStatus ? (
                    filters.marriageDuration ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'InterestedSettlingInAbroad'
                          ? '#e64272'
                          : '#e6e6e6',
                      borderColor:
                        filters.output === 'InterestedSettlingInAbroad'
                          ? '#fff'
                          : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('InterestedSettlingInAbroad');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'InterestedSettlingInAbroad'
                            ? '#fff'
                            : '#000',
                        fontWeight:
                          filters.output === 'InterestedSettlingInAbroad'
                            ? '400'
                            : '400',
                      },
                    ]}>
                    Interested Settling In Abroad
                  </Text>

                  {filteredSubscriptionStatus ? (
                    filters.selectedSettleInAbroad ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.touchableOpacity,
                    {
                      backgroundColor:
                        filters.output === 'Profile Handle By'
                          ? '#e64272'
                          : '#e6e6e6',
                      borderColor:
                        filters.output === 'Profile Handle By'
                          ? '#fff'
                          : '#ccc',
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => {
                    if (filteredSubscriptionStatus == true) {
                      handlePress('Profile Handle By');
                    } else {
                      setModalVisible(true);
                    }
                  }}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color:
                          filters.output === 'Profile Handle By'
                            ? '#fff'
                            : '#000',
                        fontWeight:
                          filters.output === 'Profile Handle By'
                            ? '400'
                            : '400',
                      },
                    ]}>
                    Profile Handle By
                  </Text>

                  {filteredSubscriptionStatus ? (
                    filters.selectedProfilehandleBy ? (
                      <View style={styles.activefilerStyle}>
                        <MyIcon
                          name="radio-button-on-outline"
                          color="#e64272"
                          size={20}
                        />
                      </View>
                    ) : null
                  ) : (
                    <View style={styles.activefilerStyle}>
                      <MyIcon
                        name="lock-closed-sharp"
                        color="#e64272"
                        size={20}
                      />
                    </View>
                  )}
                </TouchableOpacity>
                
              </ScrollView>

              {/* Right side panel with filter options */}
             <View style={{flex: 1.5, backgroundColor: '#fff'}}>
                {(() => {
                  switch (filters.output) {
                    case 'Type of Matches':
                      return (
                        <View
                          pointerEvents="none"
                          style={{
                            marginHorizontal: wp('5'),
                            marginVertical: hp('3'),
                          }}>
                          <TouchableOpacity
                            activeOpacity={0.8}
                            style={{
                              paddingVertical: 10,
                              borderRadius: 4,
                              justifyContent: 'flex-end',
                              alignItems: 'flex-end',
                            }}
                            onPress={() =>
                              setFilters(prev => ({
                                ...prev,
                                selectedIndex: '',
                                selectedTypeOfMatch: '',
                              }))
                            }>
                            <Text
                              style={{
                                color: '#000',
                                fontSize: 16,
                                fontWeight: 'bold',
                                bottom: hp('1'),
                              }}>
                              Clear All
                            </Text>
                          </TouchableOpacity>
                          <CustomFlatList
                            data={TypeofMatchesData}
                            renderItem={({item, index}) => (
                              <Checkbox
                                label={item}
                                checked={index === filters.selectedIndex1}
                                onChange={() => {
                                  console.log(
                                    'Selected index:',
                                    index,
                                    'Value:',
                                    item,
                                  );
                                  setFilters(prev => ({
                                    ...prev,
                                    selectedIndex1: index,
                                    selectedTypeOfMatch: item,
                                  }));
                                }}
                              />
                            )}
                            keyExtractor={(item, index) => index.toString()}
                          />
                        </View>
                      );
                    case 'Online status':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('5'),
                            marginVertical: hp('3'),
                          }}>
                          <View
                            style={{
                              justifyContent: 'flex-end',
                              alignItems: 'flex-end',
                            }}>
                            <TouchableOpacity
                              activeOpacity={0.8}
                              style={{
                                paddingVertical: 10,
                                borderRadius: 4,
                                justifyContent: 'flex-end',
                              }}
                              onPress={() =>
                                setFilters(prev => ({
                                  ...prev,
                                  selectedIndex1: '',
                                  selectedOnlinestatus: '',
                                }))
                              }>
                              <Text
                                style={{
                                  color: '#000',
                                  fontSize: 16,
                                  fontWeight: 'bold',
                                  bottom: hp('1'),
                                }}>
                                Clear All
                              </Text>
                            </TouchableOpacity>
                          </View>
                          <CustomFlatList
                            data={Onlinestatusdata}
                            renderItem={({item, index}) => (
                              <Checkbox
                                label={item}
                                checked={index === filters.selectedIndex1} // Use filters.selectedIndex1
                                onChange={() => {
                                  setFilters(prev => ({
                                    ...prev,
                                    selectedIndex1: index, // Update selectedIndex1
                                    selectedOnlinestatus:
                                      item === 'Online Profiles'
                                        ? 'Online'
                                        : 'Offline', // Conditionally set the online status
                                  }));
                                }}
                              />
                            )}
                            keyExtractor={(item, index) => index.toString()}
                          />
                        </View>
                      );
                    case 'Paid Members':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('5'),
                            marginVertical: hp('3'),
                          }}>
                          <View
                            style={{
                              justifyContent: 'flex-end',
                              alignItems: 'flex-end',
                            }}>
                            <TouchableOpacity
                              activeOpacity={0.8}
                              style={{
                                paddingVertical: 10,
                                borderRadius: 4,
                                justifyContent: 'flex-end',
                              }}
                              onPress={() =>
                                setFilters(prev => ({
                                  ...prev,
                                  selectedIndex1: '',
                                  paidUser: '',
                                }))
                              }>
                              <Text
                                style={{
                                  color: '#000',
                                  fontSize: 16,
                                  fontWeight: 'bold',
                                  bottom: hp('1'),
                                }}>
                                Clear All
                              </Text>
                            </TouchableOpacity>
                          </View>
                          <CustomFlatList
                            data={PaidMembersData}
                            renderItem={({item, index}) => (
                              <Checkbox
                                label={item}
                                checked={index === filters.selectedIndex1}
                                onChange={() => {
                                  setFilters(prev => ({
                                    ...prev,
                                    selectedIndex1: index,
                                    paidUser: item === 'Active' ? 'active' : 'inactive',
                                  }));
                                }}
                              />
                            )}
                            keyExtractor={(item, index) => index.toString()}
                          />
                        </View>
                      );
                    case 'Religion':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            flex: 1,
                          }}>
                          <MultipleSelectCheckbox
                            allNeed={true}
                            options={DropdownValues.religionData1.map(val => ({
                              label: val,
                              value: val,
                            }))}
                            selectedItems={filters.selectedReligion} // Use filters.selectedReligion
                            onSelectedItemsChange={selected => {
                              setFilters(prev => ({
                                ...prev,
                                selectedReligion: selected, // Update selectedReligion in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Mother Tongue':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            flex: 1,
                          }}>
                          <MultipleSelectCheckbox
                            allNeed={true}
                            options={DropdownValues.motherTongueData1.map(
                              value => ({
                                label: value,
                                value: value,
                              }),
                            )}
                            selectedItems={filters.selectedMotherTongue} // Use filters.selectedMotherTongue
                            onSelectedItemsChange={selected => {
                              setFilters(prev => ({
                                ...prev,
                                selectedMotherTongue: selected, // Update selectedMotherTongue in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Activity on site':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            singleSelect={true}
                            options={DropdownValues.ActivityonsiteList.map(
                              value => ({
                                label: value,
                                value: value,
                              }),
                            )}
                            selectedItems={filters.selectedActivityOnSite} // Use filters.selectedActivityOnSite
                            onSelectedItemsChange={selected => {
                              setFilters(prev => ({
                                ...prev,
                                selectedActivityOnSite: selected, // Update selectedActivityOnSite in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Have Children':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            allNeed={false}
                            options={DropdownValues.CasteNoBarList.map(
                              value => ({
                                label: value,
                                value: value,
                              }),
                            )}
                            selectedItems={filters.selectedHaveChildren} // Use filters.selectedHaveChildren
                            onSelectedItemsChange={selected => {
                              setFilters(prev => ({
                                ...prev,
                                selectedHaveChildren: selected, // Update selectedHaveChildren in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Photo':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            singleSelect={true}
                            allNeed={false}
                            options={DropdownValues.PhotoList.map(value => ({
                              label: value,
                              value: value,
                            }))}
                            selectedItems={filters.selectedPhoto} // Use filters.selectedPhoto
                            onSelectedItemsChange={text => {
                              setFilters(prev => ({
                                ...prev,
                                selectedPhoto: text, // Update selectedPhoto in filters
                              }));
                            }}
                          />
                        </View>

                        // <View
                        //   style={{
                        //     marginHorizontal: wp('3'),
                        //     marginTop: hp('3'),
                        //   }}>
                        //   <CustomPicker
                        //     customPickerContainer={{
                        //       paddingHorizontal: wp('0'),
                        //       paddingVertical: hp('0'),
                        //       marginTop: hp('0'),
                        //       marginBottom: hp('1'),
                        //       backgroundColor: 'transparent',
                        //     }}
                        //     label="Photo"
                        //     selectedValue={marriageDuration}
                        //     onValueChange={itemValue =>
                        //       setSelectedPhoto(itemValue)
                        //     }
                        //     options={DropdownValues.PhotoList}
                        //     error={'' /* Add error handling if needed */ || undefined} // Ensure this is always a string or undefined
                        //   />
                        // </View>
                      );

                    case 'Cast Group':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            flex: 1,
                          }}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.Caste_Group.map(value => ({
                              label: value,
                              value: value,
                            }))}
                            selectedItems={filters.selectedCaste} // Use filters.selectedCaste
                            onSelectedItemsChange={items => {
                              setFilters(prev => ({
                                ...prev,
                                selectedCaste: items, // Update selectedCaste in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Subcaste':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            flex: 1,
                          }}>
                          <MultipleSelectCheckbox
                            options={religionsWithCastes.map(value => ({
                              label: value,
                              value: value,
                            }))}
                            selectedItems={filters.selectedSubCaste} // Use filters.selectedSubCaste
                            onSelectedItemsChange={items => {
                              setFilters(prev => ({
                                ...prev,
                                selectedSubCaste: items, // Update selectedSubCaste in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'CasteNoBar':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                          }}>
                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('0'),
                              backgroundColor: 'transparent',
                            }}
                            label="CasteNoBar"
                            selectedValue={filters.selectedcasteNoBar} // Bind to filters.selectedCasteNoBar
                            onValueChange={itemValue => {
                              setFilters(prev => ({
                                ...prev,
                                selectedcasteNoBar: itemValue, // Update selectedCasteNoBar in filters
                              }));

                              if (itemValue === 'Yes') {
                                setFilters(prev => ({
                                  ...prev,
                                  selectedSubCaste: [], // Reset selectedSubCaste when Yes is selected
                                  selectedCaste: [], // Reset selectedCaste when Yes is selected
                                }));
                              }
                            }}
                            options={DropdownValues.CasteNoBarList}
                            error={undefined}
                          />
                        </View>
                      );

                    case 'Country':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            flex: 1,
                          }}>
                          <MultipleSelectCheckbox1
                            searchInput={true}
                            singleSelect={false}
                            options={Countries_States_Cities?.map(
                              (val: any) => ({
                                value: val.name,
                                label: val.name,
                              }),
                            )}
                            selectedItems={filters.selectedcountry} // Bind to filters.selectedCountry
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectedcountry: selectedItems, // Update selectedCountry in filters
                              }));
                            }}
                          />
                        </View>
                      );
                    case 'State':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            flex: 1,
                          }}>
                          <MultipleSelectCheckbox1
                            searchInput={true}
                            singleSelect={false}
                            options={statesList.map((val: any) => ({
                              value: val.name,
                              label: val.name,
                            }))}
                            selectedItems={filters.selectedState} // Bind to filters.selectedState
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectedState: selectedItems, // Update selectedState in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'City':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            flex: 1,
                          }}>
                          <MultipleSelectCheckbox1
                            searchInput={true}
                            singleSelect={false}
                            options={citiesList.map((val: any) => ({
                              value: val.name,
                              label: val.name,
                            }))}
                            selectedItems={filters.selectedCity} // Bind to filters.selectedCity
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectedCity: selectedItems, // Update selectedCity in filters
                              }));
                            }}
                          />
                        </View>
                      );
                    
                      case 'Ethnicity':
                        return (
                          <View
                            style={{
                              marginHorizontal: wp('3'),
                              flex: 1,
                            }}>
                            <MultipleSelectCheckbox
                              allNeed={true}
                              options={DropdownValues.EthnicityData.map(val => ({
                                label: val,
                                value: val,
                              }))}
                              selectedItems={filters.selectedEthnicity} // Use filters.selectedReligion
                              onSelectedItemsChange={selected => {
                                setFilters(prev => ({
                                  ...prev,
                                  selectedEthnicity: selected, // Update selectedReligion in filters
                                }));
                              }}
                            />
                          </View>
                        );
                    case 'Income':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                          }}>
                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('1'),
                              backgroundColor: 'transparent',
                            }}
                            label="Min Income"
                            selectedValue={filters.selectedMinincome} // Bind to filters.selectedMinincome
                            onValueChange={itemValue => {
                              const minIncome = extractNumericValue(itemValue);
                              const maxIncome = extractNumericValue(
                                filters.selectedMaxincome,
                              ); // Use filters.selectedMaxincome
                              if (maxIncome && minIncome > maxIncome) {
                                Alert.alert(
                                  'Minimum income cannot exceed maximum income.',
                                );
                                setFilters(prev => ({
                                  ...prev,
                                  selectedMinincome: '', // Reset selectedMinincome inside filters state
                                }));
                                return;
                              }
                              setFilters(prev => ({
                                ...prev,
                                selectedMinincome: itemValue, // Update selectedMinincome inside filters state
                              }));
                            }}
                            options={DropdownValues.incomeRanges1.map(
                              val => val.min,
                            )}
                            error={'' || undefined}
                          />

                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('0'),
                              backgroundColor: 'transparent',
                            }}
                            label="Max Income"
                            selectedValue={filters.selectedMaxincome} // Bind to filters.selectedMaxincome
                            onValueChange={itemValue => {
                              const minIncome = extractNumericValue(
                                filters.selectedMinincome,
                              ); // Use filters.selectedMinincome
                              const maxIncome = extractNumericValue(itemValue);
                              if (maxIncome < minIncome) {
                                Alert.alert(
                                  'Maximum income cannot be less than minimum income.',
                                );
                                setFilters(prev => ({
                                  ...prev,
                                  selectedMaxincome: '', // Reset selectedMaxincome inside filters state
                                }));
                                return;
                              }
                              setFilters(prev => ({
                                ...prev,
                                selectedMaxincome: itemValue, // Update selectedMaxincome inside filters state
                              }));
                            }}
                            options={DropdownValues.incomeRanges1.map(
                              val => val.min,
                            )}
                            error={'' || undefined} // Handle error if needed
                          />
                        </View>
                      );

                    case 'Employed In':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            flex: 1,
                          }}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.employedInItems}
                            selectedItems={filters.selectedEmployedIn} // Bind to filters.selectedEmployedIn
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectedEmployedIn: selectedItems, // Update selectedEmployedIn in filters state
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Not Working':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.notWorkingType.map(
                              value => ({
                                label: value,
                                value: value,
                              }),
                            )}
                            selectedItems={filters.selectednoworking} // Use filters state
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectednoworking: selectedItems, // Update selectednoworking in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Department Name':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.stateGovernmentDepartments.map(
                              value => ({
                                label: value,
                                value: value,
                              }),
                            )}
                            selectedItems={
                              filters.selectedgovernmentDepartments
                            } // Use filters state
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectedgovernmentDepartments: selectedItems, // Update selectedgovernmentDepartments in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Orgnization Type':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.orgnizationType.map(
                              value => ({
                                label: value,
                                value: value,
                              }),
                            )}
                            selectedItems={filters.selectedorgnization} // Use filters state
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectedorgnization: selectedItems, // Update selectedorgnization in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Private Sector':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.orgnizationName.map(
                              value => ({
                                label: value,
                                value: value,
                              }),
                            )}
                            selectedItems={filters.selectedorgnizationName} // Use filters state
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectedorgnizationName: selectedItems, // Update selectedorgnizationName in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Business / Self Employe':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.stateGovernmentDepartments.map(
                              value => ({
                                label: value,
                                value: value,
                              }),
                            )}
                            selectedItems={filters.selectedorgnizationName} // Use filters state
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectedorgnizationName: selectedItems, // Update selectedorgnizationName in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Education':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.education.map(value => ({
                              label: value,
                              value: value,
                            }))}
                            selectedItems={filters.selectedEducation} // Use filters state
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectedEducation: selectedItems, // Update selectedEducation in filters
                              }));
                            }}
                          />
                        </View>
                      );
                    case 'Marital Status':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.maritalStatusOptions.map(
                              value => ({
                                label: value,
                                value: value,
                              }),
                            )}
                            selectedItems={filters.selectedMaritalStatus} // Use filters state
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectedMaritalStatus: selectedItems, // Update selectedMaritalStatus in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Manglik':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.ManglikItems.map(value => ({
                              label: value,
                              value: value,
                            }))}
                            selectedItems={filters.selectedManglik} // Use filters state
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectedManglik: selectedItems, // Update selectedManglik in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Diet':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.diet.map(value => ({
                              label: value,
                              value: value,
                            }))}
                            selectedItems={filters.selectedDiet} // Use filters state
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectedDiet: selectedItems, // Update selectedDiet in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Occupation':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.occupation.map(value => ({
                              label: value,
                              value: value,
                            }))}
                            selectedItems={filters.selectedOccupation} // Use filters state
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                selectedOccupation: selectedItems, // Update selectedOccupation in filters
                              }));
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
                              'Science & Research',
                              'Software & IT',
                              'Social Media Influencer',
                            ]}
                            lengths={[
                              4, 4, 2, 3, 1, 5, 2, 17, 3, 6, 4, 1, 2, 1, 2, 3,
                              8, 5, 6, 3,
                            ]}
                          />
                        </View>
                      );

                    case 'Preferred City':
                      return (
                        <View style={{flex: 1, marginHorizontal: wp('3')}}>
                          <MultipleSelectCheckbox1
                            searchInput={true}
                            singleSelect={false}
                            options={citiesListonly.map((val: any) => ({
                              value: val.name,
                              label: val.name,
                            }))}
                            selectedItems={filters.preferredCity} // Use filters state
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                preferredCity: selectedItems, // Update preferredCity in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Transfer Location':
                      return (
                        <View style={{flex: 1, marginHorizontal: wp('3')}}>
                          <MultipleSelectCheckbox1
                            searchInput={true}
                            singleSelect={false}
                            options={citiesListonly.map((val: any) => ({
                              value: val.name,
                              label: val.name,
                            }))}
                            selectedItems={filters.transferLocation} // Use filters state
                            onSelectedItemsChange={selectedItems => {
                              setFilters(prev => ({
                                ...prev,
                                transferLocation: selectedItems, // Update transferLocation in filters
                              }));
                            }}
                          />
                        </View>
                      );

                    case 'Degree':
                      return (
                        <View style={{marginHorizontal: wp('3'), flex: 1}}>
                          <MultipleSelectCheckbox
                            options={selecteddegreesList.map(value => ({
                              label: value,
                              value: value,
                            }))}
                            selectedItems={filters.selectedDegree}
                            onSelectedItemsChange={selectedItems =>
                              setFilters({
                                ...filters,
                                selectedDegree: selectedItems,
                              })
                            }
                          />
                        </View>
                      );

                    case 'Age':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                          }}>
                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('1'),
                              backgroundColor: 'transparent',
                            }}
                            label="Min Age"
                            selectedValue={filters.selectedMinage}
                            onValueChange={itemValue => {
                              const newAgeMin = itemValue.replace(' years', '');
                              if (
                                newAgeMin &&
                                filters.selectedMinage &&
                                parseInt(newAgeMin) >
                                  parseInt(filters.selectedMinage)
                              ) {
                                Alert.alert(
                                  'Min Age cannot be greater than Max Age',
                                );
                                return;
                              }
                              setFilters({
                                ...filters,
                                selectedMinage: itemValue,
                              });
                            }}
                            options={
                              userInformation?.gender == 'Male'
                                ? DropdownValues?.MinageData.slice(0)
                                : DropdownValues?.MinageData.slice(3)
                            }
                          />
                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('0'),
                              backgroundColor: 'transparent',
                            }}
                            label="Max Age"
                            selectedValue={filters.selectedMaxage}
                            onValueChange={itemValue => {
                              const newAgeMax = itemValue.replace(' years', '');
                              if (
                                newAgeMax &&
                                filters.selectedMaxage &&
                                parseInt(newAgeMax) <
                                  parseInt(filters.selectedMinage)
                              ) {
                                Alert.alert(
                                  'Max Age cannot be less than Min Age',
                                );
                                return;
                              }
                              setFilters({
                                ...filters,
                                selectedMaxage: itemValue,
                              });
                            }}
                            options={
                              userInformation?.gender == 'Male'
                                ? DropdownValues?.MinageData.slice(0)
                                : DropdownValues?.MinageData.slice(3)
                            }
                          />
                        </View>
                      );

                    case 'FamilySize':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                          }}>
                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('0'),
                              backgroundColor: 'transparent',
                            }}
                            label="Family Size"
                            selectedValue={filters.familySize}
                            onValueChange={itemValue =>
                              setFilters({...filters, familySize: itemValue})
                            }
                            options={DropdownValues.familySize}
                          />
                        </View>
                      );

                    case 'Family Based Out':
                      return (
                        <View style={{flex: 1, marginHorizontal: wp('3')}}>
                          <MultipleSelectCheckbox1
                            searchInput={true}
                            singleSelect={true}
                            options={citiesListonly.map((val: any) => ({
                              value: val.name,
                              label: val.name,
                            }))}
                            selectedItems={filters.familyBasedOut}
                            onSelectedItemsChange={selectedItems =>
                              setFilters({
                                ...filters,
                                familyBasedOut: selectedItems,
                              })
                            }
                          />
                        </View>
                      );

                    case 'Face Cut':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                            flex: 1,
                          }}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.faceCut.map(value => ({
                              label: value,
                              value: value,
                            }))}
                            selectedItems={filters.selectedfaceCut}
                            onSelectedItemsChange={selectedItems =>
                              setFilters({
                                ...filters,
                                selectedfaceCut: selectedItems,
                              })
                            }
                          />
                        </View>
                      );

                    case 'Body Type':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                            flex: 1,
                          }}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.bodyType.map(value => ({
                              label: value,
                              value: value,
                            }))}
                            selectedItems={filters.selectedbodyType}
                            onSelectedItemsChange={selectedItems =>
                              setFilters({
                                ...filters,
                                selectedbodyType: selectedItems,
                              })
                            }
                          />
                        </View>
                      );

                    case 'Sisters':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                            flex: 1,
                          }}>
                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('0'),
                              backgroundColor: 'transparent',
                            }}
                            label="Sisters"
                            selectedValue={filters.selectedSistersCount}
                            onValueChange={itemValue =>
                              setFilters({
                                ...filters,
                                selectedSistersCount: itemValue,
                              })
                            }
                            options={DropdownValues.sisterCount}
                          />
                        </View>
                      );

                    case 'Brothers':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                            flex: 1,
                          }}>
                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('0'),
                              backgroundColor: 'transparent',
                            }}
                            label="Brothers"
                            selectedValue={filters.selectedBrothersCount}
                            onValueChange={itemValue =>
                              setFilters({
                                ...filters,
                                selectedBrothersCount: itemValue,
                              })
                            }
                            options={DropdownValues.brotherCount}
                          />
                        </View>
                      );

                    case 'DressingSense':
                      const dressingOptions =
                      userInformation?.gender === 'Male'
                        ? DropdownValues.dressingSenseFemale
                        : DropdownValues.dressingSenseMale;
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                            flex: 1,
                          }}>
                          <MultipleSelectCheckbox
                            options={dressingOptions.map(
                              value => ({
                                label: value,
                                value: value,
                              }),
                            )}
                            selectedItems={filters.dressingSense}
                            onSelectedItemsChange={selectedItems =>
                              setFilters({
                                ...filters,
                                dressingSense: selectedItems,
                              })
                            }
                          />
                        </View>
                      );

                    case 'HealthIssues':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                            flex: 1,
                          }}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.healthIssues.map(value => ({
                              label: value,
                              value: value,
                            }))}
                            selectedItems={filters.healthIssues}
                            onSelectedItemsChange={selectedItems =>
                              setFilters({
                                ...filters,
                                healthIssues: selectedItems,
                              })
                            }
                          />
                        </View>
                      );

                    case 'Height':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                          }}>
                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('1'),
                              backgroundColor: 'transparent',
                            }}
                            label="Min Height"
                            selectedValue={filters.minHeight}
                            onValueChange={itemValue => {
                              if (
                                filters.maxHeight &&
                                itemValue > filters.minHeight
                              ) {
                                Alert.alert(
                                  'Min Height cannot be greater than Max Height',
                                );
                                setFilters(prev => ({
                                  ...prev,
                                  minHeight: null,
                                }));
                                return;
                              }
                              setFilters(prev => ({
                                ...prev,
                                minHeight: itemValue,
                              }));
                            }}
                            options={DropdownValues.heightOptions}
                            error={'' || undefined}
                          />
                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('0'),
                              backgroundColor: 'transparent',
                            }}
                            label="Max Height"
                            selectedValue={filters.maxHeight}
                            onValueChange={itemValue => {
                              const isSelectable = compareMatchHeight(
                                itemValue,
                                `${filters.minHeight}`,
                              );
                              if (isSelectable) {
                                setFilters(prev => ({
                                  ...prev,
                                  maxHeight: itemValue,
                                }));
                              } else {
                                setFilters(prev => ({
                                  ...prev,
                                  maxHeight: null,
                                }));
                                Alert.alert(
                                  'Max Height cannot be less than Min Height',
                                );
                              }
                            }}
                            options={DropdownValues.heightOptions}
                            error={'' || undefined}
                          />
                        </View>
                      );

                    case 'Hobbies':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                            flex: 1,
                          }}>
                          <MultipleSelectCheckbox
                            options={DropdownValues.hobbiesList.map(value => ({
                              label: value,
                              value: value,
                            }))}
                            selectedItems={filters.selectedhobbies}
                            onSelectedItemsChange={selectedItems =>
                              setFilters(prev => ({
                                ...prev,
                                selectedhobbies: selectedItems,
                              }))
                            }
                          />
                        </View>
                      );

                    case 'EyesightRequirement':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                          }}>
                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('1'),
                              backgroundColor: 'transparent',
                            }}
                            label="Eyesight Requirement"
                            selectedValue={filters.eyesightRequirement}
                            onValueChange={itemValue =>
                              setFilters(prev => ({
                                ...prev,
                                eyesightRequirement: itemValue,
                              }))
                            }
                            options={DropdownValues.eyesightRequirementList}
                            error={'' || undefined}
                          />
                        </View>
                      );

                    case 'ExpectedPeriodofMarriage':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                          }}>
                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('1'),
                              backgroundColor: 'transparent',
                            }}
                            label="Expected Period of Marriage"
                            selectedValue={filters.marriageDuration}
                            onValueChange={itemValue =>
                              setFilters(prev => ({
                                ...prev,
                                marriageDuration: itemValue,
                              }))
                            }
                            options={DropdownValues.expectedPeriodMarriage}
                            error={'' || undefined}
                          />
                        </View>
                      );

                    case 'InterestedSettlingInAbroad':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                          }}>
                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('1'),
                              backgroundColor: 'transparent',
                            }}
                            label="Interested Settling In Abroad"
                            selectedValue={filters.selectedSettleInAbroad}
                            onValueChange={itemValue =>
                              setFilters(prev => ({
                                ...prev,
                                selectedSettleInAbroad: itemValue,
                              }))
                            }
                            options={DropdownValues.settleInAbroad}
                            error={'' || undefined}
                          />
                        </View>
                      );

                    case 'Profile Handle By':
                      return (
                        <View
                          style={{
                            marginHorizontal: wp('3'),
                            marginTop: hp('3'),
                          }}>
                          <CustomPicker
                            customPickerContainer={{
                              paddingHorizontal: wp('0'),
                              paddingVertical: hp('0'),
                              marginTop: hp('0'),
                              marginBottom: hp('1'),
                              backgroundColor: 'transparent',
                            }}
                            label="Profile Handle By"
                            selectedValue={filters.selectedProfilehandleBy}
                            onValueChange={itemValue =>
                              setFilters(prev => ({
                                ...prev,
                                selectedProfilehandleBy: itemValue,
                              }))
                            }
                            options={DropdownValues.profilehandleBy}
                            error={'' || undefined}
                          />
                        </View>
                      );

                    default:
                      return null;
                  }
                })()}
            </View>
            </View>
            {/* Apply Button with proper data conversion */}
            <Container
              style={{backgroundColor: '#e6e6e6', marginHorizontal: 0}}>
              <View style={{marginHorizontal: wp('5'), marginBottom: hp('2')}}>
                <CustomButton
                  colors={['#E08C3F', '#D82F8A']}
                  onPress={() => {
                    const photoVisibilityStatus =
                      filters.selectedPhoto[0] == 'With Photo'
                        ? 'photoVisible'
                        : filters.selectedPhoto[0] == 'Without Photo'
                        ? 'photoInVisible'
                        : filters.selectedPhoto[0];

                    // ✅ Convert Option objects to strings for API
                    const selectedcountry1 = filters.selectedcountry?.map(country => country.label) || [];
                    const selectedState1 = filters.selectedState?.map(state => state.label) || [];
                    const selectedCity1 = filters.selectedCity?.map(city => city.label) || [];
                    const preferredCityInputValue = filters.preferredCity?.map(item => item.label) || [];
                    const transferLocationCityInputValue = filters.transferLocation?.map(item => item.label) || [];
                    const familyBasedOutCity = filters.familyBasedOut?.slice(0, 1).map(item => item.label).join(', ') || '';

                    const data1 = {
                      matchType: filters.selectedTypeOfMatch,
                      religion: filters.selectedReligion,
                      ethnicity: filters.selectedEthnicity,
                      motherTongue: filters.selectedMotherTongue,
                      incomeMin: filters.selectedMinincome.replace('Rs. ', ''),
                      incomeMax: filters.selectedMaxincome.replace('Rs. ', ''),
                      paidUser: filters.paidUser,
                      countries: selectedcountry1,
                      city: selectedCity1,
                      states: selectedState1,
                      diet: filters.selectedDiet,
                      education: filters.selectedEducation,
                      degree: filters.selectedDegree,
                      ageMax: filters.selectedMaxage.replace(/\s*years\s*/, ''),
                      ageMin: filters.selectedMinage.replace(/\s*years\s*/, ''),
                      heightMin: filters.minHeight,
                      heightMax: filters.maxHeight,
                      occupation: filters.selectedOccupation,
                      employedIn: filters.selectedEmployedIn,
                      orgnizationType: filters.selectedorgnization,
                      departmentName: filters.selectedgovernmentDepartments,
                      notWorking: filters.selectednoworking,
                      orgnizationName: filters.selectedorgnizationName,
                      familyBasedOut: familyBasedOutCity,
                      familySize: filters.familySize,
                      manglikStatus: filters.selectedManglik,
                      casteGroup: filters.selectedCaste,
                      subCaste: filters.selectedSubCaste,
                      faceCut: filters.selectedfaceCut,
                      bodyType: filters.selectedbodyType,
                      transferLocation: transferLocationCityInputValue,
                      hobbies: filters.selectedhobbies,
                      habits: '',
                      healthIssues: filters.healthIssues,
                      eyesightRequirement: filters.eyesightRequirement,
                      sistersCount: Number(filters.selectedSistersCount),
                      brothersCount: Number(filters.selectedBrothersCount),
                      preferredCity: preferredCityInputValue,
                      dressingSense: filters.dressingSense,
                      activityOnSite: filters.selectedActivityOnSite[0],
                      maritalStatus: filters.selectedMaritalStatus,
                      casteNoBar: filters.selectedcasteNoBar,
                      isInterestedInSettlingAbroad: filters.selectedSettleInAbroad,
                      handledBy: filters.selectedProfilehandleBy,
                      isOnline: filters.selectedOnlinestatus,
                      isRecentlyJoined: '',
                      gender: userInformation?.gender,
                      periodofMarriage: filters.marriageDuration,
                      userId: userInformation?.userId,
                      photo: photoVisibilityStatus,
                      haveChildren: filters.selectedHaveChildren?.[0],
                    };

                    console.log('raw data1===>>>', data1);

                    const cleanObject = (obj) => {
                      const cleanedObj = {};
                      for (const key in obj) {
                        if (Array.isArray(obj[key])) {
                          if (obj[key].length > 0) {
                            cleanedObj[key] = obj[key];
                          }
                        } else if (
                          obj[key] !== null &&
                          obj[key] !== undefined &&
                          obj[key] !== '' &&
                          obj[key] !== 0 &&
                          !Number.isNaN(obj[key])
                        ) {
                          cleanedObj[key] = obj[key];
                        }
                      }
                      return cleanedObj;
                    };

                    const cleanedObj = cleanObject(data1);

                    console.log('Cleaned filter object =====>>>>>', cleanedObj);

                    filterUsers.mutate(
                      {...cleanedObj},
                      {
                        onSuccess: data => {
                          console.log('Filter API response ====>>>', data);
                          
                          if (data?.filteredUsers?.length > 0) {
                            console.log('Filtered Users Count ======>>', data?.filteredUsers.length);
                            
                            // ✅ Navigate with complete filter state
                            navigation.navigate('Home', {
                              screen: 'HomeScreen',
                              params: {
                                Criteriadata: {
                                  ...cleanedObj,
                                  // ✅ Preserve UI state for filter restoration
                                  output: filters.output,
                                  selectedIndex: filters.selectedIndex,
                                  selectedIndex1: filters.selectedIndex1,
                                  selectedIndex2: filters.selectedIndex2,
                                  // ✅ Store Option objects for proper restoration
                                  countries: filters.selectedcountry,
                                  states: filters.selectedState,
                                  city: filters.selectedCity,
                                  preferredCity: filters.preferredCity,
                                  transferLocation: filters.transferLocation,
                                  familyBasedOut: filters.familyBasedOut,
                                },
                              },
                            });
                            
                            setTotalCount(data?.totalCount);
                            setFilterdata(data?.filteredUsers);
                          } else {
                            Toast.show({
                              type: 'error',
                              text2: 'No users found with the given filter.',
                            });
                          }
                        },
                        onError: (err) => {
                          console.log('Filter API Error ======>>', err);
                          Toast.show({
                            type: 'error',
                            text2: 'No users found with the given filter.',
                          });
                        },
                      },
                    );
                  }}
                  title={
                    filterUsers?.isPending ? (
                      <ActivityIndicator size="large" color="#fff" />
                    ) : (
                      'APPLY'
                    )
                  }
                  disabled={filterUsers?.isPending}
                />
              </View>
            </Container>
            
          </>
        )}
      </>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('0%'),
    flex: 1,
  },

  touchableOpacity: {
    borderBottomWidth: 1,
    flexDirection: 'row',
    paddingLeft: wp('3'),
  },

  text: {
    color: '#000',
    marginVertical: 20,
    fontSize: wp('4.3'),
    width: wp('30'),
  },
  checkbox: {
    alignSelf: 'center',
  },
  activefilerStyle: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
    right: wp('1'),
  },
  deductText: {
    color: '#000',
    fontSize: wp('4%'),
    textAlign: 'center',
    marginTop: hp('3'),
    marginBottom: hp('1'),
  },
  viewText: {
    color: 'red',
    fontSize: wp('5%'),
    fontWeight: '700',
    textDecorationLine: 'underline',
    marginTop: hp('3%'),
    textAlign: 'center',
  },
});

export default AllFilterCandidateScreen;