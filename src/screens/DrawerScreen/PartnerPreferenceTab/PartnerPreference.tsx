
import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ImageBackground,
  BackHandler,
  Alert,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { ImageUtils } from '../../../utills/ImageUtils';
import CustomButton from '../../../components/CustomButton';
import * as DropdownValues from '../SettingTab/DropdownValues';
import CustomPicker from '../../../components/CustomPicker';
import { useUserDataFetch } from '../../../request/useRegister';
import {
  partnerPreferenceadd,
  usePartnerPreferenceFetch,
} from '../../../request/partnerPreferenceadd';
import Toast from 'react-native-toast-message';
import { useQueryClient } from '@tanstack/react-query';
import { Profile_URL } from '../../../environment/apiConfig';
import CustomModal from '../../../components/CustomModal';
import MultipleSelectCheckbox1 from '../../../components/MultipleSelectCheckbox1';
import MultipleSelectCheckbox from '../../../components/MultipleSelectCheckbox';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import Container from '../../../components/Container';
import GoBackHeaderComponent from '../../../components/GoBackHeaderComponent';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import globalStyles from '../../../utills/globalStyles';
import { useFocusEffect } from '@react-navigation/native';
import Countries_States_Cities from "../../../helpers/countries_states_cities.json"
import BaseText from '../../../components/BaseText';
import AnimatedTabs from '../../../components/AnimatedTabs';
import ImageViewer from 'react-native-image-zoom-viewer';
import MyIcon from '../../../components/MyIcon';
import LoadingSpinner from '../../../components/LoadingSpinner';
import { useThemeContext } from '../../../context/ThemeContext';
import { compareMatchHeight, extractNumericValue } from '../../../utills/methods/calci';
import { getSelectedReligionsCastes } from '../../../utills/religionsData';

interface PartnerPreferenceProps {
  navigation: any;
}

interface Option {
  label: string;
  value: string;
}

