// import React, { useCallback, useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ActivityIndicator,
//   useWindowDimensions,
//   Alert,
//   BackHandler,
//   Image,
// } from 'react-native';
// import BackgroundComponent from '../../../components/BackgroundComponent';
// import Container from '../../../components/Container';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import CustomButton from '../../../components/CustomButton';
// import CustomTextInput from '../../../components/CustomTextInput';
// import { useFetchUserProfiles } from '../../../request/searchApi';
// import { Formik } from 'formik';
// import { profileIdValidationSchema } from '../../../utills/validationSchemas';
// import * as DropdownValues from '../../DrawerScreen/SettingTab/DropdownValues';
// import Toast from 'react-native-toast-message';
// import { useCustomNavigation } from '../../../components/useCustomNavigation';
// import { useSearchCriteriaUsers } from '../../../request/filterApi';
// import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
// import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
// import CustomPicker from '../../../components/CustomPicker';
// import CustomModal from '../../../components/CustomModal';
// import MultipleSelectCheckbox from '../../../components/MultipleSelectCheckbox';
// import MultipleSelectCheckbox1 from '../../../components/MultipleSelectCheckbox1';
// import { responsiveFontSize } from 'react-native-responsive-dimensions';
// import MyIcon from '../../../components/MyIcon';
// import { useUserDataFetch } from '../../../request/useRegister';
// import globalStyles from '../../../utills/globalStyles';
// import Countries_States_Cities from "../../../helpers/countries_states_cities.json"
// import { usePartnerPreferenceFetch } from '../../../request/partnerPreferenceadd';
// import { AsyncStorageService } from '../../../utills/asyncstorage';
// import { APIURL } from '../../../environment/apiConfig';
// import AnimatedTabs from '../../../components/AnimatedTabs';
// import { useQueryClient } from '@tanstack/react-query';
// import { compareMatchHeight, extractNumericValue } from '../../../utills/methods/calci';
// import { useSubscriptionServiceQuery } from '../../../request/referearn';
// import { useFocusEffect } from '@react-navigation/native';
// import BottomModal from '../../../components/BottomModal';
// import { ImageUtils } from '../../../utills/ImageUtils';
// import LoadingSpinner from '../../../components/LoadingSpinner';
// import { useSearchContext } from '../../../hooks/useSearchCriteria';
// import { getSelectedReligionsCastes } from '../../../utills/religionsData';
// import { useFetchUserSubscriptionStatus } from '../../../request/razorpayApi';

// interface Option {
//   label: string;
//   value: string;
// }

// const SearchScreen: React.FC = ({ route }) => {
//   const { data: partnerData } = usePartnerPreferenceFetch();

//   const { fetchUserProfiles } = useFetchUserProfiles();

//   const { searchCriteriauser } = useSearchCriteriaUsers();
//   const { data: userInformation, refetch } = useUserDataFetch();

//   const queryClient = useQueryClient()

//   const navigation = useCustomNavigation();


//   const {
//     data: subscriptionServiceData,
//     isError,
//     error,
//     isLoading: loadingStatus,
//     refetch: refetchSubscriptionService
//   } = useSubscriptionServiceQuery();

//   const {
//     data: subscriptionStatus,
//     refetch: refetchSubscriptionStatus
//   } = useFetchUserSubscriptionStatus();

//   useFocusEffect(
//     useCallback(() => {
//       refetchSubscriptionService();  // 🔁 Real-time refetch
//       refetchSubscriptionStatus();   // 🔁 Real-time refetch
//     }, [])
//   );
  
//   useEffect(() => {
//     console.log('🔁 search screen subscriptionServiceData:', subscriptionServiceData);
//     console.log('🔁 search screen subscriptionStatus:', subscriptionStatus);
//   }, [subscriptionServiceData, subscriptionStatus]);



//   const searchCriteriaData = subscriptionServiceData?.["Advance Search"];


//   const [searchCriteria, setsearchCriteria] = useState({
//     religion: [],
//     motherTongue: [],
//     incomeMin: '',
//     incomeMax: '',
//     diet: [],
//     education: [],
//     degree: [],
//     ageMax: 0,
//     ageMin: 0,
//     heightMin: '',
//     heightMax: '',
//     occupation: [],
//     employedIn: [],
//     orgnizationType: [],
//     departmentName: [],
//     notWorking: [],
//     orgnizationName: [],
//     country: [],
//     state: [],
//     city: [],
//     familyBasedOut: [],
//     familySize: '',
//     manglikStatus: [],
//     maritalStatus: [],
//     casteGroup: [],
//     subCaste: [],
//     faceCut: '',
//     bodyType: '',
//     transferLocation: [],
//     hobbies: [],
//     smoke: [],
//     drink: [],
//     healthIssues: '',
//     eyesightRequirement: '',
//     sistersCount: 0,
//     brothersCount: 0,
//     preferredCity: [],
//     familyBackground: '',
//     handledBy: '',
//     dressingSense: [],
//     isInterestedInSettlingAbroad: '',
//     casteNoBar: '',
//     periodofMarriage: '',
//   });



//   const [showUnlockModal, setShowUnlockModal] = useState(false);

//   const handleSearch = async (values: { profileId: string }) => {
//     if (!searchCriteriaData) {
//       setTimeout(() => {
//         setShowUnlockModal(true)
//       }, 1000);
//     } else {
//       const getUserToken = async () => {
//         const user = await AsyncStorageService.getUser();
//         return user;
//       };

//       const User = await getUserToken();

//       const myHeaders = new Headers();
//       myHeaders.append('Authorization', `Bearer ${User.token}`);

//       const requestOptions: RequestInit = {

//         method: "POST",
//         headers: myHeaders,
//         redirect: "follow"
//       };

//       fetch(`${APIURL}/auth/user/hideProfile?userId=${User.userData.userId}`, requestOptions)
//         .then((response) => response.json())
//         .then((result) => {
//           fetchUserProfiles.mutate(
//             { otherId: `${values.profileId}` },
//             {
//               onSuccess: data => {

//                 console.log("data ===>>", data, "result===>", result, "values.profileId ===>", values.profileId);
                
//                 if (data.message === 'User not found' || data.message === 'User profile is hidden') {
//                   Toast.show({
//                     type: 'error',
//                     text1: data.message,
//                   });
//                   values.profileId = ""
//                 } else {
//                   const isProfileHidden = result.includes(values.profileId.toUpperCase());

//                   if (isProfileHidden) {
//                     Toast.show({
//                       type: 'error',
//                       text1: `This profile is hidden`,
//                     });
//                     values.profileId = ""
//                   } else {
//                     if (userInformation?.userId.toUpperCase() === values.profileId.toUpperCase()) {
//                       Toast.show({
//                         type: 'error',
//                         text1: `Please try with a valid profile id`,
//                       });
//                       values.profileId = ""
//                     } else {
//                       setFilterdata([data])
//                       values.profileId = "";
//                       navigation.navigate('Home', {
//                         screen: 'HomeScreen',
//                         params: { navigateFrom: "SearchScreen" },
//                       });
//                     }
//                   }
//                 }
//               },
//             },
//           );

//         })
//         .catch((error) => console.error(error));
//     }
//   };


// //   const handleSearch = async (values: { profileId: string }) => {
// //   if (!searchCriteriaData) {
// //     setTimeout(() => {
// //       setShowUnlockModal(true);
// //     }, 1000);
// //   } else {
// //     const getUserToken = async () => {
// //       const user = await AsyncStorageService.getUser();
// //       return user;
// //     };

// //     const User = await getUserToken();

// //     const myHeaders = new Headers();
// //     myHeaders.append('Authorization', `Bearer ${User.token}`);

// //     const requestOptions: RequestInit = {
// //       method: "POST",
// //       headers: myHeaders,
// //       redirect: "follow"
// //     };

// //     fetch(`${APIURL}/auth/user/hideProfile?userId=${User.userData.userId}`, requestOptions)
// //       .then((response) => response.json())
// //       .then((result) => {
// //         fetchUserProfiles.mutate(
// //           { otherId: `${values.profileId}` },
// //           {
// //             onSuccess: (data) => {
// //               console.log("data ===>>", data, "result===>", result, "values.profileId ===>", values.profileId);

// //               if (data.message === 'User not found' || data.message === 'User profile is hidden') {
// //                 Toast.show({
// //                   type: 'error',
// //                   text1: data.message,
// //                 });
// //                 values.profileId = "";
// //               } else {
// //                 const isProfileHidden = result.includes(values.profileId.toUpperCase());

// //                 if (isProfileHidden) {
// //                   Toast.show({
// //                     type: 'error',
// //                     text1: `This profile is hidden`,
// //                   });
// //                   values.profileId = "";
// //                 } else {
// //                   if (userInformation?.userId.toUpperCase() === values.profileId.toUpperCase()) {
// //                     Toast.show({
// //                       type: 'error',
// //                       text1: `Please try with a valid profile id`,
// //                     });
// //                     values.profileId = "";
// //                   } else {
// //                     // Query the shortlisted profiles
// //                     const shortlistedData = queryClient.getQueryData(['shortList']) || [];

// //                     console.log('shortlistedData ===>>', shortlistedData);
                    
// //                     const isShortlisted = shortlistedData.some(
// //                       (item) => item.userId === values.profileId.toUpperCase()
// //                     );

// //                     if (isShortlisted) {
// //                       Toast.show({
// //                         type: 'success',
// //                         text1: `This profile is shortlisted.`,
// //                       });
// //                     } else {
// //                       Toast.show({
// //                         type: 'info',
// //                         text1: `This profile is not shortlisted.`,
// //                       });
// //                     }

// //                     setFilterdata([data]);
// //                     values.profileId = "";
// //                     navigation.navigate('Home', {
// //                       screen: 'HomeScreen',
// //                       params: { navigateFrom: "SearchScreen" },
// //                     });
// //                   }
// //                 }
// //               }
// //             },
// //           },
// //         );
// //       })
// //       .catch((error) => console.error(error));
// //   }
// // };

//   const renderMultipleSelectCheckbox = () => {
//     switch (inputType) {
//       case 'Mother Tongue':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.motherTongueData1.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.motherTongue}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({
//                 ...searchCriteria,
//                 motherTongue: selectedItems,
//               });
//             }}
//           />
//         );

//       case 'Marital Status':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.maritalStatusOptions.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.maritalStatus}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({
//                 ...searchCriteria,
//                 maritalStatus: selectedItems,
//               });
//             }}
//           />
//         );
//       case 'Religion':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.religionData1.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.religion}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({ ...searchCriteria, religion: selectedItems });
//             }}
//           />
//         );
//       case 'Manglik Status':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.ManglikItems.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.manglikStatus}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({
//                 ...searchCriteria,
//                 manglikStatus: selectedItems,
//               });
//             }}
//           />
//         );

//       case 'Caste':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.Caste_Group.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.casteGroup}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({
//                 ...searchCriteria,
//                 casteGroup: selectedItems,
//               });
//             }}
//           />
//         );

//       case 'Subcaste':
//         return (
//           <>
//             <MultipleSelectCheckbox
//               options={religionsWithCastes.map((value: any) => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.subCaste}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({
//                   ...searchCriteria,
//                   subCaste: selectedItems,
//                 });
//               }}
//             />
//           </>
//         );

//       case 'country':
//         return (
//           <MultipleSelectCheckbox1
//             searchInput={true}
//             singleSelect={false}
//             options={Countries_States_Cities?.map((val: any) => ({
//               value: val.name,
//               label: val.name,
//             }))}
//             selectedItems={selectedcountry}
//             onSelectedItemsChange={(selectedItems) => {
//               setSelectedCountry(selectedItems)
//             }}
//           />
//         );
//       case 'state':
//         return (
//           <MultipleSelectCheckbox1
//             searchInput={true}
//             singleSelect={false}
//             options={statesList.map((val: any) => ({
//               value: val.name,
//               label: val.name,
//             }))}
//             selectedItems={selectedState}
//             onSelectedItemsChange={(selectedItems) => {
//               setSelectedState(selectedItems)
//             }}
//           />
//         );

//       case 'city':
//         return (
//           <MultipleSelectCheckbox1
//             searchInput={true}
//             singleSelect={false}
//             options={citiesList.map((val: any) => ({
//               value: val.name,
//               label: val.name,
//             }))}
//             selectedItems={selectedCity}
//             onSelectedItemsChange={(selectedItems) => {
//               setSelectedCity(selectedItems)
//             }}
//           />
//         );

//       case 'Education':
//         return (
//           <>
//             <MultipleSelectCheckbox
//               options={DropdownValues.education.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.education}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({
//                   ...searchCriteria,
//                   education: selectedItems,
//                 });
//               }}
//             />
//           </>
//         );

//       case 'Preferred City':
//         return (
//           <>
//             <MultipleSelectCheckbox1
//               searchInput={true}
//               singleSelect={false}
//               options={citiesListonly?.map((val: any) => ({
//                 value: val.name,
//                 label: val.name,
//               }))}
//               selectedItems={searchCriteria.preferredCity}
//               onSelectedItemsChange={(selectedItems) => {
//                 setsearchCriteria({ ...searchCriteria, preferredCity: selectedItems });
//               }}
//             />
//           </>
//         );

//       case 'Transfer Location':
//         return (
//           <>
//             <MultipleSelectCheckbox1
//               searchInput={true}
//               singleSelect={false}
//               options={citiesListonly?.map((val: any) => ({
//                 value: val.name,
//                 label: val.name,
//               }))}
//               selectedItems={searchCriteria.transferLocation}
//               onSelectedItemsChange={(selectedItems) => {
//                 setsearchCriteria({ ...searchCriteria, transferLocation: selectedItems });
//               }}
//             />
//           </>
//         );
//       case 'degree':
//         return (
//           <>
//             <MultipleSelectCheckbox searchInput={true}
//               options={selecteddegreesList.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.degree}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({ ...searchCriteria, degree: selectedItems });
//               }}
//             // headings={['Engineering/Technology/Design', 'COMPUTER', 'MANAGEMENT', 'MEDICAL/HEALTH', 'LAW', 'ARTS/SCIENCE', 'DICTORATE'
//             // ]}
//             // lengths={[22, 5, 29, 30, 4, 36]}
//             />
//           </>
//         );

//       case 'Dressing Sense':
//         const dressingOptions =
//         userInformation?.gender === 'Male'
//           ? DropdownValues.dressingSenseFemale
//           : DropdownValues.dressingSenseMale;
//         return (
//           <MultipleSelectCheckbox
//             options={dressingOptions.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.dressingSense}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({ ...searchCriteria, dressingSense: selectedItems });
//             }}
//           />
//         );
//       case 'Hobbies':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.hobbiesList.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.hobbies}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({ ...searchCriteria, hobbies: selectedItems });
//             }}
//           />
//         );

//       case 'Diet':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.diet.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.diet}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({ ...searchCriteria, diet: selectedItems });
//             }}
//           />
//         );

//       case 'Drink':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.drink.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.drink}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({ ...searchCriteria, drink: selectedItems });
//             }}
//           />
//         );


//       case 'Smoke':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.smoke.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.smoke}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({ ...searchCriteria, smoke: selectedItems });
//             }}
//           />
//         );

//       case 'Family Based Out':
//         return (
//           <>
//             <MultipleSelectCheckbox1
//               searchInput={true}
//               singleSelect={true}
//               options={citiesListonly?.map((val: any) => ({
//                 value: val.name,
//                 label: val.name,
//               }))}
//               selectedItems={searchCriteria.familyBasedOut}
//               onSelectedItemsChange={(selectedItems) => {
//                 setsearchCriteria({ ...searchCriteria, familyBasedOut: selectedItems });
//               }}
//             />
//           </>
//         );

//       case 'Employed In':
//         return (
//           <View
//             style={{
//               marginHorizontal: wp('3'),
//               flex: 1
//             }}>
//             <MultipleSelectCheckbox
//               options={DropdownValues.employedInItems}
//               selectedItems={searchCriteria.employedIn}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 console.log(selectedItems, "selectedItems");
//                 setsearchCriteria({ ...searchCriteria, employedIn: selectedItems });
//               }}
//             />
//           </View>
//         );

//       case 'Occupation':
//         return (
//           <View
//             style={{
//               marginHorizontal: wp('3'),
//               flex: 1
//             }}>
//             <MultipleSelectCheckbox
//               options={DropdownValues.occupation.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.occupation}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({ ...searchCriteria, occupation: selectedItems });
//               }}
//               headings={['Administration',
//                 'Advertising, Media & Entertainment',
//                 'Agricultural', 'Airline & Aviation',
//                 'Architecture',
//                 'Banking & Finance',
//                 'BPO & Customer Service',
//                 'Corporate Management Professionals',
//                 'Doctor',
//                 'Education & Training',
//                 'Engineering',
//                 'Hospitality',
//                 'Law Enforcement',
//                 'Legal',
//                 'Merchant Navy',
//                 'Other Medical & Healthcare',
//                 'Others',
//                 "Science & Reserch",
//                 "Software & IT",
//                 'Social Media Infuencer'
//               ]}
//               lengths={[4, 4, 2, 3, 1, 5, 2, 17, 3, 6, 4, 1, 2, 1, 2, 3, 8, 5, 6, 3]}

//             />
//           </View>
//         );


//       case 'Not Working':
//         return (
//           <View
//             style={{
//               marginHorizontal: wp('3'),
//               flex: 1
//             }}>
//             <MultipleSelectCheckbox
//               options={DropdownValues.notWorkingType.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.notWorking}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({ ...searchCriteria, notWorking: selectedItems });
//               }}
//             />
//           </View>
//         );

//       case 'Orgnization Type':
//         return (
//           <View
//             style={{
//               marginHorizontal: wp('3'),
//               flex: 1
//             }}>
//             <MultipleSelectCheckbox
//               options={DropdownValues.orgnizationType.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.orgnizationType}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({ ...searchCriteria, orgnizationType: selectedItems });
//               }}
//             />
//           </View>
//         );

//       case 'Private Sector':
//         return (
//           <View
//             style={{
//               marginHorizontal: wp('3'),
//               flex: 1
//             }}>
//             <MultipleSelectCheckbox
//               options={DropdownValues.orgnizationName.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.orgnizationName}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({ ...searchCriteria, orgnizationName: selectedItems });
//               }}
//             />
//           </View>
//         );

//       case 'Department Name':
//         return (
//           <View
//             style={{
//               marginHorizontal: wp('3'),
//               flex: 1
//             }}>
//             <MultipleSelectCheckbox
//               options={DropdownValues.stateGovernmentDepartments.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.departmentName}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({ ...searchCriteria, departmentName: selectedItems });
//               }}
//             />
//           </View>
//         );




//       default:
//         return null;
//     }
//   };



//   const [inputType, setinputType] = useState('');
//   const [isModalVisible, setModalVisible] = useState(false);

//   const toggleModal = () => {
//     setModalVisible(!isModalVisible);
//   };

//   const handleCancel = () => {
//     toggleModal();
//   };

//   const handleOk = () => {
//     toggleModal();
//   };



//   const [selectedcountry, setSelectedCountry] = useState<Option[]>([]);
//   const [selectedState, setSelectedState] = useState<Option[]>([]);
//   const [selectedCity, setSelectedCity] = useState<Option[]>([]);


//   const countryInputValue = selectedcountry.map((country: { value: any; }) => country.value);
//   const stateInputValue = selectedState.map((country: { value: any; }) => country.value);
//   const cityInputValue = selectedCity.map((country: { value: any; }) => country.value);



//   const getStatesForCountries = (countryNames: any[]) => {
//     return countryNames.reduce((result, countryName) => {
//       const country = Countries_States_Cities?.find(
//         (c: { name: any; }) => c.name === countryName
//       );

//       if (country) {
//         result.push(...country.states);
//       }

//       return result;
//     }, []);
//   };


//   const statesList = getStatesForCountries(countryInputValue);



//   const getCitiesForStatesAndCities = (names: string[]): string[] => {
//     const citiesResult: string[] = [];

//     names.forEach((name) => {
//       Countries_States_Cities.some((country: { states: any[]; }) => {
//         // Search within states
//         const state = country.states.find((s) => s.name === name);
//         if (state) {
//           citiesResult.push(...state.cities);
//           return true; // Exit loop early since we found a match
//         }

//         // Search within cities if not found as a state
//         return country.states.some((state) => {
//           if (state.cities.includes(name)) {
//             citiesResult.push(name);
//             return true; // Exit loop early since we found a match
//           }
//           return false;
//         });
//       });
//     });

//     return citiesResult;
//   };


//   const citiesList = getCitiesForStatesAndCities(stateInputValue);





//   const getAllCitiesForCountries = (countries: string[]): string[] => {
//     const citiesResult: string[] = [];

//     // Filter through the specified countries
//     Countries_States_Cities.forEach(
//       (country: { name: string; states: any[] }) => {
//         if (countries?.includes(country.name)) {
//           // Collect cities from states for the matched country
//           country.states.forEach((state: { cities: string[] }) => {
//             citiesResult.push(...state.cities);
//           });
//         }
//       }
//     );

//     return citiesResult;
//   };

//   const citiesListonly = getAllCitiesForCountries(countryInputValue.length == 0 ? partnerData?.country : countryInputValue);


//   const transferLocatioInputValue = searchCriteria.transferLocation?.map((item: { label: any; }) => item.label);


//   const preferredCityValue = searchCriteria.preferredCity.map((item: { label: any; }) => item.label)
//   const preferredCityInputValue = searchCriteria.preferredCity?.map((item: { label: any; }) => item.label);

//   const familyBasedOutCity = searchCriteria.familyBasedOut.slice(0, 1).map((item: { label: any; }) => item.label)
//   const familyBasedOutCityInputValue = searchCriteria.familyBasedOut?.map((country: { value: any; }) => country.value);


//   const religionInputValue = searchCriteria.religion

//   const motherTongueInputValue = searchCriteria.motherTongue
//   const dietInputValue = searchCriteria.diet
//   const DrinkInputValue = searchCriteria.drink
//   const smokeInputValue = searchCriteria.smoke





//   const cleanObject = (obj: {
//     [x: string]: any;
//     religion?: never[];
//     motherTongue?: string[];
//     heightMin?: string;
//     heightMax?: string;
//     occupation?: string[];
//     employedIn?: string;
//     familyBasedOut?: any;
//   }) => {
//     const cleanedObj: { [key: string]: any } = {};
//     for (const key in obj) {
//       if (Array.isArray(obj[key])) {
//         if (obj[key].length > 0) {
//           cleanedObj[key] = obj[key];
//         }
//       } else if (
//         obj[key] !== null &&
//         obj[key] !== undefined &&
//         obj[key] !== '' &&
//         obj[key] !== 0
//       ) {
//         cleanedObj[key] = obj[key];
//       }
//     }
//     return cleanedObj;
//   };

