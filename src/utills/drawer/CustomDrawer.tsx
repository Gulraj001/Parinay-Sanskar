import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  Platform,
  TextInput,
  ActivityIndicator,
  ToastAndroid,
  Linking,
} from 'react-native';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';

import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import MyIcon from '../../components/MyIcon';
import { Text } from 'react-native';
import { ImageUtils } from '../ImageUtils';
import BottomModal from '../../components/BottomModal';
import CustomButton from '../../components/CustomButton';
import { UserSetprofilePhoto, useFeedbackMutation, userGetImages } from '../../request/ProfileUpload';
import Toast from 'react-native-toast-message';
import { useUserDataFetch } from '../../request/useRegister';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { astroVisitApiCall } from '../../request/astroServiceApi';
import { APIURL } from '../../environment/apiConfig';
import { useQueryClient } from '@tanstack/react-query';
import { AsyncStorageService } from '../asyncstorage';
import { openCamera, openGallery } from '../ImagePickerUtil';
import Clipboard from '@react-native-clipboard/clipboard';
import { useThemeContext } from '../../context/ThemeContext';
import BaseText from '../../components/BaseText';
import ImageViewer from 'react-native-image-zoom-viewer';
import CustomModal from '../../components/CustomModal';
import { DrawerActions } from '@react-navigation/native';
import { useFetchAllactivityCount } from '../../request/allMatches';
import ActionCountsDisplay from '../../components/ActionCountsDisplay';
import LoadingSpinner from '../../components/LoadingSpinner';
import { usergetsubscriptionDetails, useSubscriptionServiceQuery } from '../../request/referearn';
import AuroraText from '../../components/AnimatedCompanyName';


interface CustomDrawerContentProps {
  navigation: any;
}