const PartnerPreference: React.FC<PartnerPreferenceProps> = ({ navigation }) => {
  const queryClient = useQueryClient();

  const { partner_Preference_Add } = partnerPreferenceadd();
  const { data: partnerData, isLoading } = usePartnerPreferenceFetch();
  const { data: userInformation } = useUserDataFetch();


  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        navigation.navigate('PartnerPreferenceView');
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', handleBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
      };
    }, [navigation]),
  );


  console.log('partnerData?.transferLocation ====>>>>', partnerData?.transferLocation);
  

  const [partnerPreferences, setPartnerPreferences] = useState<any>({
    heightMin: "",
    heightMax: "",
    ageMin: "",
    ageMax: "",
    motherTongue: [],
    country: [],
    city: [],
    state: [],
    manglikStatus: [],
    religion: [],
    // handledBy: "", //multiple
    handleBy: partnerData?.handledBy ? (Array.isArray(partnerData.handledBy) ? partnerData.handledBy : [partnerData.handledBy]) : [],
    // familySize: "",//multiple
    familySize: partnerData?.familySize ? (Array.isArray(partnerData.familySize) ? partnerData.familySize : [partnerData.familySize]) : [],
    sistersCount: 0,
    brothersCount: 0,
    casteGroup: [],
    haveChildren: partnerData?.haveChildren ? (Array.isArray(partnerData.haveChildren) ? partnerData.haveChildren : [partnerData.haveChildren]) : [],
    subCaste: [],
    familyBasedOut: [],
    casteNoBar: "",
    // kids: partnerData?.kids ? (Array.isArray(partnerData.kids) ? partnerData.kids : [partnerData.kids]) : [],
    kids:"",
    adoptKids: "",
    maritalStatus: [],
    education: [],
    occupation: [],
    // isInterestedInSettlingAbroad: "", //multiple
    isInterestedInSettlingAbroad: partnerData?.isInterestedInSettlingAbroad ? (Array.isArray(partnerData.isInterestedInSettlingAbroad) ? partnerData.isInterestedInSettlingAbroad : [partnerData.isInterestedInSettlingAbroad]) : [],
    employedIn: [],
    orgnizationType: [],
    departmentName: [],
    notWorking: [],
    orgnizationName: [],
    // transferLocation: [],
    transferLocation: partnerData?.transferLocation ? (Array.isArray(partnerData.transferLocation) ? partnerData.transferLocation : [partnerData.transferLocation]) : [],
    degree: [],
    incomeMin: partnerData?.incomeMin ?? 'Rs. 0 Lakh',
    incomeMax: partnerData?.incomeMax ?? 'Rs. 0 Lakh',
    preferredCity: [],
    smoke: [],
    drink: [],
    // diet: "",
    diet: partnerData?.diet ? (Array.isArray(partnerData.diet) ? partnerData.diet : [partnerData.diet]) : [],
    // faceCut: "", //multiple
    faceCut: partnerData?.faceCut ? (Array.isArray(partnerData.faceCut) ? partnerData.faceCut : [partnerData.faceCut]) : [],
    // bodyType: "", //multiple
     bodyType: partnerData?.bodyType ? (Array.isArray(partnerData.bodyType) ? partnerData.bodyType : [partnerData.bodyType]) : [],
    dressingSense: [],
    // periodofMarriage: "",  //multiple
    periodofMarriage: partnerData?.periodofMarriage ? (Array.isArray(partnerData.periodofMarriage) ? partnerData.periodofMarriage : [partnerData.periodofMarriage]) : [],
    healthIssues: "",
    hobbies: [],
  });


  const Minage = parseInt(partnerPreferences?.ageMin.trim());
  const Maxage = parseInt(partnerPreferences?.ageMax.trim());

  const countryInputValue = partnerPreferences?.country.map((country: { value: any; }) => country.value);
  const stateInputValue = partnerPreferences?.state.map((country: { value: any; }) => country.value);
  const cityInputValue = partnerPreferences.city.map((country: { value: any; }) => country.value);


  const religionInputValue = partnerPreferences.religion
  const manglikStatusInputValue = partnerPreferences.manglikStatus
  const maritalStatusInputValue = partnerPreferences.maritalStatus
  // const familyBasedOutInputValue = partnerPreferences?.familyBasedOut?.map?.((country: { value: any; }) => country?.value);

  const familyBasedOutInputValue = Array.isArray(partnerPreferences?.familyBasedOut) 
  ? partnerPreferences.familyBasedOut.map((item: any) => 
      typeof item === 'string' ? item : item?.value
    ).filter(Boolean)
  : [];
  const casteGroup = partnerPreferences.casteNoBar == "Yes" ? [] : partnerPreferences.casteGroup == "" ? partnerData?.casteGroup : partnerPreferences.casteGroup
  const subCaste = partnerPreferences.casteNoBar == "Yes" ? [] : partnerPreferences.subCaste == "" ? partnerData?.subCaste : partnerPreferences.subCaste
  const educationInputValue = partnerPreferences.education
  const occupationInputValue = partnerPreferences.occupation
  const degreeInputValue = partnerPreferences.degree
  const dressingSenseInputValue = partnerPreferences.dressingSense
  const smokeInputValue = partnerPreferences.smoke
  const drinkInputValue = partnerPreferences.drink
  const hobbiesInputValue = partnerPreferences.hobbies



  console.log('familyBasedOutInputValue =====>>>', familyBasedOutInputValue);
  console.log('familyBasedOutInputValue lenght =====>>>', familyBasedOutInputValue.length);

  console.log('partner data employedIn=====>>>>>', partnerData.employedIn);
  
  // console.log('partnerPreferences =====>>>', partnerPreferences.employedIn[0]);
  
  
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

  // Example usage:

  const statesList = getStatesForCountries(countryInputValue);



  const getCitiesForStatesAndCities = (names: string[]): string[] => {
    const citiesResult: string[] = [];

    names?.forEach((name) => {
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

  // Example usage:
  const citiesList = getCitiesForStatesAndCities(stateInputValue.length > 0 ? stateInputValue : partnerData?.state);


  const getAllCitiesForCountries = (countries: string[]): string[] => {
    const citiesResult: string[] = [];

    // Filter through the specified countries
    Countries_States_Cities?.forEach(
      (country: { name: string; states: any[] }) => {
        if (countries?.includes(country?.name)) {
          // Collect cities from states for the matched country
          country.states.forEach((state: { cities: string[] }) => {
            citiesResult.push(...state.cities);
          });
        }
      }
    );

    return citiesResult;
  };

  const allcitiesList = getAllCitiesForCountries(partnerData?.country);

  // Subcaste start

  // Subcaste start

  const filterBrahminData = () => {
    const data = partnerPreferences.casteGroup.map((e: any) => {
      return DropdownValues.casteAndSubCaste[e]
    })
    return data.flat() || [];
  };
  const filteredSubCaste = filterBrahminData();

  const selectedReligions = partnerPreferences.religion


  const religionsWithCastes = getSelectedReligionsCastes(selectedReligions)
  



  const getDegreesByEducation = (educationLevels: string[]): string[] => {
    return educationLevels.flatMap(level => DropdownValues.degreeList[level] || []);
  };

  // Usage example:
  const selectedEducationLevels = partnerPreferences.education;
  const selecteddegreesList = getDegreesByEducation(selectedEducationLevels);

  const preferredCityInputValue = partnerPreferences?.preferredCity.map((country: { value: any; }) => country.value);

  const transferLocationCityValue = partnerPreferences?.transferLocation.map((country: { value: any; }) => country.value);

  // const transferLocationCityValue = Array.isArray(partnerPreferences?.transferLocation) 
  // ? partnerPreferences.transferLocation
  //     .filter(item => !(Array.isArray(item) && item.length === 0)) // Remove empty arrays
  //     .map((item: any) => typeof item === 'string' ? item : item?.value || item)
  // : [];


  const [inputType, setinputType] = useState("")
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

  const handleSubmit = () => {
    const motherTongue = partnerPreferences?.motherTongue.length === 0
      ? partnerData?.motherTongue
      : partnerPreferences?.motherTongue;


    const cleanedPreferences = {
      gender: userInformation?.gender,
      userId: userInformation?.userId,
      heightMin: partnerPreferences.heightMin || partnerData?.heightMin,
      heightMax: partnerPreferences.heightMax || partnerData?.heightMax,
      hobbies: hobbiesInputValue || partnerData?.hobbies,
      ageMin: Minage || partnerData?.ageMin,
      ageMax: Maxage || partnerData?.ageMax,
      motherTongue: motherTongue || partnerData?.motherTongue,
      country: countryInputValue || partnerData?.country,
      city: cityInputValue || partnerData?.city,
      state: stateInputValue || partnerData?.state,
      manglikStatus: manglikStatusInputValue || partnerData?.manglikStatus,
      maritalStatus: maritalStatusInputValue || partnerData?.maritalStatus,

      healthIssues: partnerPreferences.healthIssues || partnerData?.healthIssues,
      familyBasedOut: familyBasedOutInputValue || partnerData?.familyBasedOut,
      familySize: partnerPreferences.familySize || partnerData?.familySize,
      sistersCount: partnerPreferences.sistersCount || partnerData?.sistersCount,
      brothersCount: partnerPreferences.brothersCount || partnerData?.brothersCount,
      casteGroup: casteGroup || partnerData?.casteGroup,
      haveChildren: partnerPreferences?.haveChildren || partnerData?.haveChildren,
      subCaste: subCaste || partnerData?.subCaste,
      casteNoBar: partnerPreferences?.casteNoBar || partnerData?.casteNoBar,
      handledBy: partnerPreferences?.handledBy || partnerData?.handledBy,
      religion: religionInputValue || partnerData?.religion,
      education: educationInputValue || partnerData?.education,
      degree: degreeInputValue || partnerData?.degree,
      occupation: occupationInputValue || partnerData?.occupation,
      incomeMin: partnerPreferences.incomeMin || partnerData?.incomeMin,
      incomeMax: partnerPreferences.incomeMax || partnerData?.incomeMax,
      isInterestedInSettlingAbroad: partnerPreferences.isInterestedInSettlingAbroad || partnerData?.isInterestedInSettlingAbroad,
      employedIn: partnerPreferences.employedIn || partnerData?.employedIn,
      orgnizationType: partnerPreferences?.orgnizationType || partnerData?.orgnizationType,
      departmentName: partnerPreferences?.departmentName || partnerData?.departmentName,
      notWorking: partnerPreferences.notWorking || partnerData?.notWorking,
      orgnizationName: partnerPreferences?.orgnizationName || partnerData?.orgnizationName,
      // transferLocation: transferLocationCityValue ? transferLocationCityValue[0] : partnerData?.transferLocation,
      transferLocation: transferLocationCityValue || partnerData?.transferLocation,

      smoke: smokeInputValue || partnerData?.smoke,
      drink: drinkInputValue || partnerData?.drink,
      diet: partnerPreferences?.diet || partnerData?.diet,
      faceCut: partnerPreferences?.faceCut || partnerData?.faceCut,
      bodyType: partnerPreferences?.bodyType || partnerData?.bodyType,
      dressingSense: dressingSenseInputValue || partnerData?.dressingSense,
      periodofMarriage: partnerPreferences?.periodofMarriage || partnerData?.periodofMarriage,
      preferredCity: preferredCityInputValue || partnerData?.preferredCity,
      kids: partnerPreferences?.kids || partnerData?.kids,
      adoptKids: partnerPreferences?.adoptKids || partnerData?.adoptKids,
    };

    console.log("Final API payload value:", 
  familyBasedOutInputValue || partnerData?.familyBasedOut
);

    // Filter out undefined or empty string values
    const sanitizedPreferences = Object.fromEntries(
      Object.entries(cleanedPreferences).filter(([key, value]) => value !== undefined && value !== "")
    );

    console.log('sanitizedPreferences =====>>>', sanitizedPreferences);

    partner_Preference_Add.mutate(
      sanitizedPreferences,
      {
        onSuccess: (data: any) => {

          console.log('Partner Preference Data ====>>>>', data);
          
          if (data) {
            Toast.show({
              type: 'success',
              text1: 'PartnerPreference Updated  Successfully',
            });
            queryClient.invalidateQueries({
              queryKey: ['userPreferences'],
            });
            queryClient.invalidateQueries({
              queryKey: ['allMatches'],
            });
            setTimeout(() => {
              navigation.navigate('PartnerPreferenceView');
            }, 2000);
          }
        },
        onError: error => {
          console.log(error, 'SyntaxError');
        },
      },
    );
  }

  const renderMultipleSelectCheckbox = () => {

    const defaultSelectedcountry = partnerData?.country?.map((val: any) => {
      return {
        value: val,
        label: val,
      };
    });
    const defaultSelectedstate = partnerData?.state?.map((val: any) => {
      return {
        value: val,
        label: val,
      };
    });
    const defaultSelectedcity = partnerData?.city?.map((val: any) => {
      return {
        value: val,
        label: val,
      };
    });

    // const defaultSelectedfamilyBasedOut = [partnerData?.familyBasedOut]?.map((val: any) => {
    //   return {
    //     value: val,
    //     label: val,
    //   };
    // });

    const defaultSelectedfamilyBasedOut = partnerData?.familyBasedOut?.map((val: any) => {
  return {
    value: val,
    label: val,
  };
}) || [];

    
    const defaultSelectedpreferredCity = partnerData?.preferredCity?.map((val: any) => {
      return {
        value: val,
        label: val,
      };
    });
    const defaultSelectedtransferLocation = partnerData?.transferLocation?.map((val: any) => {
      return {
        value: val,
        label: val,
      };
    });


    switch (inputType) {
      case 'country':
        return (
          <MultipleSelectCheckbox1
            searchInput={true}
            singleSelect={false}
            options={Countries_States_Cities?.map((val: any) => ({
              value: val.name,
              label: val.name,
            }))}
            selectedItems={partnerPreferences.country}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, country: selectedItems });
            }}
            defaultSelectedItems={defaultSelectedcountry}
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
            selectedItems={partnerPreferences.state}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, state: selectedItems });
            }}
            defaultSelectedItems={defaultSelectedstate}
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
            selectedItems={partnerPreferences.city}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, city: selectedItems });
            }}
            defaultSelectedItems={defaultSelectedcity}
          />
        );
      case 'Mother Tongue':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.motherTongueData1.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={partnerPreferences.motherTongue}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, motherTongue: selectedItems });
            }}
            defaultSelectedItems={partnerData?.motherTongue}
          />
        );
      case 'Religion':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.religionData1.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={partnerPreferences.religion}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, religion: selectedItems });
            }}
            defaultSelectedItems={partnerData?.religion}
          />
        );

      //

      case 'Manglik Status':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.ManglikItems.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={partnerPreferences.manglikStatus}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, manglikStatus: selectedItems });
            }}
            defaultSelectedItems={partnerData?.manglikStatus}
          />
        );
      case 'Marital Status':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.maritalStatusOptions.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={partnerPreferences.maritalStatus}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, maritalStatus: selectedItems });
            }}
            defaultSelectedItems={partnerData?.maritalStatus}
          />
        );
      case 'Family Based Out':
        return (
          <MultipleSelectCheckbox1
            searchInput={true}
            singleSelect={false}
            options={allcitiesList.map((val: any) => ({
              value: val.name,
              label: val.name,
            }))}
            selectedItems={partnerPreferences.familyBasedOut}
            onSelectedItemsChange={(selectedItems) => {

              console.log("Raw selectedItems:", selectedItems);
              setPartnerPreferences({ ...partnerPreferences, familyBasedOut: selectedItems });
            }}
            defaultSelectedItems={defaultSelectedfamilyBasedOut}
          />
        );

      case 'Caste':
        return (
          <MultipleSelectCheckbox
            defaultSelectedItems={partnerData?.casteGroup}
            options={DropdownValues.Caste_Group.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={partnerPreferences.casteGroup}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, casteGroup: selectedItems });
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
              selectedItems={partnerPreferences.subCaste}
              onSelectedItemsChange={(selectedItems) => {
                setPartnerPreferences({ ...partnerPreferences, subCaste: selectedItems });
              }}
              defaultSelectedItems={partnerData?.subCaste}
            />
          </>
        );


      //

      case 'Education':
        return (
          <>
            <MultipleSelectCheckbox
              options={DropdownValues.education.map(value => ({
                label: value,
                value: value,
              }))}
              selectedItems={partnerPreferences.education}
              onSelectedItemsChange={(selectedItems) => {
                setPartnerPreferences({ ...partnerPreferences, education: selectedItems });
              }}
              defaultSelectedItems={partnerData?.education}
            />
          </>
        );

      case 'Occupation':
        return (
          <>
            <MultipleSelectCheckbox
              options={DropdownValues.occupation.map(value => ({
                label: value,
                value: value,
              }))}
              selectedItems={partnerPreferences.occupation}
              onSelectedItemsChange={(selectedItems) => {
                setPartnerPreferences({ ...partnerPreferences, occupation: selectedItems });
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
              defaultSelectedItems={partnerData?.occupation}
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
              selectedItems={partnerPreferences.degree}
              onSelectedItemsChange={(selectedItems) => {
                setPartnerPreferences({ ...partnerPreferences, degree: selectedItems });
              }}
              // headings={partnerPreferences.education}
              // lengths={[22, 5, 29, 30, 4, 36]}
              defaultSelectedItems={partnerData?.degree}

            />
          </>
        );

      case 'Preferred City':
        return (
          <MultipleSelectCheckbox1
            searchInput={true}
            options={allcitiesList.map((val: any) => ({
              value: val.name,
              label: val.name,
            }))}
            selectedItems={partnerPreferences.preferredCity}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, preferredCity: selectedItems });
            }}
            defaultSelectedItems={defaultSelectedpreferredCity}
          />
        );
      case 'Transfer Location':
        return (
          <MultipleSelectCheckbox1
            // singleSelect={true}
            searchInput={true}
            options={allcitiesList.map((val: any) => ({
              value: val.name,
              label: val.name,
            }))}
            selectedItems={partnerPreferences.transferLocation}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, transferLocation: selectedItems });
            }}
            defaultSelectedItems={defaultSelectedtransferLocation}
          />
        );


  //     case 'Transfer Location':
  // return (
  //   <MultipleSelectCheckbox1
  //     searchInput={true}
  //     singleSelect={false}
  //     options={allcitiesList.map((val: any) => ({
  //       value: val.name,
  //       label: val.name,
  //     }))}
  //     selectedItems={partnerPreferences.transferLocation}
  //     onSelectedItemsChange={(selectedItems) => {
  //       // Remove empty arrays and keep everything else
  //       const cleanSelectedItems = selectedItems?.filter(item => 
  //         !(Array.isArray(item) && item.length === 0)
  //       ) || [];
        
  //       setPartnerPreferences({ ...partnerPreferences, transferLocation: cleanSelectedItems });
  //     }}
  //     defaultSelectedItems={defaultSelectedtransferLocation}
  //   />
  // );

      //

      case 'Smoke':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.smoke.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={partnerPreferences.smoke}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, smoke: selectedItems });
            }}
            defaultSelectedItems={partnerData?.smoke}
          />
        );
      case 'Drink':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.drink.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={partnerPreferences.drink}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, drink: selectedItems });
            }}
            defaultSelectedItems={partnerData?.drink}
          />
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
            selectedItems={partnerPreferences.dressingSense}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, dressingSense: selectedItems });
            }}
            defaultSelectedItems={partnerData?.dressingSense}
          />
        );

      case 'Employed In':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.employedIn.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={partnerPreferences.employedIn}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, employedIn: selectedItems });
            }}
            defaultSelectedItems={partnerData?.employedIn}
          />
        );

      case 'Not Working':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.notWorkingType.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={partnerPreferences.notWorking}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, notWorking: selectedItems });
            }}
            defaultSelectedItems={partnerData?.notWorking}
          />
        );

      case 'Orgnization Type':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.orgnizationType.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={partnerPreferences.orgnizationType}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, orgnizationType: selectedItems });
            }}
            defaultSelectedItems={partnerData?.orgnizationType}
          />
        );

      case 'Private Sector':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.orgnizationName.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={partnerPreferences.orgnizationName}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, orgnizationName: selectedItems });
            }}
            defaultSelectedItems={partnerData?.orgnizationName}
          />
        );

      case 'Department Name':
        return (
          <MultipleSelectCheckbox
            options={DropdownValues.stateGovernmentDepartments.map(value => ({
              label: value,
              value: value,
            }))}
            selectedItems={partnerPreferences.departmentName}
            onSelectedItemsChange={(selectedItems) => {
              setPartnerPreferences({ ...partnerPreferences, departmentName: selectedItems });
            }}
            defaultSelectedItems={partnerData?.departmentName}
          />
        );


      case 'Hobbies':
        return (
          <>
            <MultipleSelectCheckbox
              options={DropdownValues.hobbiesList.map(value => ({
                label: value,
                value: value,
              }))}
              selectedItems={partnerPreferences.hobbies}
              onSelectedItemsChange={(selectedItems) => {
                setPartnerPreferences({ ...partnerPreferences, hobbies: selectedItems });
              }}
              defaultSelectedItems={partnerData?.hobbies}
            />
          </>
        );

      case 'Handled By':
  return (
    <MultipleSelectCheckbox
      options={DropdownValues.profilehandleBy.map(value => ({
        label: value,
        value: value,
      }))}
      selectedItems={partnerPreferences.handledBy}
      onSelectedItemsChange={(selectedItems) => {
        setPartnerPreferences({ ...partnerPreferences, handledBy: selectedItems });
      }}
      defaultSelectedItems={partnerData?.handledBy}
    />
  );  


    case 'Family Size':
  return (
    <MultipleSelectCheckbox
      options={DropdownValues.familySize.map(value => ({
        label: value,
        value: value,
      }))}
      selectedItems={partnerPreferences.familySize}
      onSelectedItemsChange={(selectedItems) => {
        setPartnerPreferences({ ...partnerPreferences, familySize: selectedItems });
      }}
      defaultSelectedItems={partnerData?.familySize}
    />
  );



    case 'Interested Settling In Abroad':
  return (
    <MultipleSelectCheckbox
      options={DropdownValues.settleInAbroad.map(value => ({
        label: value,
        value: value,
      }))}
      selectedItems={partnerPreferences.isInterestedInSettlingAbroad}
      onSelectedItemsChange={(selectedItems) => {
        setPartnerPreferences({ ...partnerPreferences, isInterestedInSettlingAbroad: selectedItems });
      }}
      defaultSelectedItems={partnerData?.isInterestedInSettlingAbroad}
    />
  );



      case 'Face Cut':
  return (
    <MultipleSelectCheckbox
      options={DropdownValues.faceCut.map(value => ({
        label: value,
        value: value,
      }))}
      selectedItems={partnerPreferences.faceCut}
      onSelectedItemsChange={(selectedItems) => {
        setPartnerPreferences({ ...partnerPreferences, faceCut: selectedItems });
      }}
      defaultSelectedItems={partnerData?.faceCut}
    />
  );


  case 'Body Type':
  return (
    <MultipleSelectCheckbox
      options={DropdownValues.bodyType.map(value => ({
        label: value,
        value: value,
      }))}
      selectedItems={partnerPreferences.bodyType}
      onSelectedItemsChange={(selectedItems) => {
        setPartnerPreferences({ ...partnerPreferences, bodyType: selectedItems });
      }}
      defaultSelectedItems={partnerData?.bodyType}
    />
  );



    case 'Expected Period of Marriage':
  return (
    <MultipleSelectCheckbox
      options={DropdownValues.expectedPeriodMarriage.map(value => ({
        label: value,
        value: value,
      }))}
      selectedItems={partnerPreferences.periodofMarriage}
      onSelectedItemsChange={(selectedItems) => {
        setPartnerPreferences({ ...partnerPreferences, periodofMarriage: selectedItems });
      }}
      defaultSelectedItems={partnerData?.periodofMarriage}
    />
  );
    case 'Diet':
  return (
    <MultipleSelectCheckbox
      options={DropdownValues.diet.map(value => ({
        label: value,
        value: value,
      }))}
      selectedItems={partnerPreferences.diet}
      onSelectedItemsChange={(selectedItems) => {
        setPartnerPreferences({ ...partnerPreferences, diet: selectedItems });
      }}
      defaultSelectedItems={partnerData?.diet}
    />
  );





      default:
        return null;
    }
  };







  const [isModalVisibleProfile, setModalVisibleProfile] = useState(false);

  const toggleModalProfile = () => {
    setModalVisibleProfile(!isModalVisibleProfile);
  };

  const handleCancelProfile = () => {
    toggleModalProfile();
  };


  const [activeTabIndex, setActiveTabIndex] = useState(0);



  const tabs = [
    {
      label: 'About', content: <>
        <View style={{ flex: 1, backgroundColor: "#fff" }}>
          <View style={{ flex: 1 }}>
            <MyKeyboardAvoidingView style={{ flex: 1, paddingTop: hp("2"), }}>
              <View style={{ flexDirection: 'row' }}>
                <CustomPicker
                  customPickerContainer={{
                    width: wp('48'),
                  }}
                  label="Min Age"
                  selectedValue={partnerPreferences.ageMin || `${partnerData?.ageMin} years`}
                  onValueChange={itemValue => {
                    const newAgeMin = itemValue.replace(' years', '');
                    if (newAgeMin && partnerPreferences.ageMax && parseInt(newAgeMin) > parseInt(partnerPreferences.ageMax)) {
                      Alert.alert('Min Age cannot be greater than Max Age');
                      return;
                    }
                    setPartnerPreferences({ ...partnerPreferences, ageMin: itemValue });
                  }}
                  options={userInformation?.gender == "Male" ? DropdownValues?.MinageData : DropdownValues?.MinageData.slice(3)}
                  error={
                    partnerPreferences.ageMin && partnerPreferences.ageMax && parseInt(partnerPreferences.ageMin.replace(' years', '')) > parseInt(partnerPreferences.ageMax.replace(' years', ''))
                      ? 'Min Age cannot be greater than Max Age'
                      : ''
                  }
                  placeholder="-- Select --"
                  defaultSelectedValue={`${partnerData?.ageMin} years`}
                />

                <CustomPicker
                  customPickerContainer={{
                    marginLeft: wp('4'),
                    width: wp('48'),
                  }}
                  label="Max Age"
                  selectedValue={partnerPreferences.ageMax || `${partnerData?.ageMax} years`}
                  onValueChange={itemValue => {
                    const newAgeMax = itemValue.replace(' years', '');
                    if (newAgeMax && partnerPreferences.ageMin && parseInt(newAgeMax) < parseInt(partnerPreferences.ageMin)) {
                      Alert.alert('Max Age cannot be less than Min Age');
                      return;
                    }
                    setPartnerPreferences({ ...partnerPreferences, ageMax: itemValue });
                  }}
                  options={userInformation?.gender == "Male" ? DropdownValues?.MinageData : DropdownValues?.MinageData.slice(3)}
                  error={
                    partnerPreferences.ageMin && partnerPreferences.ageMax && parseInt(partnerPreferences.ageMax.replace(' years', '')) < parseInt(partnerPreferences.ageMin.replace(' years', ''))
                      ? 'Max Age cannot be less than Min Age'
                      : ''
                  }
                  placeholder="-- Select --"
                  defaultSelectedValue={`${partnerData?.ageMax} years`}
                />
              </View>
              <View style={{ flexDirection: 'row' }}>
                <CustomPicker
                  customPickerContainer={{
                    width: wp('48'),
                  }}
                  label="Min Height"
                  selectedValue={partnerPreferences.heightMin || `${partnerData?.heightMin}`}
                  onValueChange={itemValue =>
                    setPartnerPreferences({ ...partnerPreferences, heightMin: itemValue })
                  }
                  options={DropdownValues.heightOptions}
                  error={
                    '' || undefined
                  }
                  placeholder="-- Select --"
                  defaultSelectedValue={`${partnerData?.heightMin}`}
                />
                <CustomPicker
                  customPickerContainer={{
                    marginLeft: wp('4'),
                    width: wp('48'),
                  }}
                  label="Max Height"
                  selectedValue={partnerPreferences.heightMax || `${partnerData?.heightMax}`}
                  onValueChange={(itemValue) => {
                    const isSelectable = compareMatchHeight(itemValue, partnerPreferences.heightMin);
                    if (isSelectable) {
                      setPartnerPreferences({ ...partnerPreferences, heightMax: itemValue })
                    } else {
                      Alert.alert('Max Height cannot be less than Min Height');
                    }
                  }
                  }
                  options={DropdownValues.heightOptions}
                  error={
                    '' || undefined
                  }
                  placeholder="-- Select --"
                  defaultSelectedValue={`${partnerData?.heightMax}`}
                />
              </View>
              {/* <CustomPicker
                label="Profile Handle By"
                selectedValue={partnerPreferences.handledBy || `${partnerData?.handledBy}`}
                onValueChange={itemValue =>
                  setPartnerPreferences({ ...partnerPreferences, handledBy: itemValue })
                }
                options={DropdownValues.profilehandleBy}
                error={undefined}
                placeholder="-- Select --"
                defaultSelectedValue={`${partnerData?.handledBy}`}
              /> */}

<TouchableOpacity
  activeOpacity={0.8}
  onPress={() => {
    toggleModal();
    setinputType("Handled By")
  }}
>
  <View style={globalStyles.containerInput}>
    <Text style={globalStyles.titleInput}>Profile Handle By</Text>
    <Text
      style={[
        globalStyles.inputValue,
        partnerPreferences?.handledBy?.length > 0 ? null : { color: "#000" },
      ]}
    >
      {partnerPreferences?.handledBy?.length > 0
        ? partnerPreferences.handledBy.length > 2
          ? `${partnerPreferences.handledBy.slice(0, 2).join(", ")} + ${partnerPreferences.handledBy.length - 2} More`
          : partnerPreferences.handledBy.join(", ")
        : partnerData?.handledBy && partnerData.handledBy.length > 0
          ? partnerData.handledBy.length > 2
            ? `${partnerData.handledBy.slice(0, 2).join(", ")} + ${partnerData.handledBy.length - 2} More`
            : partnerData.handledBy.join(", ")
          : "-- Select --"}
    </Text>
  </View>
</TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  toggleModal();
                  setinputType("Religion")
                }}
              >
                <View style={globalStyles.containerInput}>
                  <Text style={globalStyles.titleInput}>Religion</Text>
                  <Text
                    style={[
                      globalStyles.inputValue,
                      partnerPreferences?.religion?.length > 0 ? null : { color: "#000" },
                    ]}
                  >
                    {partnerPreferences?.religion?.length > 0
                      ? partnerPreferences.religion.length > 2
                        ? `${partnerPreferences.religion.slice(0, 2).join(", ")} + ${partnerPreferences.religion.length - 2
                        } More`
                        : partnerPreferences.religion.join(", ")
                      : partnerData?.religion && partnerData.religion.length > 0
                        ? partnerData.religion.length > 2
                          ? `${partnerData.religion.slice(0, 2).join(", ")} + ${partnerData.religion.length - 2
                          } More`
                          : partnerData.religion.join(", ")
                        : "-- Select --"}
                  </Text>
                </View>
              </TouchableOpacity>

              {partnerPreferences.religion.includes("Hindu") && <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  toggleModal();
                  setinputType("Caste");
                }}
              >
                <View style={globalStyles.containerInput}>
                  <Text style={globalStyles.titleInput}>Caste</Text>
                  <Text
                    style={[
                      globalStyles.inputValue,
                      partnerPreferences?.casteGroup?.length > 0 ? null : { color: "#000" },
                    ]}
                  >
                    {partnerPreferences?.casteGroup?.length > 0
                      ? partnerPreferences.casteGroup.length > 2
                        ? `${partnerPreferences.casteGroup.slice(0, 2).join(", ")} + ${partnerPreferences.casteGroup.length - 2
                        } More`
                        : partnerPreferences.casteGroup.join(", ")
                      : partnerData?.casteGroup && partnerData.casteGroup.length > 0
                        ? partnerData.casteGroup.length > 2
                          ? `${partnerData.casteGroup.slice(0, 2).join(", ")} + ${partnerData.casteGroup.length - 2
                          } More`
                          : partnerData.casteGroup.join(", ")
                        : "-- Select --"}
                  </Text>
                </View>
              </TouchableOpacity>}



              {partnerPreferences.religion < 0 ? null : <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  toggleModal();
                  setinputType("Subcaste");
                }}
              >
                <View style={globalStyles.containerInput}>
                  <Text style={globalStyles.titleInput}>Subcaste</Text>
                  <Text
                    style={[
                      globalStyles.inputValue,
                      partnerPreferences?.subCaste?.length > 0 ? null : { color: "#000" },
                    ]}
                  >
                    {partnerPreferences?.subCaste?.length > 0
                      ? partnerPreferences.subCaste.length > 2
                        ? `${partnerPreferences.subCaste.slice(0, 2).join(", ")} + ${partnerPreferences.subCaste.length - 2
                        } More`
                        : partnerPreferences.subCaste.join(", ")
                      : partnerData?.subCaste && partnerData.subCaste.length > 0
                        ? partnerData.subCaste.length > 2
                          ? `${partnerData.subCaste.slice(0, 2).join(", ")} + ${partnerData.subCaste.length - 2
                          } More`
                          : partnerData.subCaste.join(", ")
                        : "-- Select --"}
                  </Text>
                </View>
              </TouchableOpacity>
              }


              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  toggleModal();
                  setinputType("Mother Tongue")
                }}
              >
                <View style={globalStyles.containerInput}>
                  <Text style={globalStyles.titleInput}>Mother Tongue</Text>
                  <Text
                    style={[
                      globalStyles.inputValue,
                      partnerPreferences?.motherTongue?.length > 0 ? null : { color: "#000" },
                    ]}
                  >
                    {partnerPreferences?.motherTongue?.length > 0
                      ? partnerPreferences.motherTongue.length > 2
                        ? `${partnerPreferences.motherTongue.slice(0, 2).join(", ")} + ${partnerPreferences.motherTongue.length - 2
                        } More`
                        : partnerPreferences.motherTongue.join(", ")
                      : partnerData?.motherTongue && partnerData.motherTongue.length > 0
                        ? partnerData.motherTongue.length > 2
                          ? `${partnerData.motherTongue.slice(0, 2).join(", ")} + ${partnerData.motherTongue.length - 2
                          } More`
                          : partnerData.motherTongue.join(", ")
                        : "-- Select --"}
                  </Text>
                </View>
              </TouchableOpacity>


              <TouchableOpacity activeOpacity={0.8} onPress={() => {
                toggleModal()
                setinputType("country")
              }}>
                <View style={globalStyles.containerInput}>
                  <Text style={globalStyles.titleInput}>Country</Text>
                  <Text
                    style={[
                      globalStyles.inputValue,
                      countryInputValue?.length > 0 ? null : { color: "#000" },
                    ]}
                  >
                    {countryInputValue?.length > 0 ? (
                      countryInputValue.length > 2 ? (
                        `${countryInputValue.slice(0, 2).join(", ")}${countryInputValue.length > 2 ? ` + ${countryInputValue.length - 2} More` : ""}`
                      ) : (
                        countryInputValue.join(", ")
                      )
                    ) : (
                      partnerData?.country && partnerData.country.length > 0
                        ? `${partnerData.country.slice(0, 2).join(", ")}${partnerData.country.length > 2 ? ` + ${partnerData.country.length - 2} More` : ""}`
                        : "-- Select --"
                    )}
                  </Text>
                </View>
              </TouchableOpacity>
              {countryInputValue == "" ? null : <TouchableOpacity activeOpacity={0.8} onPress={() => {
                toggleModal()
                setinputType("state")
              }}>
                <View style={globalStyles.containerInput}>
                  <Text style={globalStyles.titleInput}>State</Text>
                  <Text
                    style={[
                      globalStyles.inputValue,
                      stateInputValue?.length > 0 ? null : { color: "#000" },
                    ]}
                  >
                    {stateInputValue?.length > 0 ? (
                      stateInputValue.length > 2 ? (
                        `${stateInputValue.slice(0, 2).join(", ")}${stateInputValue.length > 2 ? ` + ${stateInputValue.length - 2} More` : ""}`
                      ) : (
                        stateInputValue.join(", ")
                      )
                    ) : (
                      partnerData?.state && partnerData.state.length > 0
                        ? `${partnerData.state.slice(0, 2).join(", ")}${partnerData.state.length > 2 ? ` + ${partnerData.state.length - 2} More` : ""}`
                        : "-- Select --"
                    )}
                  </Text>
                </View>
              </TouchableOpacity>}
              {stateInputValue == "" ? null : <TouchableOpacity activeOpacity={0.8} onPress={() => {
                toggleModal()
                setinputType("city")
              }}>
                <View style={globalStyles.containerInput}>
                  <Text style={globalStyles.titleInput}>City</Text>
                  <Text
                    style={[
                      globalStyles.inputValue,
                      cityInputValue?.length > 0 ? null : { color: "#000" },
                    ]}
                  >
                    {cityInputValue?.length > 0 ? (
                      cityInputValue.length > 2 ? (
                        `${cityInputValue.slice(0, 2).join(", ")}${cityInputValue.length > 2 ? ` + ${stateInputValue.length - 2} More` : ""}`
                      ) : (
                        cityInputValue.join(", ")
                      )
                    ) : (
                      partnerData?.city && partnerData.city.length > 0
                        ? `${partnerData.city.slice(0, 2).join(", ")}${partnerData.city.length > 2 ? ` + ${partnerData.city.length - 2} More` : ""}`
                        : "-- Select --"
                    )}
                  </Text>
                </View>
              </TouchableOpacity>}
            </MyKeyboardAvoidingView>
          </View>
        </View>
      </>
    },
    {
      label: 'Family', content: <>

        <View style={{ flex: 1, backgroundColor: "#fff" }}>
          <View style={{ flex: 1 }}>
            <MyKeyboardAvoidingView style={{ flex: 1, paddingTop: hp("2"), }}>
              <>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    toggleModal();
                    setinputType("Marital Status")
                  }}
                >
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Marital Status</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.maritalStatus?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.maritalStatus?.length > 0
                        ? partnerPreferences.maritalStatus.length > 2
                          ? `${partnerPreferences.maritalStatus.slice(0, 2).join(", ")} + ${partnerPreferences.maritalStatus.length - 2
                          } More`
                          : partnerPreferences.maritalStatus.join(", ")
                        : partnerData?.maritalStatus && partnerData.maritalStatus.length > 0
                          ? partnerData.maritalStatus.length > 2
                            ? `${partnerData.maritalStatus.slice(0, 2).join(", ")} + ${partnerData.maritalStatus.length - 2
                            } More`
                            : partnerData.maritalStatus.join(", ")
                          : "-- Select --"}

                    </Text>
                  </View>
                </TouchableOpacity>
                
                {/* <CustomPicker
               label="Have Children"
               selectedValue={
                 partnerPreferences.haveChildren ||
                 partnerData?.haveChildren
               }
               onValueChange={itemValue => {
                 setPartnerPreferences({ ...partnerPreferences, haveChildren: itemValue })
               }
               }
               options={DropdownValues.CasteNoBarList}
               error={undefined}
               placeholder="-- Select --"
               defaultSelectedValue={partnerData?.haveChildren}
               /> */}


               <CustomPicker
                    label="Have Children"
                    selectedValue={
                        partnerPreferences.haveChildren[0] || // Get first item from array
                        partnerData?.haveChildren?.[0] ||    // Fallback to first item from partnerData
                        ""                           // Default empty
                    }
                    onValueChange={itemValue => {
                        setPartnerPreferences({ 
                            ...partnerPreferences, 
                            haveChildren: itemValue ? [itemValue] : [] // Store as single-item array
                        })
                    }}
                    options={DropdownValues.CasteNoBarList} // Make sure you have this in your DropdownValues
                    error={undefined}
                    placeholder="-- Select --"
                    defaultSelectedValue={partnerData?.haveChildren?.[0]} // Get first item for default
                />
                {/* {changed} */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    toggleModal();
                    setinputType("Manglik Status")
                  }}
                >
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Manglik Status</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.manglikStatus?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.manglikStatus?.length > 0
                        ? partnerPreferences.manglikStatus.length > 2
                          ? `${partnerPreferences.manglikStatus.slice(0, 2).join(", ")} + ${partnerPreferences.manglikStatus.length - 2
                          } More`
                          : partnerPreferences.manglikStatus.join(", ")
                        : partnerData?.manglikStatus && partnerData.manglikStatus.length > 0
                          ? partnerData.manglikStatus.length > 2
                            ? `${partnerData.manglikStatus.slice(0, 2).join(", ")} + ${partnerData.manglikStatus.length - 2
                            } More`
                            : partnerData.manglikStatus.join(", ")
                          : "-- Select --"}
                    </Text>
                  </View>
                </TouchableOpacity>

                {partnerData?.country?.length > 0 && <TouchableOpacity style={{ top: hp("-1") }}
                  onPress={async () => {
                    console.log("famil based out + more", familyBasedOutInputValue);
                    
                    toggleModal()
                    setinputType("Family Based Out")
                  }}>
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Family Based Out</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        familyBasedOutInputValue?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {/* {familyBasedOutInputValue?.length < 0 ? (
                        familyBasedOutInputValue.length > 2 ? (
                          `${familyBasedOutInputValue.slice(0, 2).join(", ")}${familyBasedOutInputValue.length > 2 ? ` + ${familyBasedOutInputValue.length - 2} More` : ""}`
                        ) : (
                          familyBasedOutInputValue.join(", ")
                        )
                      ) : (
                        partnerData?.familyBasedOut && partnerData.familyBasedOut.length > 0
                          ? `${partnerData?.familyBasedOut}${partnerData.familyBasedOut.length > 2 ? ` + ${partnerData.familyBasedOut.length - 2} More` : ""}`
                          : "-- Select --"
                      )} */}



                      {/* {changed below}  */}
                      {familyBasedOutInputValue?.length > 0 ? (
                            familyBasedOutInputValue.length > 2 ? (
                              `${familyBasedOutInputValue.slice(0, 2).join(", ")} + ${familyBasedOutInputValue.length - 2} More`
                            ) : (
                              familyBasedOutInputValue.join(", ")
                            )
                          ) : (
                            partnerData?.familyBasedOut && Array.isArray(partnerData.familyBasedOut) && partnerData.familyBasedOut.length > 0
                              ? partnerData.familyBasedOut.length > 2
                                ? `${partnerData.familyBasedOut.slice(0, 2).join(", ")} + ${partnerData.familyBasedOut.length - 2} More`
                                : partnerData.familyBasedOut.join(", ")
                              : typeof partnerData?.familyBasedOut === "string" && partnerData.familyBasedOut
                                ? partnerData.familyBasedOut
                                : "-- Select --"
                          )}
                    </Text>
                  </View>
                </TouchableOpacity>} 


                

                {/* <CustomPicker
                  label="Family Size"
                  selectedValue={partnerPreferences.familySize || `${partnerData?.familySize}`}
                  onValueChange={itemValue =>
                    setPartnerPreferences({ ...partnerPreferences, familySize: itemValue })
                  }
                  options={DropdownValues.familySize}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={`${partnerData?.familySize}`}
                /> */}


