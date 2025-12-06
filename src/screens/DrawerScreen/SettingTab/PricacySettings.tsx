import React, { useCallback, useEffect, useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  BackHandler,
  ActivityIndicator,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomButton from '../../../components/CustomButton';
import { usePrivacyActions } from '../../../request/privacysettings';
import Toast from 'react-native-toast-message';
import { useUserDataFetch } from '../../../request/useRegister';
import { useQueryClient } from '@tanstack/react-query';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import BaseText from '../../../components/BaseText';
import LoadingSpinner from '../../../components/LoadingSpinner';
import { useThemeContext } from '../../../context/ThemeContext';
import { View } from 'native-base';

interface PricacySettingsProps {
  navigation: any;
}

const PricacySettings: React.FC<PricacySettingsProps> = ({ navigation }) => {
  const isFocused = useIsFocused();

  const { hidePhoneNumber, albumPrivacy, profileVisibility } =
    usePrivacyActions();
  const { data: userInformation, isLoading, refetch } = useUserDataFetch();
  const queryClient = useQueryClient();

  const [isLoading1, setIsLoading1] = useState(false);
  const [isLoading2, setIsLoading2] = useState(false);
  const [isLoading3, setIsLoading3] = useState(false);
  const [isLoading4, setIsLoading4] = useState(false);
  const [isLoading5, setIsLoading5] = useState(false);
  const [isLoading6, setIsLoading6] = useState(false);
  const [isLoading7, setIsLoading7] = useState(false);
  const [isLoading8, setIsLoading8] = useState(false);
  const [isLoading9, setIsLoading9] = useState(false);
  const PricacyPhoneNumber = (val: number) => {
    hidePhoneNumber.mutate(
      {
        hideStage: val,
      },
      {
        onSuccess: data => {
          console.log(data, "datadata");
          const jsonObject = JSON.parse(data);
          Toast.show({
            type: 'success',
            text1: `${jsonObject.message}`,
          });
          setIsLoading1(false);
          setIsLoading2(false);
          setIsLoading3(false);
          queryClient.invalidateQueries({ queryKey: ['userdata'] });
        },
        onError: () => {
          setIsLoading1(false);
          setIsLoading2(false);
          setIsLoading3(false);
        },
      },
    );
  };

  const Pricacyalbum = (val: number) => {
    console.log('val ====>>>>>', val);
    
    albumPrivacy.mutate(
      {
        hideStage: val,
      },
      {
        onSuccess: data => {

          console.log('data in album privacy =====>>', data);
          
          const jsonObject = JSON.parse(data);
          console.log("jsonObject in album privacy =====>>", jsonObject);
          
          Toast.show({
            type: 'success',
            text1: `${jsonObject.message}`,
          });
          queryClient.invalidateQueries({ queryKey: ['photoHideList'] });
          queryClient.invalidateQueries({ queryKey: ['userdata'] });
          setIsLoading4(false);
          setIsLoading5(false);
          setIsLoading6(false);
        },
        onError: (error) => {
          console.log("Error in album privacy mutation", error);
          
          setIsLoading4(false);
          setIsLoading5(false);
          setIsLoading6(false);
        },
      },
    );
  };


  

  const ProfileVisibility = (val: number) => {
    try {
      profileVisibility.mutateAsync({ hideStage: val }).then(val => {
        const jsonObject = JSON.parse(val);
        Toast.show({
          type: 'success',
          text1: `${jsonObject.message}`,
        });
        queryClient.invalidateQueries({ queryKey: ['userdata'] });
        setIsLoading7(false);
        setIsLoading8(false);
        setIsLoading9(false);
      });
    } catch (error) {
      setIsLoading7(false);
      setIsLoading8(false);
      setIsLoading9(false);
    }
  };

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




  useEffect(() => {
    if (userInformation?.profilePhoto == null) {
      albumPrivacy.mutate(
        {
          hideStage: 1,
        },
        {
          onSuccess: data => {

          },
          onError: () => {

          },
        },
      );

    }
  }, [isFocused])

  

  return (
    <BackgroundComponent
      GoBacktitle="Privacy Settings"
      headerShow={false}
      contentStyles={styles.customContent}
      onPressBack={() => {
        navigation.navigate('SettingsScreen');
      }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Container>
          <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.titleStyle} text='These settings help you control and manage your privacy' />
          <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={[
            styles.titleStyle,
            { textAlign: 'left', fontSize: hp('2.5%') },
          ]} text=' Mobile Number' />

          <CustomButton
            colors={
              userInformation?.hidePhoneNumber == 1
                ? ['#E08C3F', '#D82F8A']
                : ['#fff', '#fff']
            }
            onPress={() => {
              PricacyPhoneNumber(1);
              setIsLoading1(true);
            }}
            buttonTextStyle={{
              color: userInformation?.hidePhoneNumber == 1 ? '#fff' : '#000',
              fontSize: hp('2%'),
            }}
            title={
              isLoading1 ? (
                <ActivityIndicator size="large" color="#000" />
              ) : (
                'Visible to All'
              )
            }
            disabled={isLoading1}
            gradient={{
              width: wp('70%'),
              height: hp('6%'),
              marginTop: hp('0%'),
              marginVertical: hp('3'),
              borderWidth: 1,
              borderColor: isLoading1 ? 'red' : '#000',
            }}
          />
          <CustomButton
            colors={
              userInformation?.hidePhoneNumber == 2
                ? ['#E08C3F', '#D82F8A']
                : ['#fff', '#fff']
            }
            onPress={() => {
              PricacyPhoneNumber(2);
              setIsLoading2(true);
            }}
            buttonTextStyle={{
              color: userInformation?.hidePhoneNumber == 2 ? '#fff' : '#000',
              fontSize: hp('2%'),
            }}
            title={
              isLoading2 ? (
                <ActivityIndicator size="large" color="#000" />
              ) : (
                'Only to interest Sent/Accepted'
              )
            }
            disabled={isLoading2}
            gradient={{
              width: wp('70%'),
              height: hp('6%'),
              marginTop: hp('0%'),
              marginVertical: hp('3'),
              borderWidth: isLoading2 ? 0 : 1,
              borderColor: isLoading2 ? 'red' : '#000',
            }}
          />
          <CustomButton
            colors={
              userInformation?.hidePhoneNumber == 3
                ? ['#E08C3F', '#D82F8A']
                : ['#fff', '#fff']
            }
            onPress={() => {
              PricacyPhoneNumber(3);
              setIsLoading3(true);
            }}
            buttonTextStyle={{
              color: userInformation?.hidePhoneNumber == 3 ? '#fff' : '#000',
              fontSize: hp('2%'),
            }}
            title={
              isLoading3 ? (
                <ActivityIndicator size="large" color="#000" />
              ) : (
                'Don’t show to anyone'
              )
            }
            disabled={isLoading3}
            gradient={{
              width: wp('70%'),
              height: hp('6%'),
              marginTop: hp('0%'),
              marginVertical: hp('3'),
              borderWidth: isLoading3 ? 0 : 1,
              borderColor: isLoading3 ? 'red' : '#000',
            }}
          />

          <BaseText
           color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={[
            styles.titleStyle,
            { textAlign: 'left', fontSize: hp('2.5%') },
          ]} text='Album Privacy'
          />


          <View>
            <CustomButton
              colors={
                userInformation?.albumPrivacy == 1
                  ? ['#E08C3F', '#D82F8A']
                  : ['#fff', '#fff']
              }
              onPress={() => {
                Pricacyalbum(1);
                setIsLoading4(true);
              }}
              buttonTextStyle={{
                color: userInformation?.albumPrivacy == 1 ? '#fff' : '#000',
                fontSize: hp('2%'),
              }}
              title={
                isLoading4 ? (
                  <ActivityIndicator size="large" color="#000" />
                ) : (
                  'Visible to All'
                )
              }
              disabled={isLoading4}
              gradient={{
                width: wp('70%'),
                height: hp('6%'),
                marginTop: hp('0%'),
                marginVertical: hp('3'),
                borderWidth: 1,
                borderColor: isLoading1 ? 'red' : '#000',
                // borderRadius: 33,
              }}
            />
            <CustomButton
              colors={
                userInformation?.albumPrivacy == 2
                  ? ['#E08C3F', '#D82F8A']
                  : ['#fff', '#fff']
              }
              onPress={() => {
                Pricacyalbum(2);
                setIsLoading5(true);
              }}
              buttonTextStyle={{
                color: userInformation?.albumPrivacy == 2 ? '#fff' : '#000',
                fontSize: hp('2%'),
              }}
              title={
                isLoading5 ? (
                  <ActivityIndicator size="large" color="#000" />
                ) : (
                  'Only to Paid Matches'
                )
              }
              disabled={isLoading5}
              gradient={{
                width: wp('70%'),
                height: hp('6%'),
                marginTop: hp('0%'),
                marginVertical: hp('3'),
                borderWidth: isLoading5 ? 0 : 1,
                borderColor: isLoading5 ? 'red' : '#000',
              }}
            />
            <CustomButton
              colors={
                userInformation?.albumPrivacy == 3
                  ? ['#E08C3F', '#D82F8A']
                  : ['#fff', '#fff']
              }
              onPress={() => {
                Pricacyalbum(3);
                setIsLoading6(true);
              }}
              buttonTextStyle={{
                color: userInformation?.albumPrivacy == 3 ? '#fff' : '#000',
                fontSize: hp('2%'),
              }}
              title={
                isLoading6 ? (
                  <ActivityIndicator size="large" color="#000" />
                ) : (
                  'Only to Interest Sent/Accepted'
                )
              }
              disabled={isLoading6}
              gradient={{
                width: wp('70%'),
                height: hp('6%'),
                marginTop: hp('0%'),
                marginVertical: hp('3'),
                borderWidth: isLoading6 ? 0 : 1,
                borderColor: isLoading6 ? 'red' : '#000',
              }}
            />
          </View>

          <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={[
            styles.titleStyle,
            { textAlign: 'left', fontSize: hp('2.5%') },
          ]} text='Profile Visibility' />

          <CustomButton
            colors={
              userInformation?.profileVisibility == 1
                ? ['#E08C3F', '#D82F8A']
                : ['#fff', '#fff']
            }
            onPress={() => {
              ProfileVisibility(1);
              setIsLoading7(true);
            }}
            buttonTextStyle={{
              color: userInformation?.profileVisibility == 1 ? '#fff' : '#000',
              fontSize: hp('2%'),
            }}
            title={
              isLoading7 ? (
                <ActivityIndicator size="large" color="#000" />
              ) : (
                'Show to All (Recommended)'
              )
            }
            disabled={isLoading7}
            gradient={{
              width: wp('70%'),
              height: hp('6%'),
              marginTop: hp('0%'),
              marginVertical: hp('3'),
              borderWidth: isLoading7 ? 0 : 1,
              borderColor: isLoading7 ? 'red' : '#000',
            }}
          />
          <CustomButton
            colors={
              userInformation?.profileVisibility == 2
                ? ['#E08C3F', '#D82F8A']
                : ['#fff', '#fff']
            }
            onPress={() => {
              ProfileVisibility(2);
              setIsLoading8(true);
            }}
            buttonTextStyle={{
              color: userInformation?.profileVisibility == 2 ? '#fff' : '#000',
              fontSize: hp('2%'),
            }}
            title={
              isLoading8 ? (
                <ActivityIndicator size="large" color="#000" />
              ) : (
                'Only to Matches That Fit My Criteria'
              )
            }
            disabled={isLoading8}
            gradient={{
              width: wp('80%'),
              height: hp('6%'),
              marginTop: hp('0%'),
              marginVertical: hp('3'),
              borderWidth: isLoading8 ? 0 : 1,
              borderColor: isLoading8 ? 'red' : '#000',
            }}
          />
          <CustomButton
            colors={
              userInformation?.profileVisibility == 3
                ? ['#E08C3F', '#D82F8A']
                : ['#fff', '#fff']
            }
            onPress={() => {
              ProfileVisibility(3);
              setIsLoading9(true);
            }}
            buttonTextStyle={{
              color: userInformation?.profileVisibility == 3 ? '#fff' : '#000',
              fontSize: hp('2%'),
            }}
            title={
              isLoading9 ? (
                <ActivityIndicator size="large" color="#000" />
              ) : (
                'Hide Fom All'
              )
            }
            disabled={isLoading9}
            gradient={{
              width: wp('70%'),
              height: hp('6%'),
              marginTop: hp('0%'),
              marginVertical: hp('3'),
              borderWidth: isLoading9 ? 0 : 1,
              borderColor: isLoading9 ? 'red' : '#000',
            }}
          />
        </Container>
      </ScrollView>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    marginBottom: hp('10%'),
    paddingTop: hp('5%'),
  },
  titleStyle: {
    fontSize: hp('3%'),
    paddingBottom: hp('2.5%'),
    textAlign: 'center',
  },
  tabtitleStyle: {
    fontSize: hp('2.5%'),
    color: '#ffff', // Example color
  },
});

export default PricacySettings;