const CustomDrawerContent: React.FC<CustomDrawerContentProps> = props => {
  const [profilemodalVisible, setprofileModalVisible] = useState(false);
  const [deleteProfilemodalVisible, setdeleteProfilemodalVisible] =
    useState(false);

  const [rating, setRating] = useState('');
  const { feedbackMutation } = useFeedbackMutation();
  const { data: userInformation, isLoading } = useUserDataFetch();

  const { theme, currentThemeApplied } = useThemeContext()

  const { useastroVisitApiFetch } = astroVisitApiCall();

  const [selectedCount, setSelectedCount] = useState(0);
  const toggleStar = (index: number) => {
    setSelectedCount(
      prevCount => prevCount + (index + 1 - (selectedCount % 5)),
    );
  };



  const { data: fetchUserImages, isLoading: isLoading1, refetch: refetchUserGetImages } = userGetImages();


  const [sendRequest, setSendRequest] = useState(false);

  useEffect(() => {
    if (sendRequest && fetchUserImages?.length) {
      const fetchUserImagesLastId = fetchUserImages[fetchUserImages.length - 1];
      setprofilePhoto.mutate(fetchUserImagesLastId?.id, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['userdata'] });
        },
        onError: (error) => {
          console.error(error, 'Error while updating profile photo');
        },
      });
      setSendRequest(false);
    }
  }, [sendRequest, fetchUserImages]);


  const queryClient = useQueryClient();
  const [addmoremodalVisible, setaddmoremodalVisible] = useState(false);
  const { setprofilePhoto } = UserSetprofilePhoto();

  // console.log(isLoading,">>>>>>>>>isLoading");


  const handleOpenGallery = async () => {
    const getUserToken = async () => {
      const user = await AsyncStorageService.getUser();
      return user;
    };
    const image = await openGallery();
    if (image) {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      const formdata = new FormData();
      formdata.append('image', {
        uri: image.path,
        type: image.mime,
        name: 'image.jpg',
      });

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: formdata,
        redirect: 'follow',
      };

      fetch(
        `${APIURL}/auth/user/uploadImage?userId=${userInformation.userId}`,
        requestOptions,
      )
        .then(response => {
          return response.text();
        })
        .then(async result => {
          if (result) {
            Toast.show({
              type: 'success',
              text1: result,
            });
            queryClient.invalidateQueries({ queryKey: ['userdata'] });
            queryClient.invalidateQueries({ queryKey: ['userImages'] });

            // Refetch after successful upload
            await refetchUserGetImages();

            setaddmoremodalVisible(false);
            setSendRequest(true);
          }
        })
        .catch(error =>
          console.error(error, '-----error while uploading image'),
        );
    }
  };

  const handleOpenCamera = async () => {
    const getUserToken = async () => {
      const user = await AsyncStorageService.getUser();
      return user;
    };
    const image = await openCamera();
    if (image) {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      const formdata = new FormData();
      formdata.append('image', {
        uri: image.path,
        type: image.mime,
        name: 'image/jpeg',
      });

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: formdata,
        redirect: 'follow',
      };

      fetch(
        `${APIURL}/auth/user/uploadImage?userId=${userInformation.userId}`,
        requestOptions,
      )
        .then(response => {
          return response.text();
        })
        .then(async result => {
          if (result) {
            Toast.show({
              type: 'success',
              text1: result,
            });
            queryClient.invalidateQueries({ queryKey: ['userdata'] });
            queryClient.invalidateQueries({ queryKey: ['userImages'] });

            // Refetch after successful upload
            await refetchUserGetImages();

            setaddmoremodalVisible(false);
            setSendRequest(true);
          }
        })
        .catch(error =>
          console.error(error, '-----error while uploading image'),
        );
    }
  };

  const [isModalVisible, setModalVisible] = useState(false);
  const [ListViewProfile, setListViewProfile] = useState<any>()

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleCancel = () => {
    toggleModal();
  };



  const Zommimages = ListViewProfile;

  const drawerIconColor = currentThemeApplied == "light" ? "gray" : theme.colors.text

  const drawerTextColor = currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text

  const { data: actionCounts } = useFetchAllactivityCount();

  const { data: getsubscriptiondata } = usergetsubscriptionDetails();



  const signaturePlan = getsubscriptiondata?.filter((plan: { type: string; }) => plan.type !== "Astro" && plan.type !== "Relationship Counsellor");



  const {
    data: subscriptionServiceData,
    isError,
    error,
    isLoading: isDataLoading
  } = useSubscriptionServiceQuery();


  const advancedFilterData = subscriptionServiceData?.["Relationship Counsellor Active"];

  const advancedFilterData1 = subscriptionServiceData?.["Astro Plan Active"];




  const [isPremiumModalVisible, setPremiumModalVisible] = useState(false);


  const togglePremiumModal = useCallback(() => setPremiumModalVisible((prev) => !prev), []);

  const handleUpgrade = () => {
    setPremiumModalVisible(false);
    props.navigation.navigate('Subscribe', {
      screen: 'SubscribeScreen',
    });
  };


  return (
    <>
      {isLoading || isDataLoading ? <>
        <LoadingSpinner />
      </> : <>

        <CustomModal
          onBackButtonPress={() => {
            togglePremiumModal();
          }}
          cancelokCheck
          isVisible={isPremiumModalVisible}
          onCancelPress={handleCancel}
          onOkPress={() => { }}
          modalStyle={{
            height: hp('28'),
            borderRadius: wp('5'),
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: hp("25")
          }}
        >
          <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <BaseText text='Get Premium' style={{ fontSize: wp("6"), fontWeight: "600" }} color='#000' />
            <BaseText text={`It seems like you're not subscribed. Please upgrade to access these features.`} style={styles.deductText} color='#000' />
            <CustomButton
              gradient={{ width: wp("40"), height: hp('5') }}
              colors={['#E08C3F', '#D82F8A']}
              onPress={handleUpgrade}
              title={'Upgrade'}
              disabled={false}
              buttonTextStyle={{ fontSize: wp("4") }}
            />
          </View>
        </CustomModal>

        <CustomModal onBackButtonPress={() => {
          setModalVisible(false);
          props.navigation.openDrawer()
        }}
          modalContainer={{ paddingTop: 0, margin: 0 }}
          modalStyle={{
            padding: 0,
            height: hp('100%'),
            width: wp('100%')
          }}
          cancelokCheck={true}
          isVisible={isModalVisible}
          onCancelPress={handleCancel}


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
                props.navigation.openDrawer()
                setModalVisible(!isModalVisible)
              }}
            >
              <MyIcon name={"chevron-back-outline"} size={25} color="#fff" />
            </TouchableOpacity>
          </View>
        </CustomModal>
        <View style={{ flex: 1 }}>
          <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background, marginBottom: hp("3") }}>
              <BottomModal
                onRequestClose={() => {
                  setprofileModalVisible(false);
                }}
                visible={deleteProfilemodalVisible}
                onClose={() => setdeleteProfilemodalVisible(false)}>
                <View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => {
                        setdeleteProfilemodalVisible(!true);
                        setSelectedCount(0);
                      }}>
                      <MyIcon name="close" size={30} color="#000" />
                    </TouchableOpacity>
                  </View>
                  <Text
                    style={[
                      styles.titleStyle,
                      {
                        color: '#000',
                        fontSize: wp('8'),
                        textAlign: 'center',
                      },
                    ]}>
                    Give Us Suggestions
                  </Text>
                  <Text
                    style={[
                      {
                        color: '#000',
                        fontSize: wp('5.5'),
                        textAlign: 'center',
                        marginVertical: hp('3'),
                        fontWeight: '500',
                      },
                    ]}>
                    For improvement  in features like filter and search etc.
                  </Text>
                  <View style={styles.textAreaContainer}>
                    <TextInput
                      style={styles.textArea}
                      placeholder="Give us suggestions for improvement features."
                      numberOfLines={10}
                      placeholderTextColor={'gray'}
                      multiline={true}
                      onChangeText={text => {
                        setRating(text);
                      }}
                    />
                  </View>
                  <CustomButton
                    disabled={rating.length <= 0 || feedbackMutation.isPending}
                    colors={['#E08C3F', '#D82F8A']}
                    onPress={() => {
                      feedbackMutation.mutate(
                        JSON.stringify({
                          userId: `${userInformation.userId}`,
                          name: `${userInformation?.username}`,
                          rating: `${selectedCount}`,
                          comment: `${rating}`,
                        }),
                        {
                          onSuccess: data => {
                            Toast.show({
                              type: 'success',
                              text1: `${data}`,
                            });
                            setSelectedCount(0);
                            setdeleteProfilemodalVisible(!true);
                          },
                        },
                      );
                    }}
                    title={
                      feedbackMutation.isPending ? (
                        <ActivityIndicator size="large" color="#fff" />
                      ) : (
                        'Submit'
                      )
                    }
                  />
                </View>
              </BottomModal>

              <BottomModal
                onRequestClose={() => {
                  setaddmoremodalVisible(false);
                }}
                visible={addmoremodalVisible}
                onClose={() => setaddmoremodalVisible(false)}>
                <View style={{ borderBottomWidth: 1, paddingBottom: hp('5') }}>
                  <View style={{
                    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: hp('2'),
                  }}>
                    <Text
                      style={{
                        fontSize: hp('3%'),
                        fontWeight: '500',
                        color: '#000',
                      }}>
                      Choose from
                    </Text>
                    <TouchableOpacity onPress={() => {
                      setaddmoremodalVisible(false);
                    }} activeOpacity={0.5}>
                      <MyIcon
                        name={'close'}
                        size={wp('7')}
                        color={'#000'}
                      />
                    </TouchableOpacity>
                  </View>
                  <View style={{ flexDirection: 'row' }}>
                    <TouchableOpacity
                      onPress={handleOpenGallery}
                      style={{
                        height: hp('12'),
                        width: wp('30'),
                        backgroundColor: '#d8465c',
                        borderRadius: wp('2'),
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <View
                        style={{
                          borderRadius: wp('5'),
                          height: hp('4'),
                          justifyContent: 'center',
                          alignItems: 'center',
                          width: wp('8'),
                        }}>
                        <MyIcon
                          name={'image-outline'}
                          size={wp('7')}
                          color={'#fff'}
                        />
                      </View>
                      <Text style={{ color: '#fff', marginTop: hp('0') }}>
                        Gallery
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={handleOpenCamera}
                      style={{
                        height: hp('12'),
                        width: wp('30'),
                        backgroundColor: '#35495e',
                        borderRadius: wp('2'),
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginLeft: wp('5'),
                      }}>
                      <View
                        style={{
                          borderRadius: wp('5'),
                          height: hp('4'),
                          justifyContent: 'center',
                          alignItems: 'center',
                          width: wp('8'),
                        }}>
                        <MyIcon
                          name={'camera-outline'}
                          size={wp('7')}
                          color={'#fff'}
                        />
                      </View>
                      <Text style={{ color: '#fff', marginTop: hp('0.5') }}>
                        Camera
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: hp('2'),
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginBottom: hp('2'),
                  }}>
                  <MyIcon name={'bulb-outline'} size={wp('7')} color={'#000'} />
                  <Text
                    style={{
                      fontSize: hp('3%'),
                      fontWeight: '500',
                      color: '#000',
                      alignSelf: 'center'
                    }}>
                    {""} Here are a few tips
                  </Text>
                </View>
                <Text
                  style={{
                    fontSize: hp('1.8'),
                    color: '#000',
                    textAlign: 'center',
                  }}>
                  Avoid the following photos to highlight your profile better
                </Text>
              </BottomModal>
              <DrawerContentScrollView {...props} scrollEnabled={false}>
                <View pointerEvents={userInformation?.profilePhoto == null ? 'none' : 'auto'}
                  style={{
                    alignItems: 'center',
                    marginTop: hp('1'),
                  }}>
                  <TouchableOpacity onPress={() => {
                    if (userInformation?.profilePhoto) {
                      props.navigation.dispatch(DrawerActions.closeDrawer());
                      const formattedData = [userInformation?.profilePhoto]?.map((url: any) => {
                        return {
                          url: `${url}`,
                          width: wp("100"),
                          height: hp("50"),
                        };
                      });
                      setListViewProfile(formattedData);
                      setModalVisible(true)
                    }

                  }} activeOpacity={0.8}>
                    <Image
                      style={{
                        width: wp('30%'),
                        height: hp('14%'),
                        borderRadius: wp('15%'),
                        alignItems: 'center',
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
                  {/* <TouchableOpacity
                  onPress={() => {
                    setaddmoremodalVisible(true);
                  }}
                  activeOpacity={0.8}
                  style={{
                    bottom: hp('1'),
                    position: 'absolute',
                    paddingLeft: wp('20'),
                  }}>
                  <View
                    style={{
                      backgroundColor: '#1796fb',
                      borderRadius: wp('5'),
                      height: hp('5'),
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: wp('10'),
                    }}>
                    <EditIcon name={'edit'} size={wp('5')} color={'#fff'} />
                  </View>
                </TouchableOpacity> */}
                </View>
                <View style={{ alignItems: 'center', marginTop: hp('1') }}>
                  <BaseText color={drawerTextColor} text={` Name: ${userInformation?.username}`} />
                  <View style={{ flexDirection: "row" }}>
                    <BaseText color={drawerTextColor} text={`UserId:`} style={{ marginLeft: wp("4") }} />
                    <BaseText color={drawerTextColor} text={`${userInformation?.userId}`} />
                    <TouchableOpacity style={{ bottom: hp("0"), left: wp("2") }} onPress={() => {
                      Clipboard.setString(`${userInformation?.userId}`);
                      ToastAndroid.showWithGravityAndOffset(
                        'Copied to Clipboard!',
                        ToastAndroid.LONG,
                        ToastAndroid.BOTTOM,
                        25,
                        50,
                      );
                    }}>
                      <MyIcon color={drawerTextColor} name="copy-outline" size={20} />
                    </TouchableOpacity>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginHorizontal: 15,
                    marginVertical: hp('1'),
                  }}></View>

                <View>
                  <DrawerItem
                    label="Partner Preference"
                    pressColor={'#fff'}
                    icon={() => (
                      <MyIcon name={'home'} size={hp('2.9')} color={drawerIconColor} />
                    )}
                    activeBackgroundColor="red"
                    inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                    onPress={() => props.navigation.navigate('PartnerPreferenceView')}
                    labelStyle={{ marginLeft: -20 }}
                    style={styles.drawerItemStyle}
                  />
                </View>
                <DrawerItem
                  label="Edit Profile"
                  pressColor={'#fff'}
                  icon={() => (
                    <Image
                      tintColor={drawerIconColor}
                      style={{ width: wp('6'), height: hp('4') }}
                      resizeMode="contain"
                      source={ImageUtils.Img.UPLOADIMG}
                    />
                  )}
                  activeBackgroundColor="red"
                  inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                  onPress={() => {
                    props.navigation.navigate('AboutMeScreen');
                  }}
                  labelStyle={{ marginLeft: -20 }}
                  style={styles.drawerItemStyle}
                />

                <DrawerItem
                  label="My Plan"
                  pressColor={'#fff'}
                  icon={() => (
                    <Image
                      tintColor={drawerIconColor}
                      style={{ width: wp('6'), height: hp('4') }}
                      resizeMode="contain"
                      source={ImageUtils.Img.MYPLANS}
                    />
                  )}
                  activeBackgroundColor="red"
                  inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                  onPress={() => {
                    props.navigation.navigate('PlanScreen');
                  }}
                  labelStyle={{ marginLeft: -20 }}
                  style={styles.drawerItemStyle}
                />

                <DrawerItem
                  label="Refer"
                  pressColor={'#fff'}
                  icon={() => (
                    <Image
                      tintColor={drawerIconColor}
                      style={{ width: wp('6'), height: hp('4') }}
                      resizeMode="contain"
                      source={ImageUtils.Img.REFEREARNICON}
                    />
                  )}
                  activeBackgroundColor="red"
                  inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                  onPress={() => {
                    props.navigation.navigate('ReferEarnScreen');
                  }}
                  labelStyle={{ marginLeft: -20 }}
                  style={styles.drawerItemStyle}
                />

                <DrawerItem
                  label="Astro Services"
                  pressColor={'#fff'}
                  icon={() => (
                    <Image
                      tintColor={drawerIconColor}
                      style={{ width: wp('6'), height: hp('4') }}
                      resizeMode="contain"
                      source={ImageUtils.Img.ASTROLOGYICON}
                    />
                  )}
                  activeBackgroundColor="red"
                  inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                  onPress={() => {
                    useastroVisitApiFetch.mutate({}, {});

                    if (advancedFilterData1) {
                      props.navigation.navigate('AstrologyScreen', { hedertitle: true });
                    } else {
                      setPremiumModalVisible(true)
                    }

                  }}
                  labelStyle={{ marginLeft: -20 }}
                  style={styles.drawerItemStyle}
                />
                <DrawerItem
                  label="Relationship Counsellor"
                  pressColor={'#fff'}
                  icon={() => (
                    <Image
                      tintColor={drawerIconColor}
                      style={{ width: wp('6'), height: hp('4') }}
                      resizeMode="contain"
                      source={ImageUtils.Img.CUSTOMERERGAGEMENT}
                    />
                  )}
                  activeBackgroundColor="red"
                  inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                  onPress={() => {
                    useastroVisitApiFetch.mutate({}, {});
                    if (advancedFilterData) {
                      props.navigation.navigate('RelationshipcounselorScreen', { hedertitle: true });
                    } else {
                      setPremiumModalVisible(true)
                    }

                  }}
                  labelStyle={{ marginLeft: -20 }}
                  style={styles.drawerItemStyle}
                />
                {/* <DrawerItem
                label="Wedding Planner"
                pressColor={'#fff'}
                icon={() => (
                  <Image
                    tintColor={drawerIconColor}
                    style={{ width: wp('6'), height: hp('4') }}
                    resizeMode="contain"
                    source={ImageUtils.Img.WEDDING_PLANNINGICON}
                  />
                )}
                activeBackgroundColor="red"
                inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                onPress={() => {
                  useastroVisitApiFetch.mutate({}, {});
                  props.navigation.navigate('WeddingplannerScreen', { hedertitle: true });
                }}
                labelStyle={{ marginLeft: -20 }}
                style={styles.drawerItemStyle}
              /> */}


                <DrawerItem
                  label="Phonebook"
                  pressColor={'#fff'}
                  icon={() => <MyIcon name={'call'} size={hp('2.9')} color={drawerIconColor} />}
                  activeBackgroundColor="red"
                  inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                  onPress={() => props.navigation.navigate('PhonebookScreen')}
                  labelStyle={{ marginLeft: -20 }}
                  style={styles.drawerItemStyle}

                />
                <View style={{}}>
                  <DrawerItem
                    label="Shortlisted"
                    pressColor={'#fff'}
                    icon={() => <MyIcon name={'star'} size={hp('2.9')} color={drawerIconColor} />}
                    activeBackgroundColor="red"
                    inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                    onPress={() =>
                      props.navigation.navigate('ShortlistScreen', { hedertitle: false })
                    }
                    labelStyle={{ marginLeft: -20 }}
                    style={styles.drawerItemStyle}
                    badgeCount={12}
                  />
                  <View style={{ position: 'absolute', right: wp('5%'), top: hp('1.8%') }}>
                    <ActionCountsDisplay textCounts={actionCounts?.theyShortlisted} />

                  </View>



                </View>


                <DrawerItem
                  label="Success Stories"
                  pressColor={'#fff'}
                  icon={() => <MyIcon name={'heart'} size={hp('2.9')} color={drawerIconColor} />}
                  activeBackgroundColor="red"
                  inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                  onPress={() =>
                    props.navigation.navigate('StatusScreen', { hedertitle: true })
                  }
                  labelStyle={{ marginLeft: -20 }}
                  style={styles.drawerItemStyle}
                />
                <View>
                  <DrawerItem
                    label="Blocked / ignored Profiles"
                    pressColor={'#fff'}
                    icon={() => (
                      <Icon name={'block-helper'} size={hp('2.9')} color={drawerIconColor} />
                    )}
                    activeBackgroundColor="red"
                    inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                    onPress={() =>
                      props.navigation.navigate('BlocklistScreen', { hedertitle: true })
                    }
                    labelStyle={{ marginLeft: -20 }}
                    style={styles.drawerItemStyle}

                    badgeCount={actionCounts?.blockedCount}


                  />
                  <View style={{ position: 'absolute', right: wp('5%'), top: hp('1.8%') }}>
                    <ActionCountsDisplay textCounts={actionCounts?.blockedCount} />
                  </View>
                </View>

                <DrawerItem
                  label="Suggestion"
                  pressColor={'#fff'}
                  icon={() => (
                    <Image
                      tintColor={drawerIconColor}
                      style={{ width: wp('5'), height: hp('4') }}
                      resizeMode="contain"
                      source={ImageUtils.Img.RATEUS}
                    />
                  )}
                  activeBackgroundColor="red"
                  inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                  onPress={() => {
                    if (deleteProfilemodalVisible) {
                      props.navigation.closeDrawer();
                    } else {
                      setdeleteProfilemodalVisible(true);
                      props.navigation.closeDrawer();
                    }
                  }}
                  labelStyle={{ marginLeft: -20 }}
                  style={styles.drawerItemStyle}
                />



                <DrawerItem
                  label="Settings"
                  pressColor={'#fff'}
                  icon={() => (
                    <MyIcon name={'settings'} size={hp('2.9')} color={drawerIconColor} />
                  )}
                  activeBackgroundColor="red"
                  inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                  labelStyle={{ marginLeft: -20 }}
                  onPress={() => props.navigation.navigate('SettingsScreen')}
                  style={styles.drawerItemStyle}
                />



                <DrawerItem
                  label="Theme"
                  pressColor={'#fff'}
                  icon={() => (
                    <Image
                      tintColor={drawerIconColor}
                      style={{ width: wp('5'), height: hp('4') }}
                      resizeMode="contain"
                      source={ImageUtils.Img.THEMEICON}
                    />
                  )}
                  activeBackgroundColor="red"
                  inactiveTintColor={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text}

                  onPress={() => props.navigation.navigate('ThemeScreen')}
                  labelStyle={{ marginLeft: -20 }}
                  style={styles.drawerItemStyle}
                />

                <View style={{ flexDirection: "row", marginHorizontal: wp("3") }}>
                  {/* <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    Linking.openURL("https://www.youtube.com/@ParinaySanskar")
                  }}>
                    <Image
                      style={{ width: wp('10'), height: hp('20'), marginRight: wp("3") }}
                      resizeMode="contain"
                      source={ImageUtils.Img.YOUTUBEICON}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    Linking.openURL("https://www.instagram.com/ParinaySanskar/")
                  }}>
                    <Image
                      style={{ width: wp('10'), height: hp('20'), marginRight: wp("3") }}
                      resizeMode="contain"
                      source={ImageUtils.Img.INSTAGRAMICON}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    Linking.openURL("https://t.me/+iCY_2f4ei1lkZjk1")
                  }}>
                    <Image
                      style={{ width: wp('10'), height: hp('20'), marginRight: wp("3") }}
                      resizeMode="contain"
                      source={ImageUtils.Img.TELEGRAMICON}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    Linking.openURL("https://www.facebook.com/ParinaySanskar/")
                  }}>
                    <Image
                      style={{ width: wp('10'), height: hp('20'), marginRight: wp("3") }}
                      resizeMode="contain"
                      source={ImageUtils.Img.FACKBOOKICON}
                    />
                  </TouchableOpacity> */}

                  <TouchableOpacity style={{ marginTop: 5 }} activeOpacity={0.8} onPress={() => {
                    Linking.openURL("https://wa.me/918905578564")
                  }}>
                    <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={{
                      fontSize: hp('2%'),
                      fontWeight: '500',
                      marginVertical: 5
                    }} text={"Need Help ?"} />
                    <Image
                      style={{ width: wp('10'), height: hp('5'), marginLeft: wp("5") }}
                      resizeMode="contain"
                      source={ImageUtils.Img.WHATSAPPCON}
                    />
                  </TouchableOpacity>
                </View>
              </DrawerContentScrollView>
            </ScrollView>
            <View style={{ borderTopColor: "#fff" }}>
              <View
                style={{
                  alignItems: 'center',
                }}>

                {/* <BaseText text='Parinay Sanskar' color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={{ fontSize: hp('3%'), fontWeight: '500' }} /> */}

                <AuroraText />
                <View style={{ marginBottom: hp('2%') }}>
                  {signaturePlan?.length == 0 ? <>
                    <CustomButton
                      colors={['#E08C3F', '#D82F8A']}
                      onPress={() => {
                        props.navigation.navigate('Subscribe', {
                          screen: 'SubscribeScreen',
                        });
                      }}
                      title={`Upgrade`}
                      disabled={false}
                      gradient={{ width: wp('60%') }}
                      buttonTextStyle={{
                        textAlign: 'center',
                        color: '#000',
                        fontWeight: '600',
                      }}
                      title1={``}
                      buttonTextStyle1={{ textAlign: 'center', fontSize: hp('1.5%') }}
                      buttonTextStyle={{ fontSize: hp('2%'), color: '#000', fontWeight: '600' }}
                    />
                  </> : <>
                    <CustomButton
                      colors={['#E08C3F', '#D82F8A']}
                      onPress={() => {
                        props.navigation.navigate('Subscribe', {
                          screen: 'SubscribeScreen',
                        });
                      }}
                      title={`Upgrade`}
                      disabled={false}
                      gradient={{ width: wp('60%') }}
                      buttonTextStyle={{
                        textAlign: 'center',
                        color: '#000',
                        fontWeight: '600',
                      }}
                      // title1={`INR ${signaturePlan?.[0]?.amount || ""} ONLY`}
                      buttonTextStyle1={{ textAlign: 'center', fontSize: hp('1.5%') }}
                      buttonTextStyle={{ fontSize: hp('2%'), color: '#000', fontWeight: '600' }}
                    />
                  </>}

                </View>
              </View>
            </View>
          </View>
        </View >

      </>}

    </>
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

  textArea: {
    height: hp(20),
    textAlignVertical: 'top',
    color: '#000',
  },

  textAreaContainer: {
    borderColor: '#000',
    borderRadius: 25,
    borderWidth: 0.5,
    padding: 15,
    backgroundColor: '#fff',
    ...Platform.select({
      android: {
        elevation: 10,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: {
          width: 1,
          height: 1,
        },
        shadowOpacity: 0.3,
        shadowRadius: 1.41,
      },
    }),
  },
  drawerItemStyle: {
    borderWidth: 1,
    borderColor: '#ddd',
  },
});

export default CustomDrawerContent;
