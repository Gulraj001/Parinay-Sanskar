import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  Linking,
  FlatList,
  Animated,
  BackHandler,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import TouchableIconWithTitle from '../../../components/TouchableIconWithTitle';
import BottomModal from '../../../components/BottomModal';
import CustomButton from '../../../components/CustomButton';
import { ImageUtils } from '../../../utills/ImageUtils';
import CustomCheckbox from '../../../components/CustomCheckbox';
import { AsyncStorageService } from '../../../utills/asyncstorage';
import RNRestart from 'react-native-restart';
import Toast from 'react-native-toast-message';
import { useProfileActions } from '../../../request/hideprofile';
import { DeleteProfile, useLogoutDataFetch, useUserDataFetch } from '../../../request/useRegister';
import { useQueryClient } from '@tanstack/react-query';
import MyIcon from '../../../components/MyIcon';
import { useFocusEffect } from '@react-navigation/native';
import BaseText from '../../../components/BaseText';
import { useThemeContext } from '../../../context/ThemeContext';
import CustomFlatList from '../../../components/CustomFlatList';
interface SettingsScreenProps {
  navigation: any; // Adjust type according to navigation prop type
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {

  const { theme,currentThemeApplied } = useThemeContext()
  const [profilemodalVisible, setprofileModalVisible] = useState(false);
  const [deleteProfilemodalVisible, setdeleteProfilemodalVisible] =
    useState(false);
  const { hideProfile, unhideProfile } = useProfileActions();
  const queryClient = useQueryClient();

  const { data: userData, isLoading, refetch } = useUserDataFetch();


  const {data : useLogoutData , refetch : refetchLogout} = useLogoutDataFetch();

  
  const { deleteProfile } = DeleteProfile();

  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);

  const [data, setData] = useState([
    { id: 1, text: 'Marry Later / Create profile later', isChecked: false },
    {
      id: 2,
      text: 'I am unable to make changes in my profile',
      isChecked: false,
    },
    { id: 3, text: 'I found my match', isChecked: false },

    { id: 4, text: 'Other Reason', isChecked: false },
  ]);