{/* With this: */}
<TouchableOpacity
  activeOpacity={0.8}
  onPress={() => {
    toggleModal();
    setinputType("Family Size")
  }}
>
  <View style={globalStyles.containerInput}>
    <Text style={globalStyles.titleInput}>Family Size</Text>
    <Text
      style={[
        globalStyles.inputValue,
        partnerPreferences?.familySize?.length > 0 ? null : { color: "#000" },
      ]}
    >
      {partnerPreferences?.familySize?.length > 0
        ? partnerPreferences.familySize.length > 2
          ? `${partnerPreferences.familySize.slice(0, 2).join(", ")} + ${partnerPreferences.familySize.length - 2} More`
          : partnerPreferences.familySize.join(", ")
        : partnerData?.familySize && partnerData.familySize.length > 0
          ? partnerData.familySize.length > 2
            ? `${partnerData.familySize.slice(0, 2).join(", ")} + ${partnerData.familySize.length - 2} More`
            : partnerData.familySize.join(", ")
          : "-- Select --"}
    </Text>
  </View>
</TouchableOpacity>

                <CustomPicker
                  label="Sisters"
                  selectedValue={
                    partnerPreferences.sistersCount ||
                    partnerData?.sistersCount?.toString()
                  }
                  onValueChange={itemValue =>
                    setPartnerPreferences({ ...partnerPreferences, sistersCount: itemValue })
                  }
                  options={DropdownValues.sisterCount}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={partnerData?.sistersCount?.toString()}
                />

                <CustomPicker
                  label="Brothers"
                  selectedValue={
                    partnerPreferences.brothersCount ||
                    partnerData?.brothersCount?.toString()
                  }
                  onValueChange={itemValue =>
                    setPartnerPreferences({ ...partnerPreferences, brothersCount: itemValue })
                  }
                  options={DropdownValues.brotherCount}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={partnerData?.brothersCount?.toString()}
                />

                <CustomPicker
                  label="CasteNoBar"
                  selectedValue={
                    partnerPreferences.casteNoBar ||
                    partnerData?.casteNoBar
                  }
                  onValueChange={itemValue => {
                    if (itemValue == "No") {
                      setPartnerPreferences({ ...partnerPreferences, casteNoBar: itemValue })
                    } else {
                      setPartnerPreferences({ ...partnerPreferences, casteNoBar: itemValue })
                    }
                  }
                  }
                  options={DropdownValues.CasteNoBarList}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={partnerData?.casteNoBar}
                />

                <CustomPicker
                  label="Do you wants kids ?"
                  selectedValue={
                    partnerPreferences.kids ||
                    partnerData?.kids
                  }
                  onValueChange={itemValue => {
                    setPartnerPreferences({ ...partnerPreferences, kids: itemValue })
                  }
                  }
                  options={DropdownValues.kidsList}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={partnerData?.kids}
                />


                {/* <CustomPicker
                        label="Do you want kids ?"
                        selectedValue={
                            partnerPreferences.kids[0] || // Get first item from array
                            partnerData?.kids?.[0] ||    // Fallback to first item from partnerData
                            ""                           // Default empty
                        }
                        onValueChange={itemValue => {
                            setPartnerPreferences({ 
                                ...partnerPreferences, 
                                kids: itemValue ? [itemValue] : [] // Store as array
                            })
                        }}
                        options={DropdownValues.kidsList}
                        error={undefined}
                        placeholder="-- Select --"
                        defaultSelectedValue={partnerData?.kids?.[0]}
                    /> */}
                    {/* {//changed all do you want to adopt kids} */}
                      {(partnerPreferences.kids === 'No' || partnerData?.kids === "No") ? (
                      <CustomPicker
                      label="Do you want to adopt kids ?"
                      selectedValue={
                        partnerPreferences.adoptKids ||
                        partnerData?.adoptKids
                      }
                      onValueChange={itemValue => {
                        setPartnerPreferences({ ...partnerPreferences, adoptKids: itemValue })
                      }
                      }
                      options={DropdownValues.AdoptkidsList}
                      error={undefined}
                      placeholder="-- Select --"
                      defaultSelectedValue={partnerData?.adoptKids}
                    />
                    ): null}

                        </>
                      </MyKeyboardAvoidingView>
                    </View>
                  </View>
                </>
    },
    {
      label: 'Career', content: <>
        <View style={{ flex: 1, backgroundColor: "#fff" }}>
          <View style={{ flex: 1 }}>
            <MyKeyboardAvoidingView style={{ flex: 1, paddingTop: hp("2"), }}>
              <>

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    toggleModal();
                    setinputType("Education")
                  }}
                >
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Education</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.education?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.education?.length > 0
                        ? partnerPreferences.education.length > 2
                          ? `${partnerPreferences.education.slice(0, 2).join(", ")} + ${partnerPreferences.education.length - 2
                          } More`
                          : partnerPreferences.education.join(", ")
                        : partnerData?.education && partnerData.education.length > 0
                          ? partnerData.education.length > 2
                            ? `${partnerData.education.slice(0, 2).join(", ")} + ${partnerData.education.length - 2
                            } More`
                            : partnerData.education.join(", ")
                          : "-- Select --"}
                    </Text>
                  </View>
                </TouchableOpacity>






                {selecteddegreesList.length == 0 ? null : <TouchableOpacity activeOpacity={0.8} onPress={() => {
                  toggleModal()
                  setinputType("degree")
                }}>
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Degree</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.degree?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.degree?.length > 0
                        ? partnerPreferences.degree.length > 2
                          ? `${partnerPreferences.degree.slice(0, 2).join(", ")} + ${partnerPreferences.degree.length - 2
                          } More`
                          : partnerPreferences.degree.join(", ")
                        : partnerData?.degree && partnerData.degree.length > 0
                          ? partnerData.degree.length > 2
                            ? `${partnerData.degree.slice(0, 2).join(", ")} + ${partnerData.degree.length - 2
                            } More`
                            : partnerData.degree.join(", ")
                          : "-- Select --"}
                    </Text>
                  </View>
                </TouchableOpacity>
                }
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    toggleModal();
                    setinputType("Employed In")
                  }}
                >
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Employed In</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.employedIn?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.employedIn?.length > 0
                        ? partnerPreferences.employedIn.length > 2
                          ? `${partnerPreferences.employedIn.slice(0, 2).join(", ")} + ${partnerPreferences.employedIn.length - 2
                          } More`
                          : partnerPreferences.employedIn.join(", ")
                        : partnerData?.employedIn && partnerData.employedIn.length > 0
                          ? partnerData.employedIn.length > 2
                            ? `${partnerData.employedIn.slice(0, 2).join(", ")} + ${partnerData.employedIn.length - 2
                            } More`
                            : partnerData.employedIn.join(", ")
                          : "-- Select --"}
                    </Text>
                  </View>
                </TouchableOpacity>


                {partnerPreferences?.employedIn[0] == "Not Working" ? <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    toggleModal();
                    setinputType("Not Working")
                  }}
                >
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Reason</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.notWorking?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.notWorking?.length > 0
                        ? partnerPreferences.notWorking.length > 2
                          ? `${partnerPreferences.notWorking.slice(0, 2).join(", ")} + ${partnerPreferences.employedIn.length - 2
                          } More`
                          : partnerPreferences.notWorking.join(", ")
                        : partnerData?.notWorking && partnerData.notWorking.length > 0
                          ? partnerData.notWorking.length > 2
                            ? `${partnerData.notWorking.slice(0, 2).join(", ")} + ${partnerData.notWorking.length - 2
                            } More`
                            : partnerData.notWorking.join(", ")
                          : "-- Select --"}
                    </Text>
                  </View>
                </TouchableOpacity>
                  : null}


                {partnerPreferences?.employedIn[0] == "Government/Public Sector" ? <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    toggleModal();
                    setinputType("Orgnization Type")
                  }}
                >
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Orgnization Type</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.orgnizationType?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.orgnizationType?.length > 0
                        ? partnerPreferences.orgnizationType.length > 2
                          ? `${partnerPreferences.orgnizationType.slice(0, 2).join(", ")} + ${partnerPreferences.employedIn.length - 2
                          } More`
                          : partnerPreferences.orgnizationType.join(", ")
                        : partnerData?.orgnizationType && partnerData.orgnizationType.length > 0
                          ? partnerData.orgnizationType.length > 2
                            ? `${partnerData.orgnizationType.slice(0, 2).join(", ")} + ${partnerData.orgnizationType.length - 2
                            } More`
                            : partnerData.orgnizationType.join(", ")
                          : "-- Select --"}
                    </Text>
                  </View>
                </TouchableOpacity>
                  : null}

                {partnerPreferences?.employedIn[0] == "Private Sector" ? <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    toggleModal();
                    setinputType("Private Sector")
                  }}
                >
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Enter your Orgnization</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.orgnizationName?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.orgnizationName?.length > 0
                        ? partnerPreferences.orgnizationName.length > 2
                          ? `${partnerPreferences.orgnizationName.slice(0, 2).join(", ")} + ${partnerPreferences.employedIn.length - 2
                          } More`
                          : partnerPreferences.orgnizationName.join(", ")
                        : partnerData?.orgnizationName && partnerData.orgnizationName.length > 0
                          ? partnerData.orgnizationName.length > 2
                            ? `${partnerData.orgnizationName.slice(0, 2).join(", ")} + ${partnerData.orgnizationName.length - 2
                            } More`
                            : partnerData.orgnizationName.join(", ")
                          : "-- Select --"}
                    </Text>
                  </View>
                </TouchableOpacity>
                  : null}

                {partnerPreferences?.orgnizationType.includes("Central Govt") || partnerPreferences?.orgnizationType.includes("State Govt") ? <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    toggleModal();
                    setinputType("Department Name")
                  }}
                >
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Department Name</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.departmentName?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.departmentName?.length > 0
                        ? partnerPreferences.departmentName.length > 2
                          ? `${partnerPreferences.departmentName.slice(0, 2).join(", ")} + ${partnerPreferences.departmentName.length - 2
                          } More`
                          : partnerPreferences.departmentName.join(", ")
                        : partnerData?.departmentName && partnerData.departmentName.length > 0
                          ? partnerData.departmentName.length > 2
                            ? `${partnerData.departmentName.slice(0, 2).join(", ")} + ${partnerData.departmentName.length - 2
                            } More`
                            : partnerData.departmentName.join(", ")
                          : "-- Select --"}
                    </Text>
                  </View>
                </TouchableOpacity> : null}

                {partnerPreferences?.employedIn[0] == "Not Working" ? null : 
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    toggleModal();
                    setinputType("Occupation")
                  }}
                >
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Occupation</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.occupation?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.occupation?.length > 0
                        ? partnerPreferences.occupation.length > 2
                          ? `${partnerPreferences.occupation.slice(0, 2).join(", ")} + ${partnerPreferences.occupation.length - 2
                          } More`
                          : partnerPreferences.occupation.join(", ")
                        : partnerData?.occupation && partnerData.occupation.length > 0
                          ? partnerData.occupation.length > 2
                            ? `${partnerData.occupation.slice(0, 2).join(", ")} + ${partnerData.occupation.length - 2
                            } More`
                            : partnerData.occupation.join(", ")
                          : "-- Select --"}
                    </Text>
                  </View>
                </TouchableOpacity>
               }

                <View style={{ flexDirection: 'row' }}>
                  <CustomPicker
                    customPickerContainer={{
                      width: wp('48'),
                    }}
                    label="Min Income"
                    selectedValue={
                      partnerPreferences.incomeMin || `${partnerData?.incomeMin}`
                    }
                    onValueChange={(itemValue) => {
                      console.log(itemValue, "---", partnerPreferences.incomeMax, "===values");
                      const minIncome = extractNumericValue(itemValue);
                      const maxIncome = extractNumericValue(partnerPreferences.incomeMax);
                      if (maxIncome && minIncome > maxIncome) {
                        Alert.alert("Minimum income cannot exceed maximum income.");
                        return;
                      }
                      setPartnerPreferences((prevState) => ({
                        ...prevState,
                        incomeMin: itemValue,
                      }));
                    }}
                    options={DropdownValues.incomeRanges1.map((val) => val.min)}
                    error={'' || undefined}
                    placeholder="-- Select --"
                    defaultSelectedValue={`${partnerData?.incomeMin}`}
                  />

                  <CustomPicker
                    customPickerContainer={{
                      width: wp('48'),
                    }}
                    label="Max Income"
                    selectedValue={
                      partnerPreferences.incomeMax || `${partnerData?.incomeMax}`
                    }
                    onValueChange={(itemValue) => {
                      const minIncome = extractNumericValue(partnerPreferences.incomeMin);
                      const maxIncome = extractNumericValue(itemValue);
                      if (maxIncome < minIncome) {
                        Alert.alert("Maximum income cannot be less than minimum income.");
                        return;
                      }
                      setPartnerPreferences((prevState) => ({
                        ...prevState,
                        incomeMax: itemValue,
                      }));
                    }}
                    options={DropdownValues.incomeRanges1.map((val) => val.max)}
                    error={'' || undefined}
                    placeholder="-- Select --"
                    defaultSelectedValue={`${partnerData?.incomeMax}`}
                  />
                </View>
                {partnerData?.country?.length > 0 &&
                  <TouchableOpacity style={{ top: hp("-1") }} onPress={async () => {
                    toggleModal()
                    setinputType("Preferred City")
                  }}>
                    <View style={globalStyles.containerInput}>
                      <Text style={globalStyles.titleInput}>Preferred City</Text>
                      <Text
                        style={[
                          globalStyles.inputValue,
                          preferredCityInputValue?.length > 0 ? null : { color: "#000" },
                        ]}
                      >
                        {preferredCityInputValue?.length > 0 ? (
                          preferredCityInputValue.length > 2 ? (
                            `${preferredCityInputValue.slice(0, 2).join(", ")}${preferredCityInputValue.length > 2 ? ` + ${preferredCityInputValue.length - 2} More` : ""}`
                          ) : (
                            preferredCityInputValue.join(", ")
                          )
                        ) : (
                          partnerData?.preferredCity && partnerData.preferredCity.length > 0
                            ? `${partnerData.preferredCity.slice(0, 2).join(", ")}${partnerData.preferredCity.length > 2 ? ` + ${partnerData.preferredCity.length - 2} More` : ""}`
                            : "-- Select --"
                        )}
                      </Text>

                    </View>
                  </TouchableOpacity>
                }



                {partnerData?.country?.length > 0 && <TouchableOpacity style={{ top: hp("-1") }} onPress={async () => {
                  toggleModal()
                  setinputType("Transfer Location")
                }}>
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Possible Transfer Location</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        transferLocationCityValue?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {transferLocationCityValue?.length > 0 ? (
                        transferLocationCityValue.length > 2 ? (
                          `${transferLocationCityValue.slice(0, 2).join(" ")}${transferLocationCityValue.length > 2 ? ` + ${transferLocationCityValue.length - 2} More` : ""}`
                        ) : (
                          transferLocationCityValue.join(", ")
                        )
                      ) : (
                        partnerData?.transferLocation && Array.isArray(partnerData.transferLocation) && partnerData.transferLocation.length > 0
                          ? `${partnerData.transferLocation.slice(0, 2).join(", ")}${partnerData.transferLocation.length > 2 ? ` + ${partnerData.transferLocation.length - 2} More` : ""}`
                          : "-- Select --"
                      )}

                      {/* {transferLocationCityValue?.length > 0 ? (
                          transferLocationCityValue.length > 2 ? (
                            `${transferLocationCityValue.slice(0, 2).join(", ")}${transferLocationCityValue.length > 2 ? ` + ${transferLocationCityValue.length - 2} More` : ""}`
                          ) : (
                            transferLocationCityValue.join(", ")
                          )
                        ) : (
                          partnerData?.transferLocation && partnerData.transferLocation.length > 0
                            ? `${partnerData.transferLocation.slice(0, 2).join(", ")}${partnerData.transferLocation.length > 2 ? ` + ${partnerData.transferLocation.length - 2} More` : ""}`
                            : "-- Select --"
                        )} */}
                    </Text>
                  </View>
                </TouchableOpacity>}





                {/* <CustomPicker
                  label="Interested Settling In Abroad"
                  selectedValue={partnerPreferences.isInterestedInSettlingAbroad || partnerData?.isInterestedInSettlingAbroad}
                  onValueChange={itemValue =>
                    setPartnerPreferences({ ...partnerPreferences, isInterestedInSettlingAbroad: itemValue })
                  }
                  options={DropdownValues.settleInAbroad}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={`${partnerData?.isInterestedInSettlingAbroad}`}
                /> */}

                <TouchableOpacity
  activeOpacity={0.8}
  onPress={() => {
    toggleModal();
    setinputType("Interested Settling In Abroad")
  }}