//   const cleanedObj = cleanObject(searchCriteria);

//   // End cleanObject

//   const casteInputValue = searchCriteria.casteGroup
//   const subcasteInputValue = searchCriteria.subCaste
//   const manglikStatusInputValue = searchCriteria.manglikStatus
//   const maritalStatusInputValue = searchCriteria.maritalStatus


//   const educationInputValue = searchCriteria.education
//   const occupationInputValue = searchCriteria.occupation
//   const employedInInputValue = searchCriteria.employedIn
//   const noworkingInInputValue = searchCriteria.notWorking
//   const orgnizationTypeInputValue = searchCriteria.orgnizationType
//   const orgnizationNameInputValue = searchCriteria.orgnizationName

//   const departmentNameInputValue = searchCriteria.departmentName

//   const degreeInputValue = searchCriteria.degree

//   const getDegreesByEducation = (educationLevels: string[]): string[] => {
//     return educationLevels.flatMap(level => DropdownValues.degreeList[level] || []);
//   };

//   // Usage example:
//   const selectedEducationLevels = searchCriteria.education;
//   const selecteddegreesList = getDegreesByEducation(selectedEducationLevels);

//   // Subcaste start

//   // Subcaste start

//   const filterBrahminData = () => {
//     const data = searchCriteria.casteGroup.map((e: any) => {
//       return DropdownValues.casteAndSubCaste[e];
//     });
//     return data.flat() || [];
//   };

//   const filteredSubCaste = filterBrahminData();


//   const selectedReligions = searchCriteria.religion


//   const religionsWithCastes = getSelectedReligionsCastes(selectedReligions)




//   const { setFilterdata, setTotalCount } = useSearchContext();


//   const handleOnPress = () => {
//     if (!searchCriteriaData) {
//       setTimeout(() => {
//         setShowUnlockModal(true)
//       }, 1000);
//     } else {
//       function removeEmptyArraysAndEmptyStrings(
//         obj: { [key: string]: any; countries?: string[]; city?: string[]; states?: string[]; }
//       ) {
//         let cleanedObj: { [key: string]: any } = {};
//         for (let key in obj) {
//           if (
//             (Array.isArray(obj[key]) && obj[key].length > 0 && obj[key][0] !== '') ||
//             (typeof obj[key] === 'string' && obj[key].trim() !== '')
//           ) {
//             cleanedObj[key] = obj[key];
//           }
//         }
//         return cleanedObj;
//       }



//       let additionalData = {
//         countries: countryInputValue,
//         city: cityInputValue,
//         states: stateInputValue,
//         preferredCity: preferredCityInputValue,
//         transferLocation: transferLocatioInputValue,
//         familyBasedOut: `${familyBasedOutCityInputValue}`,
//         ageMax: searchCriteria?.ageMax == 0 ? "" : `${searchCriteria?.ageMax?.replace(/\s*years\s*/, '')}`,
//         ageMin: searchCriteria?.ageMin == 0 ? "" : `${searchCriteria?.ageMin?.replace(/\s*years\s*/, '')}`,
//         gender: userInformation?.gender,
//         userId: userInformation?.userId,
//       };

//       let cleanedAdditionalData = removeEmptyArraysAndEmptyStrings(additionalData);
//       let output = { ...cleanedObj, ...cleanedAdditionalData };


//       console.log(output, "2342343>>>>>>>>output");


//       searchCriteriauser.mutate({ ...output }, {
//         onSuccess: data => {
//           if (data?.users?.length > 0) {
//             const updatedUsers = data.users.map(item => ({
//               ...item,
//               lockedProfileInfo: searchCriteriaData,
//             }));
//             navigation.navigate('Home', {
//               screen: 'HomeScreen',
//               params: {
//                 searchCriteria: output,
//                 navigateFrom: "SearchScreen",
//               },
//             });
//             setTotalCount(data?.totalUsers)
//             setFilterdata(updatedUsers)
//           } else {
//             Toast.show({
//               type: 'error',
//               text2: 'No users found with the given filter.',
//             });
//           }
//         },
//         onError: error => {
//           Toast.show({
//             type: 'error',
//             text2: 'No users found with the given filter.',
//           });
//         },
//       });
//     }
//   };

//   const [visiblePickers, setVisiblePickers] = useState(4);



//   const pickers = [
//     // {
//     //   label: 'Profile Handle By',
//     //   value: searchCriteria.handledBy,
//     //   options: DropdownValues.profilehandleBy,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, handledBy: itemValue }),
//     // },

//     {
//       custom: true,
//       label: 'Mother Tongue',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Mother Tongue');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Mother Tongue</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 motherTongueInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {motherTongueInputValue.length > 2
//                 ? `${motherTongueInputValue.slice(0, 2).join(', ')} + ${motherTongueInputValue.length - 2} More`
//                 : motherTongueInputValue.length > 0
//                   ? motherTongueInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     {
//       custom: true,
//       label: 'Religion',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Religion');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Religion</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 religionInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {religionInputValue.length > 2
//                 ? `${religionInputValue.slice(0, 2).join(', ')} + ${religionInputValue.length - 2} More`
//                 : religionInputValue.length > 0
//                   ? religionInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     {
//       custom: true,
//       label: 'Caste',
//       component: (
//         <>
//           {searchCriteria.religion.includes("Hindu") && <TouchableOpacity
//             activeOpacity={0.8}
//             onPress={() => {
//               toggleModal();
//               setinputType('Caste');
//             }}>
//             <View style={globalStyles.containerInput}>
//               <Text style={[globalStyles.titleInput]}>Caste</Text>
//               <Text
//                 style={[
//                   globalStyles.inputValue,
//                   casteInputValue.length > 0 ? null : { color: '#000' },
//                 ]}>
//                 {casteInputValue.length > 2
//                   ? `${casteInputValue.slice(0, 2).join(', ')} + ${casteInputValue.length - 2} More`
//                   : casteInputValue.length > 0
//                     ? casteInputValue.join(', ')
//                     : '-- Select --'}
//               </Text>
//             </View>
//           </TouchableOpacity>}
//         </>

//       ),
//     },

//     {
//       custom: true,
//       label: 'Subcaste',
//       component:
//         searchCriteria.religion.length < 0 ? null : (
//           <TouchableOpacity
//             activeOpacity={0.8}
//             onPress={() => {
//               toggleModal();
//               setinputType('Subcaste');
//             }}>
//             <View style={globalStyles.containerInput}>
//               <Text style={[globalStyles.titleInput]}>Subcaste</Text>
//               <Text
//                 style={[
//                   globalStyles.inputValue,
//                   subcasteInputValue.length > 0 ? null : { color: '#000' },
//                 ]}>
//                 {subcasteInputValue.length > 2
//                   ? `${subcasteInputValue.slice(0, 2).join(', ')} + ${subcasteInputValue.length - 2} More`
//                   : subcasteInputValue.length > 0
//                     ? subcasteInputValue.join(', ')
//                     : '-- Select --'}
//               </Text>
//             </View>
//           </TouchableOpacity>
//         ),
//     },

//     {
//       custom: true,
//       label: 'Marital Status',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Marital Status');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Marital Status</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 maritalStatusInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {maritalStatusInputValue.length > 2
//                 ? `${maritalStatusInputValue.slice(0, 2).join(', ')} + ${maritalStatusInputValue.length - 2} More`
//                 : maritalStatusInputValue.length > 0
//                   ? maritalStatusInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },
//     {
//       custom: true,
//       label: 'Manglik Status',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Manglik Status');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Manglik Status</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 manglikStatusInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {manglikStatusInputValue.length > 2
//                 ? `${manglikStatusInputValue.slice(0, 2).join(', ')} + ${manglikStatusInputValue.length - 2} More`
//                 : manglikStatusInputValue.length > 0
//                   ? manglikStatusInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>

//           </View>
//         </TouchableOpacity>
//       ),
//     },


//     {
//       custom: true,
//       label: 'Country',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('country');
//           }}>


//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Country</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 countryInputValue.length > 0 ? null : { color: '#000' },
//               ]}
//             >
//               {countryInputValue.length > 2
//                 ? `${countryInputValue.slice(0, 2).join(', ')} + ${countryInputValue.length - 2} More`
//                 : countryInputValue.length > 0
//                   ? countryInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },
//     {
//       custom: true,
//       label: 'State',
//       component: (
//         <>
//           {countryInputValue.length == 0 ? null :
//             <TouchableOpacity
//               activeOpacity={0.8}
//               onPress={() => {
//                 toggleModal();
//                 setinputType('state');
//               }}>
//               <View style={globalStyles.containerInput}>
//                 <Text style={[globalStyles.titleInput]}>State</Text>
//                 <Text
//                   style={[
//                     globalStyles.inputValue,
//                     stateInputValue.length > 0 ? null : { color: '#000' },
//                   ]}
//                 >
//                   {stateInputValue.length > 2
//                     ? `${stateInputValue.slice(0, 2).join(', ')} + ${stateInputValue.length - 2} More`
//                     : stateInputValue.length > 0
//                       ? stateInputValue.join(', ')
//                       : '-- Select --'}
//                 </Text>
//               </View>
//             </TouchableOpacity>

//           }
//         </>
//       ),
//     },
//     {
//       custom: true,
//       label: 'City',
//       component: (
//         <>
//           {stateInputValue.length == 0 ? null :
//             <TouchableOpacity
//               activeOpacity={0.8}
//               onPress={() => {
//                 toggleModal();
//                 setinputType('city');
//               }}>
//               <View style={globalStyles.containerInput}>
//                 <Text style={[globalStyles.titleInput]}>City</Text>


//                 <Text
//                   style={[
//                     globalStyles.inputValue,
//                     cityInputValue.length > 0 ? null : { color: '#000' },
//                   ]}
//                 >
//                   {cityInputValue.length > 2
//                     ? `${cityInputValue.slice(0, 2).join(', ')} + ${cityInputValue.length - 2} More`
//                     : cityInputValue.length > 0
//                       ? cityInputValue.join(', ')
//                       : '-- Select --'}
//                 </Text>
//               </View>
//             </TouchableOpacity>
//           }
//         </>
//       ),
//     },




//     {
//       label: 'CasteNoBar',
//       value: searchCriteria.casteNoBar,
//       options: DropdownValues.CasteNoBarList,
//       onValueChange: (itemValue: any) => {
//         if (itemValue == "Yes") {
//           setsearchCriteria({ ...searchCriteria, casteNoBar: itemValue, casteGroup: [], subCaste: [], })
//         } else {
//           setsearchCriteria({ ...searchCriteria, casteNoBar: itemValue })
//         }
//       }
//     },
//     {
//       custom: true,
//       label: 'Education',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Education');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Education</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 educationInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {educationInputValue.length > 2
//                 ? `${educationInputValue.slice(0, 2).join(', ')} + ${educationInputValue.length - 2} More`
//                 : educationInputValue.length > 0
//                   ? educationInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     {
//       custom: true,
//       label: 'degree',
//       component: (
//         <>{selecteddegreesList.length == 0 ? null : <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('degree');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Degree</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 degreeInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {degreeInputValue.length > 2
//                 ? `${degreeInputValue.slice(0, 2).join(', ')} + ${degreeInputValue.length - 2} More`
//                 : degreeInputValue.length > 0
//                   ? degreeInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>}</>

//       ),
//     },

//     // {
//     //   custom: true,
//     //   label: 'Employed In',
//     //   component: (
//     //     <TouchableOpacity
//     //       activeOpacity={0.8}
//     //       onPress={() => {
//     //         toggleModal();
//     //         setinputType('Employed In');
//     //       }}>
//     //       <View style={globalStyles.containerInput}>
//     //         <Text style={[globalStyles.titleInput]}>Employed In</Text>
//     //         <Text
//     //           style={[
//     //             globalStyles.inputValue,
//     //             employedInInputValue.length > 0 ? null : { color: '#000' },
//     //           ]}>
//     //           {employedInInputValue.length > 2
//     //             ? `${employedInInputValue.slice(0, 2).join(', ')} + ${employedInInputValue.length - 2} More`
//     //             : employedInInputValue.length > 0
//     //               ? employedInInputValue.join(', ')
//     //               : '-- Select --'}
//     //         </Text>
//     //       </View>
//     //     </TouchableOpacity>
//     //   ),
//     // },

//     {
//       custom: true,
//       label: 'Not Working',
//       component: (
//         employedInInputValue[0] == "Not Working" && <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Not Working');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Reason</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 noworkingInInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {noworkingInInputValue.length > 2
//                 ? `${noworkingInInputValue.slice(0, 2).join(', ')} + ${noworkingInInputValue.length - 2} More`
//                 : noworkingInInputValue.length > 0
//                   ? noworkingInInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     {
//       custom: true,
//       label: 'Orgnization Type',
//       component: (
//         employedInInputValue[0] == "Government/Public Sector" && <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Orgnization Type');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Orgnization Type</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 orgnizationTypeInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {orgnizationTypeInputValue.length > 2
//                 ? `${orgnizationTypeInputValue.slice(0, 2).join(', ')} + ${orgnizationTypeInputValue.length - 2} More`
//                 : orgnizationTypeInputValue.length > 0
//                   ? orgnizationTypeInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     {
//       custom: true,
//       label: 'Enter your Orgnization',
//       component: (
//         employedInInputValue[0] == "Private Sector" && <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Private Sector');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Enter your Orgnization</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 orgnizationNameInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {orgnizationNameInputValue.length < 2
//                 ? `${orgnizationNameInputValue.slice(0, 2).join(', ')} + ${orgnizationNameInputValue.length - 2} More`
//                 : orgnizationNameInputValue.length > 0
//                   ? orgnizationNameInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },


//     {
//       custom: true,
//       label: 'Department Name',
//       component: (
//         employedInInputValue[0] == "Not Working" ? null : searchCriteria.orgnizationType?.includes("Central Govt") || searchCriteria.orgnizationType.includes("State Govt") ? <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Department Name');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Department Name</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 departmentNameInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {departmentNameInputValue.length > 2
//                 ? `${departmentNameInputValue.slice(0, 2).join(', ')} + ${departmentNameInputValue.length - 2} More`
//                 : departmentNameInputValue.length > 0
//                   ? departmentNameInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity> : null
//       ),
//     },




//     {
//       custom: true,
//       label: 'Occupation',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Occupation');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Occupation</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 occupationInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {occupationInputValue.length > 2
//                 ? `${occupationInputValue.slice(0, 2).join(', ')} + ${occupationInputValue.length - 2} More`
//                 : occupationInputValue.length > 0
//                   ? occupationInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     {
//       custom: true,
//       label: 'Preferred City',
//       component: (
//         countryInputValue.length > 0 && <TouchableOpacity style={{ top: hp("-1") }} onPress={async () => {
//           toggleModal()
//           setinputType("Preferred City")
//         }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={globalStyles.titleInput}>Preferred City</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 preferredCityValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {preferredCityValue.length > 2
//                 ? `${preferredCityValue.slice(0, 2).join(', ')} + ${preferredCityValue.length - 2} More`
//                 : preferredCityValue.length > 0
//                   ? preferredCityValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     // {
//     //   custom: true,
//     //   label: 'Transfer Location',
//     //   component: (
//     //     <TouchableOpacity style={{ top: hp("-1") }} onPress={async () => {
//     //       toggleModal()
//     //       setinputType("Transfer Location")
//     //     }}>
//     //       <View style={globalStyles.containerInput}>
//     //         <Text style={globalStyles.titleInput}>Possible Transfer Location</Text>
//     //         <Text
//     //           style={[
//     //             globalStyles.inputValue,
//     //             employedInInputValue.length > 0 ? null : { color: '#000' },
//     //           ]}>
//     //           {employedInInputValue.length > 2
//     //             ? `${employedInInputValue.slice(0, 2).join(', ')} + ${employedInInputValue.length - 2} More`
//     //             : employedInInputValue.length > 0
//     //               ? employedInInputValue.join(', ')
//     //               : '-- Select --'}
//     //         </Text>
//     //       </View>
//     //     </TouchableOpacity>
//     //   ),
//     // },



//     // {
//     //   label: 'Interested Settling In Abroad',
//     //   value: searchCriteria.isInterestedInSettlingAbroad,
//     //   options: DropdownValues.settleInAbroad,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, isInterestedInSettlingAbroad: itemValue }),
//     // },
//     {
//       custom: true,
//       label: 'Family Based Out',
//       component: (
//         countryInputValue.length > 0 && <TouchableOpacity style={{ top: hp("-1") }} onPress={async () => {
//           toggleModal()
//           setinputType("Family Based Out")
//         }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={globalStyles.titleInput}>Family Based Out</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 familyBasedOutCity.length > 0 ? null : { color: '#000' },
//               ]}>
//               {familyBasedOutCity.length > 2
//                 ? `${familyBasedOutCity.slice(0, 2).join(', ')} + ${familyBasedOutCity.length - 2} More`
//                 : familyBasedOutCity.length > 0
//                   ? familyBasedOutCity.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     // {
//     //   label: 'Family Size',
//     //   value: searchCriteria.familySize,
//     //   options: DropdownValues.familySize,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, familySize: itemValue }),
//     // },
//     // {
//     //   label: 'Sisters',
//     //   value: searchCriteria.sistersCount,
//     //   options: DropdownValues.sisterCount,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, sistersCount: itemValue }),
//     // },
//     // {
//     //   label: 'Brothers',
//     //   value: searchCriteria.brothersCount,
//     //   options: DropdownValues.brotherCount,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, brothersCount: itemValue }),
//     // },
//     // {
//     //   label: 'Body Type',
//     //   value: searchCriteria.bodyType,
//     //   options: DropdownValues.bodyType,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, bodyType: itemValue }),
//     // },
//     // {
//     //   label: 'Face Cut',
//     //   value: searchCriteria.faceCut,
//     //   options: DropdownValues.faceCut,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, faceCut: itemValue }),
//     // },

//     // {
//     //   custom: true,
//     //   label: 'Dressing Sense',
//     //   component: (
//     //     <TouchableOpacity
//     //       activeOpacity={0.8}
//     //       onPress={() => {
//     //         toggleModal();
//     //         setinputType('Dressing Sense');
//     //       }}>
//     //       <View style={globalStyles.containerInput}>
//     //         <Text style={[globalStyles.titleInput]}>Dressing Sense</Text>
//     //         <Text
//     //           style={[
//     //             globalStyles.inputValue,
//     //             dressingSenseInputValue.length > 0 ? null : { color: '#000' },
//     //           ]}>
//     //           {dressingSenseInputValue.length > 2
//     //             ? `${dressingSenseInputValue.slice(0, 2).join(', ')} + ${dressingSenseInputValue.length - 2} More`
//     //             : dressingSenseInputValue.length > 0
//     //               ? dressingSenseInputValue.join(', ')
//     //               : '-- Select --'}
//     //         </Text>
//     //       </View>
//     //     </TouchableOpacity>
//     //   ),
//     // },

//     // {
//     //   custom: true,
//     //   label: 'Hobbies',
//     //   component: (
//     //     <TouchableOpacity
//     //       activeOpacity={0.8}
//     //       onPress={() => {
//     //         toggleModal();
//     //         setinputType('Hobbies');
//     //       }}>
//     //       <View style={globalStyles.containerInput}>
//     //         <Text style={[globalStyles.titleInput]}>Hobbies & Activities</Text>
//     //         <Text
//     //           style={[
//     //             globalStyles.inputValue,
//     //             hobbiesInputValue.length > 0 ? null : { color: '#000' },
//     //           ]}>
//     //           {hobbiesInputValue.length > 2
//     //             ? `${hobbiesInputValue.slice(0, 2).join(', ')} + ${hobbiesInputValue.length - 2} More`
//     //             : hobbiesInputValue.length > 0
//     //               ? hobbiesInputValue.join(', ')
//     //               : '-- Select --'}
//     //         </Text>
//     //       </View>
//     //     </TouchableOpacity>
//     //   ),
//     // },


//     // {
//     //   label: 'Smoke',
//     //   value: searchCriteria.smoke,
//     //   options: DropdownValues.smoke,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, smoke: itemValue }),
//     // },

//     {
//       custom: true,
//       label: 'Smoke',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Smoke');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Smoke</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 smokeInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {smokeInputValue.length > 2
//                 ? `${smokeInputValue.slice(0, 2).join(', ')} + ${smokeInputValue.length - 2} More`
//                 : smokeInputValue.length > 0
//                   ? smokeInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     // {
//     //   label: 'Drink',
//     //   value: searchCriteria.drink,
//     //   options: DropdownValues.drink,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, drink: itemValue }),
//     // },

//     {
//       custom: true,
//       label: 'Drink',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Drink');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Drink</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 DrinkInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {DrinkInputValue.length > 2
//                 ? `${DrinkInputValue.slice(0, 2).join(', ')} + ${DrinkInputValue.length - 2} More`
//                 : DrinkInputValue.length > 0
//                   ? DrinkInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },
//     {
//       custom: true,
//       label: 'Diet',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Diet');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Diet</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 dietInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {dietInputValue.length > 2
//                 ? `${dietInputValue.slice(0, 2).join(', ')} + ${dietInputValue.length - 2} More`
//                 : dietInputValue.length > 0
//                   ? dietInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     // {
//     //   label: 'Expected Period of Marriage',
//     //   value: searchCriteria.periodofMarriage,
//     //   options: DropdownValues.expectedPeriodMarriage,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, periodofMarriage: itemValue }),
//     // },
//   ];

//   const handleAddMore = () => {
//     setVisiblePickers(prev => prev + 8);
//   };

//   const handleShowLess = () => {
//     setVisiblePickers(prev => Math.max(prev - 5, 5));
//   };

//   const [activeTabIndex, setActiveTabIndex] = useState(0);