  const userissue = data.filter(item => item.isChecked);
  const toggleCheckbox = (id: number) => {
    setData(prevData =>
      prevData.map(item => ({
        ...item,
        isChecked: item.id === id ? !item.isChecked : false,
      })),
    );
  };
  const handleLogout = async () => {
    setLogoutModalVisible(true);
  };

  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.itemContainer}>
      <CustomCheckbox
        isChecked={item.isChecked}
        onPress={() => toggleCheckbox(item.id)}
      />
      <Text style={{ color: '#000', flexWrap: "wrap", width: wp("80") }}>{item.text}</Text>
    </View>
  );

  const [sendRequest, setSendRequest] = useState(false);

  useEffect(() => {
    if (sendRequest) {
      setSendRequest(false);
      queryClient.invalidateQueries({ queryKey: ['logout'] });
      Toast.show({
        type: 'success',
        text1: 'You have successfully logged out.',
      });
      // logout
      setTimeout(() => {
        RNRestart.restart();
      }, 1000);
    }
  }, [sendRequest]);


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
    <>
      {/* Hide Profile Start*/}
      <BottomModal
        onRequestClose={() => {
          setLogoutModalVisible(false);
        }}
        visible={logoutModalVisible}
        onClose={() => { }}>
        <View>
          <View style={{ alignItems: 'flex-end' }}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => {
                setLogoutModalVisible(false);
              }}>
              <MyIcon name="close-circle" size={30} color="#000" />
            </TouchableOpacity>
          </View>
          <Text
            style={[
              styles.titleStyle,
              { color: '#000', paddingBottom: hp('1') },
            ]}>
            Logout
          </Text>
          <Text style={styles.paragraphStyle}>
            Are you sure you want to logout?
          </Text>

          <CustomButton
            colors={['#E08C3F', '#D82F8A']}
            onPress={() => {
              refetchLogout()
              AsyncStorageService.clearUser();

              queryClient.removeQueries({ queryKey: ['allMatches'] });
              // setSendRequest(true);
              setTimeout(() => {
                RNRestart.restart();
              }, 1000);
            }}
            disabled={false}
            title={"Yes, Logout"}
          />
        </View>
      </BottomModal>
      <BottomModal
        onRequestClose={() => {
          setprofileModalVisible(false);
        }}
        visible={profilemodalVisible}
        onClose={() => {
          setSelectedDuration(null)
        }}>
        <View>
          <View style={{ alignItems: 'flex-end' }}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => {
                setprofileModalVisible(false);
                setSelectedDuration(null)
              }}>
              <MyIcon name="close-circle" size={30} color="#000" />
            </TouchableOpacity>
          </View>
          <Text
            style={[
              styles.titleStyle,
              { color: '#000', paddingBottom: hp('1') },
            ]}>
            {userData?.profileVisible > 0 ? 'Unhide Profile' : 'Hide Profile'}
          </Text>
          <Text style={styles.paragraphStyle}>
            {userData?.profileVisible > 0
              ? `Welcome Again, click here to unhide your profile`
              : 'For how long would you like to hide your profile'}
          </Text>
          {userData?.profileVisible > 0 ? null : (
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <CustomButton
                colors={['#fff', '#fff']}
                onPress={() => setSelectedDuration(7)}
                title={'7 Days'}
                disabled={false}
                gradient={{
                  width: wp('25%'),
                  height: hp('6%'),
                  borderWidth: 1,
                  borderRadius: wp('6'),
                  borderColor: selectedDuration === 7 ? 'red' : '#000',
                }}
                buttonTextStyle={{
                  color: '#000',
                  fontSize: wp('4'),
                  borderColor: 'red',
                }}
              />
              <CustomButton
                colors={['#fff', '#fff']}
                onPress={() => setSelectedDuration(15)}
                title={'15 Days'}
                disabled={false}
                gradient={{
                  width: wp('25%'),
                  height: hp('6%'),
                  borderWidth: 1,
                  borderColor: selectedDuration === 15 ? 'red' : '#000',
                }}
                buttonTextStyle={{ color: '#000', fontSize: wp('4') }}
              />
              <CustomButton
                colors={['#fff', '#fff']}
                onPress={() => setSelectedDuration(30)}
                title={'30 Days'}
                disabled={false}
                gradient={{
                  width: wp('25%'),
                  height: hp('6%'),
                  borderWidth: 1,
                  borderRadius: wp('6'),
                  borderColor: selectedDuration === 30 ? 'red' : '#000',
                }}
                buttonTextStyle={{ color: '#000', fontSize: wp('4') }}
              />
            </View>
          )}
          <CustomButton
            colors={['#E08C3F', '#D82F8A']}
            onPress={async () => {
              if (userData?.profileVisible > 0) {
                unhideProfile.mutate(
                  { userId: userData.userId },
                  {
                    onSuccess: data => {
                      const jsonObject = JSON.parse(data);
                      setprofileModalVisible(false);
                      Toast.show({
                        type: 'success',
                        text1: `${jsonObject.message}`,
                      });
                      queryClient.invalidateQueries({ queryKey: ['userdata'] });
                    },
                  },
                );
              } else {
                hideProfile.mutate(
                  { userId: userData.userId, days: selectedDuration },
                  {
                    onSuccess: data => {
                     const jsonObject = JSON.parse(data);
                      setprofileModalVisible(false);
                      setSelectedDuration(null);
                      Toast.show({
                        type: 'success',
                        text1: `${jsonObject.message}`,
                      });
                      queryClient.invalidateQueries({ queryKey: ['userdata'] });
                    },
                  },
                );
              }
            }}
            title={
              hideProfile.isPending || unhideProfile.isPending ? (
                <ActivityIndicator size="large" color="#fff" />
              ) : userData?.profileVisible > 0 ? (
                'Unhide Profile'
              ) : (
                'Hide Profile'
              )
            }
            disabled={
              userData?.profileVisible > 0
                ? unhideProfile.isPending
                : selectedDuration == null
                  ? true
                  : hideProfile.isPending
            }
          />
        </View>
      </BottomModal>
      {/* Hide Profile End*/}

      {/* delete-profile-account-form Start*/}
      <BottomModal 
        onRequestClose={() => {
          setdeleteProfilemodalVisible(false);
        }}
        visible={deleteProfilemodalVisible}
        onClose={() => setdeleteProfilemodalVisible(false)}>
        <View>
          <View style={{ alignItems: 'flex-end'}}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => {
                setdeleteProfilemodalVisible(false);
              }}>
              <MyIcon name="close-circle" size={30} color="#000" />
            </TouchableOpacity>
          </View>
          <Text
            style={[
              styles.titleStyle,
              {
                color: '#000',
                paddingBottom: hp('2'),
                textAlign: 'center',
                fontSize: wp('8'),
              },
            ]}>
            Delete Profile
          </Text>
          <Text style={[styles.paragraphStyle, { textAlign: 'center' }]}>
            Deleting Your profile will remove all personal data
          </Text>
          <View style={styles.container}>
            <Image
              style={styles.profileImage}
              source={
                userData?.profilePhoto
                  ? {
                    uri: `${userData?.profilePhoto}`,
                  }
                  : userData?.gender == "Male" ? ImageUtils.Img.DEFAUT_PROFILE_WOMAN : ImageUtils.Img.DEFAUT_PROFILE_WOMAN
              }
              resizeMode="cover"
            />
          </View>


          <Text
            style={[
              styles.paragraphStyle,
              { textAlign: 'center', marginBottom: hp('1') },
            ]}>
            {userData?.username}
          </Text>

          <CustomFlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
          />

          <CustomButton
            colors={['#E08C3F', '#D82F8A']}
            onPress={() => {
              deleteProfile.mutate(
                {
                  issue: userissue,
                },
                {
                  onSuccess: data => {

                    if (data) {
                      Toast.show({
                        type: 'success',
                        text1: `${'Profile deleted successfully.'}`,
                      });
                      setdeleteProfilemodalVisible(false);
                      setTimeout(() => {
                        AsyncStorageService.clearUser();
                      }, 1000);
                      setTimeout(() => {
                        RNRestart.restart();
                      }, 1000);
                    }
                  },
                  onError: error => { },
                },
              );
            }}
            title={
              deleteProfile.isPending ? (
                <ActivityIndicator size="large" color="#fff" />
              ) : (
                'Delete'
              )
            }
            disabled={deleteProfile.isPending || userissue.length == 0}
          />

          <CustomButton
            colors={['#E08C3F', '#D82F8A']}
            onPress={() => {
              setdeleteProfilemodalVisible(false);
            }}
            title={
              false ? <ActivityIndicator size="large" color="#fff" /> : 'Cancel'
            }
            disabled={false}
          />
        </View>
      </BottomModal>
      {/* delete-profile-account-form End*/}
      <BackgroundComponent
        GoBacktitle="Settings"
        headerShow={false}
        onPressBack={() => {
          navigation.goBack();
          navigation.openDrawer();
        }}
        contentStyles={styles.customContent}>
        <Container>
          <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}  text='Account' style={styles.titleStyle} />
          <TouchableIconWithTitle
            iconName={userData?.profileVisible > 0 ? 'eye-off' : 'eye-outline'}
            iconSize={30}
            iconColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}
            title={
              userData?.profileVisible > 0 ? 'Unhide profile' : 'Hide profile'
            }
            onPress={() => setprofileModalVisible(true)}
            customIcon={undefined}
          />
          <TouchableIconWithTitle
            iconName="lock-closed"
            iconSize={30}
            iconColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}
            title="Change Password"
            onPress={() => {
              navigation.navigate('ChangePasswordScreen');
            }}
            customIcon={undefined}
          />
          <TouchableIconWithTitle
            iconName="privacy-tip"
            iconSize={30}
            iconColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}
            title="Privacy Settings"
            onPress={() => {
              navigation.navigate('PricacySettings');
            }}
            customIcon={true}
          />
          <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} text='Support & About' style={styles.titleStyle} />

          <TouchableIconWithTitle
            iconName="help-circle"
            iconSize={30}
            iconColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}
            title="Help & Support"
            onPress={() => {
              navigation.navigate('HelpSupport');
            }}
            customIcon={undefined}
          />
          <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} text='Actions' style={styles.titleStyle} />
          <TouchableIconWithTitle
            iconName="report"
            iconSize={30}
            iconColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}
            title="Report a problem"
            onPress={() => {
              navigation.navigate('ReportScreen');
            }}
            customIcon={true}
          />
          <TouchableIconWithTitle
            iconName="trash-sharp"
            iconSize={30}
            iconColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}
            title="Delete account"
            onPress={() => {
              setdeleteProfilemodalVisible(true);
            }}
            customIcon={undefined}
          />
          <TouchableIconWithTitle
            iconName="logout"
            iconSize={30}
            iconColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}
            title="Log out"
            onPress={async () => {
              // AsyncStorageService.clearUser();
              // setSendRequest(true);
              handleLogout()
            }}
            customIcon={true}
          />
        </Container>
      </BackgroundComponent>
    </>
  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('5%'),
  },
  container: {
    alignItems: 'center',
    marginVertical: hp('1%'),
  },
  profileImage: {
    width: wp('30%'),
    height: hp('14%'),
    borderRadius: wp('15%'),
    alignItems: 'center',
  },

  titleStyle: {
    fontSize: hp('3%'),
    fontWeight: '500',
    paddingBottom: hp('4%'),
  },
  tabtitleStyle: {
    fontSize: hp('2.5%'),
    color: '#ffff', // Example color
  },
  paragraphStyle: {
    fontSize: hp('2.5%'),
    color: '#000',
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default SettingsScreen;