>
  <View style={globalStyles.containerInput}>
    <Text style={globalStyles.titleInput}>Interested Settling In Abroad</Text>
    <Text
      style={[
        globalStyles.inputValue,
        partnerPreferences?.isInterestedInSettlingAbroad?.length > 0 ? null : { color: "#000" },
      ]}
    >
      {partnerPreferences?.isInterestedInSettlingAbroad?.length > 0
        ? partnerPreferences.isInterestedInSettlingAbroad.length > 2
          ? `${partnerPreferences.isInterestedInSettlingAbroad.slice(0, 2).join(", ")} + ${partnerPreferences.isInterestedInSettlingAbroad.length - 2} More`
          : partnerPreferences.isInterestedInSettlingAbroad.join(", ")
        : partnerData?.isInterestedInSettlingAbroad && partnerData.isInterestedInSettlingAbroad.length > 0
          ? partnerData.isInterestedInSettlingAbroad.length > 2
            ? `${partnerData.isInterestedInSettlingAbroad.slice(0, 2).join(", ")} + ${partnerData.isInterestedInSettlingAbroad.length - 2} More`
            : partnerData.isInterestedInSettlingAbroad.join(", ")
          : "-- Select --"}
    </Text>
  </View>
</TouchableOpacity>
              </>
            </MyKeyboardAvoidingView>
          </View>
        </View>
      </>
    },
    {
      label: 'Lifestyle', content: <>
        <View style={{ flex: 1, backgroundColor: "#fff" }}>
          <View style={{ flex: 1 }}>
            <MyKeyboardAvoidingView style={{ flex: 1, paddingTop: hp("2"), }}>
              <>
                {/* <CustomPicker
                  label="Hobbies & Activities"
                  selectedValue={partnerPreferences.hobbies || partnerData?.hobbies}
                  onValueChange={itemValue =>
                    setPartnerPreferences({ ...partnerPreferences, hobbies: itemValue })
                  }
                  options={DropdownValues.hobbiesList}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={partnerData?.diet}
                /> */}

                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                  toggleModal()
                  setinputType("Hobbies")
                }}>
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Hobbies & Activities</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.hobbies?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.hobbies?.length > 0
                        ? partnerPreferences.hobbies.length > 2
                          ? `${partnerPreferences.hobbies.slice(0, 2).join(", ")} + ${partnerPreferences.hobbies.length - 2
                          } More`
                          : partnerPreferences.hobbies.join(", ")
                        : partnerData?.hobbies && partnerData.hobbies.length > 0
                          ? partnerData.hobbies.length > 2
                            ? `${partnerData.hobbies.slice(0, 2).join(", ")} + ${partnerData.hobbies.length - 2
                            } More`
                            : partnerData.hobbies.join(", ")
                          : "-- Select --"}
                    </Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                  toggleModal()
                  setinputType("Smoke")
                }}>
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Smoke</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.smoke?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.smoke?.length > 0
                        ? partnerPreferences.smoke.length > 2
                          ? `${partnerPreferences.smoke.slice(0, 2).join(", ")} + ${partnerPreferences.smoke.length - 2
                          } More`
                          : partnerPreferences.smoke.join(", ")
                        : partnerData?.smoke && partnerData.smoke.length > 0
                          ? partnerData.smoke.length > 2
                            ? `${partnerData.smoke.slice(0, 2).join(", ")} + ${partnerData.smoke.length - 2
                            } More`
                            : partnerData.smoke.join(", ")
                          : "-- Select --"}
                    </Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                  toggleModal()
                  setinputType("Drink")
                }}>
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Drink</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.drink?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.drink?.length > 0
                        ? partnerPreferences.drink.length > 2
                          ? `${partnerPreferences.drink.slice(0, 2).join(", ")} + ${partnerPreferences.drink.length - 2
                          } More`
                          : partnerPreferences.drink.join(", ")
                        : partnerData?.drink && partnerData.drink.length > 0
                          ? partnerData.drink.length > 2
                            ? `${partnerData.drink.slice(0, 2).join(", ")} + ${partnerData.drink.length - 2
                            } More`
                            : partnerData.drink.join(", ")
                          : "-- Select --"}
                    </Text>
                  </View>
                </TouchableOpacity>
                {/* <CustomPicker
                  label="Diet"
                  selectedValue={partnerPreferences.diet || partnerData?.diet}
                  onValueChange={itemValue =>
                    setPartnerPreferences({ ...partnerPreferences, diet: itemValue })
                  }
                  options={DropdownValues.diet}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={partnerData?.diet}
                /> */}


                <TouchableOpacity
  activeOpacity={0.8}
  onPress={() => {
    toggleModal();
    setinputType("Diet")
  }}