//   const tabs = [
//     {
//       label: 'Search By Criteria', content: <>
//         <View style={{ flex: 1 }}>
//           <MyKeyboardAvoidingView
//             style={{ flex: 1, paddingTop: hp('2'), backgroundColor: '#fff' }}>
//             <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//               <View style={{ flex: 1, marginRight: 10 }}>
//                 <CustomPicker
//                   key="min-age"
//                   customPickerContainer={globalStyles.customPickerContainer}
//                   label="Min Age"
//                   selectedValue={searchCriteria.ageMin}
//                   onValueChange={itemValue => {
//                     const newAgeMin = itemValue.replace(' years', '');
//                     if (newAgeMin && searchCriteria.ageMin && parseInt(newAgeMin) > parseInt(searchCriteria.ageMax)) {
//                       Alert.alert('Min Age cannot be greater than Max Age');
//                       return;
//                     }
//                     setsearchCriteria({ ...searchCriteria, ageMin: itemValue })
//                   }}
//                   options={userInformation?.gender == "Male" ? DropdownValues?.MinageData.slice(0) : DropdownValues?.MinageData.slice(3)}
//                   error={
//                     searchCriteria.ageMin && searchCriteria.ageMax && parseInt(searchCriteria.ageMin.replace(' years', '')) > parseInt(searchCriteria.ageMax.replace(' years', ''))
//                       ? 'Min Age cannot be greater than Max Age'
//                       : ''
//                   }
//                 />
//               </View>
//               <View style={{ flex: 1 }}>
//                 <CustomPicker
//                   key="max-age"
//                   customPickerContainer={globalStyles.customPickerContainer}
//                   label="Max Age"
//                   selectedValue={searchCriteria.ageMax}
//                   onValueChange={itemValue => {

//                     const newAgeMax = itemValue.replace(' years', '');
//                     if (newAgeMax && searchCriteria.ageMin && parseInt(newAgeMax) < parseInt(searchCriteria.ageMin)) {
//                       Alert.alert('Max Age cannot be less than Min Age');
//                       return;
//                     }
//                     setsearchCriteria({ ...searchCriteria, ageMax: itemValue })
//                   }}
//                   options={userInformation?.gender == "Male" ? DropdownValues?.MinageData.slice(0) : DropdownValues?.MinageData.slice(3)}
//                   error={
//                     searchCriteria.ageMin && searchCriteria.ageMax && parseInt(searchCriteria.ageMax.replace(' years', '')) < parseInt(searchCriteria.ageMin.replace(' years', ''))
//                       ? 'Max Age cannot be less than Min Age'
//                       : ''
//                   }
//                 />
//               </View>
//             </View>

//             <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//               <View style={{ flex: 1, marginRight: 10 }}>
//                 <CustomPicker
//                   key="min-height"
//                   customPickerContainer={globalStyles.customPickerContainer}
//                   label="Min Height"
//                   selectedValue={searchCriteria.heightMin}
//                   onValueChange={(itemValue) => {
//                     if (searchCriteria.heightMax && itemValue > searchCriteria.heightMax) {
//                       Alert.alert('Min Height cannot be greater than Max Height');
//                       setsearchCriteria({ ...searchCriteria, heightMin: "" });

//                       return;
//                     }
//                     setsearchCriteria({ ...searchCriteria, heightMin: itemValue });
//                   }}
//                   options={DropdownValues.heightOptions}
//                   error={undefined}
//                 />
//               </View>
//               <View style={{ flex: 1 }}>
//                 <CustomPicker
//                   key="max-height"
//                   customPickerContainer={globalStyles.customPickerContainer}
//                   label="Max Height"
//                   selectedValue={searchCriteria.heightMax}
//                   onValueChange={(itemValue) => {
//                     const isSelectable = compareMatchHeight(itemValue, searchCriteria.heightMin);
//                     if (isSelectable) {
//                       setsearchCriteria({ ...searchCriteria, heightMax: itemValue });
//                     } else {
//                       setsearchCriteria({ ...searchCriteria, heightMax: "" });
//                       Alert.alert('Max Height cannot be less than Min Height');
//                     }
//                   }}
//                   options={DropdownValues.heightOptions}
//                   error={undefined}
//                 />
//               </View>
//             </View>


//             <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//               <View style={{ flex: 1, marginRight: 10 }}>
//                 <CustomPicker
//                   key="min-income"
//                   customPickerContainer={globalStyles.customPickerContainer}
//                   label="Min Income"
//                   selectedValue={searchCriteria.incomeMin}
//                   onValueChange={(itemValue) => {
//                     const minIncome = extractNumericValue(itemValue);
//                     const maxIncome = extractNumericValue(searchCriteria.incomeMax);
//                     if (maxIncome && minIncome > maxIncome) {
//                       Alert.alert("Minimum income cannot exceed maximum income.");
//                       setsearchCriteria({ ...searchCriteria, incomeMax: "" })
//                       return;
//                     }
//                     setsearchCriteria({ ...searchCriteria, incomeMin: itemValue })
//                   }}
//                   options={DropdownValues.incomeRanges1.map(val => val.min)}
//                   error={undefined}
//                 />
//               </View>

//               <View style={{ flex: 1 }}>
//                 <CustomPicker
//                   key="max-income"
//                   customPickerContainer={globalStyles.customPickerContainer}
//                   label="Max Income"
//                   selectedValue={searchCriteria.incomeMax}
//                   onValueChange={(itemValue) => {
//                     const minIncome = extractNumericValue(searchCriteria.incomeMin);
//                     const maxIncome = extractNumericValue(itemValue);
//                     if (maxIncome < minIncome) {
//                       Alert.alert("Maximum income cannot be less than minimum income.");
//                       setsearchCriteria({ ...searchCriteria, incomeMax: "" })
//                       return;
//                     }
//                     setsearchCriteria({ ...searchCriteria, incomeMax: itemValue })
//                   }}
//                   options={DropdownValues.incomeRanges1.map(val => val.max)}
//                   error={undefined}
//                 />
//               </View>
//             </View>



//             {pickers
//               .slice(0, visiblePickers)
//               .map((picker, index) =>
//                 picker.custom ? (
//                   console.log(picker.custom,),
//                   <React.Fragment key={index}>{picker.component}</React.Fragment>
//                 ) : (
//                   <CustomPicker
//                     key={index}
//                     customPickerContainer={globalStyles.customPickerContainer}
//                     label={picker.label}
//                     selectedValue={picker.value}
//                     onValueChange={picker.onValueChange}
//                     options={picker.options}
//                     error={undefined}
//                   />
//                 ),
//               )}
//             <View style={{ marginHorizontal: wp("3"), marginVertical: hp("3") }}>
//               {visiblePickers < pickers.length && (
//                 <TouchableOpacity activeOpacity={0.8} onPress={handleAddMore} style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: hp("2") }}>
//                   <Text style={{ color: "#000", fontSize: wp("3.5"), fontWeight: "600" }}>ADD</Text>
//                   <View style={{ padding: hp("0.4"), backgroundColor: "#e64272", borderRadius: wp("1") }}>
//                     <MyIcon name='add' size={15} color='#fff' />
//                   </View>
//                 </TouchableOpacity>
//               )}
//               {visiblePickers > 5 && (
//                 <TouchableOpacity activeOpacity={0.8} onPress={handleShowLess} style={{ flexDirection: "row", justifyContent: "space-between" }}>
//                   <Text style={{ color: "#000", fontSize: wp("3.5"), fontWeight: "600" }}>LESS</Text>
//                   <View style={{ padding: hp("0.4"), backgroundColor: "#e64272", borderRadius: wp("1") }}>
//                     <MyIcon name='remove-outline' size={15} color='#fff' />
//                   </View>
//                 </TouchableOpacity>
//               )}
//             </View>
//           </MyKeyboardAvoidingView>
//         </View>
//       </>
//     },
//     {
//       label: 'Search By ID', content: <>



//         <View style={styles.innerContainer}>
//           <View style={{}}>
//             <Formik
//               initialValues={{ profileId: '' }}
//               onSubmit={values => {
//                 handleSearch(values);
//               }}>
//               {({
//                 values,
//                 errors,
//                 touched,
//                 handleChange,
//                 handleBlur,
//                 handleSubmit,
//                 isSubmitting,
//               }) => (
//                 <>
//                   <CustomTextInput
//                     placeholder="Profile Id"
//                     onChangeText={handleChange('profileId')}
//                     onBlur={handleBlur('profileId')}
//                     value={values.profileId}
//                     style={{
//                       borderBottomWidth: 1,
//                       borderWidth: wp('0%'),
//                       // borderRadius: wp('0%'),
//                       backgroundColor: '#ffff',
//                       elevation: 0,
//                       marginBottom: hp('1'),
//                       height: '0',
//                     }}
//                   />
//                   <Text style={styles.errorText}>
//                     {touched.profileId && errors.profileId}
//                   </Text>
//                   <CustomButton
//                     gradient={{ width: wp('90') }}
//                     colors={['#E08C3F', '#D82F8A']}
//                     onPress={handleSubmit}
//                     title={
//                       fetchUserProfiles.isPending ? (
//                         <ActivityIndicator size="large" color="#fff" />
//                       ) : (
//                         'Search'
//                       )
//                     }
//                     buttonTextStyle={{ fontSize: hp('2%') }}
//                     disabled={
//                       fetchUserProfiles.isPending || values.profileId.length == 0
//                     }
//                   />
//                 </>
//               )}
//             </Formik>
//           </View>
//         </View>
//       </>
//     },
//   ];


//   useFocusEffect(
//     useCallback(() => {
//       const handleBackPress = () => {
//         setFilterdata([])
//         setTotalCount(null)
//         navigation.navigate('Home', {
//           screen: 'HomeScreen',
//         });
//         return true;
//       };

//       BackHandler.addEventListener('hardwareBackPress', handleBackPress);

//       return () => {
//         BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
//       };
//     }, [navigation]),
//   );



//   return (
//     <BackgroundComponent
//       headerShow={true}
//       GoBacktitle=""
//       contentStyles={styles.customContent}>
//       <>
//         <BottomModal
//           visible={showUnlockModal}
//           onClose={() => setShowUnlockModal(false)}
//         >
//           <View style={{ height: hp('35') }}>
//             <View style={{ alignItems: 'flex-end' }}>
//               <TouchableOpacity
//                 activeOpacity={0.8}
//                 onPress={() => {
//                   setShowUnlockModal(false);
//                 }}>
//                 <MyIcon name="close-circle" size={30} color="#000" />
//               </TouchableOpacity>
//             </View>
//             <View style={{ alignItems: "center", marginVertical: 5 }}>
//               <Image
//                 source={ImageUtils.Img.SERCH_PAID}
//                 style={{ width: wp('15'), height: wp('15'), marginBottom: hp('2') }}
//                 resizeMode="contain"
//               />
//             </View>

//             <Text style={{ fontSize: wp('5'), fontWeight: 'bold', color: '#000', textAlign: 'center' }}>
//               Unlock search results!
//             </Text>

//             <Text style={{ fontSize: wp('4'), color: '#666', textAlign: 'center', marginVertical: hp('1.5') }}>
//               Unlock unlimited matches and make connections by going premium!
//             </Text>

//             <CustomButton
//               gradient={{ height: hp('6') }}
//               colors={['#E08C3F', '#D82F8A']}
//               onPress={() => {
//                 setShowUnlockModal(false);
//                 navigation.navigate('Subscribe', { screen: 'SubscribeScreen' });
//               }}
//               title={`Upgrade`}
//               buttonTextStyle={{ fontSize: wp('4.5'), fontWeight: '600' }} disabled={false}
//             />
//           </View>
//         </BottomModal>
//         <CustomModal
//           isVisible={isModalVisible}
//           toggleModal={toggleModal}
//           onCancelPress={handleCancel}
//           onOkPress={handleOk}>
//           {renderMultipleSelectCheckbox()}
//         </CustomModal>


//         {loadingStatus ? <LoadingSpinner /> : <Container style={{ flex: 1, marginHorizontal: 0 }}>
//           <AnimatedTabs
//             tabs={tabs}
//             activeTabIndex={activeTabIndex}
//             onTabChange={setActiveTabIndex} // Update active tab index
//           />
//           {activeTabIndex == 0 ? <View style={{ backgroundColor: "#fff", alignItems: "center", justifyContent: "flex-end" }}>
//             <View style={{ marginHorizontal: wp('2'), marginBottom: hp('4') }}>
//               <CustomButton
//                 gradient={{ width: wp('95') }}
//                 colors={['#E08C3F', '#D82F8A']}
//                 onPress={handleOnPress}
//                 title={
//                   searchCriteriauser.isPending ? (
//                     <ActivityIndicator size="large" color="#fff" />
//                   ) : (
//                     'Search'
//                   )
//                 }
//                 disabled={searchCriteriauser.isPending}
//                 buttonTextStyle={{ fontSize: hp('2%') }}
//               />
//             </View>
//           </View> : null}

//         </Container>}
//       </>
//     </BackgroundComponent>
//   );
// };

// const styles = StyleSheet.create({
//   customContent: {
//     // paddingTop: hp('4%'),
//     flex: 1,
//   },
//   tabContainer: {
//     backgroundColor: '#fff',
//     borderTopRightRadius: 10,
//     borderTopLeftRadius: 10,
//   },
//   tab: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     width: wp('45'),
//     height: hp('8'),
//     // borderBottomWidth: 6,
//     // borderRadius: 1,
//   },
//   selectedTab: {
//     width: wp('45'),
//     height: hp('8'),
//   },
//   tabText: {
//     fontSize: wp('3.5'),
//     fontWeight: '500',
//   },
//   content: {
//     // borderRadius: 10,
//   },
//   innerContainer: {
//     backgroundColor: '#fff',
//     paddingHorizontal: wp('4'),
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingVertical: hp('15'),
//     flex: 1
//   },
//   errorText: {
//     color: 'red',
//     fontSize: hp('1.8%'), // Adjust the font size as needed
//     left: wp('1'),
//   },
//   customPickerContainer: {
//     marginTop: hp('0.5'),
//     marginBottom: hp('-0'),
//   },
//   tabBar: {
//     backgroundColor: '#e64272',
//   },
//   indicator: {
//     backgroundColor: '#ffeb3b',
//   },
//   label: {
//     fontSize: responsiveFontSize(2),
//     textTransform: 'none',
//   },

//   containerInput: {
//     borderBottomWidth: 0.8,
//     borderBottomColor: '#808080',
//     paddingBottom: hp('3%'),
//     marginBottom: hp('2%'),
//     marginVertical: hp('1'),
//     marginHorizontal: wp('4'),
//   },
//   titleInput: {
//     fontSize: wp('4.5%'),
//     color: '#000',
//     fontWeight: '400',
//   },
//   inputValue: {
//     top: hp('1.5%'),
//     fontSize: wp('4%'),
//     color: '#000',
//   },
//   titleStyle: {
//     fontSize: hp('3%'),
//     fontWeight: '500',
//     color: '#ffff', // Example color
//     paddingBottom: hp('4%'),
//   },
// });

// export default SearchScreen;



























// perfectly working code then above



// import React, { useCallback, useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ActivityIndicator,
//   useWindowDimensions,
//   Alert,
//   BackHandler,
//   Image,
// } from 'react-native';
// import BackgroundComponent from '../../../components/BackgroundComponent';
// import Container from '../../../components/Container';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import CustomButton from '../../../components/CustomButton';
// import CustomTextInput from '../../../components/CustomTextInput';
// import { useFetchUserProfiles } from '../../../request/searchApi';
// import { Formik } from 'formik';
// import { profileIdValidationSchema } from '../../../utills/validationSchemas';
// import * as DropdownValues from '../../DrawerScreen/SettingTab/DropdownValues';
// import Toast from 'react-native-toast-message';
// import { useCustomNavigation } from '../../../components/useCustomNavigation';
// import { useSearchCriteriaUsers } from '../../../request/filterApi';
// import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
// import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
// import CustomPicker from '../../../components/CustomPicker';
// import CustomModal from '../../../components/CustomModal';
// import MultipleSelectCheckbox from '../../../components/MultipleSelectCheckbox';
// import MultipleSelectCheckbox1 from '../../../components/MultipleSelectCheckbox1';
// import { responsiveFontSize } from 'react-native-responsive-dimensions';
// import MyIcon from '../../../components/MyIcon';
// import { useUserDataFetch } from '../../../request/useRegister';
// import globalStyles from '../../../utills/globalStyles';
// import Countries_States_Cities from "../../../helpers/countries_states_cities.json"
// import { usePartnerPreferenceFetch } from '../../../request/partnerPreferenceadd';
// import { AsyncStorageService } from '../../../utills/asyncstorage';
// import { APIURL } from '../../../environment/apiConfig';
// import AnimatedTabs from '../../../components/AnimatedTabs';
// import { useQueryClient } from '@tanstack/react-query';
// import { compareMatchHeight, extractNumericValue } from '../../../utills/methods/calci';
// import { useSubscriptionServiceQuery } from '../../../request/referearn';
// import { useFocusEffect } from '@react-navigation/native';
// import BottomModal from '../../../components/BottomModal';
// import { ImageUtils } from '../../../utills/ImageUtils';
// import LoadingSpinner from '../../../components/LoadingSpinner';
// import { useSearchContext } from '../../../hooks/useSearchCriteria';
// import { getSelectedReligionsCastes } from '../../../utills/religionsData';
// import { useFetchUserSubscriptionStatus } from '../../../request/razorpayApi';

// interface Option {
//   label: string;
//   value: string;
// }

// const SearchScreen: React.FC = ({ route }) => {
//   const { data: partnerData } = usePartnerPreferenceFetch();

//   const { fetchUserProfiles } = useFetchUserProfiles();

//   const { searchCriteriauser } = useSearchCriteriaUsers();
//   const { data: userInformation, refetch } = useUserDataFetch();

//   const queryClient = useQueryClient()

//   const navigation = useCustomNavigation();


//   const {
//     data: subscriptionServiceData,
//     isError,
//     error,
//     isLoading: loadingStatus,
//     refetch: refetchSubscriptionService
//   } = useSubscriptionServiceQuery();

//   const {
//     data: subscriptionStatus,
//     refetch: refetchSubscriptionStatus
//   } = useFetchUserSubscriptionStatus();

//   useFocusEffect(
//     useCallback(() => {
//       refetchSubscriptionService();  // 🔁 Real-time refetch
//       refetchSubscriptionStatus();   // 🔁 Real-time refetch
//     }, [])
//   );
  
//   useEffect(() => {
//     console.log('🔁 search screen subscriptionServiceData:', subscriptionServiceData);
//     console.log('🔁 search screen subscriptionStatus:', subscriptionStatus);
//   }, [subscriptionServiceData, subscriptionStatus]);



//   const searchCriteriaData = subscriptionServiceData?.["Advance Search"];


//   const [searchCriteria, setsearchCriteria] = useState({
//     religion: [],
//     motherTongue: [],
//     incomeMin: '',
//     incomeMax: '',
//     diet: [],
//     education: [],
//     degree: [],
//     ageMax: 0,
//     ageMin: 0,
//     heightMin: '',
//     heightMax: '',
//     occupation: [],
//     employedIn: [],
//     orgnizationType: [],
//     departmentName: [],
//     notWorking: [],
//     orgnizationName: [],
//     country: [],
//     state: [],
//     city: [],
//     familyBasedOut: [],
//     familySize: '',
//     manglikStatus: [],
//     maritalStatus: [],
//     casteGroup: [],
//     subCaste: [],
//     faceCut: '',
//     bodyType: '',
//     transferLocation: [],
//     hobbies: [],
//     smoke: [],
//     drink: [],
//     healthIssues: '',
//     eyesightRequirement: '',
//     sistersCount: 0,
//     brothersCount: 0,
//     preferredCity: [],
//     familyBackground: '',
//     handledBy: '',
//     dressingSense: [],
//     isInterestedInSettlingAbroad: '',
//     casteNoBar: '',
//     periodofMarriage: '',
//   });



//   const [showUnlockModal, setShowUnlockModal] = useState(false);

//   const handleSearch = async (values: { profileId: string }) => {
//     if (!searchCriteriaData) {
//       setTimeout(() => {
//         setShowUnlockModal(true)
//       }, 1000);
//     } else {
//       const getUserToken = async () => {
//         const user = await AsyncStorageService.getUser();
//         return user;
//       };

//       const User = await getUserToken();

//       const myHeaders = new Headers();
//       myHeaders.append('Authorization', `Bearer ${User.token}`);

//       const requestOptions: RequestInit = {

//         method: "POST",
//         headers: myHeaders,
//         redirect: "follow"
//       };

//       fetch(`${APIURL}/auth/user/hideProfile?userId=${User.userData.userId}`, requestOptions)
//         .then((response) => response.json())
//         .then((result) => {
//           fetchUserProfiles.mutate(
//             { otherId: `${values.profileId}` },
//             {
//               onSuccess: data => {

//                 console.log("data ===>>", data, "result===>", result, "values.profileId ===>", values.profileId);
                
//                 if (data.message === 'User not found' || data.message === 'User profile is hidden') {
//                   Toast.show({
//                     type: 'error',
//                     text1: data.message,
//                   });
//                   values.profileId = ""
//                 } else {
//                   const isProfileHidden = result.includes(values.profileId.toUpperCase());

//                   if (isProfileHidden) {
//                     Toast.show({
//                       type: 'error',
//                       text1: `This profile is hidden`,
//                     });
//                     values.profileId = ""
//                   } else {
//                     if (userInformation?.userId.toUpperCase() === values.profileId.toUpperCase()) {
//                       Toast.show({
//                         type: 'error',
//                         text1: `Please try with a valid profile id`,
//                       });
//                       values.profileId = ""
//                     } else {
//                       setFilterdata([data])
//                       values.profileId = "";
//                       navigation.navigate('Home', {
//                         screen: 'HomeScreen',
//                         params: { navigateFrom: "SearchScreen" },
//                       });
//                     }
//                   }
//                 }
//               },
//             },
//           );

//         })
//         .catch((error) => console.error(error));
//     }
//   };


// //   const handleSearch = async (values: { profileId: string }) => {
// //   if (!searchCriteriaData) {
// //     setTimeout(() => {
// //       setShowUnlockModal(true);
// //     }, 1000);
// //   } else {
// //     const getUserToken = async () => {
// //       const user = await AsyncStorageService.getUser();
// //       return user;
// //     };

// //     const User = await getUserToken();

// //     const myHeaders = new Headers();
// //     myHeaders.append('Authorization', `Bearer ${User.token}`);

// //     const requestOptions: RequestInit = {
// //       method: "POST",
// //       headers: myHeaders,
// //       redirect: "follow"
// //     };

// //     fetch(`${APIURL}/auth/user/hideProfile?userId=${User.userData.userId}`, requestOptions)
// //       .then((response) => response.json())
// //       .then((result) => {
// //         fetchUserProfiles.mutate(
// //           { otherId: `${values.profileId}` },
// //           {
// //             onSuccess: (data) => {
// //               console.log("data ===>>", data, "result===>", result, "values.profileId ===>", values.profileId);

