import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  Image,
  ImageBackground,
  TouchableOpacity,
  BackHandler,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  UserSetprofilePhoto,
  UserdeletePhotoById,
  userGetImages,
} from '../../../request/ProfileUpload';
import { ImageUtils } from '../../../utills/ImageUtils';
import Toast from 'react-native-toast-message';
import { useQueryClient } from '@tanstack/react-query';
import MyIcon from '../../../components/MyIcon';
import { useCustomNavigation } from '../../../components/useCustomNavigation';
import { useThemeContext } from '../../../context/ThemeContext';
import { useFocusEffect } from '@react-navigation/native';
import { useUserDataFetch } from '../../../request/useRegister';
import CustomFlatList from '../../../components/CustomFlatList';

interface SelectProfileScreenProps {
  navigation: any; // Adjust type according to navigation prop type
}

const SelectProfileScreen: React.FC<SelectProfileScreenProps> = ({ route }) => {
  const queryClient = useQueryClient();
  const { ViewProfile } = route.params || [];

  const { data: fetchUserImages, isLoading, refetch } = userGetImages();
  const [selectProfile, setselectProfile] = useState(null);
  const { setprofilePhoto } = UserSetprofilePhoto();
  const { deletePhotoById } = UserdeletePhotoById();
  const { data: userInformation } = useUserDataFetch();

  const { theme, currentThemeApplied } = useThemeContext()

  const renderItem = (item: { item: any; data: any; id: any }) => {
    const base64ProfileImage = `${item.item.profilePhoto}`;
    const isSelected = selectProfile === item.item.id;
  

    const handlePress = () => {
      
      setselectProfile(item.item.id);
  
      setprofilePhoto.mutate(item.item.id, {
        onSuccess: data => {
          Toast.show({
            type: 'success',
            text1: `${data}`,
          });
          queryClient.invalidateQueries({ queryKey: ['userdata'] });

          // Reset the selection after 2 seconds
          setTimeout(() => {
            setselectProfile(null);
            navigation.navigate('MyProfileScreen');

          }, 2000);
        },
        onError: error => {
          console.log(error, 'datadata');
        },
      });
    };
  
    return (
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.8}
        style={{
          borderWidth: 5,
          borderColor: isSelected ? currentThemeApplied == "light" ? theme.colors.primary : theme.colors.text : currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text,
          padding: wp('1.5'),
        }}>
        <ImageBackground
          source={
            base64ProfileImage
              ? { uri: base64ProfileImage }
              : userInformation?.gender == "Male" ? ImageUtils.Img.DEFAUT_PROFILE_BOY : ImageUtils.Img.DEFAUT_PROFILE_WOMAN
          }
          resizeMode="cover"
          style={{
            width: wp('40'),
            height: hp('20%'),
          }}
        />
      </TouchableOpacity>
    );
  };
  
  const renderItem1 = (item: { item: any; data: any }) => {
    const base64ProfileImage = `${item.item}`;
    return (
      <>
        <View style={{ justifyContent: 'center' }}>
          <ImageBackground
            source={
              base64ProfileImage
                ? { uri: base64ProfileImage }
                : userInformation?.gender == "Male" ? ImageUtils.Img.DEFAUT_PROFILE_BOY : ImageUtils.Img.DEFAUT_PROFILE_WOMAN
            }
            resizeMode="cover"
            style={{ width: wp('100'), height: hp('70') }}>
            <View
              style={{
                marginHorizontal: hp('2'),
                marginTop: hp('3'),
                alignItems: 'flex-end',
              }}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  deletePhotoById.mutate(item.item.id, {
                    onSuccess: data => {
                      Toast.show({
                        type: 'success',
                        text1: `${data}`,
                      });
                      queryClient.invalidateQueries({ queryKey: ['userdata'] });
                      queryClient.invalidateQueries({ queryKey: ['userImages'] });
                    },
                    onError: error => {
                      console.log(error, 'datadata');
                    },
                  });
                }}
                style={{
                  backgroundColor: 'gray',
                  paddingVertical: hp('2'),
                  paddingHorizontal: wp('4'),
                  borderRadius: wp('10'),
                }}>
                <MyIcon name="trash-sharp" size={25} color="#fff" />
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </View>
      </>
    );
  };

  const navigation = useCustomNavigation();


  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {        
        navigation.navigate("MyProfileScreen");
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', handleBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
      };
    }, [navigation]),
  );


  return (
    <>
      {ViewProfile ? (
        <Container style={{ flex: 1, marginHorizontal: 0 }}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              navigation.navigate('MyProfileScreen');
            }}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: hp('2%'),
              width: '100%',
            }}>
            <MyIcon name="chevron-back" size={35} color="#000" />
          </TouchableOpacity>
          <CustomFlatList
            data={fetchUserImages}
            renderItem={renderItem1}
            keyExtractor={(item, index) => index.toString()}
            horizontal
          />
        </Container>
      ) : (
        <BackgroundComponent
          GoBacktitle="Select Profile Photo"
          headerShow={false}
          contentStyles={styles.customContent}
          onPressBack={() => {
            navigation.navigate('MyProfileScreen');
          }}>
          {isLoading ? (
            <View
              style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <ActivityIndicator size="large" color="#fff" />
            </View>
          ) : (
            <>
              <Container>
                <CustomFlatList
                  data={fetchUserImages}
                  renderItem={renderItem}
                  keyExtractor={(item, index) => index.toString()}
                  numColumns={2}
                />
              </Container>
            </>
          )}
        </BackgroundComponent>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('5%'),
    flex: 1,
  },
});

export default SelectProfileScreen;