>
  <View style={globalStyles.containerInput}>
    <Text style={globalStyles.titleInput}>Diet</Text>
    <Text
      style={[
        globalStyles.inputValue,
        partnerPreferences?.diet?.length > 0 ? null : { color: "#000" },
      ]}
    >
      {partnerPreferences?.diet?.length > 0
        ? partnerPreferences.diet.length > 2
          ? `${partnerPreferences.diet.slice(0, 2).join(", ")} + ${partnerPreferences.diet.length - 2} More`
          : partnerPreferences.diet.join(", ")
        : partnerData?.diet && partnerData.diet.length > 0
          ? partnerData.diet.length > 2
            ? `${partnerData.diet.slice(0, 2).join(", ")} + ${partnerData.diet.length - 2} More`
            : partnerData.diet.join(", ")
          : "-- Select --"}
    </Text>
  </View>
</TouchableOpacity>
                <CustomPicker
                  label="Health Issues"
                  selectedValue={
                    partnerPreferences.healthIssues || partnerData?.healthIssues
                  }
                  onValueChange={itemValue =>
                    setPartnerPreferences({ ...partnerPreferences, healthIssues: itemValue })

                  }
                  options={DropdownValues.healthIssues}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={`${partnerData?.healthIssues}`}
                />
                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                  toggleModal()
                  setinputType("Dressing Sense")
                }}>
                  <View style={globalStyles.containerInput}>
                    <Text style={globalStyles.titleInput}>Dressing Sense</Text>
                    <Text
                      style={[
                        globalStyles.inputValue,
                        partnerPreferences?.dressingSense?.length > 0 ? null : { color: "#000" },
                      ]}
                    >
                      {partnerPreferences?.dressingSense?.length > 0
                        ? partnerPreferences.dressingSense.length > 2
                          ? `${partnerPreferences.dressingSense.slice(0, 2).join(", ")} + ${partnerPreferences.dressingSense.length - 2
                          } More`
                          : partnerPreferences.dressingSense.join(", ")
                        : partnerData?.dressingSense && partnerData.dressingSense.length > 0
                          ? partnerData.dressingSense.length > 2
                            ? `${partnerData.dressingSense.slice(0, 2).join(", ")} + ${partnerData.dressingSense.length - 2
                            } More`
                            : partnerData.dressingSense.join(", ")
                          : "-- Select --"}
                    </Text>
                  </View>
                </TouchableOpacity>
                {/* <CustomPicker
                  label="Body Type"
                  selectedValue={partnerPreferences.bodyType || partnerData?.bodyType}
                  onValueChange={itemValue =>
                    setPartnerPreferences({ ...partnerPreferences, bodyType: itemValue })
                  }
                  options={DropdownValues.bodyType}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={partnerData?.bodyType}
                /> */}

                  <TouchableOpacity
  activeOpacity={0.8}
  onPress={() => {
    toggleModal();
    setinputType("Body Type")
  }}