// //               if (data.message === 'User not found' || data.message === 'User profile is hidden') {
// //                 Toast.show({
// //                   type: 'error',
// //                   text1: data.message,
// //                 });
// //                 values.profileId = "";
// //               } else {
// //                 const isProfileHidden = result.includes(values.profileId.toUpperCase());

// //                 if (isProfileHidden) {
// //                   Toast.show({
// //                     type: 'error',
// //                     text1: `This profile is hidden`,
// //                   });
// //                   values.profileId = "";
// //                 } else {
// //                   if (userInformation?.userId.toUpperCase() === values.profileId.toUpperCase()) {
// //                     Toast.show({
// //                       type: 'error',
// //                       text1: `Please try with a valid profile id`,
// //                     });
// //                     values.profileId = "";
// //                   } else {
// //                     // Query the shortlisted profiles
// //                     const shortlistedData = queryClient.getQueryData(['shortList']) || [];

// //                     console.log('shortlistedData ===>>', shortlistedData);
                    
// //                     const isShortlisted = shortlistedData.some(
// //                       (item) => item.userId === values.profileId.toUpperCase()
// //                     );

// //                     if (isShortlisted) {
// //                       Toast.show({
// //                         type: 'success',
// //                         text1: `This profile is shortlisted.`,
// //                       });
// //                     } else {
// //                       Toast.show({
// //                         type: 'info',
// //                         text1: `This profile is not shortlisted.`,
// //                       });
// //                     }

// //                     setFilterdata([data]);
// //                     values.profileId = "";
// //                     navigation.navigate('Home', {
// //                       screen: 'HomeScreen',
// //                       params: { navigateFrom: "SearchScreen" },
// //                     });
// //                   }
// //                 }
// //               }
// //             },
// //           },
// //         );
// //       })
// //       .catch((error) => console.error(error));
// //   }
// // };

//   const renderMultipleSelectCheckbox = () => {
//     switch (inputType) {
//       case 'Mother Tongue':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.motherTongueData1.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.motherTongue}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({
//                 ...searchCriteria,
//                 motherTongue: selectedItems,
//               });
//             }}
//           />
//         );

//       case 'Marital Status':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.maritalStatusOptions.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.maritalStatus}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({
//                 ...searchCriteria,
//                 maritalStatus: selectedItems,
//               });
//             }}
//           />
//         );
//       case 'Religion':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.religionData1.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.religion}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({ ...searchCriteria, religion: selectedItems });
//             }}
//           />
//         );
//       case 'Manglik Status':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.ManglikItems.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.manglikStatus}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({
//                 ...searchCriteria,
//                 manglikStatus: selectedItems,
//               });
//             }}
//           />
//         );

//       case 'Caste':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.Caste_Group.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.casteGroup}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({
//                 ...searchCriteria,
//                 casteGroup: selectedItems,
//               });
//             }}
//           />
//         );

//       case 'Subcaste':
//         return (
//           <>
//             <MultipleSelectCheckbox
//               options={religionsWithCastes.map((value: any) => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.subCaste}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({
//                   ...searchCriteria,
//                   subCaste: selectedItems,
//                 });
//               }}
//             />
//           </>
//         );

//       case 'country':
//         return (
//           <MultipleSelectCheckbox1
//             searchInput={true}
//             singleSelect={false}
//             options={Countries_States_Cities?.map((val: any) => ({
//               value: val.name,
//               label: val.name,
//             }))}
//             selectedItems={selectedcountry}
//             onSelectedItemsChange={(selectedItems) => {
//               setSelectedCountry(selectedItems)
//             }}
//           />
//         );
//       case 'state':
//         return (
//           <MultipleSelectCheckbox1
//             searchInput={true}
//             singleSelect={false}
//             options={statesList.map((val: any) => ({
//               value: val.name,
//               label: val.name,
//             }))}
//             selectedItems={selectedState}
//             onSelectedItemsChange={(selectedItems) => {
//               setSelectedState(selectedItems)
//             }}
//           />
//         );

//       case 'city':
//         return (
//           <MultipleSelectCheckbox1
//             searchInput={true}
//             singleSelect={false}
//             options={citiesList.map((val: any) => ({
//               value: val.name,
//               label: val.name,
//             }))}
//             selectedItems={selectedCity}
//             onSelectedItemsChange={(selectedItems) => {
//               setSelectedCity(selectedItems)
//             }}
//           />
//         );

//       case 'Education':
//         return (
//           <>
//             <MultipleSelectCheckbox
//               options={DropdownValues.education.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.education}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({
//                   ...searchCriteria,
//                   education: selectedItems,
//                 });
//               }}
//             />
//           </>
//         );

//       case 'Preferred City':
//         return (
//           <>
//             <MultipleSelectCheckbox1
//               searchInput={true}
//               singleSelect={false}
//               options={citiesListonly?.map((val: any) => ({
//                 value: val.name,
//                 label: val.name,
//               }))}
//               selectedItems={searchCriteria.preferredCity}
//               onSelectedItemsChange={(selectedItems) => {
//                 setsearchCriteria({ ...searchCriteria, preferredCity: selectedItems });
//               }}
//             />
//           </>
//         );

//       case 'Transfer Location':
//         return (
//           <>
//             <MultipleSelectCheckbox1
//               searchInput={true}
//               singleSelect={false}
//               options={citiesListonly?.map((val: any) => ({
//                 value: val.name,
//                 label: val.name,
//               }))}
//               selectedItems={searchCriteria.transferLocation}
//               onSelectedItemsChange={(selectedItems) => {
//                 setsearchCriteria({ ...searchCriteria, transferLocation: selectedItems });
//               }}
//             />
//           </>
//         );
//       case 'degree':
//         return (
//           <>
//             <MultipleSelectCheckbox searchInput={true}
//               options={selecteddegreesList.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.degree}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({ ...searchCriteria, degree: selectedItems });
//               }}
//             // headings={['Engineering/Technology/Design', 'COMPUTER', 'MANAGEMENT', 'MEDICAL/HEALTH', 'LAW', 'ARTS/SCIENCE', 'DICTORATE'
//             // ]}
//             // lengths={[22, 5, 29, 30, 4, 36]}
//             />
//           </>
//         );

//       case 'Dressing Sense':
//         const dressingOptions =
//         userInformation?.gender === 'Male'
//           ? DropdownValues.dressingSenseFemale
//           : DropdownValues.dressingSenseMale;
//         return (
//           <MultipleSelectCheckbox
//             options={dressingOptions.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.dressingSense}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({ ...searchCriteria, dressingSense: selectedItems });
//             }}
//           />
//         );
//       case 'Hobbies':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.hobbiesList.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.hobbies}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({ ...searchCriteria, hobbies: selectedItems });
//             }}
//           />
//         );

//       case 'Diet':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.diet.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.diet}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({ ...searchCriteria, diet: selectedItems });
//             }}
//           />
//         );

//       case 'Drink':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.drink.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.drink}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({ ...searchCriteria, drink: selectedItems });
//             }}
//           />
//         );


//       case 'Smoke':
//         return (
//           <MultipleSelectCheckbox
//             options={DropdownValues.smoke.map(value => ({
//               label: value,
//               value: value,
//             }))}
//             selectedItems={searchCriteria.smoke}
//             onSelectedItemsChange={(selectedItems: any) => {
//               setsearchCriteria({ ...searchCriteria, smoke: selectedItems });
//             }}
//           />
//         );

//       case 'Family Based Out':
//         return (
//           <>
//             <MultipleSelectCheckbox1
//               searchInput={true}
//               singleSelect={true}
//               options={citiesListonly?.map((val: any) => ({
//                 value: val.name,
//                 label: val.name,
//               }))}
//               selectedItems={searchCriteria.familyBasedOut}
//               onSelectedItemsChange={(selectedItems) => {
//                 setsearchCriteria({ ...searchCriteria, familyBasedOut: selectedItems });
//               }}
//             />
//           </>
//         );

//       case 'Employed In':
//         return (
//           <View
//             style={{
//               marginHorizontal: wp('3'),
//               flex: 1
//             }}>
//             <MultipleSelectCheckbox
//               options={DropdownValues.employedInItems}
//               selectedItems={searchCriteria.employedIn}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 console.log(selectedItems, "selectedItems");
//                 setsearchCriteria({ ...searchCriteria, employedIn: selectedItems });
//               }}
//             />
//           </View>
//         );

//       case 'Occupation':
//         return (
//           <View
//             style={{
//               marginHorizontal: wp('3'),
//               flex: 1
//             }}>
//             <MultipleSelectCheckbox
//               options={DropdownValues.occupation.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.occupation}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({ ...searchCriteria, occupation: selectedItems });
//               }}
//               headings={['Administration',
//                 'Advertising, Media & Entertainment',
//                 'Agricultural', 'Airline & Aviation',
//                 'Architecture',
//                 'Banking & Finance',
//                 'BPO & Customer Service',
//                 'Corporate Management Professionals',
//                 'Doctor',
//                 'Education & Training',
//                 'Engineering',
//                 'Hospitality',
//                 'Law Enforcement',
//                 'Legal',
//                 'Merchant Navy',
//                 'Other Medical & Healthcare',
//                 'Others',
//                 "Science & Reserch",
//                 "Software & IT",
//                 'Social Media Infuencer'
//               ]}
//               lengths={[4, 4, 2, 3, 1, 5, 2, 17, 3, 6, 4, 1, 2, 1, 2, 3, 8, 5, 6, 3]}

//             />
//           </View>
//         );


//       case 'Not Working':
//         return (
//           <View
//             style={{
//               marginHorizontal: wp('3'),
//               flex: 1
//             }}>
//             <MultipleSelectCheckbox
//               options={DropdownValues.notWorkingType.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.notWorking}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({ ...searchCriteria, notWorking: selectedItems });
//               }}
//             />
//           </View>
//         );

//       case 'Orgnization Type':
//         return (
//           <View
//             style={{
//               marginHorizontal: wp('3'),
//               flex: 1
//             }}>
//             <MultipleSelectCheckbox
//               options={DropdownValues.orgnizationType.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.orgnizationType}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({ ...searchCriteria, orgnizationType: selectedItems });
//               }}
//             />
//           </View>
//         );

//       case 'Private Sector':
//         return (
//           <View
//             style={{
//               marginHorizontal: wp('3'),
//               flex: 1
//             }}>
//             <MultipleSelectCheckbox
//               options={DropdownValues.orgnizationName.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.orgnizationName}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({ ...searchCriteria, orgnizationName: selectedItems });
//               }}
//             />
//           </View>
//         );

//       case 'Department Name':
//         return (
//           <View
//             style={{
//               marginHorizontal: wp('3'),
//               flex: 1
//             }}>
//             <MultipleSelectCheckbox
//               options={DropdownValues.stateGovernmentDepartments.map(value => ({
//                 label: value,
//                 value: value,
//               }))}
//               selectedItems={searchCriteria.departmentName}
//               onSelectedItemsChange={(selectedItems: any) => {
//                 setsearchCriteria({ ...searchCriteria, departmentName: selectedItems });
//               }}
//             />
//           </View>
//         );




//       default:
//         return null;
//     }
//   };



//   const [inputType, setinputType] = useState('');
//   const [isModalVisible, setModalVisible] = useState(false);

//   const toggleModal = () => {
//     setModalVisible(!isModalVisible);
//   };

//   const handleCancel = () => {
//     toggleModal();
//   };

//   const handleOk = () => {
//     toggleModal();
//   };



//   const [selectedcountry, setSelectedCountry] = useState<Option[]>([]);
//   const [selectedState, setSelectedState] = useState<Option[]>([]);
//   const [selectedCity, setSelectedCity] = useState<Option[]>([]);


//   const countryInputValue = selectedcountry.map((country: { value: any; }) => country.value);
//   const stateInputValue = selectedState.map((country: { value: any; }) => country.value);
//   const cityInputValue = selectedCity.map((country: { value: any; }) => country.value);



//   const getStatesForCountries = (countryNames: any[]) => {
//     return countryNames.reduce((result, countryName) => {
//       const country = Countries_States_Cities?.find(
//         (c: { name: any; }) => c.name === countryName
//       );

//       if (country) {
//         result.push(...country.states);
//       }

//       return result;
//     }, []);
//   };


//   const statesList = getStatesForCountries(countryInputValue);



//   const getCitiesForStatesAndCities = (names: string[]): string[] => {
//     const citiesResult: string[] = [];

//     names.forEach((name) => {
//       Countries_States_Cities.some((country: { states: any[]; }) => {
//         // Search within states
//         const state = country.states.find((s) => s.name === name);
//         if (state) {
//           citiesResult.push(...state.cities);
//           return true; // Exit loop early since we found a match
//         }

//         // Search within cities if not found as a state
//         return country.states.some((state) => {
//           if (state.cities.includes(name)) {
//             citiesResult.push(name);
//             return true; // Exit loop early since we found a match
//           }
//           return false;
//         });
//       });
//     });

//     return citiesResult;
//   };


//   const citiesList = getCitiesForStatesAndCities(stateInputValue);





//   const getAllCitiesForCountries = (countries: string[]): string[] => {
//     const citiesResult: string[] = [];

//     // Filter through the specified countries
//     Countries_States_Cities.forEach(
//       (country: { name: string; states: any[] }) => {
//         if (countries?.includes(country.name)) {
//           // Collect cities from states for the matched country
//           country.states.forEach((state: { cities: string[] }) => {
//             citiesResult.push(...state.cities);
//           });
//         }
//       }
//     );

//     return citiesResult;
//   };

//   const citiesListonly = getAllCitiesForCountries(countryInputValue.length == 0 ? partnerData?.country : countryInputValue);


//   const transferLocatioInputValue = searchCriteria.transferLocation?.map((item: { label: any; }) => item.label);


//   const preferredCityValue = searchCriteria.preferredCity.map((item: { label: any; }) => item.label)
//   const preferredCityInputValue = searchCriteria.preferredCity?.map((item: { label: any; }) => item.label);

//   const familyBasedOutCity = searchCriteria.familyBasedOut.slice(0, 1).map((item: { label: any; }) => item.label)
//   const familyBasedOutCityInputValue = searchCriteria.familyBasedOut?.map((country: { value: any; }) => country.value);


//   const religionInputValue = searchCriteria.religion

//   const motherTongueInputValue = searchCriteria.motherTongue
//   const dietInputValue = searchCriteria.diet
//   const DrinkInputValue = searchCriteria.drink
//   const smokeInputValue = searchCriteria.smoke





//   const cleanObject = (obj: {
//     [x: string]: any;
//     religion?: never[];
//     motherTongue?: string[];
//     heightMin?: string;
//     heightMax?: string;
//     occupation?: string[];
//     employedIn?: string;
//     familyBasedOut?: any;
//   }) => {
//     const cleanedObj: { [key: string]: any } = {};
//     for (const key in obj) {
//       if (Array.isArray(obj[key])) {
//         if (obj[key].length > 0) {
//           cleanedObj[key] = obj[key];
//         }
//       } else if (
//         obj[key] !== null &&
//         obj[key] !== undefined &&
//         obj[key] !== '' &&
//         obj[key] !== 0
//       ) {
//         cleanedObj[key] = obj[key];
//       }
//     }
//     return cleanedObj;
//   };

//   const cleanedObj = cleanObject(searchCriteria);

//   // End cleanObject

//   const casteInputValue = searchCriteria.casteGroup
//   const subcasteInputValue = searchCriteria.subCaste
//   const manglikStatusInputValue = searchCriteria.manglikStatus
//   const maritalStatusInputValue = searchCriteria.maritalStatus


//   const educationInputValue = searchCriteria.education
//   const occupationInputValue = searchCriteria.occupation
//   const employedInInputValue = searchCriteria.employedIn
//   const noworkingInInputValue = searchCriteria.notWorking
//   const orgnizationTypeInputValue = searchCriteria.orgnizationType
//   const orgnizationNameInputValue = searchCriteria.orgnizationName

//   const departmentNameInputValue = searchCriteria.departmentName

//   const degreeInputValue = searchCriteria.degree

//   const getDegreesByEducation = (educationLevels: string[]): string[] => {
//     return educationLevels.flatMap(level => DropdownValues.degreeList[level] || []);
//   };

//   // Usage example:
//   const selectedEducationLevels = searchCriteria.education;
//   const selecteddegreesList = getDegreesByEducation(selectedEducationLevels);

//   // Subcaste start

//   // Subcaste start

//   const filterBrahminData = () => {
//     const data = searchCriteria.casteGroup.map((e: any) => {
//       return DropdownValues.casteAndSubCaste[e];
//     });
//     return data.flat() || [];
//   };

//   const filteredSubCaste = filterBrahminData();


//   const selectedReligions = searchCriteria.religion


//   const religionsWithCastes = getSelectedReligionsCastes(selectedReligions)




//   const { setFilterdata, setTotalCount } = useSearchContext();


//   const handleOnPress = () => {
//     if (!searchCriteriaData) {
//       setTimeout(() => {
//         setShowUnlockModal(true)
//       }, 1000);
//     } else {
//       function removeEmptyArraysAndEmptyStrings(
//         obj: { [key: string]: any; countries?: string[]; city?: string[]; states?: string[]; }
//       ) {
//         let cleanedObj: { [key: string]: any } = {};
//         for (let key in obj) {
//           if (
//             (Array.isArray(obj[key]) && obj[key].length > 0 && obj[key][0] !== '') ||
//             (typeof obj[key] === 'string' && obj[key].trim() !== '')
//           ) {
//             cleanedObj[key] = obj[key];
//           }
//         }
//         return cleanedObj;
//       }



//       let additionalData = {
//         countries: countryInputValue,
//         city: cityInputValue,
//         states: stateInputValue,
//         preferredCity: preferredCityInputValue,
//         transferLocation: transferLocatioInputValue,
//         familyBasedOut: `${familyBasedOutCityInputValue}`,
//         ageMax: searchCriteria?.ageMax == 0 ? "" : `${searchCriteria?.ageMax?.replace(/\s*years\s*/, '')}`,
//         ageMin: searchCriteria?.ageMin == 0 ? "" : `${searchCriteria?.ageMin?.replace(/\s*years\s*/, '')}`,
//         gender: userInformation?.gender,
//         userId: userInformation?.userId,
//       };

//       let cleanedAdditionalData = removeEmptyArraysAndEmptyStrings(additionalData);
//       let output = { ...cleanedObj, ...cleanedAdditionalData };


//       console.log(output, "2342343>>>>>>>>output");


//       searchCriteriauser.mutate({ ...output }, {
//         onSuccess: data => {
//           if (data?.users?.length > 0) {
//             const updatedUsers = data.users.map(item => ({
//               ...item,
//               lockedProfileInfo: searchCriteriaData,
//             }));
//             navigation.navigate('Home', {
//               screen: 'HomeScreen',
//               params: {
//                 searchCriteria: output,
//                 navigateFrom: "SearchScreen",
//               },
//             });
//             setTotalCount(data?.totalUsers)
//             setFilterdata(updatedUsers)
//           } else {
//             Toast.show({
//               type: 'error',
//               text2: 'No users found with the given filter.',
//             });
//           }
//         },
//         onError: error => {
//           Toast.show({
//             type: 'error',
//             text2: 'No users found with the given filter.',
//           });
//         },
//       });
//     }
//   };

//   const [visiblePickers, setVisiblePickers] = useState(4);



//   const pickers = [
//     // {
//     //   label: 'Profile Handle By',
//     //   value: searchCriteria.handledBy,
//     //   options: DropdownValues.profilehandleBy,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, handledBy: itemValue }),
//     // },

//     {
//       custom: true,
//       label: 'Mother Tongue',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Mother Tongue');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Mother Tongue</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 motherTongueInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {motherTongueInputValue.length > 2
//                 ? `${motherTongueInputValue.slice(0, 2).join(', ')} + ${motherTongueInputValue.length - 2} More`
//                 : motherTongueInputValue.length > 0
//                   ? motherTongueInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     {
//       custom: true,
//       label: 'Religion',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Religion');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Religion</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 religionInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {religionInputValue.length > 2
//                 ? `${religionInputValue.slice(0, 2).join(', ')} + ${religionInputValue.length - 2} More`
//                 : religionInputValue.length > 0
//                   ? religionInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     {
//       custom: true,
//       label: 'Caste',
//       component: (
//         <>
//           {searchCriteria.religion.includes("Hindu") && <TouchableOpacity
//             activeOpacity={0.8}
//             onPress={() => {
//               toggleModal();
//               setinputType('Caste');
//             }}>
//             <View style={globalStyles.containerInput}>
//               <Text style={[globalStyles.titleInput]}>Caste</Text>
//               <Text
//                 style={[
//                   globalStyles.inputValue,
//                   casteInputValue.length > 0 ? null : { color: '#000' },
//                 ]}>
//                 {casteInputValue.length > 2
//                   ? `${casteInputValue.slice(0, 2).join(', ')} + ${casteInputValue.length - 2} More`
//                   : casteInputValue.length > 0
//                     ? casteInputValue.join(', ')
//                     : '-- Select --'}
//               </Text>
//             </View>
//           </TouchableOpacity>}
//         </>

//       ),
//     },

//     {
//       custom: true,
//       label: 'Subcaste',
//       component:
//         searchCriteria.religion.length < 0 ? null : (
//           <TouchableOpacity
//             activeOpacity={0.8}
//             onPress={() => {
//               toggleModal();
//               setinputType('Subcaste');
//             }}>
//             <View style={globalStyles.containerInput}>
//               <Text style={[globalStyles.titleInput]}>Subcaste</Text>
//               <Text
//                 style={[
//                   globalStyles.inputValue,
//                   subcasteInputValue.length > 0 ? null : { color: '#000' },
//                 ]}>
//                 {subcasteInputValue.length > 2
//                   ? `${subcasteInputValue.slice(0, 2).join(', ')} + ${subcasteInputValue.length - 2} More`
//                   : subcasteInputValue.length > 0
//                     ? subcasteInputValue.join(', ')
//                     : '-- Select --'}
//               </Text>
//             </View>
//           </TouchableOpacity>
//         ),
//     },

//     {
//       custom: true,
//       label: 'Marital Status',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Marital Status');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Marital Status</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 maritalStatusInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {maritalStatusInputValue.length > 2
//                 ? `${maritalStatusInputValue.slice(0, 2).join(', ')} + ${maritalStatusInputValue.length - 2} More`
//                 : maritalStatusInputValue.length > 0
//                   ? maritalStatusInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },
//     {
//       custom: true,
//       label: 'Manglik Status',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Manglik Status');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Manglik Status</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 manglikStatusInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {manglikStatusInputValue.length > 2
//                 ? `${manglikStatusInputValue.slice(0, 2).join(', ')} + ${manglikStatusInputValue.length - 2} More`
//                 : manglikStatusInputValue.length > 0
//                   ? manglikStatusInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>