>
  <View style={globalStyles.containerInput}>
    <Text style={globalStyles.titleInput}>Body Type</Text>
    <Text
      style={[
        globalStyles.inputValue,
        partnerPreferences?.bodyType?.length > 0 ? null : { color: "#000" },
      ]}
    >
      {partnerPreferences?.bodyType?.length > 0
        ? partnerPreferences.bodyType.length > 2
          ? `${partnerPreferences.bodyType.slice(0, 2).join(", ")} + ${partnerPreferences.bodyType.length - 2} More`
          : partnerPreferences.bodyType.join(", ")
        : partnerData?.bodyType && partnerData.bodyType.length > 0
          ? partnerData.bodyType.length > 2
            ? `${partnerData.bodyType.slice(0, 2).join(", ")} + ${partnerData.bodyType.length - 2} More`
            : partnerData.bodyType.join(", ")
          : "-- Select --"}
    </Text>
  </View>
</TouchableOpacity>

                {/* <CustomPicker
                  label="Face Cut"
                  selectedValue={partnerPreferences.faceCut || partnerData?.faceCut}
                  onValueChange={itemValue =>
                    setPartnerPreferences({ ...partnerPreferences, faceCut: itemValue })
                  }
                  options={DropdownValues.faceCut}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={partnerData?.faceCut}
                /> */}


                <TouchableOpacity
  activeOpacity={0.8}
  onPress={() => {
    toggleModal();
    setinputType("Face Cut")
  }}