//           </View>
//         </TouchableOpacity>
//       ),
//     },


//     {
//       custom: true,
//       label: 'Country',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('country');
//           }}>


//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Country</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 countryInputValue.length > 0 ? null : { color: '#000' },
//               ]}
//             >
//               {countryInputValue.length > 2
//                 ? `${countryInputValue.slice(0, 2).join(', ')} + ${countryInputValue.length - 2} More`
//                 : countryInputValue.length > 0
//                   ? countryInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },
//     {
//       custom: true,
//       label: 'State',
//       component: (
//         <>
//           {countryInputValue.length == 0 ? null :
//             <TouchableOpacity
//               activeOpacity={0.8}
//               onPress={() => {
//                 toggleModal();
//                 setinputType('state');
//               }}>
//               <View style={globalStyles.containerInput}>
//                 <Text style={[globalStyles.titleInput]}>State</Text>
//                 <Text
//                   style={[
//                     globalStyles.inputValue,
//                     stateInputValue.length > 0 ? null : { color: '#000' },
//                   ]}
//                 >
//                   {stateInputValue.length > 2
//                     ? `${stateInputValue.slice(0, 2).join(', ')} + ${stateInputValue.length - 2} More`
//                     : stateInputValue.length > 0
//                       ? stateInputValue.join(', ')
//                       : '-- Select --'}
//                 </Text>
//               </View>
//             </TouchableOpacity>

//           }
//         </>
//       ),
//     },
//     {
//       custom: true,
//       label: 'City',
//       component: (
//         <>
//           {stateInputValue.length == 0 ? null :
//             <TouchableOpacity
//               activeOpacity={0.8}
//               onPress={() => {
//                 toggleModal();
//                 setinputType('city');
//               }}>
//               <View style={globalStyles.containerInput}>
//                 <Text style={[globalStyles.titleInput]}>City</Text>


//                 <Text
//                   style={[
//                     globalStyles.inputValue,
//                     cityInputValue.length > 0 ? null : { color: '#000' },
//                   ]}
//                 >
//                   {cityInputValue.length > 2
//                     ? `${cityInputValue.slice(0, 2).join(', ')} + ${cityInputValue.length - 2} More`
//                     : cityInputValue.length > 0
//                       ? cityInputValue.join(', ')
//                       : '-- Select --'}
//                 </Text>
//               </View>
//             </TouchableOpacity>
//           }
//         </>
//       ),
//     },




//     {
//       label: 'CasteNoBar',
//       value: searchCriteria.casteNoBar,
//       options: DropdownValues.CasteNoBarList,
//       onValueChange: (itemValue: any) => {
//         if (itemValue == "Yes") {
//           setsearchCriteria({ ...searchCriteria, casteNoBar: itemValue, casteGroup: [], subCaste: [], })
//         } else {
//           setsearchCriteria({ ...searchCriteria, casteNoBar: itemValue })
//         }
//       }
//     },
//     {
//       custom: true,
//       label: 'Education',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Education');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Education</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 educationInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {educationInputValue.length > 2
//                 ? `${educationInputValue.slice(0, 2).join(', ')} + ${educationInputValue.length - 2} More`
//                 : educationInputValue.length > 0
//                   ? educationInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     {
//       custom: true,
//       label: 'degree',
//       component: (
//         <>{selecteddegreesList.length == 0 ? null : <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('degree');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Degree</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 degreeInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {degreeInputValue.length > 2
//                 ? `${degreeInputValue.slice(0, 2).join(', ')} + ${degreeInputValue.length - 2} More`
//                 : degreeInputValue.length > 0
//                   ? degreeInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>}</>

//       ),
//     },

//     // {
//     //   custom: true,
//     //   label: 'Employed In',
//     //   component: (
//     //     <TouchableOpacity
//     //       activeOpacity={0.8}
//     //       onPress={() => {
//     //         toggleModal();
//     //         setinputType('Employed In');
//     //       }}>
//     //       <View style={globalStyles.containerInput}>
//     //         <Text style={[globalStyles.titleInput]}>Employed In</Text>
//     //         <Text
//     //           style={[
//     //             globalStyles.inputValue,
//     //             employedInInputValue.length > 0 ? null : { color: '#000' },
//     //           ]}>
//     //           {employedInInputValue.length > 2
//     //             ? `${employedInInputValue.slice(0, 2).join(', ')} + ${employedInInputValue.length - 2} More`
//     //             : employedInInputValue.length > 0
//     //               ? employedInInputValue.join(', ')
//     //               : '-- Select --'}
//     //         </Text>
//     //       </View>
//     //     </TouchableOpacity>
//     //   ),
//     // },

//     {
//       custom: true,
//       label: 'Not Working',
//       component: (
//         employedInInputValue[0] == "Not Working" && <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Not Working');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Reason</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 noworkingInInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {noworkingInInputValue.length > 2
//                 ? `${noworkingInInputValue.slice(0, 2).join(', ')} + ${noworkingInInputValue.length - 2} More`
//                 : noworkingInInputValue.length > 0
//                   ? noworkingInInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     {
//       custom: true,
//       label: 'Orgnization Type',
//       component: (
//         employedInInputValue[0] == "Government/Public Sector" && <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Orgnization Type');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Orgnization Type</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 orgnizationTypeInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {orgnizationTypeInputValue.length > 2
//                 ? `${orgnizationTypeInputValue.slice(0, 2).join(', ')} + ${orgnizationTypeInputValue.length - 2} More`
//                 : orgnizationTypeInputValue.length > 0
//                   ? orgnizationTypeInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     {
//       custom: true,
//       label: 'Enter your Orgnization',
//       component: (
//         employedInInputValue[0] == "Private Sector" && <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Private Sector');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Enter your Orgnization</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 orgnizationNameInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {orgnizationNameInputValue.length < 2
//                 ? `${orgnizationNameInputValue.slice(0, 2).join(', ')} + ${orgnizationNameInputValue.length - 2} More`
//                 : orgnizationNameInputValue.length > 0
//                   ? orgnizationNameInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },


//     {
//       custom: true,
//       label: 'Department Name',
//       component: (
//         employedInInputValue[0] == "Not Working" ? null : searchCriteria.orgnizationType?.includes("Central Govt") || searchCriteria.orgnizationType.includes("State Govt") ? <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Department Name');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Department Name</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 departmentNameInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {departmentNameInputValue.length > 2
//                 ? `${departmentNameInputValue.slice(0, 2).join(', ')} + ${departmentNameInputValue.length - 2} More`
//                 : departmentNameInputValue.length > 0
//                   ? departmentNameInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity> : null
//       ),
//     },




//     {
//       custom: true,
//       label: 'Occupation',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Occupation');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Occupation</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 occupationInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {occupationInputValue.length > 2
//                 ? `${occupationInputValue.slice(0, 2).join(', ')} + ${occupationInputValue.length - 2} More`
//                 : occupationInputValue.length > 0
//                   ? occupationInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     {
//       custom: true,
//       label: 'Preferred City',
//       component: (
//         countryInputValue.length > 0 && <TouchableOpacity style={{ top: hp("-1") }} onPress={async () => {
//           toggleModal()
//           setinputType("Preferred City")
//         }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={globalStyles.titleInput}>Preferred City</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 preferredCityValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {preferredCityValue.length > 2
//                 ? `${preferredCityValue.slice(0, 2).join(', ')} + ${preferredCityValue.length - 2} More`
//                 : preferredCityValue.length > 0
//                   ? preferredCityValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     // {
//     //   custom: true,
//     //   label: 'Transfer Location',
//     //   component: (
//     //     <TouchableOpacity style={{ top: hp("-1") }} onPress={async () => {
//     //       toggleModal()
//     //       setinputType("Transfer Location")
//     //     }}>
//     //       <View style={globalStyles.containerInput}>
//     //         <Text style={globalStyles.titleInput}>Possible Transfer Location</Text>
//     //         <Text
//     //           style={[
//     //             globalStyles.inputValue,
//     //             employedInInputValue.length > 0 ? null : { color: '#000' },
//     //           ]}>
//     //           {employedInInputValue.length > 2
//     //             ? `${employedInInputValue.slice(0, 2).join(', ')} + ${employedInInputValue.length - 2} More`
//     //             : employedInInputValue.length > 0
//     //               ? employedInInputValue.join(', ')
//     //               : '-- Select --'}
//     //         </Text>
//     //       </View>
//     //     </TouchableOpacity>
//     //   ),
//     // },



//     // {
//     //   label: 'Interested Settling In Abroad',
//     //   value: searchCriteria.isInterestedInSettlingAbroad,
//     //   options: DropdownValues.settleInAbroad,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, isInterestedInSettlingAbroad: itemValue }),
//     // },
//     {
//       custom: true,
//       label: 'Family Based Out',
//       component: (
//         countryInputValue.length > 0 && <TouchableOpacity style={{ top: hp("-1") }} onPress={async () => {
//           toggleModal()
//           setinputType("Family Based Out")
//         }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={globalStyles.titleInput}>Family Based Out</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 familyBasedOutCity.length > 0 ? null : { color: '#000' },
//               ]}>
//               {familyBasedOutCity.length > 2
//                 ? `${familyBasedOutCity.slice(0, 2).join(', ')} + ${familyBasedOutCity.length - 2} More`
//                 : familyBasedOutCity.length > 0
//                   ? familyBasedOutCity.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     // {
//     //   label: 'Family Size',
//     //   value: searchCriteria.familySize,
//     //   options: DropdownValues.familySize,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, familySize: itemValue }),
//     // },
//     // {
//     //   label: 'Sisters',
//     //   value: searchCriteria.sistersCount,
//     //   options: DropdownValues.sisterCount,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, sistersCount: itemValue }),
//     // },
//     // {
//     //   label: 'Brothers',
//     //   value: searchCriteria.brothersCount,
//     //   options: DropdownValues.brotherCount,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, brothersCount: itemValue }),
//     // },
//     // {
//     //   label: 'Body Type',
//     //   value: searchCriteria.bodyType,
//     //   options: DropdownValues.bodyType,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, bodyType: itemValue }),
//     // },
//     // {
//     //   label: 'Face Cut',
//     //   value: searchCriteria.faceCut,
//     //   options: DropdownValues.faceCut,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, faceCut: itemValue }),
//     // },

//     // {
//     //   custom: true,
//     //   label: 'Dressing Sense',
//     //   component: (
//     //     <TouchableOpacity
//     //       activeOpacity={0.8}
//     //       onPress={() => {
//     //         toggleModal();
//     //         setinputType('Dressing Sense');
//     //       }}>
//     //       <View style={globalStyles.containerInput}>
//     //         <Text style={[globalStyles.titleInput]}>Dressing Sense</Text>
//     //         <Text
//     //           style={[
//     //             globalStyles.inputValue,
//     //             dressingSenseInputValue.length > 0 ? null : { color: '#000' },
//     //           ]}>
//     //           {dressingSenseInputValue.length > 2
//     //             ? `${dressingSenseInputValue.slice(0, 2).join(', ')} + ${dressingSenseInputValue.length - 2} More`
//     //             : dressingSenseInputValue.length > 0
//     //               ? dressingSenseInputValue.join(', ')
//     //               : '-- Select --'}
//     //         </Text>
//     //       </View>
//     //     </TouchableOpacity>
//     //   ),
//     // },

//     // {
//     //   custom: true,
//     //   label: 'Hobbies',
//     //   component: (
//     //     <TouchableOpacity
//     //       activeOpacity={0.8}
//     //       onPress={() => {
//     //         toggleModal();
//     //         setinputType('Hobbies');
//     //       }}>
//     //       <View style={globalStyles.containerInput}>
//     //         <Text style={[globalStyles.titleInput]}>Hobbies & Activities</Text>
//     //         <Text
//     //           style={[
//     //             globalStyles.inputValue,
//     //             hobbiesInputValue.length > 0 ? null : { color: '#000' },
//     //           ]}>
//     //           {hobbiesInputValue.length > 2
//     //             ? `${hobbiesInputValue.slice(0, 2).join(', ')} + ${hobbiesInputValue.length - 2} More`
//     //             : hobbiesInputValue.length > 0
//     //               ? hobbiesInputValue.join(', ')
//     //               : '-- Select --'}
//     //         </Text>
//     //       </View>
//     //     </TouchableOpacity>
//     //   ),
//     // },


//     // {
//     //   label: 'Smoke',
//     //   value: searchCriteria.smoke,
//     //   options: DropdownValues.smoke,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, smoke: itemValue }),
//     // },

//     {
//       custom: true,
//       label: 'Smoke',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Smoke');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Smoke</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 smokeInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {smokeInputValue.length > 2
//                 ? `${smokeInputValue.slice(0, 2).join(', ')} + ${smokeInputValue.length - 2} More`
//                 : smokeInputValue.length > 0
//                   ? smokeInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     // {
//     //   label: 'Drink',
//     //   value: searchCriteria.drink,
//     //   options: DropdownValues.drink,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, drink: itemValue }),
//     // },