>
  <View style={globalStyles.containerInput}>
    <Text style={globalStyles.titleInput}>Face Cut</Text>
    <Text
      style={[
        globalStyles.inputValue,
        partnerPreferences?.faceCut?.length > 0 ? null : { color: "#000" },
      ]}
    >
      {partnerPreferences?.faceCut?.length > 0
        ? partnerPreferences.faceCut.length > 2
          ? `${partnerPreferences.faceCut.slice(0, 2).join(", ")} + ${partnerPreferences.faceCut.length - 2} More`
          : partnerPreferences.faceCut.join(", ")
        : partnerData?.faceCut && partnerData.faceCut.length > 0
          ? partnerData.faceCut.length > 2
            ? `${partnerData.faceCut.slice(0, 2).join(", ")} + ${partnerData.faceCut.length - 2} More`
            : partnerData.faceCut.join(", ")
          : "-- Select --"}
    </Text>
  </View>
</TouchableOpacity>

                {/* <CustomPicker
                  label="Expected Period of Marriage"
                  selectedValue={partnerPreferences.periodofMarriage || partnerData?.periodofMarriage}
                  onValueChange={itemValue =>
                    setPartnerPreferences({ ...partnerPreferences, periodofMarriage: itemValue })
                  }
                  options={DropdownValues.expectedPeriodMarriage}
                  error={undefined}
                  placeholder="-- Select --"
                  defaultSelectedValue={partnerData?.faceCut}
                /> */}


                  <TouchableOpacity
  activeOpacity={0.8}
  onPress={() => {
    toggleModal();
    setinputType("Expected Period of Marriage")
  }}