//     {
//       custom: true,
//       label: 'Drink',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Drink');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Drink</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 DrinkInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {DrinkInputValue.length > 2
//                 ? `${DrinkInputValue.slice(0, 2).join(', ')} + ${DrinkInputValue.length - 2} More`
//                 : DrinkInputValue.length > 0
//                   ? DrinkInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },
//     {
//       custom: true,
//       label: 'Diet',
//       component: (
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => {
//             toggleModal();
//             setinputType('Diet');
//           }}>
//           <View style={globalStyles.containerInput}>
//             <Text style={[globalStyles.titleInput]}>Diet</Text>
//             <Text
//               style={[
//                 globalStyles.inputValue,
//                 dietInputValue.length > 0 ? null : { color: '#000' },
//               ]}>
//               {dietInputValue.length > 2
//                 ? `${dietInputValue.slice(0, 2).join(', ')} + ${dietInputValue.length - 2} More`
//                 : dietInputValue.length > 0
//                   ? dietInputValue.join(', ')
//                   : '-- Select --'}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       ),
//     },

//     // {
//     //   label: 'Expected Period of Marriage',
//     //   value: searchCriteria.periodofMarriage,
//     //   options: DropdownValues.expectedPeriodMarriage,
//     //   onValueChange: (itemValue: any) =>
//     //     setsearchCriteria({ ...searchCriteria, periodofMarriage: itemValue }),
//     // },
//   ];

//   const handleAddMore = () => {
//     setVisiblePickers(prev => prev + 8);
//   };

//   const handleShowLess = () => {
//     setVisiblePickers(prev => Math.max(prev - 5, 5));
//   };

//   const [activeTabIndex, setActiveTabIndex] = useState(0);


//   const tabs = [
//     {
//       label: 'Search By Criteria', content: <>
//         <View style={{ flex: 1 }}>
//           <MyKeyboardAvoidingView
//             style={{ flex: 1, paddingTop: hp('2'), backgroundColor: '#fff' }}>
//             <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//               <View style={{ flex: 1, marginRight: 10 }}>
//                 <CustomPicker
//                   key="min-age"
//                   customPickerContainer={globalStyles.customPickerContainer}
//                   label="Min Age"
//                   selectedValue={searchCriteria.ageMin}
//                   onValueChange={itemValue => {
//                     const newAgeMin = itemValue.replace(' years', '');
//                     if (newAgeMin && searchCriteria.ageMin && parseInt(newAgeMin) > parseInt(searchCriteria.ageMax)) {
//                       Alert.alert('Min Age cannot be greater than Max Age');
//                       return;
//                     }
//                     setsearchCriteria({ ...searchCriteria, ageMin: itemValue })
//                   }}
//                   options={userInformation?.gender == "Male" ? DropdownValues?.MinageData.slice(0) : DropdownValues?.MinageData.slice(3)}
//                   error={
//                     searchCriteria.ageMin && searchCriteria.ageMax && parseInt(searchCriteria.ageMin.replace(' years', '')) > parseInt(searchCriteria.ageMax.replace(' years', ''))
//                       ? 'Min Age cannot be greater than Max Age'
//                       : ''
//                   }
//                 />
//               </View>
//               <View style={{ flex: 1 }}>
//                 <CustomPicker
//                   key="max-age"
//                   customPickerContainer={globalStyles.customPickerContainer}
//                   label="Max Age"
//                   selectedValue={searchCriteria.ageMax}
//                   onValueChange={itemValue => {

//                     const newAgeMax = itemValue.replace(' years', '');
//                     if (newAgeMax && searchCriteria.ageMin && parseInt(newAgeMax) < parseInt(searchCriteria.ageMin)) {
//                       Alert.alert('Max Age cannot be less than Min Age');
//                       return;
//                     }
//                     setsearchCriteria({ ...searchCriteria, ageMax: itemValue })
//                   }}
//                   options={userInformation?.gender == "Male" ? DropdownValues?.MinageData.slice(0) : DropdownValues?.MinageData.slice(3)}
//                   error={
//                     searchCriteria.ageMin && searchCriteria.ageMax && parseInt(searchCriteria.ageMax.replace(' years', '')) < parseInt(searchCriteria.ageMin.replace(' years', ''))
//                       ? 'Max Age cannot be less than Min Age'
//                       : ''
//                   }
//                 />
//               </View>
//             </View>

//             <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//               <View style={{ flex: 1, marginRight: 10 }}>
//                 <CustomPicker
//                   key="min-height"
//                   customPickerContainer={globalStyles.customPickerContainer}
//                   label="Min Height"
//                   selectedValue={searchCriteria.heightMin}
//                   onValueChange={(itemValue) => {
//                     if (searchCriteria.heightMax && itemValue > searchCriteria.heightMax) {
//                       Alert.alert('Min Height cannot be greater than Max Height');
//                       setsearchCriteria({ ...searchCriteria, heightMin: "" });

//                       return;
//                     }
//                     setsearchCriteria({ ...searchCriteria, heightMin: itemValue });
//                   }}
//                   options={DropdownValues.heightOptions}
//                   error={undefined}
//                 />
//               </View>
//               <View style={{ flex: 1 }}>
//                 <CustomPicker
//                   key="max-height"
//                   customPickerContainer={globalStyles.customPickerContainer}
//                   label="Max Height"
//                   selectedValue={searchCriteria.heightMax}
//                   onValueChange={(itemValue) => {
//                     const isSelectable = compareMatchHeight(itemValue, searchCriteria.heightMin);
//                     if (isSelectable) {
//                       setsearchCriteria({ ...searchCriteria, heightMax: itemValue });
//                     } else {
//                       setsearchCriteria({ ...searchCriteria, heightMax: "" });
//                       Alert.alert('Max Height cannot be less than Min Height');
//                     }
//                   }}
//                   options={DropdownValues.heightOptions}
//                   error={undefined}
//                 />
//               </View>
//             </View>


//             <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//               <View style={{ flex: 1, marginRight: 10 }}>
//                 <CustomPicker
//                   key="min-income"
//                   customPickerContainer={globalStyles.customPickerContainer}
//                   label="Min Income"
//                   selectedValue={searchCriteria.incomeMin}
//                   onValueChange={(itemValue) => {
//                     const minIncome = extractNumericValue(itemValue);
//                     const maxIncome = extractNumericValue(searchCriteria.incomeMax);
//                     if (maxIncome && minIncome > maxIncome) {
//                       Alert.alert("Minimum income cannot exceed maximum income.");
//                       setsearchCriteria({ ...searchCriteria, incomeMax: "" })
//                       return;
//                     }
//                     setsearchCriteria({ ...searchCriteria, incomeMin: itemValue })
//                   }}
//                   options={DropdownValues.incomeRanges1.map(val => val.min)}
//                   error={undefined}
//                 />
//               </View>

//               <View style={{ flex: 1 }}>
//                 <CustomPicker
//                   key="max-income"
//                   customPickerContainer={globalStyles.customPickerContainer}
//                   label="Max Income"
//                   selectedValue={searchCriteria.incomeMax}
//                   onValueChange={(itemValue) => {
//                     const minIncome = extractNumericValue(searchCriteria.incomeMin);
//                     const maxIncome = extractNumericValue(itemValue);
//                     if (maxIncome < minIncome) {
//                       Alert.alert("Maximum income cannot be less than minimum income.");
//                       setsearchCriteria({ ...searchCriteria, incomeMax: "" })
//                       return;
//                     }
//                     setsearchCriteria({ ...searchCriteria, incomeMax: itemValue })
//                   }}
//                   options={DropdownValues.incomeRanges1.map(val => val.max)}
//                   error={undefined}
//                 />
//               </View>
//             </View>



//             {pickers
//               .slice(0, visiblePickers)
//               .map((picker, index) =>
//                 picker.custom ? (
//                   console.log(picker.custom,),
//                   <React.Fragment key={index}>{picker.component}</React.Fragment>
//                 ) : (
//                   <CustomPicker
//                     key={index}
//                     customPickerContainer={globalStyles.customPickerContainer}
//                     label={picker.label}
//                     selectedValue={picker.value}
//                     onValueChange={picker.onValueChange}
//                     options={picker.options}
//                     error={undefined}
//                   />
//                 ),
//               )}
//             <View style={{ marginHorizontal: wp("3"), marginVertical: hp("3") }}>
//               {visiblePickers < pickers.length && (
//                 <TouchableOpacity activeOpacity={0.8} onPress={handleAddMore} style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: hp("2") }}>
//                   <Text style={{ color: "#000", fontSize: wp("3.5"), fontWeight: "600" }}>ADD</Text>
//                   <View style={{ padding: hp("0.4"), backgroundColor: "#e64272", borderRadius: wp("1") }}>
//                     <MyIcon name='add' size={15} color='#fff' />
//                   </View>
//                 </TouchableOpacity>
//               )}
//               {visiblePickers > 5 && (
//                 <TouchableOpacity activeOpacity={0.8} onPress={handleShowLess} style={{ flexDirection: "row", justifyContent: "space-between" }}>
//                   <Text style={{ color: "#000", fontSize: wp("3.5"), fontWeight: "600" }}>LESS</Text>
//                   <View style={{ padding: hp("0.4"), backgroundColor: "#e64272", borderRadius: wp("1") }}>
//                     <MyIcon name='remove-outline' size={15} color='#fff' />
//                   </View>
//                 </TouchableOpacity>
//               )}
//             </View>
//           </MyKeyboardAvoidingView>
//         </View>
//       </>
//     },
//     {
//       label: 'Search By ID', content: <>



//         <View style={styles.innerContainer}>
//           <View style={{}}>
//             <Formik
//               initialValues={{ profileId: '' }}
//               onSubmit={values => {
//                 handleSearch(values);
//               }}>
//               {({
//                 values,
//                 errors,
//                 touched,
//                 handleChange,
//                 handleBlur,
//                 handleSubmit,
//                 isSubmitting,
//               }) => (
//                 <>
//                   <CustomTextInput
//                     placeholder="Profile Id"
//                     onChangeText={handleChange('profileId')}
//                     onBlur={handleBlur('profileId')}
//                     value={values.profileId}
//                     style={{
//                       borderBottomWidth: 1,
//                       borderWidth: wp('0%'),
//                       // borderRadius: wp('0%'),
//                       backgroundColor: '#ffff',
//                       elevation: 0,
//                       marginBottom: hp('1'),
//                       height: '0',
//                     }}
//                   />
//                   <Text style={styles.errorText}>
//                     {touched.profileId && errors.profileId}
//                   </Text>
//                   <CustomButton
//                     gradient={{ width: wp('90') }}
//                     colors={['#E08C3F', '#D82F8A']}
//                     onPress={handleSubmit}
//                     title={
//                       fetchUserProfiles.isPending ? (
//                         <ActivityIndicator size="large" color="#fff" />
//                       ) : (
//                         'Search'
//                       )
//                     }
//                     buttonTextStyle={{ fontSize: hp('2%') }}
//                     disabled={
//                       fetchUserProfiles.isPending || values.profileId.length == 0
//                     }
//                   />
//                 </>
//               )}
//             </Formik>
//           </View>
//         </View>
//       </>
//     },
//   ];


//   useFocusEffect(
//     useCallback(() => {
//       const handleBackPress = () => {
//         setFilterdata([])
//         setTotalCount(null)
//         navigation.navigate('Home', {
//           screen: 'HomeScreen',
//         });
//         return true;
//       };

//       BackHandler.addEventListener('hardwareBackPress', handleBackPress);

//       return () => {
//         BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
//       };
//     }, [navigation]),
//   );



//   return (
//     <BackgroundComponent
//       headerShow={true}
//       GoBacktitle=""
//       contentStyles={styles.customContent}>
//       <>
//         <BottomModal
//           visible={showUnlockModal}
//           onClose={() => setShowUnlockModal(false)}
//         >
//           <View style={{ height: hp('35') }}>
//             <View style={{ alignItems: 'flex-end' }}>
//               <TouchableOpacity
//                 activeOpacity={0.8}
//                 onPress={() => {
//                   setShowUnlockModal(false);
//                 }}>
//                 <MyIcon name="close-circle" size={30} color="#000" />
//               </TouchableOpacity>
//             </View>
//             <View style={{ alignItems: "center", marginVertical: 5 }}>
//               <Image
//                 source={ImageUtils.Img.SERCH_PAID}
//                 style={{ width: wp('15'), height: wp('15'), marginBottom: hp('2') }}
//                 resizeMode="contain"
//               />
//             </View>

//             <Text style={{ fontSize: wp('5'), fontWeight: 'bold', color: '#000', textAlign: 'center' }}>
//               Unlock search results!
//             </Text>

//             <Text style={{ fontSize: wp('4'), color: '#666', textAlign: 'center', marginVertical: hp('1.5') }}>
//               Unlock unlimited matches and make connections by going premium!
//             </Text>

//             <CustomButton
//               gradient={{ height: hp('6') }}
//               colors={['#E08C3F', '#D82F8A']}
//               onPress={() => {
//                 setShowUnlockModal(false);
//                 navigation.navigate('Subscribe', { screen: 'SubscribeScreen' });
//               }}
//               title={`Upgrade`}
//               buttonTextStyle={{ fontSize: wp('4.5'), fontWeight: '600' }} disabled={false}
//             />
//           </View>
//         </BottomModal>
//         <CustomModal
//           isVisible={isModalVisible}
//           toggleModal={toggleModal}
//           onCancelPress={handleCancel}
//           onOkPress={handleOk}>
//           {renderMultipleSelectCheckbox()}
//         </CustomModal>


//         {loadingStatus ? <LoadingSpinner /> : <Container style={{ flex: 1, marginHorizontal: 0 }}>
//           <AnimatedTabs
//             tabs={tabs}
//             activeTabIndex={activeTabIndex}
//             onTabChange={setActiveTabIndex} // Update active tab index
//           />
//           {activeTabIndex == 0 ? <View style={{ backgroundColor: "#fff", alignItems: "center", justifyContent: "flex-end" }}>
//             <View style={{ marginHorizontal: wp('2'), marginBottom: hp('4') }}>
//               <CustomButton
//                 gradient={{ width: wp('95') }}
//                 colors={['#E08C3F', '#D82F8A']}
//                 onPress={handleOnPress}
//                 title={
//                   searchCriteriauser.isPending ? (
//                     <ActivityIndicator size="large" color="#fff" />
//                   ) : (
//                     'Search'
//                   )
//                 }
//                 disabled={searchCriteriauser.isPending}
//                 buttonTextStyle={{ fontSize: hp('2%') }}
//               />
//             </View>
//           </View> : null}

//         </Container>}
//       </>
//     </BackgroundComponent>
//   );
// };

// const styles = StyleSheet.create({
//   customContent: {
//     // paddingTop: hp('4%'),
//     flex: 1,
//   },
//   tabContainer: {
//     backgroundColor: '#fff',
//     borderTopRightRadius: 10,
//     borderTopLeftRadius: 10,
//   },
//   tab: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     width: wp('45'),
//     height: hp('8'),
//     // borderBottomWidth: 6,
//     // borderRadius: 1,
//   },
//   selectedTab: {
//     width: wp('45'),
//     height: hp('8'),
//   },
//   tabText: {
//     fontSize: wp('3.5'),
//     fontWeight: '500',
//   },
//   content: {
//     // borderRadius: 10,
//   },
//   innerContainer: {
//     backgroundColor: '#fff',
//     paddingHorizontal: wp('4'),
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingVertical: hp('15'),
//     flex: 1
//   },
//   errorText: {
//     color: 'red',
//     fontSize: hp('1.8%'), // Adjust the font size as needed
//     left: wp('1'),
//   },
//   customPickerContainer: {
//     marginTop: hp('0.5'),
//     marginBottom: hp('-0'),
//   },
//   tabBar: {
//     backgroundColor: '#e64272',
//   },
//   indicator: {
//     backgroundColor: '#ffeb3b',
//   },
//   label: {
//     fontSize: responsiveFontSize(2),
//     textTransform: 'none',
//   },

//   containerInput: {
//     borderBottomWidth: 0.8,
//     borderBottomColor: '#808080',
//     paddingBottom: hp('3%'),
//     marginBottom: hp('2%'),
//     marginVertical: hp('1'),
//     marginHorizontal: wp('4'),
//   },
//   titleInput: {
//     fontSize: wp('4.5%'),
//     color: '#000',
//     fontWeight: '400',
//   },
//   inputValue: {
//     top: hp('1.5%'),
//     fontSize: wp('4%'),
//     color: '#000',
//   },
//   titleStyle: {
//     fontSize: hp('3%'),
//     fontWeight: '500',
//     color: '#ffff', // Example color
//     paddingBottom: hp('4%'),
//   },
// });

// export default SearchScreen;



























import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  useWindowDimensions,
  Alert,
  BackHandler,
  Image,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomButton from '../../../components/CustomButton';
import CustomTextInput from '../../../components/CustomTextInput';
import { useFetchUserProfiles } from '../../../request/searchApi';
import { Formik } from 'formik';
import { profileIdValidationSchema } from '../../../utills/validationSchemas';
import * as DropdownValues from '../../DrawerScreen/SettingTab/DropdownValues';
import Toast from 'react-native-toast-message';
import { useCustomNavigation } from '../../../components/useCustomNavigation';
import { useSearchCriteriaUsers } from '../../../request/filterApi';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import CustomPicker from '../../../components/CustomPicker';
import CustomModal from '../../../components/CustomModal';
import MultipleSelectCheckbox from '../../../components/MultipleSelectCheckbox';
import MultipleSelectCheckbox1 from '../../../components/MultipleSelectCheckbox1';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import MyIcon from '../../../components/MyIcon';
import { useUserDataFetch } from '../../../request/useRegister';
import globalStyles from '../../../utills/globalStyles';
import Countries_States_Cities from "../../../helpers/countries_states_cities.json"
import { usePartnerPreferenceFetch } from '../../../request/partnerPreferenceadd';
import { AsyncStorageService } from '../../../utills/asyncstorage';
import { APIURL } from '../../../environment/apiConfig';
import AnimatedTabs from '../../../components/AnimatedTabs';
import { useQueryClient } from '@tanstack/react-query';
import { compareMatchHeight, extractNumericValue } from '../../../utills/methods/calci';
import { useSubscriptionServiceQuery } from '../../../request/referearn';
import { useFocusEffect } from '@react-navigation/native';
import BottomModal from '../../../components/BottomModal';
import { ImageUtils } from '../../../utills/ImageUtils';
import LoadingSpinner from '../../../components/LoadingSpinner';
import { useSearchContext } from '../../../hooks/useSearchCriteria';
import { getSelectedReligionsCastes } from '../../../utills/religionsData';
import { useFetchUserSubscriptionStatus } from '../../../request/razorpayApi';

interface Option {
  label: string;
  value: string;
}

const SearchScreen: React.FC = ({ route }) => {
  const { data: partnerData } = usePartnerPreferenceFetch();

  const { fetchUserProfiles } = useFetchUserProfiles();

  const { searchCriteriauser } = useSearchCriteriaUsers();
  const { data: userInformation, refetch } = useUserDataFetch();

  const queryClient = useQueryClient()

  const navigation = useCustomNavigation();


  const {
    data: subscriptionServiceData,
    isError,
    error,
    isLoading: loadingStatus,
    refetch: refetchSubscriptionService
  } = useSubscriptionServiceQuery();

  const {
    data: subscriptionStatus,
    refetch: refetchSubscriptionStatus
  } = useFetchUserSubscriptionStatus();

  useFocusEffect(
    useCallback(() => {
      refetchSubscriptionService();  // 🔁 Real-time refetch
      refetchSubscriptionStatus();   // 🔁 Real-time refetch
    }, [])
  );
  
  useEffect(() => {
    console.log('🔁 search screen subscriptionServiceData:', subscriptionServiceData);
    console.log('🔁 search screen subscriptionStatus:', subscriptionStatus);
  }, [subscriptionServiceData, subscriptionStatus]);



  const searchCriteriaData = subscriptionServiceData?.["Advance Search"];


  const [searchCriteria, setsearchCriteria] = useState({
    religion: [],
    motherTongue: [],
    incomeMin: '',
    incomeMax: '',
    diet: [],
    education: [],
    degree: [],
    ageMax: 0,
    ageMin: 0,
    heightMin: '',
    heightMax: '',
    occupation: [],
    employedIn: [],
    orgnizationType: [],
    departmentName: [],
    notWorking: [],
    orgnizationName: [],
    country: [],
    state: [],
    city: [],
    // familyBasedOut: [],
    familyBasedOut: partnerData?.familyBasedOut 
        ? (Array.isArray(partnerData.familyBasedOut) 
            ? partnerData.familyBasedOut 
            : [partnerData.familyBasedOut])
        : [],
    familySize: '',
    manglikStatus: [],
    maritalStatus: [],
    casteGroup: [],
    subCaste: [],
    faceCut: '',
    bodyType: '',
    transferLocation: [],
    hobbies: [],
    smoke: [],
    drink: [],
    healthIssues: '',
    eyesightRequirement: '',
    sistersCount: 0,
    brothersCount: 0,
    preferredCity: [],
    familyBackground: '',
    handledBy: '',
    dressingSense: [],
    isInterestedInSettlingAbroad: '',
    casteNoBar: '',
    periodofMarriage: '',
  });



  const [showUnlockModal, setShowUnlockModal] = useState(false);

  const handleSearch = async (values: { profileId: string }) => {
    if (!searchCriteriaData) {
      setTimeout(() => {
        setShowUnlockModal(true)
      }, 1000);
    } else {
      const getUserToken = async () => {
        const user = await AsyncStorageService.getUser();
        return user;
      };

      const User = await getUserToken();

      const myHeaders = new Headers();
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      const requestOptions: RequestInit = {

        method: "POST",
        headers: myHeaders,
        redirect: "follow"
      };

      fetch(`${APIURL}/auth/user/hideProfile?userId=${User.userData.userId}`, requestOptions)
        .then((response) => response.json())
        .then((result) => {
          fetchUserProfiles.mutate(
            { otherId: `${values.profileId}` },
            {
              onSuccess: data => {

                console.log("data ===>>", data, "result===>", result, "values.profileId ===>", values.profileId);
                
                if (data.message === 'User not found' || data.message === 'User profile is hidden') {
                  Toast.show({
                    type: 'error',
                    text1: data.message,
                  });
                  values.profileId = ""
                } else {
                  const isProfileHidden = result.includes(values.profileId.toUpperCase());

                  if (isProfileHidden) {
                    Toast.show({
                      type: 'error',
                      text1: `This profile is hidden`,
                    });
                    values.profileId = ""
                  } else {
                    if (userInformation?.userId.toUpperCase() === values.profileId.toUpperCase()) {
                      Toast.show({
                        type: 'error',
                        text1: `Please try with a valid profile id`,
                      });
                      values.profileId = ""
                    } else {
                      setFilterdata([data])
                      values.profileId = "";
                      navigation.navigate('Home', {
                        screen: 'HomeScreen',
                        params: { navigateFrom: "SearchScreen" },
                      });
                    }
                  }
                }
              },
            },
          );

        })
        .catch((error) => console.error(error));
    }
  };


//   const handleSearch = async (values: { profileId: string }) => {
//   if (!searchCriteriaData) {
//     setTimeout(() => {
//       setShowUnlockModal(true);
//     }, 1000);
//   } else {
//     const getUserToken = async () => {
//       const user = await AsyncStorageService.getUser();
//       return user;
//     };

//     const User = await getUserToken();

//     const myHeaders = new Headers();
//     myHeaders.append('Authorization', `Bearer ${User.token}`);

//     const requestOptions: RequestInit = {
//       method: "POST",
//       headers: myHeaders,
//       redirect: "follow"
//     };

//     fetch(`${APIURL}/auth/user/hideProfile?userId=${User.userData.userId}`, requestOptions)
//       .then((response) => response.json())
//       .then((result) => {
//         fetchUserProfiles.mutate(
//           { otherId: `${values.profileId}` },
//           {
//             onSuccess: (data) => {
//               console.log("data ===>>", data, "result===>", result, "values.profileId ===>", values.profileId);

//               if (data.message === 'User not found' || data.message === 'User profile is hidden') {
//                 Toast.show({
//                   type: 'error',
//                   text1: data.message,
//                 });
//                 values.profileId = "";
//               } else {
//                 const isProfileHidden = result.includes(values.profileId.toUpperCase());

//                 if (isProfileHidden) {
//                   Toast.show({
//                     type: 'error',
//                     text1: `This profile is hidden`,
//                   });
//                   values.profileId = "";
//                 } else {
//                   if (userInformation?.userId.toUpperCase() === values.profileId.toUpperCase()) {
//                     Toast.show({
//                       type: 'error',
//                       text1: `Please try with a valid profile id`,
//                     });
//                     values.profileId = "";
//                   } else {
//                     // Query the shortlisted profiles
//                     const shortlistedData = queryClient.getQueryData(['shortList']) || [];

//                     console.log('shortlistedData ===>>', shortlistedData);
                    
//                     const isShortlisted = shortlistedData.some(
//                       (item) => item.userId === values.profileId.toUpperCase()
//                     );

//                     if (isShortlisted) {
//                       Toast.show({
//                         type: 'success',
//                         text1: `This profile is shortlisted.`,
//                       });
//                     } else {
//                       Toast.show({
//                         type: 'info',
//                         text1: `This profile is not shortlisted.`,
//                       });
//                     }

//                     setFilterdata([data]);
//                     values.profileId = "";
//                     navigation.navigate('Home', {
//                       screen: 'HomeScreen',
//                       params: { navigateFrom: "SearchScreen" },
//                     });
//                   }
//                 }
//               }
//             },
//           },
//         );
//       })
//       .catch((error) => console.error(error));
//   }
// };

  const renderMultipleSelectCheckbox = () => {
    switch (inputType) {
      case 'Mother Tongue':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.motherTongueData1.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={searchCriteria.motherTongue}
            onSelectedItemsChange={(selectedItems: any) => {
              setsearchCriteria({
                ...searchCriteria,
                motherTongue: selectedItems,
              });
            }}
          />
        );

      case 'Marital Status':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.maritalStatusOptions.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={searchCriteria.maritalStatus}
            onSelectedItemsChange={(selectedItems: any) => {
              setsearchCriteria({
                ...searchCriteria,
                maritalStatus: selectedItems,
              });
            }}
          />
        );
      case 'Religion':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.religionData1.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={searchCriteria.religion}
            onSelectedItemsChange={(selectedItems: any) => {
              setsearchCriteria({ ...searchCriteria, religion: selectedItems });
            }}
          />
        );
      case 'Manglik Status':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.ManglikItems.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={searchCriteria.manglikStatus}
            onSelectedItemsChange={(selectedItems: any) => {
              setsearchCriteria({
                ...searchCriteria,
                manglikStatus: selectedItems,
              });
            }}
          />
        );

      case 'Caste':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.Caste_Group.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={searchCriteria.casteGroup}
            onSelectedItemsChange={(selectedItems: any) => {
              setsearchCriteria({
                ...searchCriteria,
                casteGroup: selectedItems,
              });
            }}
          />
        );

      case 'Subcaste':
        return (
          <>
            <MultipleSelectCheckbox
              options={religionsWithCastes.map((value: any) => ({
                label: value,
                value: value,
              }))}
              selectedItems={searchCriteria.subCaste}
              onSelectedItemsChange={(selectedItems: any) => {
                setsearchCriteria({
                  ...searchCriteria,
                  subCaste: selectedItems,
                });
              }}
            />
          </>
        );

      case 'country':
        return (
          <MultipleSelectCheckbox1
            searchInput={true}
            singleSelect={false}
            options={Countries_States_Cities?.map((val: any) => ({
              value: val.name,
              label: val.name,
            }))}
            selectedItems={selectedcountry}
            onSelectedItemsChange={(selectedItems) => {
              setSelectedCountry(selectedItems)
            }}
          />
        );
      case 'state':
        return (
          <MultipleSelectCheckbox1
            searchInput={true}
            singleSelect={false}
            options={statesList.map((val: any) => ({
              value: val.name,
              label: val.name,
            }))}
            selectedItems={selectedState}
            onSelectedItemsChange={(selectedItems) => {
              setSelectedState(selectedItems)
            }}
          />
        );

      case 'city':
        return (
          <MultipleSelectCheckbox1
            searchInput={true}
            singleSelect={false}
            options={citiesList.map((val: any) => ({
              value: val.name,
              label: val.name,
            }))}
            selectedItems={selectedCity}
            onSelectedItemsChange={(selectedItems) => {
              setSelectedCity(selectedItems)
            }}
          />
        );

      case 'Education':
        return (
          <>
            <MultipleSelectCheckbox
              options={DropdownValues.education.map(value => ({
                label: value,
                value: value,
              }))}
              selectedItems={searchCriteria.education}
              onSelectedItemsChange={(selectedItems: any) => {
                setsearchCriteria({
                  ...searchCriteria,
                  education: selectedItems,
                });
              }}
            />
          </>
        );

      case 'Preferred City':
        return (
          <>
            <MultipleSelectCheckbox1
              searchInput={true}
              singleSelect={false}
              options={citiesListonly?.map((val: any) => ({
                value: val.name,
                label: val.name,
              }))}
              selectedItems={searchCriteria.preferredCity}
              onSelectedItemsChange={(selectedItems) => {
                setsearchCriteria({ ...searchCriteria, preferredCity: selectedItems });
              }}
            />
          </>
        );

      case 'Transfer Location':
        return (
          <>
            <MultipleSelectCheckbox1
              searchInput={true}
              singleSelect={false}
              options={citiesListonly?.map((val: any) => ({
                value: val.name,
                label: val.name,
              }))}
              selectedItems={searchCriteria.transferLocation}
              onSelectedItemsChange={(selectedItems) => {
                setsearchCriteria({ ...searchCriteria, transferLocation: selectedItems });
              }}
            />
          </>
        );
      case 'degree':
        return (
          <>
            <MultipleSelectCheckbox searchInput={true}
              options={selecteddegreesList.map(value => ({
                label: value,
                value: value,
              }))}
              selectedItems={searchCriteria.degree}
              onSelectedItemsChange={(selectedItems: any) => {
                setsearchCriteria({ ...searchCriteria, degree: selectedItems });
              }}
            // headings={['Engineering/Technology/Design', 'COMPUTER', 'MANAGEMENT', 'MEDICAL/HEALTH', 'LAW', 'ARTS/SCIENCE', 'DICTORATE'
            // ]}
            // lengths={[22, 5, 29, 30, 4, 36]}
            />
          </>
        );

      case 'Dressing Sense':
        const dressingOptions =
        userInformation?.gender === 'Male'
          ? DropdownValues.dressingSenseFemale
          : DropdownValues.dressingSenseMale;
        return (
          <MultipleSelectCheckbox
            options={dressingOptions.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={searchCriteria.dressingSense}
            onSelectedItemsChange={(selectedItems: any) => {
              setsearchCriteria({ ...searchCriteria, dressingSense: selectedItems });
            }}
          />
        );
      case 'Hobbies':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.hobbiesList.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={searchCriteria.hobbies}
            onSelectedItemsChange={(selectedItems: any) => {
              setsearchCriteria({ ...searchCriteria, hobbies: selectedItems });
            }}
          />
        );

      case 'Diet':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.diet.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={searchCriteria.diet}
            onSelectedItemsChange={(selectedItems: any) => {
              setsearchCriteria({ ...searchCriteria, diet: selectedItems });
            }}
          />
        );

      case 'Drink':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.drink.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={searchCriteria.drink}
            onSelectedItemsChange={(selectedItems: any) => {
              setsearchCriteria({ ...searchCriteria, drink: selectedItems });
            }}
          />
        );


      case 'Smoke':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.smoke.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={searchCriteria.smoke}
            onSelectedItemsChange={(selectedItems: any) => {
              setsearchCriteria({ ...searchCriteria, smoke: selectedItems });
            }}
          />
        );

      case 'Family Based Out':
        return (
          <>
            <MultipleSelectCheckbox1
              searchInput={true}
              singleSelect={false}
              options={citiesListonly?.map((val: any) => ({
                value: val.name,
                label: val.name,
              }))}
              selectedItems={searchCriteria.familyBasedOut}
              onSelectedItemsChange={(selectedItems) => {
                setsearchCriteria({ ...searchCriteria, familyBasedOut: selectedItems });
              }}
            />
          </>
        );

      case 'Employed In':
        return (
          <View
            style={{
              marginHorizontal: wp('3'),
              flex: 1
            }}>
            <MultipleSelectCheckbox
              options={DropdownValues.employedInItems}
              selectedItems={searchCriteria.employedIn}
              onSelectedItemsChange={(selectedItems: any) => {
                console.log(selectedItems, "selectedItems");
                setsearchCriteria({ ...searchCriteria, employedIn: selectedItems });
              }}
            />
          </View>
        );

      case 'Occupation':
        return (
          <View
            style={{
              marginHorizontal: wp('3'),
              flex: 1
            }}>
            <MultipleSelectCheckbox
              options={DropdownValues.occupation.map(value => ({
                label: value,
                value: value,
              }))}
              selectedItems={searchCriteria.occupation}
              onSelectedItemsChange={(selectedItems: any) => {
                setsearchCriteria({ ...searchCriteria, occupation: selectedItems });
              }}
              headings={['Administration',
                'Advertising, Media & Entertainment',
                'Agricultural', 'Airline & Aviation',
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
                "Science & Reserch",
                "Software & IT",
                'Social Media Infuencer'
              ]}
              lengths={[4, 4, 2, 3, 1, 5, 2, 17, 3, 6, 4, 1, 2, 1, 2, 3, 8, 5, 6, 3]}

            />
          </View>
        );


      case 'Not Working':
        return (
          <View
            style={{
              marginHorizontal: wp('3'),
              flex: 1
            }}>
            <MultipleSelectCheckbox
              options={DropdownValues.notWorkingType.map(value => ({
                label: value,
                value: value,
              }))}
              selectedItems={searchCriteria.notWorking}
              onSelectedItemsChange={(selectedItems: any) => {
                setsearchCriteria({ ...searchCriteria, notWorking: selectedItems });
              }}
            />
          </View>
        );

      case 'Orgnization Type':
        return (
          <View
            style={{
              marginHorizontal: wp('3'),
              flex: 1
            }}>
            <MultipleSelectCheckbox
              options={DropdownValues.orgnizationType.map(value => ({
                label: value,
                value: value,
              }))}
              selectedItems={searchCriteria.orgnizationType}
              onSelectedItemsChange={(selectedItems: any) => {
                setsearchCriteria({ ...searchCriteria, orgnizationType: selectedItems });
              }}
            />
          </View>
        );

      case 'Private Sector':
        return (
          <View
            style={{
              marginHorizontal: wp('3'),
              flex: 1
            }}>
            <MultipleSelectCheckbox
              options={DropdownValues.orgnizationName.map(value => ({
                label: value,
                value: value,
              }))}
              selectedItems={searchCriteria.orgnizationName}
              onSelectedItemsChange={(selectedItems: any) => {
                setsearchCriteria({ ...searchCriteria, orgnizationName: selectedItems });
              }}
            />
          </View>
        );

      case 'Department Name':
        return (
          <View
            style={{
              marginHorizontal: wp('3'),
              flex: 1
            }}>
            <MultipleSelectCheckbox
              options={DropdownValues.stateGovernmentDepartments.map(value => ({
                label: value,
                value: value,
              }))}
              selectedItems={searchCriteria.departmentName}
              onSelectedItemsChange={(selectedItems: any) => {
                setsearchCriteria({ ...searchCriteria, departmentName: selectedItems });
              }}
            />
          </View>
        );




      default:
        return null;
    }
  };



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



  const [selectedcountry, setSelectedCountry] = useState<Option[]>([]);
  const [selectedState, setSelectedState] = useState<Option[]>([]);
  const [selectedCity, setSelectedCity] = useState<Option[]>([]);


  const countryInputValue = selectedcountry.map((country: { value: any; }) => country.value);
  const stateInputValue = selectedState.map((country: { value: any; }) => country.value);
  const cityInputValue = selectedCity.map((country: { value: any; }) => country.value);



  const getStatesForCountries = (countryNames: any[]) => {
    return countryNames.reduce((result, countryName) => {
      const country = Countries_States_Cities?.find(
        (c: { name: any; }) => c.name === countryName
      );

      if (country) {
        result.push(...country.states);
      }

      return result;
    }, []);
  };


  const statesList = getStatesForCountries(countryInputValue);



  const getCitiesForStatesAndCities = (names: string[]): string[] => {
    const citiesResult: string[] = [];

    names.forEach((name) => {
      Countries_States_Cities.some((country: { states: any[]; }) => {
        // Search within states
        const state = country.states.find((s) => s.name === name);
        if (state) {
          citiesResult.push(...state.cities);
          return true; // Exit loop early since we found a match
        }

        // Search within cities if not found as a state
        return country.states.some((state) => {
          if (state.cities.includes(name)) {
            citiesResult.push(name);
            return true; // Exit loop early since we found a match
          }
          return false;
        });
      });
    });

    return citiesResult;
  };


  const citiesList = getCitiesForStatesAndCities(stateInputValue);





  const getAllCitiesForCountries = (countries: string[]): string[] => {
    const citiesResult: string[] = [];

    // Filter through the specified countries
    Countries_States_Cities.forEach(
      (country: { name: string; states: any[] }) => {
        if (countries?.includes(country.name)) {
          // Collect cities from states for the matched country
          country.states.forEach((state: { cities: string[] }) => {
            citiesResult.push(...state.cities);
          });
        }
      }
    );

    return citiesResult;
  };

  const citiesListonly = getAllCitiesForCountries(countryInputValue.length == 0 ? partnerData?.country : countryInputValue);


  const transferLocatioInputValue = searchCriteria.transferLocation?.map((item: { label: any; }) => item.label);


  const preferredCityValue = searchCriteria.preferredCity.map((item: { label: any; }) => item.label)
  const preferredCityInputValue = searchCriteria.preferredCity?.map((item: { label: any; }) => item.label);

  const familyBasedOutCity = searchCriteria.familyBasedOut.slice(0, 1).map((item: { label: any; }) => item.label)
  // const familyBasedOutCityInputValue = searchCriteria.familyBasedOut?.map((country: { value: any; }) => country.value);

  const familyBasedOutCityInputValue = Array.isArray(searchCriteria.familyBasedOut) 
  ? searchCriteria.familyBasedOut.map(item => 
      typeof item === 'string' ? item : item?.value
    ).filter(Boolean)
  : [];

  // const familyBasedOutCityInputValue = Array.isArray(searchCriteria?.familyBasedOut) 
  // ? searchCriteria.familyBasedOut.map((item: any) => 
  //     typeof item === 'string' ? item : item?.value
  //   ).filter(Boolean)
  // : [];


  const religionInputValue = searchCriteria.religion

  const motherTongueInputValue = searchCriteria.motherTongue
  const dietInputValue = searchCriteria.diet
  const DrinkInputValue = searchCriteria.drink
  const smokeInputValue = searchCriteria.smoke





  const cleanObject = (obj: {
    [x: string]: any;
    religion?: never[];
    motherTongue?: string[];
    heightMin?: string;
    heightMax?: string;
    occupation?: string[];
    employedIn?: string;
    familyBasedOut?: any;
  }) => {
    const cleanedObj: { [key: string]: any } = {};
    for (const key in obj) {
      if (Array.isArray(obj[key])) {
        if (obj[key].length > 0) {
          cleanedObj[key] = obj[key];
        }
      } else if (
        obj[key] !== null &&
        obj[key] !== undefined &&
        obj[key] !== '' &&
        obj[key] !== 0
      ) {
        cleanedObj[key] = obj[key];
      }
    }
    return cleanedObj;
  };

  const cleanedObj = cleanObject(searchCriteria);

  // End cleanObject

  const casteInputValue = searchCriteria.casteGroup
  const subcasteInputValue = searchCriteria.subCaste
  const manglikStatusInputValue = searchCriteria.manglikStatus
  const maritalStatusInputValue = searchCriteria.maritalStatus


  const educationInputValue = searchCriteria.education
  const occupationInputValue = searchCriteria.occupation
  const employedInInputValue = searchCriteria.employedIn
  const noworkingInInputValue = searchCriteria.notWorking
  const orgnizationTypeInputValue = searchCriteria.orgnizationType
  const orgnizationNameInputValue = searchCriteria.orgnizationName

  const departmentNameInputValue = searchCriteria.departmentName

  const degreeInputValue = searchCriteria.degree

  const getDegreesByEducation = (educationLevels: string[]): string[] => {
    return educationLevels.flatMap(level => DropdownValues.degreeList[level] || []);
  };

  // Usage example:
  const selectedEducationLevels = searchCriteria.education;
  const selecteddegreesList = getDegreesByEducation(selectedEducationLevels);

  // Subcaste start

  // Subcaste start

  const filterBrahminData = () => {
    const data = searchCriteria.casteGroup.map((e: any) => {
      return DropdownValues.casteAndSubCaste[e];
    });
    return data.flat() || [];
  };

  const filteredSubCaste = filterBrahminData();


  const selectedReligions = searchCriteria.religion


  const religionsWithCastes = getSelectedReligionsCastes(selectedReligions)




  const { setFilterdata, setTotalCount } = useSearchContext();


  const handleOnPress = () => {
    if (!searchCriteriaData) {
      setTimeout(() => {
        setShowUnlockModal(true)
      }, 1000);
    } else {
      function removeEmptyArraysAndEmptyStrings(
        obj: { [key: string]: any; countries?: string[]; city?: string[]; states?: string[]; }
      ) {
        let cleanedObj: { [key: string]: any } = {};
        for (let key in obj) {
          if (
            (Array.isArray(obj[key]) && obj[key].length > 0 && obj[key][0] !== '') ||
            (typeof obj[key] === 'string' && obj[key].trim() !== '')
          ) {
            cleanedObj[key] = obj[key];
          }
        }
        return cleanedObj;
      }



      let additionalData = {
        countries: countryInputValue,
        city: cityInputValue,
        states: stateInputValue,
        preferredCity: preferredCityInputValue,
        transferLocation: transferLocatioInputValue,
        familyBasedOut: familyBasedOutCityInputValue,
        ageMax: searchCriteria?.ageMax == 0 ? "" : `${searchCriteria?.ageMax?.replace(/\s*years\s*/, '')}`,
        ageMin: searchCriteria?.ageMin == 0 ? "" : `${searchCriteria?.ageMin?.replace(/\s*years\s*/, '')}`,
        gender: userInformation?.gender,
        userId: userInformation?.userId,
      };

      let cleanedAdditionalData = removeEmptyArraysAndEmptyStrings(additionalData);
      let output = { ...cleanedObj, ...cleanedAdditionalData };


      console.log(output, "2342343>>>>>>>>output");


      searchCriteriauser.mutate({ ...output }, {
        onSuccess: data => {
          if (data?.users?.length > 0) {
            const updatedUsers = data.users.map(item => ({
              ...item,
              lockedProfileInfo: searchCriteriaData,
            }));
            navigation.navigate('Home', {
              screen: 'HomeScreen',
              params: {
                searchCriteria: output,
                navigateFrom: "SearchScreen",
              },
            });
            setTotalCount(data?.totalUsers)
            setFilterdata(updatedUsers)
          } else {
            Toast.show({
              type: 'error',
              text2: 'No users found with the given filter.',
            });
          }
        },
        onError: error => {
          Toast.show({
            type: 'error',
            text2: 'No users found with the given filter.',
          });
        },
      });
    }
  };

  const [visiblePickers, setVisiblePickers] = useState(4);



  const pickers = [
    // {
    //   label: 'Profile Handle By',
    //   value: searchCriteria.handledBy,
    //   options: DropdownValues.profilehandleBy,
    //   onValueChange: (itemValue: any) =>
    //     setsearchCriteria({ ...searchCriteria, handledBy: itemValue }),
    // },

    {
      custom: true,
      label: 'Mother Tongue',
      component: (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('Mother Tongue');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Mother Tongue</Text>
            <Text
              style={[
                globalStyles.inputValue,
                motherTongueInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {motherTongueInputValue.length > 2
                ? `${motherTongueInputValue.slice(0, 2).join(', ')} + ${motherTongueInputValue.length - 2} More`
                : motherTongueInputValue.length > 0
                  ? motherTongueInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>
      ),
    },

    {
      custom: true,
      label: 'Religion',
      component: (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('Religion');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Religion</Text>
            <Text
              style={[
                globalStyles.inputValue,
                religionInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {religionInputValue.length > 2
                ? `${religionInputValue.slice(0, 2).join(', ')} + ${religionInputValue.length - 2} More`
                : religionInputValue.length > 0
                  ? religionInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>
      ),
    },

    {
      custom: true,
      label: 'Caste',
      component: (
        <>
          {searchCriteria.religion.includes("Hindu") && <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              toggleModal();
              setinputType('Caste');
            }}>
            <View style={globalStyles.containerInput}>
              <Text style={[globalStyles.titleInput]}>Caste</Text>
              <Text
                style={[
                  globalStyles.inputValue,
                  casteInputValue.length > 0 ? null : { color: '#000' },
                ]}>
                {casteInputValue.length > 2
                  ? `${casteInputValue.slice(0, 2).join(', ')} + ${casteInputValue.length - 2} More`
                  : casteInputValue.length > 0
                    ? casteInputValue.join(', ')
                    : '-- Select --'}
              </Text>
            </View>
          </TouchableOpacity>}
        </>

      ),
    },

    {
      custom: true,
      label: 'Subcaste',
      component:
        searchCriteria.religion.length < 0 ? null : (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              toggleModal();
              setinputType('Subcaste');
            }}>
            <View style={globalStyles.containerInput}>
              <Text style={[globalStyles.titleInput]}>Subcaste</Text>
              <Text
                style={[
                  globalStyles.inputValue,
                  subcasteInputValue.length > 0 ? null : { color: '#000' },
                ]}>
                {subcasteInputValue.length > 2
                  ? `${subcasteInputValue.slice(0, 2).join(', ')} + ${subcasteInputValue.length - 2} More`
                  : subcasteInputValue.length > 0
                    ? subcasteInputValue.join(', ')
                    : '-- Select --'}
              </Text>
            </View>
          </TouchableOpacity>
        ),
    },

    {
      custom: true,
      label: 'Marital Status',
      component: (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('Marital Status');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Marital Status</Text>
            <Text
              style={[
                globalStyles.inputValue,
                maritalStatusInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {maritalStatusInputValue.length > 2
                ? `${maritalStatusInputValue.slice(0, 2).join(', ')} + ${maritalStatusInputValue.length - 2} More`
                : maritalStatusInputValue.length > 0
                  ? maritalStatusInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>
      ),
    },
    {
      custom: true,
      label: 'Manglik Status',
      component: (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('Manglik Status');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Manglik Status</Text>
            <Text
              style={[
                globalStyles.inputValue,
                manglikStatusInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {manglikStatusInputValue.length > 2
                ? `${manglikStatusInputValue.slice(0, 2).join(', ')} + ${manglikStatusInputValue.length - 2} More`
                : manglikStatusInputValue.length > 0
                  ? manglikStatusInputValue.join(', ')
                  : '-- Select --'}
            </Text>

          </View>
        </TouchableOpacity>
      ),
    },


    {
      custom: true,
      label: 'Country',
      component: (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('country');
          }}>


          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Country</Text>
            <Text
              style={[
                globalStyles.inputValue,
                countryInputValue.length > 0 ? null : { color: '#000' },
              ]}
            >
              {countryInputValue.length > 2
                ? `${countryInputValue.slice(0, 2).join(', ')} + ${countryInputValue.length - 2} More`
                : countryInputValue.length > 0
                  ? countryInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>
      ),
    },
    {
      custom: true,
      label: 'State',
      component: (
        <>
          {countryInputValue.length == 0 ? null :
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => {
                toggleModal();
                setinputType('state');
              }}>
              <View style={globalStyles.containerInput}>
                <Text style={[globalStyles.titleInput]}>State</Text>
                <Text
                  style={[
                    globalStyles.inputValue,
                    stateInputValue.length > 0 ? null : { color: '#000' },
                  ]}
                >
                  {stateInputValue.length > 2
                    ? `${stateInputValue.slice(0, 2).join(', ')} + ${stateInputValue.length - 2} More`
                    : stateInputValue.length > 0
                      ? stateInputValue.join(', ')
                      : '-- Select --'}
                </Text>
              </View>
            </TouchableOpacity>

          }
        </>
      ),
    },
    {
      custom: true,
      label: 'City',
      component: (
        <>
          {stateInputValue.length == 0 ? null :
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => {
                toggleModal();
                setinputType('city');
              }}>
              <View style={globalStyles.containerInput}>
                <Text style={[globalStyles.titleInput]}>City</Text>


                <Text
                  style={[
                    globalStyles.inputValue,
                    cityInputValue.length > 0 ? null : { color: '#000' },
                  ]}
                >
                  {cityInputValue.length > 2
                    ? `${cityInputValue.slice(0, 2).join(', ')} + ${cityInputValue.length - 2} More`
                    : cityInputValue.length > 0
                      ? cityInputValue.join(', ')
                      : '-- Select --'}
                </Text>
              </View>
            </TouchableOpacity>
          }
        </>
      ),
    },




    {
      label: 'CasteNoBar',
      value: searchCriteria.casteNoBar,
      options: DropdownValues.CasteNoBarList,
      onValueChange: (itemValue: any) => {
        if (itemValue == "Yes") {
          setsearchCriteria({ ...searchCriteria, casteNoBar: itemValue, casteGroup: [], subCaste: [], })
        } else {
          setsearchCriteria({ ...searchCriteria, casteNoBar: itemValue })
        }
      }
    },
    {
      custom: true,
      label: 'Education',
      component: (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('Education');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Education</Text>
            <Text
              style={[
                globalStyles.inputValue,
                educationInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {educationInputValue.length > 2
                ? `${educationInputValue.slice(0, 2).join(', ')} + ${educationInputValue.length - 2} More`
                : educationInputValue.length > 0
                  ? educationInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>
      ),
    },

    {
      custom: true,
      label: 'degree',
      component: (
        <>{selecteddegreesList.length == 0 ? null : <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('degree');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Degree</Text>
            <Text
              style={[
                globalStyles.inputValue,
                degreeInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {degreeInputValue.length > 2
                ? `${degreeInputValue.slice(0, 2).join(', ')} + ${degreeInputValue.length - 2} More`
                : degreeInputValue.length > 0
                  ? degreeInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>}</>

      ),
    },

    // {
    //   custom: true,
    //   label: 'Employed In',
    //   component: (
    //     <TouchableOpacity
    //       activeOpacity={0.8}
    //       onPress={() => {
    //         toggleModal();
    //         setinputType('Employed In');
    //       }}>
    //       <View style={globalStyles.containerInput}>
    //         <Text style={[globalStyles.titleInput]}>Employed In</Text>
    //         <Text
    //           style={[
    //             globalStyles.inputValue,
    //             employedInInputValue.length > 0 ? null : { color: '#000' },
    //           ]}>
    //           {employedInInputValue.length > 2
    //             ? `${employedInInputValue.slice(0, 2).join(', ')} + ${employedInInputValue.length - 2} More`
    //             : employedInInputValue.length > 0
    //               ? employedInInputValue.join(', ')
    //               : '-- Select --'}
    //         </Text>
    //       </View>
    //     </TouchableOpacity>
    //   ),
    // },

    {
      custom: true,
      label: 'Not Working',
      component: (
        employedInInputValue[0] == "Not Working" && <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('Not Working');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Reason</Text>
            <Text
              style={[
                globalStyles.inputValue,
                noworkingInInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {noworkingInInputValue.length > 2
                ? `${noworkingInInputValue.slice(0, 2).join(', ')} + ${noworkingInInputValue.length - 2} More`
                : noworkingInInputValue.length > 0
                  ? noworkingInInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>
      ),
    },

    {
      custom: true,
      label: 'Orgnization Type',
      component: (
        employedInInputValue[0] == "Government/Public Sector" && <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('Orgnization Type');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Orgnization Type</Text>
            <Text
              style={[
                globalStyles.inputValue,
                orgnizationTypeInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {orgnizationTypeInputValue.length > 2
                ? `${orgnizationTypeInputValue.slice(0, 2).join(', ')} + ${orgnizationTypeInputValue.length - 2} More`
                : orgnizationTypeInputValue.length > 0
                  ? orgnizationTypeInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>
      ),
    },

    {
      custom: true,
      label: 'Enter your Orgnization',
      component: (
        employedInInputValue[0] == "Private Sector" && <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('Private Sector');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Enter your Orgnization</Text>
            <Text
              style={[
                globalStyles.inputValue,
                orgnizationNameInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {orgnizationNameInputValue.length < 2
                ? `${orgnizationNameInputValue.slice(0, 2).join(', ')} + ${orgnizationNameInputValue.length - 2} More`
                : orgnizationNameInputValue.length > 0
                  ? orgnizationNameInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>
      ),
    },


    {
      custom: true,
      label: 'Department Name',
      component: (
        employedInInputValue[0] == "Not Working" ? null : searchCriteria.orgnizationType?.includes("Central Govt") || searchCriteria.orgnizationType.includes("State Govt") ? <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('Department Name');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Department Name</Text>
            <Text
              style={[
                globalStyles.inputValue,
                departmentNameInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {departmentNameInputValue.length > 2
                ? `${departmentNameInputValue.slice(0, 2).join(', ')} + ${departmentNameInputValue.length - 2} More`
                : departmentNameInputValue.length > 0
                  ? departmentNameInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity> : null
      ),
    },




    {
      custom: true,
      label: 'Occupation',
      component: (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('Occupation');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Occupation</Text>
            <Text
              style={[
                globalStyles.inputValue,
                occupationInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {occupationInputValue.length > 2
                ? `${occupationInputValue.slice(0, 2).join(', ')} + ${occupationInputValue.length - 2} More`
                : occupationInputValue.length > 0
                  ? occupationInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>
      ),
    },

    {
      custom: true,
      label: 'Preferred City',
      component: (
        countryInputValue.length > 0 && <TouchableOpacity style={{ top: hp("-1") }} onPress={async () => {
          toggleModal()
          setinputType("Preferred City")
        }}>
          <View style={globalStyles.containerInput}>
            <Text style={globalStyles.titleInput}>Preferred City</Text>
            <Text
              style={[
                globalStyles.inputValue,
                preferredCityValue.length > 0 ? null : { color: '#000' },
              ]}>
              {preferredCityValue.length > 2
                ? `${preferredCityValue.slice(0, 2).join(', ')} + ${preferredCityValue.length - 2} More`
                : preferredCityValue.length > 0
                  ? preferredCityValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>
      ),
    },

    // {
    //   custom: true,
    //   label: 'Transfer Location',
    //   component: (
    //     <TouchableOpacity style={{ top: hp("-1") }} onPress={async () => {
    //       toggleModal()
    //       setinputType("Transfer Location")
    //     }}>
    //       <View style={globalStyles.containerInput}>
    //         <Text style={globalStyles.titleInput}>Possible Transfer Location</Text>
    //         <Text
    //           style={[
    //             globalStyles.inputValue,
    //             employedInInputValue.length > 0 ? null : { color: '#000' },
    //           ]}>
    //           {employedInInputValue.length > 2
    //             ? `${employedInInputValue.slice(0, 2).join(', ')} + ${employedInInputValue.length - 2} More`
    //             : employedInInputValue.length > 0
    //               ? employedInInputValue.join(', ')
    //               : '-- Select --'}
    //         </Text>
    //       </View>
    //     </TouchableOpacity>
    //   ),
    // },



    // {
    //   label: 'Interested Settling In Abroad',
    //   value: searchCriteria.isInterestedInSettlingAbroad,
    //   options: DropdownValues.settleInAbroad,
    //   onValueChange: (itemValue: any) =>
    //     setsearchCriteria({ ...searchCriteria, isInterestedInSettlingAbroad: itemValue }),
    // },
    // {
    //   custom: true,
    //   label: 'Family Based Out',
    //   component: (
    //     countryInputValue.length > 0 && <TouchableOpacity style={{ top: hp("-1") }} onPress={async () => {
    //       toggleModal()
    //       setinputType("Family Based Out")
    //     }}>
    //       <View style={globalStyles.containerInput}>
    //         <Text style={globalStyles.titleInput}>Family Based Out</Text>
    //         <Text
    //           style={[
    //             globalStyles.inputValue,
    //             familyBasedOutCity.length > 0 ? null : { color: '#000' },
    //           ]}>
    //           {familyBasedOutCity.length > 2
    //             ? `${familyBasedOutCity.slice(0, 2).join(', ')} + ${familyBasedOutCity.length - 2} More`
    //             : familyBasedOutCity.length > 0
    //               ? familyBasedOutCity.join(', ')
    //               : '-- Select --'}

                  
    //         </Text>
    //       </View>
    //     </TouchableOpacity>
    //   ),
    // },

    {
      custom: true,
      label: 'Family Based Out',
      component: (
    countryInputValue.length > 0 && <TouchableOpacity style={{ top: hp("-1") }} onPress={async () => {
      toggleModal()
      setinputType("Family Based Out")
    }}>
      <View style={globalStyles.containerInput}>
        <Text style={globalStyles.titleInput}>Family Based Out</Text>
        <Text
          style={[
            globalStyles.inputValue,
            familyBasedOutCityInputValue.length > 0 ? null : { color: '#000' },
          ]}>
          {familyBasedOutCityInputValue.length > 2
            ? `${familyBasedOutCityInputValue.slice(0, 2).join(', ')} + ${familyBasedOutCityInputValue.length - 2} More`
            : familyBasedOutCityInputValue.length > 0
              ? familyBasedOutCityInputValue.join(', ')
              : '-- Select --'}
        </Text>
      </View>
    </TouchableOpacity>
  ),
},


    // {
    //   label: 'Family Size',
    //   value: searchCriteria.familySize,
    //   options: DropdownValues.familySize,
    //   onValueChange: (itemValue: any) =>
    //     setsearchCriteria({ ...searchCriteria, familySize: itemValue }),
    // },
    // {
    //   label: 'Sisters',
    //   value: searchCriteria.sistersCount,
    //   options: DropdownValues.sisterCount,
    //   onValueChange: (itemValue: any) =>
    //     setsearchCriteria({ ...searchCriteria, sistersCount: itemValue }),
    // },
    // {
    //   label: 'Brothers',
    //   value: searchCriteria.brothersCount,
    //   options: DropdownValues.brotherCount,
    //   onValueChange: (itemValue: any) =>
    //     setsearchCriteria({ ...searchCriteria, brothersCount: itemValue }),
    // },
    // {
    //   label: 'Body Type',
    //   value: searchCriteria.bodyType,
    //   options: DropdownValues.bodyType,
    //   onValueChange: (itemValue: any) =>
    //     setsearchCriteria({ ...searchCriteria, bodyType: itemValue }),
    // },
    // {
    //   label: 'Face Cut',
    //   value: searchCriteria.faceCut,
    //   options: DropdownValues.faceCut,
    //   onValueChange: (itemValue: any) =>
    //     setsearchCriteria({ ...searchCriteria, faceCut: itemValue }),
    // },

    // {
    //   custom: true,
    //   label: 'Dressing Sense',
    //   component: (
    //     <TouchableOpacity
    //       activeOpacity={0.8}
    //       onPress={() => {
    //         toggleModal();
    //         setinputType('Dressing Sense');
    //       }}>
    //       <View style={globalStyles.containerInput}>
    //         <Text style={[globalStyles.titleInput]}>Dressing Sense</Text>
    //         <Text
    //           style={[
    //             globalStyles.inputValue,
    //             dressingSenseInputValue.length > 0 ? null : { color: '#000' },
    //           ]}>
    //           {dressingSenseInputValue.length > 2
    //             ? `${dressingSenseInputValue.slice(0, 2).join(', ')} + ${dressingSenseInputValue.length - 2} More`
    //             : dressingSenseInputValue.length > 0
    //               ? dressingSenseInputValue.join(', ')
    //               : '-- Select --'}
    //         </Text>
    //       </View>
    //     </TouchableOpacity>
    //   ),
    // },

    // {
    //   custom: true,
    //   label: 'Hobbies',
    //   component: (
    //     <TouchableOpacity
    //       activeOpacity={0.8}
    //       onPress={() => {
    //         toggleModal();
    //         setinputType('Hobbies');
    //       }}>
    //       <View style={globalStyles.containerInput}>
    //         <Text style={[globalStyles.titleInput]}>Hobbies & Activities</Text>
    //         <Text
    //           style={[
    //             globalStyles.inputValue,
    //             hobbiesInputValue.length > 0 ? null : { color: '#000' },
    //           ]}>
    //           {hobbiesInputValue.length > 2
    //             ? `${hobbiesInputValue.slice(0, 2).join(', ')} + ${hobbiesInputValue.length - 2} More`
    //             : hobbiesInputValue.length > 0
    //               ? hobbiesInputValue.join(', ')
    //               : '-- Select --'}
    //         </Text>
    //       </View>
    //     </TouchableOpacity>
    //   ),
    // },


    // {
    //   label: 'Smoke',
    //   value: searchCriteria.smoke,
    //   options: DropdownValues.smoke,
    //   onValueChange: (itemValue: any) =>
    //     setsearchCriteria({ ...searchCriteria, smoke: itemValue }),
    // },

    {
      custom: true,
      label: 'Smoke',
      component: (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('Smoke');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Smoke</Text>
            <Text
              style={[
                globalStyles.inputValue,
                smokeInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {smokeInputValue.length > 2
                ? `${smokeInputValue.slice(0, 2).join(', ')} + ${smokeInputValue.length - 2} More`
                : smokeInputValue.length > 0
                  ? smokeInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>
      ),
    },

    // {
    //   label: 'Drink',
    //   value: searchCriteria.drink,
    //   options: DropdownValues.drink,
    //   onValueChange: (itemValue: any) =>
    //     setsearchCriteria({ ...searchCriteria, drink: itemValue }),
    // },

    {
      custom: true,
      label: 'Drink',
      component: (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('Drink');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Drink</Text>
            <Text
              style={[
                globalStyles.inputValue,
                DrinkInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {DrinkInputValue.length > 2
                ? `${DrinkInputValue.slice(0, 2).join(', ')} + ${DrinkInputValue.length - 2} More`
                : DrinkInputValue.length > 0
                  ? DrinkInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>
      ),
    },
    {
      custom: true,
      label: 'Diet',
      component: (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            toggleModal();
            setinputType('Diet');
          }}>
          <View style={globalStyles.containerInput}>
            <Text style={[globalStyles.titleInput]}>Diet</Text>
            <Text
              style={[
                globalStyles.inputValue,
                dietInputValue.length > 0 ? null : { color: '#000' },
              ]}>
              {dietInputValue.length > 2
                ? `${dietInputValue.slice(0, 2).join(', ')} + ${dietInputValue.length - 2} More`
                : dietInputValue.length > 0
                  ? dietInputValue.join(', ')
                  : '-- Select --'}
            </Text>
          </View>
        </TouchableOpacity>
      ),
    },

    // {
    //   label: 'Expected Period of Marriage',
    //   value: searchCriteria.periodofMarriage,
    //   options: DropdownValues.expectedPeriodMarriage,
    //   onValueChange: (itemValue: any) =>
    //     setsearchCriteria({ ...searchCriteria, periodofMarriage: itemValue }),
    // },
  ];

  const handleAddMore = () => {
    setVisiblePickers(prev => prev + 8);
  };

  const handleShowLess = () => {
    setVisiblePickers(prev => Math.max(prev - 5, 5));
  };

  const [activeTabIndex, setActiveTabIndex] = useState(0);


  const tabs = [
    {
      label: 'Search By Criteria', content: <>
        <View style={{ flex: 1 }}>
          <MyKeyboardAvoidingView
            style={{ flex: 1, paddingTop: hp('2'), backgroundColor: '#fff' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <CustomPicker
                  key="min-age"
                  customPickerContainer={globalStyles.customPickerContainer}
                  label="Min Age"
                  selectedValue={searchCriteria.ageMin}
                  onValueChange={itemValue => {
                    const newAgeMin = itemValue.replace(' years', '');
                    if (newAgeMin && searchCriteria.ageMin && parseInt(newAgeMin) > parseInt(searchCriteria.ageMax)) {
                      Alert.alert('Min Age cannot be greater than Max Age');
                      return;
                    }
                    setsearchCriteria({ ...searchCriteria, ageMin: itemValue })
                  }}
                  options={userInformation?.gender == "Male" ? DropdownValues?.MinageData.slice(0) : DropdownValues?.MinageData.slice(3)}
                  error={
                    searchCriteria.ageMin && searchCriteria.ageMax && parseInt(searchCriteria.ageMin.replace(' years', '')) > parseInt(searchCriteria.ageMax.replace(' years', ''))
                      ? 'Min Age cannot be greater than Max Age'
                      : ''
                  }
                />
              </View>
              <View style={{ flex: 1 }}>
                <CustomPicker
                  key="max-age"
                  customPickerContainer={globalStyles.customPickerContainer}
                  label="Max Age"
                  selectedValue={searchCriteria.ageMax}
                  onValueChange={itemValue => {

                    const newAgeMax = itemValue.replace(' years', '');
                    if (newAgeMax && searchCriteria.ageMin && parseInt(newAgeMax) < parseInt(searchCriteria.ageMin)) {
                      Alert.alert('Max Age cannot be less than Min Age');
                      return;
                    }
                    setsearchCriteria({ ...searchCriteria, ageMax: itemValue })
                  }}
                  options={userInformation?.gender == "Male" ? DropdownValues?.MinageData.slice(0) : DropdownValues?.MinageData.slice(3)}
                  error={
                    searchCriteria.ageMin && searchCriteria.ageMax && parseInt(searchCriteria.ageMax.replace(' years', '')) < parseInt(searchCriteria.ageMin.replace(' years', ''))
                      ? 'Max Age cannot be less than Min Age'
                      : ''
                  }
                />
              </View>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <CustomPicker
                  key="min-height"
                  customPickerContainer={globalStyles.customPickerContainer}
                  label="Min Height"
                  selectedValue={searchCriteria.heightMin}
                  onValueChange={(itemValue) => {
                    if (searchCriteria.heightMax && itemValue > searchCriteria.heightMax) {
                      Alert.alert('Min Height cannot be greater than Max Height');
                      setsearchCriteria({ ...searchCriteria, heightMin: "" });

                      return;
                    }
                    setsearchCriteria({ ...searchCriteria, heightMin: itemValue });
                  }}
                  options={DropdownValues.heightOptions}
                  error={undefined}
                />
              </View>
              <View style={{ flex: 1 }}>
                <CustomPicker
                  key="max-height"
                  customPickerContainer={globalStyles.customPickerContainer}
                  label="Max Height"
                  selectedValue={searchCriteria.heightMax}
                  onValueChange={(itemValue) => {
                    const isSelectable = compareMatchHeight(itemValue, searchCriteria.heightMin);
                    if (isSelectable) {
                      setsearchCriteria({ ...searchCriteria, heightMax: itemValue });
                    } else {
                      setsearchCriteria({ ...searchCriteria, heightMax: "" });
                      Alert.alert('Max Height cannot be less than Min Height');
                    }
                  }}
                  options={DropdownValues.heightOptions}
                  error={undefined}
                />
              </View>
            </View>


            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <CustomPicker
                  key="min-income"
                  customPickerContainer={globalStyles.customPickerContainer}
                  label="Min Income"
                  selectedValue={searchCriteria.incomeMin}
                  onValueChange={(itemValue) => {
                    const minIncome = extractNumericValue(itemValue);
                    const maxIncome = extractNumericValue(searchCriteria.incomeMax);
                    if (maxIncome && minIncome > maxIncome) {
                      Alert.alert("Minimum income cannot exceed maximum income.");
                      setsearchCriteria({ ...searchCriteria, incomeMax: "" })
                      return;
                    }
                    setsearchCriteria({ ...searchCriteria, incomeMin: itemValue })
                  }}
                  options={DropdownValues.incomeRanges1.map(val => val.min)}
                  error={undefined}
                />
              </View>

              <View style={{ flex: 1 }}>
                <CustomPicker
                  key="max-income"
                  customPickerContainer={globalStyles.customPickerContainer}
                  label="Max Income"
                  selectedValue={searchCriteria.incomeMax}
                  onValueChange={(itemValue) => {
                    const minIncome = extractNumericValue(searchCriteria.incomeMin);
                    const maxIncome = extractNumericValue(itemValue);
                    if (maxIncome < minIncome) {
                      Alert.alert("Maximum income cannot be less than minimum income.");
                      setsearchCriteria({ ...searchCriteria, incomeMax: "" })
                      return;
                    }
                    setsearchCriteria({ ...searchCriteria, incomeMax: itemValue })
                  }}
                  options={DropdownValues.incomeRanges1.map(val => val.max)}
                  error={undefined}
                />
              </View>
            </View>



            {pickers
              .slice(0, visiblePickers)
              .map((picker, index) =>
                picker.custom ? (
                  console.log(picker.custom,),
                  <React.Fragment key={index}>{picker.component}</React.Fragment>
                ) : (
                  <CustomPicker
                    key={index}
                    customPickerContainer={globalStyles.customPickerContainer}
                    label={picker.label}
                    selectedValue={picker.value}
                    onValueChange={picker.onValueChange}
                    options={picker.options}
                    error={undefined}
                  />
                ),
              )}
            <View style={{ marginHorizontal: wp("3"), marginVertical: hp("3") }}>
              {visiblePickers < pickers.length && (
                <TouchableOpacity activeOpacity={0.8} onPress={handleAddMore} style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: hp("2") }}>
                  <Text style={{ color: "#000", fontSize: wp("3.5"), fontWeight: "600" }}>ADD</Text>
                  <View style={{ padding: hp("0.4"), backgroundColor: "#e64272", borderRadius: wp("1") }}>
                    <MyIcon name='add' size={15} color='#fff' />
                  </View>
                </TouchableOpacity>
              )}
              {visiblePickers > 5 && (
                <TouchableOpacity activeOpacity={0.8} onPress={handleShowLess} style={{ flexDirection: "row", justifyContent: "space-between" }}>
                  <Text style={{ color: "#000", fontSize: wp("3.5"), fontWeight: "600" }}>LESS</Text>
                  <View style={{ padding: hp("0.4"), backgroundColor: "#e64272", borderRadius: wp("1") }}>
                    <MyIcon name='remove-outline' size={15} color='#fff' />
                  </View>
                </TouchableOpacity>
              )}
            </View>
          </MyKeyboardAvoidingView>
        </View>
      </>
    },
    {
      label: 'Search By ID', content: <>



        <View style={styles.innerContainer}>
          <View style={{}}>
            <Formik
              initialValues={{ profileId: '' }}
              onSubmit={values => {
                handleSearch(values);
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
                    placeholder="Profile Id"
                    onChangeText={handleChange('profileId')}
                    onBlur={handleBlur('profileId')}
                    value={values.profileId}
                    style={{
                      borderBottomWidth: 1,
                      borderWidth: wp('0%'),
                      // borderRadius: wp('0%'),
                      backgroundColor: '#ffff',
                      elevation: 0,
                      marginBottom: hp('1'),
                      height: '0',
                    }}
                  />
                  <Text style={styles.errorText}>
                    {touched.profileId && errors.profileId}
                  </Text>
                  <CustomButton
                    gradient={{ width: wp('90') }}
                    colors={['#E08C3F', '#D82F8A']}
                    onPress={handleSubmit}
                    title={
                      fetchUserProfiles.isPending ? (
                        <ActivityIndicator size="large" color="#fff" />
                      ) : (
                        'Search'
                      )
                    }
                    buttonTextStyle={{ fontSize: hp('2%') }}
                    disabled={
                      fetchUserProfiles.isPending || values.profileId.length == 0
                    }
                  />
                </>
              )}
            </Formik>
          </View>
        </View>
      </>
    },
  ];


  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        setFilterdata([])
        setTotalCount(null)
        navigation.navigate('Home', {
          screen: 'HomeScreen',
        });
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
      headerShow={true}
      GoBacktitle=""
      contentStyles={styles.customContent}>
      <>
        <BottomModal
          visible={showUnlockModal}
          onClose={() => setShowUnlockModal(false)}
        >
          <View style={{ height: hp('35') }}>
            <View style={{ alignItems: 'flex-end' }}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setShowUnlockModal(false);
                }}>
                <MyIcon name="close-circle" size={30} color="#000" />
              </TouchableOpacity>
            </View>
            <View style={{ alignItems: "center", marginVertical: 5 }}>
              <Image
                source={ImageUtils.Img.SERCH_PAID}
                style={{ width: wp('15'), height: wp('15'), marginBottom: hp('2') }}
                resizeMode="contain"
              />
            </View>

            <Text style={{ fontSize: wp('5'), fontWeight: 'bold', color: '#000', textAlign: 'center' }}>
              Unlock search results!
            </Text>

            <Text style={{ fontSize: wp('4'), color: '#666', textAlign: 'center', marginVertical: hp('1.5') }}>
              Unlock unlimited matches and make connections by going premium!
            </Text>

            <CustomButton
              gradient={{ height: hp('6') }}
              colors={['#E08C3F', '#D82F8A']}
              onPress={() => {
                setShowUnlockModal(false);
                navigation.navigate('Subscribe', { screen: 'SubscribeScreen' });
              }}
              title={`Upgrade`}
              buttonTextStyle={{ fontSize: wp('4.5'), fontWeight: '600' }} disabled={false}
            />
          </View>
        </BottomModal>
        <CustomModal
          isVisible={isModalVisible}
          toggleModal={toggleModal}
          onCancelPress={handleCancel}
          onOkPress={handleOk}>
          {renderMultipleSelectCheckbox()}
        </CustomModal>


        {loadingStatus ? <LoadingSpinner /> : <Container style={{ flex: 1, marginHorizontal: 0 }}>
          <AnimatedTabs
            tabs={tabs}
            activeTabIndex={activeTabIndex}
            onTabChange={setActiveTabIndex} // Update active tab index
          />
          {activeTabIndex == 0 ? <View style={{ backgroundColor: "#fff", alignItems: "center", justifyContent: "flex-end" }}>
            <View style={{ marginHorizontal: wp('2'), marginBottom: hp('4') }}>
              <CustomButton
                gradient={{ width: wp('95') }}
                colors={['#E08C3F', '#D82F8A']}
                onPress={handleOnPress}
                title={
                  searchCriteriauser.isPending ? (
                    <ActivityIndicator size="large" color="#fff" />
                  ) : (
                    'Search'
                  )
                }
                disabled={searchCriteriauser.isPending}
                buttonTextStyle={{ fontSize: hp('2%') }}
              />
            </View>
          </View> : null}

        </Container>}
      </>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    // paddingTop: hp('4%'),
    flex: 1,
  },
  tabContainer: {
    backgroundColor: '#fff',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  tab: {
    justifyContent: 'center',
    alignItems: 'center',
    width: wp('45'),
    height: hp('8'),
    // borderBottomWidth: 6,
    // borderRadius: 1,
  },
  selectedTab: {
    width: wp('45'),
    height: hp('8'),
  },
  tabText: {
    fontSize: wp('3.5'),
    fontWeight: '500',
  },
  content: {
    // borderRadius: 10,
  },
  innerContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: wp('4'),
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: hp('15'),
    flex: 1
  },
  errorText: {
    color: 'red',
    fontSize: hp('1.8%'), // Adjust the font size as needed
    left: wp('1'),
  },
  customPickerContainer: {
    marginTop: hp('0.5'),
    marginBottom: hp('-0'),
  },
  tabBar: {
    backgroundColor: '#e64272',
  },
  indicator: {
    backgroundColor: '#ffeb3b',
  },
  label: {
    fontSize: responsiveFontSize(2),
    textTransform: 'none',
  },

  containerInput: {
    borderBottomWidth: 0.8,
    borderBottomColor: '#808080',
    paddingBottom: hp('3%'),
    marginBottom: hp('2%'),
    marginVertical: hp('1'),
    marginHorizontal: wp('4'),
  },
  titleInput: {
    fontSize: wp('4.5%'),
    color: '#000',
    fontWeight: '400',
  },
  inputValue: {
    top: hp('1.5%'),
    fontSize: wp('4%'),
    color: '#000',
  },
  titleStyle: {
    fontSize: hp('3%'),
    fontWeight: '500',
    color: '#ffff', // Example color
    paddingBottom: hp('4%'),
  },
});

export default SearchScreen;