>
  <View style={globalStyles.containerInput}>
    <Text style={globalStyles.titleInput}>Expected Period of Marriage</Text>
    <Text
      style={[
        globalStyles.inputValue,
        partnerPreferences?.periodofMarriage?.length > 0 ? null : { color: "#000" },
      ]}
    >
      {partnerPreferences?.periodofMarriage?.length > 0
        ? partnerPreferences.periodofMarriage.length > 2
          ? `${partnerPreferences.periodofMarriage.slice(0, 2).join(", ")} + ${partnerPreferences.periodofMarriage.length - 2} More`
          : partnerPreferences.periodofMarriage.join(", ")
        : partnerData?.periodofMarriage && partnerData.periodofMarriage.length > 0
          ? partnerData.periodofMarriage.length > 2
            ? `${partnerData.periodofMarriage.slice(0, 2).join(", ")} + ${partnerData.periodofMarriage.length - 2} More`
            : partnerData.periodofMarriage.join(", ")
          : "-- Select --"}
    </Text>
  </View>
</TouchableOpacity>

              </>
            </MyKeyboardAvoidingView>
          </View>
        </View>
      </>
    },
  ];


  const [isModalVisible1, setModalVisible1] = useState(false);
  const [ListViewProfile, setListViewProfile] = useState<any>()

  const Zommimages = ListViewProfile;

  const { theme, currentThemeApplied } = useThemeContext();


  return (

    <>
      <CustomModal onBackButtonPress={() => {
        setModalVisible1(false)
      }}
        modalContainer={{ paddingTop: 0, margin: 0 }}
        modalStyle={{
          padding: 0,
          height: hp('100%'),
          width: wp('100%')
        }}
        cancelokCheck={true}
        isVisible={isModalVisible1}
        onCancelPress={() => { setModalVisible1(false) }}


      >
        <View style={{ flex: 1 }}>

          <ImageViewer
            renderIndicator={(currentIndex, total) => (
              <View style={{
                position: 'absolute',
                top: 20,
                right: 20,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                borderRadius: 10,
                paddingHorizontal: 10,
                paddingVertical: 5,
              }}>
                <Text style={{ color: '#fff', fontSize: 16 }}>
                  {`${currentIndex} / ${total}`}
                </Text>
              </View>
            )} imageUrls={Zommimages} />
          <TouchableOpacity
            style={{
              position: 'absolute',
              top: 20,
              left: 20,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              padding: 10,
              borderRadius: 25,
            }}
            onPress={() => {
              setModalVisible1(!isModalVisible1)
            }}
          >
            <MyIcon name={"chevron-back-outline"} size={25} color="#fff" />
          </TouchableOpacity>
        </View>
      </CustomModal>

      <BackgroundComponent
        GoBacktitle="Partner Preferences"
        headerShow={false}
        contentStyles={styles.customContent}
        onPressBack={() => {
          navigation.navigate('PartnerPreferenceView');
        }}>
        <CustomModal
          isVisible={isModalVisible}
          toggleModal={toggleModal}
          onCancelPress={handleCancel}
          onOkPress={handleOk}
        >
          {renderMultipleSelectCheckbox()}
        </CustomModal>
        <CustomModal cancelokCheck={true} modalStyle={{
          height: hp('100%'),
          width: wp('100%'),
          padding: 0,
        }}
          isVisible={isModalVisibleProfile}
          toggleModal={toggleModalProfile}
          onCancelPress={handleCancelProfile}
        >
          <View>
            <ImageBackground
              source={{
                uri: userInformation?.profilePhoto == null ? Profile_URL : `${userInformation?.profilePhoto}`,
              }}
              style={{
                height: hp('100'),
                width: wp("100")
              }}>
              <GoBackHeaderComponent iconStyle={{ paddingTop: hp("1") }}
                GoBacktitle={""}
                IconName={""}
                onPressBack={() => {
                  setModalVisibleProfile(false)
                }}
              />
            </ImageBackground>
          </View>
        </CustomModal>
        {isLoading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <LoadingSpinner />
          </View>
        ) : (
          <Container style={{ marginHorizontal: wp("0"), flex: 1 }}>
            <View style={{ marginTop: hp('3') }}>
              <TouchableOpacity activeOpacity={0.8}
                onPress={() => {
                  if (userInformation?.profilePhoto == null) {
                    setModalVisible1(false)
                  } else {
                    const formattedData = [userInformation?.profilePhoto]?.map((url: any) => {
                      return {
                        url: `${url}`,
                        width: wp("100"),
                        height: hp("50"),
                      };
                    });
                    setListViewProfile(formattedData);
                    setModalVisible1(true)
                  }

                }}
                style={{ alignItems: 'center' }}>
                <Image
                  style={{
                    width: wp('30'),
                    height: hp('15'),
                    borderRadius: wp('20'),
                  }}
                  source={
                    userInformation?.profilePhoto
                      ? {
                        uri: `${userInformation?.profilePhoto}`,
                      }
                      : userInformation?.gender == "Male" ? ImageUtils.Img.DEFAUT_PROFILE_BOY : ImageUtils.Img.DEFAUT_PROFILE_WOMAN
                  }
                />
              </TouchableOpacity>
              <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: hp("1"), marginLeft: wp("3") }}>
                <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.titleStyle} text={"Partner Preferences"} />
              </View>
            </View>
            <>
              <AnimatedTabs
                tabs={tabs}
                activeTabIndex={activeTabIndex}
                onTabChange={setActiveTabIndex}
              />
              <View style={{ flex: 0.3, backgroundColor: "#fff" }}>
                <View style={{ marginBottom: hp(4), marginHorizontal: wp("5") }}>
                  <CustomButton
                    colors={['#E08C3F', '#D82F8A']}
                    onPress={handleSubmit}
                    title={
                      partner_Preference_Add.isPending ? (
                        <ActivityIndicator size="large" color="#fff" />
                      ) : (
                        'Save'
                      )
                    }
                    disabled={partner_Preference_Add.isPending}
                  />
                </View>
              </View>
            </>
          </Container>
        )}
      </BackgroundComponent>
    </>

  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('0%'),
    flex: 1,
  },
  tabContainer: {
    borderRadius: 10,
  },
  customPickerContainer: {
    marginBottom: hp("1"),
    marginTop: hp("0"),
    borderRadius: wp('2'),
    paddingVertical: hp('1'),
    paddingHorizontal: wp("0")
  },
  customPickerLabel: {
    fontSize: 18,
    color: '#000',
  },
  customPicker: {
    borderBottomWidth: 1,
    borderBottomColor: '#999',
    height: 50,
    width: '100%',
  },
  customPickerText: {
    color: '#999',
  },
  customPickerError: {
    color: 'red',
    fontSize: hp('2%'),
    marginVertical: hp('0.4%'),
    left: wp('1'),
  },

  errorText: {
    color: 'red',
    fontSize: hp('2%'), // Adjust the font size as needed
    marginVertical: hp('0.4%'), // Adjust the margin bottom as needed
    left: wp('1'),
  },
  inputlabelStyle: {
    fontSize: 18,
    marginBottom: hp('2'),
    color: '#000',
  },
  containerInput: {
    borderBottomWidth: 0.8,
    borderBottomColor: "#808080",
    paddingBottom: hp("3%"),
    marginBottom: hp("2%"),
    marginTop: hp("2")
  },
  titleInput: {
    fontSize: wp("4.5%"),
    color: "#000",
    fontWeight: "400",
  },
  inputValue: {
    top: hp("1.5%"),
    fontSize: wp("4%"),
    color: "#000",
  },
  titleStyle: {
    fontSize: hp('3%'),
    fontWeight: '500',
    paddingBottom: hp('4%'),
  },
  tabBar: {
    backgroundColor: '#e64272',
    marginBottom: hp("2")
  },
  indicator: {
    backgroundColor: '#ffeb3b',
  },
  Tablabel: {
    fontSize: wp('4%'),
    fontWeight: '400',
    textTransform: 'none',
  },

  tabLabel: {
    fontSize: responsiveFontSize(2),
    textTransform: 'none',
  },
  tabStyle: {
    paddingHorizontal: wp('2%'),
  },
});

export default PartnerPreference;

