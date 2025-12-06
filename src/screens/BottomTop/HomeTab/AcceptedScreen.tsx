import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  ActivityIndicator,
  RefreshControl,
  Dimensions,
  Platform,
  Image,
  Button,
  Alert,
  BackHandler,
} from 'react-native';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useaccepteListDataFetch } from '../../../request/Tabbutton';
import LinearGradient from 'react-native-linear-gradient';
import MyIcon from '../../../components/MyIcon';
import Toast from 'react-native-toast-message';
import {
  useAcceptCancel,
  useApiphotoHideList,
  useApiphotoHoroList,
  useDecline,
  useDeclineInterestRequest,
} from '../../../request/quickaction';
import { useQueryClient } from '@tanstack/react-query';
import { fetchUserImagesById } from '../../../request/ProfileUpload';
import { useCustomNavigation } from '../../../components/useCustomNavigation';
import {
  MANProfile_URL,
  Profile_URL,
  WOMANProfile_URL,
} from '../../../environment/apiConfig';
import Clipboard from '@react-native-clipboard/clipboard';
import NotFound from '../../../components/NotFound';
import { userequestphoto } from '../../../request/requestPhotoApi';
import { useUserDataFetch } from '../../../request/useRegister';
import BackgroundComponent from '../../../components/BackgroundComponent';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { ImageUtils } from '../../../utills/ImageUtils';
import Icon from 'react-native-vector-icons/AntDesign';
import {
  updateViewCount,
  usecontactViewIdProfile,
  useFetchUserSubscriptionStatus,
} from '../../../request/razorpayApi';
import GoBackHeaderComponent from '../../../components/GoBackHeaderComponent';
import CustomModal from '../../../components/CustomModal';
import BottomModal from '../../../components/BottomModal';
import PersonInfoRow from '../../../components/PersonInfoRow';
import PersonUserid from '../../../components/PersonUserid';
import CustomPicker from '../../../components/CustomPicker';
import * as DropdownValues from '../../DrawerScreen/SettingTab/DropdownValues';
import CustomTextInput from '../../../components/CustomTextInput';
import CustomButton from '../../../components/CustomButton';
import LoadingSpinner from '../../../components/LoadingSpinner';
import ImageViewer from 'react-native-image-zoom-viewer';
import BaseText from '../../../components/BaseText';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import ImageCountDisplay from '../../../components/ImageCountDisplay';
import LoveHeart from '../../../components/LoveHeart';
import OnlineStatus from '../../../components/OnlineStatus';
import SubscriptionBadge from '../../../components/SubscriptionBadge';
import { MyColor } from '../../../utills/colors';
import {
  sendFCMNotification,
  userOAuth20tokenFetch,
} from '../../../request/notificationApi';
import DotIcon from 'react-native-vector-icons/Octicons';
import { useSearchContext } from '../../../hooks/useSearchCriteria';
import CustomFlatList from '../../../components/CustomFlatList';
import SubscriptionAlert from '../../../components/Subscription';
import RequestPhotoButton from '../../../components/RequestBtn';

interface AddDeclineScreenProps { }

const AddDeclineScreen: React.FC<AddDeclineScreenProps> = ({ }) => {
  const { data: accepteList, isLoading } = useaccepteListDataFetch();
  const navigation = useCustomNavigation();

  const { getUserImagesRequest } = fetchUserImagesById();
  const { declineInterestRequestMutation } = useDeclineInterestRequest();
  const { AcceptCancelRequestMutation } = useAcceptCancel();
  const { declineMutation } = useDecline();
  const { requestphotoMutation } = userequestphoto();
  const { data: userInformation, refetch } = useUserDataFetch();
  const [refreshing, setRefreshing] = React.useState(false);

  const queryClient = useQueryClient();
  const isFocused = useIsFocused();

  const { setFilterdata } = useSearchContext();

  const [isAlertVisible, setIsAlertVisible] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        navigation.navigate('Home', {
          screen: 'HomeScreen',
        });
        setFilterdata([]);
        return true;
      };
      BackHandler.addEventListener('hardwareBackPress', handleBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
      };
    }, [navigation]),
  );

  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ['accepteListData'] });
    queryClient.invalidateQueries({ queryKey: ['Activity'] });
    queryClient.invalidateQueries({ queryKey: ['photohideList'] });
    queryClient.invalidateQueries({ queryKey: ['photoHoroList'] });
  }, [isFocused]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      queryClient.invalidateQueries({ queryKey: ['accepteListData'] });
      queryClient.invalidateQueries({ queryKey: ['Activity'] });
      queryClient.invalidateQueries({ queryKey: ['photohideList'] });
      queryClient.invalidateQueries({ queryKey: ['photoHoroList'] });
      setRefreshing(false);
    }, 1000);
  }, []);

  // Contact View

  const { data: subscriptionStatus } = useFetchUserSubscriptionStatus();
  const { usecontactViewIdProfileMutation } = usecontactViewIdProfile();
  const { updateViewCountMutation } = updateViewCount();
  const [ContactmodalVisible, setContactmodalVisible] = useState(false);
  const [ContactmodalVisible1, setContactmodalVisible1] = useState(false);
  const [contactViewPhonenumber, setcontactViewPhonenumber] = useState<any>();
  const [currentUserData, setCurrentUserData] = useState<any>(null);
  const { data: photoHideListdata } = useApiphotoHideList();
  const { data: photoHoroLisdata } = useApiphotoHoroList();
  const [isModalVisible, setModalVisible] = useState(false);
  const [ListViewProfile, setListViewProfile] = useState();
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleCancel = () => {
    toggleModal();
  };

  const { height } = Dimensions.get('window');

  const [viewContacts, setViewContacts] = useState(false);

  // view profile api implementation
  useEffect(() => {
    if (viewContacts || contactViewPhonenumber?.phoneNumber) {
      usecontactViewIdProfileMutation.mutate(
        {
          userId: userInformation?.userId,
          contactViewId: currentUserData?.userId,
        },
        {
          onSuccess: (data: any) => {
            const data1 = JSON.parse(data);
            if (data1) {
              setContactmodalVisible(false);
              setcontactViewPhonenumber(data1);
            }
          },
        },
      );
    }
  }, [viewContacts, contactViewPhonenumber?.phoneNumber]);

  // contactViewPhonenumber?.message

  // Split the message at '#' while keeping '#' with the split parts
  const parts = contactViewPhonenumber?.message
    ?.split(/(?=#)/)
    ?.map((part: string) => part.replace(/^#/, '').trim()); // Remove leading '#' only

  // Contact View End

  const UserIdsBlurImage = photoHideListdata?.userIds || [];
  const UserIdsPaidBlurImage = photoHideListdata?.paidUserIds || [];

  const Zommimages = ListViewProfile;

  console.log(contactViewPhonenumber?.phoneNumber);

  const renderItems = ({ item }: { item: any }) => {
    const photoUserIdMatched = UserIdsBlurImage?.includes(item?.userId);
    const PaidUserIdMatched = UserIdsPaidBlurImage?.includes(item?.userId);
    const requestphotolist = photoHoroLisdata
      ?.filter((item: any) => item.content === 'photo')
      .map((item: any) => item.userId);
    const isPaidUser = item?.paidUser !== 'inactive';

    const handlePress = () => {
      navigation.navigate('CandidatedetailsScreen', {
        bottombutton: true,
        RoutesName: 'AcceptedScreen',
        Candidatedetails: item,
        photoUserIdMatched: photoUserIdMatched,
        PaidUserIdMatched: PaidUserIdMatched,
        RequestedCheck: requestphotolist?.includes(item.userId)
          ? 'Requested photo'
          : 'Request photo',
        photoUserIdMatchedmessage: photoUserIdMatched
          ? 'Only to Interest Sent/Accepted'
          : 'Only to Paid Matches',
        navigateFrom: 'AcceptedScreen'
      });
    };

    const handleGetUserImages = async () => {
      try {
        const data = await getUserImagesRequest.mutateAsync({
          userId: item.userId,
        });

        if (data?.length > 0) {
          const formattedData = data.map(
            ({ profilePhoto }: { profilePhoto: any }) => ({
              url: profilePhoto,
              width: wp('100'),
              height: hp('50'),
            }),
          );

          setListViewProfile(formattedData);
          setModalVisible(true);
        }
      } catch (error) {
        console.error('Error fetching user images:', error);
      }
    };

    const handleRequestPhoto = async () => {
      try {
        const data = await requestphotoMutation.mutateAsync({
          notificationId: item.userId,
          userId: userInformation.userId,
          content: 'photo',
        });

        if (data) {
          queryClient.invalidateQueries({ queryKey: ['photoHoroList'] });
        }
      } catch (error) {
        console.error('Error requesting photo:', error);
      }
    };

    const handleDecline = async () => {
      try {
        const data = await declineMutation.mutateAsync({
          blocked_mem: item.userId,
        });

        console.log(data, 'data');

        if (data) {
          Toast.show({
            type: 'success',
            text1: `${data}`,
          });
        }
      } catch (error) {
        console.error('Error declining request:', error);
      }
    };

    const handleUpdateViewCount = async () => {
      if (!subscriptionStatus) {
        setContactmodalVisible(true);
        return;
      }

      try {
        setCurrentUserData(item);
        const data = await updateViewCountMutation.mutateAsync({
          userId: userInformation?.userId,
          contactViewId: item?.userId,
        });

        console.log('Profile Viewed!', data);
        setContactmodalVisible1(true);
        setContactmodalVisible(false);
        setcontactViewPhonenumber(JSON.parse(data));
      } catch (error) {
        console.error('Error updating view count:', error);
      }
    };

    const handleDeclineInterestRequest = async () => {
      try {
        const declineResponse =
          await declineInterestRequestMutation.mutateAsync({
            declined_mem: item.userId,
          });

        if (declineResponse) {
          const acceptResponse = await AcceptCancelRequestMutation.mutateAsync({
            accepted_mem: item.userId,
          });

          if (acceptResponse) {
            await Promise.all([
              queryClient.invalidateQueries({ queryKey: ['Activity'] }),
              queryClient.invalidateQueries({ queryKey: ['accepteListData'] }),
              queryClient.invalidateQueries({ queryKey: ['declineList'] }),
              queryClient.invalidateQueries({ queryKey: ['theyDeclineList'] }),
            ]);
          }
          await queryClient.invalidateQueries({ queryKey: ['receivdtListData'] });
        }
      } catch (error) {
        console.error('Error handling decline request:', error);
      }
    };

    const handleMessagesNavigation = () => {
      navigation.navigate('Message', {
        screen: 'MessageScreen',
        params: { Chatuser: item, activeScreen: 'AcceptedScreen' },
      });
    };

    return (
      <View
        style={{
          height: height - 70,
          borderRadius: 10,
        }}>
        <TouchableOpacity activeOpacity={0.8} onPress={handlePress}>
          <ImageBackground
            resizeMode="cover"
            blurRadius={photoUserIdMatched ? 10 : 0}
            source={{
              uri: item?.profilePhoto
                ? `${item?.profilePhoto}`
                : userInformation.gender == 'Male'
                  ? WOMANProfile_URL
                  : MANProfile_URL,
            }}
            style={[
              styles.personImage,
              {
                overflow: 'hidden',

                borderWidth: isPaidUser ? 5 : 0,
                borderColor: isPaidUser ? MyColor.paidColor : 'transparent',
              },
            ]}>
            <View
              style={{ flexDirection: `row`, justifyContent: 'space-between' }}>
              <LoveHeart matchPercentage={item.matchPercentage} />
              {item?.profilePhoto && (
                <View
                  style={{
                    alignItems: 'flex-end',
                    marginRight: wp('3'),
                  }}>
                  {photoUserIdMatched ? null : (
                    // <TouchableOpacity
                    //   activeOpacity={0.8}
                    //   onPress={handleGetUserImages}>
                    //   <ImageCountDisplay
                    //     imageCount={item?.imageCount}
                    //     isPending={getUserImagesRequest.isPending}
                    //   />
                    // </TouchableOpacity>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => {
                        if (!subscriptionStatus) {
                          // Alert.alert(
                          //   'Upgrade Required',
                          //   'Please upgrade your subscription to view this feature.',
                          //   [
                          //     {text: 'Cancel', style: 'cancel'},
                          //     {
                          //       text: 'Upgrade Now',
                          //       onPress: () =>
                          //         navigation.navigate('SubscribeScreen'),
                          //     },
                          //   ],
                          // );
                          setIsAlertVisible(true);
                          return; // 🚫 stop further execution
                        }

                        // ✅ If subscribed, fetch images
                        getUserImagesRequest.mutate(
                          { userId: item.userId },
                          {
                            onSuccess: data => {
                              console.log('Fetched images data =====>', data);

                              if (data.length > 0) {
                                // const data1 = data.map(
                                //   (val: {profilePhoto: any}) =>
                                //     val?.profilePhoto,
                                // );
                                // console.log('Data1 after mapping =====>', data1);

                                // const formattedData = data1.map(
                                //   (url: string) => ({
                                //     url: `${url}`,
                                //     width: wp('100'),
                                //     height: hp('50'),
                                //   }),
                                // );

                                // Create a Set to avoid duplicates
                                const uniqueUrlsSet = new Set();

                                // Always start with the main profilePhoto
                                if (item?.profilePhoto) {
                                  uniqueUrlsSet.add(item.profilePhoto);
                                }

                                // Add the rest of the fetched images
                                data.forEach((val: { profilePhoto: string }) => {
                                  if (val?.profilePhoto) {
                                    uniqueUrlsSet.add(val.profilePhoto);
                                  }
                                });

                                // Convert Set to Array
                                const uniqueUrls = Array.from(
                                  uniqueUrlsSet,
                                ) as string[];

                                const formattedData = uniqueUrls.map(
                                  (url: string) => ({
                                    url: `${url}`,
                                    width: wp('100'),
                                    height: hp('80'),
                                  }),
                                );

                                console.log(
                                  'Formatted data for ImageViewer =====>',
                                  formattedData,
                                );

                                setListViewProfile(formattedData);
                                setModalVisible(true);
                              }
                            },
                          },
                        );
                      }}>
                      <ImageCountDisplay
                        imageCount={item?.imageCount}
                        isPending={getUserImagesRequest.isPending}
                      />
                    </TouchableOpacity>
                  )}
                </View>
              )}
            </View>

            {isAlertVisible && (
              <SubscriptionAlert
                isVisible={isAlertVisible}
                onClose={() => setIsAlertVisible(false)}
                onUpgrade={() => {
                  setIsAlertVisible(false);
                  navigation.navigate('SubscribeScreen');
                }}
              />
            )}
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flex: 1,
              }}>
              {!item?.profilePhoto && (
                <RequestPhotoButton
                  isRequested={requestphotolist?.includes(item.userId)}
                  isLoading={requestphotoMutation.isPending}
                  onPress={() => {
                    requestphotoMutation.mutate(
                      {
                        notificationId: item.userId,
                        userId: userInformation.userId,
                        content: 'photo',
                      },
                      {
                        onSuccess: data => {
                          if (data) {
                            queryClient.invalidateQueries({
                              queryKey: ['photoHoroList'],
                            });
                          }
                        },
                      },
                    );
                  }}
                />
              )}

              {item?.profilePhoto && PaidUserIdMatched && (
                <>
                  <MyIcon
                    name={'eye-off-outline'}
                    size={wp('8')}
                    color={'#fff'}
                  />
                  <BaseText
                    text={
                      photoHideListdata?.paidUserIds.includes(item?.userId)
                        ? 'Only to Paid Matches'
                        : 'Only to Interest Sent/Accepted'
                    }
                    style={{ fontSize: wp('5'), top: hp('1') }}
                  />
                </>
              )}
            </View>

            {item?.paidUser == 'Astro' ||
              item?.paidUser == 'Relationship Counsellor' ? null : isPaidUser ? (
                <SubscriptionBadge labelText={item?.paidUser} />
              ) : null}

            <View
              style={{
                justifyContent: 'flex-end',
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                paddingTop: hp('0.8'),
              }}>
              <View style={styles.personInfoContainer}>
                <PersonUserid
                  userIDText={item?.userId}
                  userIDCopy={item?.userId}
                />
                <PersonInfoRow label="Manglik:" value={item?.manglikStatus} />
              </View>
              <View style={styles.personInfoContainer}>
                <PersonInfoRow label="Name:" value={item?.username} />
                <PersonInfoRow label="Marital:" value={item?.maritalStatus} />
              </View>
              <View style={styles.personInfoContainer}>
                <PersonInfoRow label="Height:" value={item?.height} />
                <PersonInfoRow
                  label="Age:"
                  value={`${item?.age ?? ''} ${item?.age ? 'years' : ''}`}
                />
              </View>

              <View style={styles.personInfoContainer}>
                <PersonInfoRow label="Salary:" value={item.incomeRange} />
                <PersonInfoRow label="State:" value={item?.state} />
              </View>

              {item?.isOnline == 'Online' && <OnlineStatus />}

              <LinearGradient
                colors={['#E08C3F', '#D82F8A']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.gradient]}>
                <View style={styles.iconRow}>
                  <TouchableOpacity onPress={handleMessagesNavigation}>
                    <View style={{ marginLeft: wp('2') }}>
                      <Icon name="message1" size={20} color="#fff" />
                    </View>
                    <Text style={styles.textColor}>Chat</Text>
                  </TouchableOpacity>

                  <View>
                    <TouchableOpacity onPress={handleDecline}>
                      {declineMutation.isPending ? (
                        <ActivityIndicator size="large" color="#fff" />
                      ) : (
                        <>
                          <TouchableOpacity>
                            {usecontactViewIdProfileMutation.isPending ? (
                              <ActivityIndicator size="large" color="#fff" />
                            ) : (
                              <TouchableOpacity onPress={handleUpdateViewCount}>
                                <View style={{ marginLeft: wp('4') }}>
                                  <MyIcon name="call" size={20} color="#fff" />
                                </View>
                                <Text style={styles.textColor}>Contact</Text>
                              </TouchableOpacity>
                            )}
                          </TouchableOpacity>
                        </>
                      )}
                    </TouchableOpacity>
                  </View>
                  <View>
                    <TouchableOpacity onPress={handleDecline}>
                      {declineMutation.isPending ? (
                        <ActivityIndicator size="large" color="#fff" />
                      ) : (
                        <>
                          <TouchableOpacity
                            onPress={handleDeclineInterestRequest}>
                            {declineInterestRequestMutation.isPending ? (
                              <ActivityIndicator size="large" color="#fff" />
                            ) : (
                              <>
                                <View style={{ marginLeft: wp('10') }}>
                                  <MyIcon name="close" size={20} color="#fff" />
                                </View>
                                <Text style={styles.textColor}>
                                  Decline Interest
                                </Text>
                              </>
                            )}
                          </TouchableOpacity>
                        </>
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
              </LinearGradient>
            </View>
          </ImageBackground>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <BackgroundComponent
      headerShow={false}
      GoBacktitle="Accepted"
      contentStyles={styles.customContent}
      onPressBack={() => {
        navigation.goBack();
      }}>
      <>
        <BottomModal
          visible={ContactmodalVisible}
          onClose={() => setContactmodalVisible(false)}>
          <View style={{ height: hp('30') }}>
            <View style={{ alignItems: 'flex-end' }}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setContactmodalVisible(false);
                }}>
                <MyIcon name="close-circle" size={30} color="#000" />
              </TouchableOpacity>
            </View>

            <>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setContactmodalVisible(false);
                  navigation.navigate('Subscribe', {
                    screen: 'SubscribeScreen',
                  });
                }}>
                <Text style={styles.viewText}>Upgrade</Text>
              </TouchableOpacity>
            </>
          </View>
        </BottomModal>

        <BottomModal
          visible={ContactmodalVisible1}
          onClose={() => setContactmodalVisible1(false)}>
          <View>
            <View style={{ alignItems: 'flex-end' }}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setContactmodalVisible1(false);
                  setViewContacts(false);
                }}>
                <MyIcon name="close-circle" size={30} color="#000" />
              </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <Image
                source={{
                  uri:
                    currentUserData?.profilePhoto == '' ||
                      currentUserData?.profilePhoto == null
                      ? Profile_URL
                      : `${currentUserData?.profilePhoto}`,
                }}
                style={{
                  overflow: 'hidden',
                }}
                height={hp('12')}
                width={wp('25')}
                resizeMode="cover"
                borderRadius={wp('20')}
              />
              <View style={styles.infoContainer}>
                <Text style={styles.userNameStyle}>
                  {currentUserData?.username} {'\n'}
                  {''}
                  {'\n'}
                  <Text style={styles.details}>
                    {currentUserData?.age} years, {currentUserData?.height}
                  </Text>
                  {'\n'}
                  <Text style={styles.details}>
                    {currentUserData?.maritalStatus}
                  </Text>
                  {'\n'}
                  <Text numberOfLines={1} style={styles.details}>
                    {currentUserData?.incomeRange}
                  </Text>
                </Text>
              </View>
            </View>
            {!contactViewPhonenumber?.phoneNumber && !viewContacts
              ? contactViewPhonenumber?.message && (
                <View style={{ marginVertical: hp(1) }}>
                  <View style={{ flexDirection: 'row' }}>
                    <View style={{ width: '90%' }}>
                      {parts?.[0] && (
                        <View style={{ flexDirection: 'row', marginLeft: 5 }}>
                          {parts?.[0] == 'Phone number Hidden By User.' ? (
                            <MyIcon name="call" size={18} color="gray" />
                          ) : (
                            <DotIcon
                              name={'dot-fill'}
                              size={18}
                              color={'gray'}
                            />
                          )}
                          <Text
                            style={[
                              styles.phoneNumber,
                              {
                                marginLeft: wp('3%'),
                                marginBottom: 5,
                                color:
                                  parts?.[0] == 'Phone number Hidden By User.'
                                    ? '#000'
                                    : 'gray',
                              },
                            ]}>
                            {parts?.[0]}
                          </Text>
                        </View>
                      )}
                      {parts?.[1] && (
                        <View style={{ flexDirection: 'row', marginLeft: 5 }}>
                          <DotIcon
                            name={'dot-fill'}
                            size={18}
                            color={'gray'}
                          />
                          <Text
                            style={[
                              styles.phoneNumber,
                              {
                                marginLeft: wp('3%'),
                                marginBottom: 5,
                                color: 'gray',
                              },
                            ]}>
                            {parts?.[1]}
                          </Text>
                        </View>
                      )}
                      {parts?.[2] && (
                        <View style={{ flexDirection: 'row', marginLeft: 5 }}>
                          <DotIcon
                            name={'dot-fill'}
                            size={18}
                            color={'gray'}
                          />
                          <Text
                            style={[
                              styles.phoneNumber,
                              {
                                marginLeft: wp('3%'),
                                marginBottom: 5,
                                color: 'gray',
                              },
                            ]}>
                            {parts?.[2]}
                          </Text>
                        </View>
                      )}
                      {parts?.[3] && (
                        <View style={{ flexDirection: 'row', marginLeft: 5 }}>
                          <DotIcon
                            name={'dot-fill'}
                            size={18}
                            color={'gray'}
                          />
                          <Text
                            style={[
                              styles.phoneNumber,
                              {
                                marginLeft: wp('3%'),
                                marginBottom: 5,
                                color: 'gray',
                              },
                            ]}>
                            {parts?.[3]}
                          </Text>
                        </View>
                      )}
                      {parts?.[4] && (
                        <View style={{ flexDirection: 'row', marginLeft: 5 }}>
                          <DotIcon
                            name={'dot-fill'}
                            size={18}
                            color={'gray'}
                          />
                          <Text
                            style={[
                              styles.phoneNumber,
                              {
                                marginLeft: wp('3%'),
                                marginBottom: 5,
                                color: 'gray',
                              },
                            ]}>
                            {parts?.[4]}
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                </View>
              )
              : null}
            {!contactViewPhonenumber?.phoneNumber ? (
              !viewContacts && (
                <View style={{ alignItems: 'center' }}>
                  <CustomButton
                    gradient={{
                      height: hp('4%'),
                      borderRadius: 4,
                      marginTop: hp('0%'),
                      marginRight: wp('3'),
                      width: wp('30%'),
                    }}
                    disabled={false}
                    colors={['#E08C3F', '#D82F8A']}
                    title={'View'}
                    onPress={() => setViewContacts(true)}
                    buttonTextStyle={{ color: '#fff', fontSize: hp('1.6%') }}
                  />
                </View>
              )
            ) : (
              <>
                <View
                  style={[styles.phoneContainer, { flexDirection: 'column' }]}>
                  {contactViewPhonenumber?.phoneNumber ? (
                    <View
                      style={[styles.phoneContainer, { alignItems: 'center' }]}>
                      <MyIcon name="call" size={30} color="#000" />
                      <Text style={styles.phoneNumber}>
                        {contactViewPhonenumber?.phoneNumber !==
                          'Phone number is hidden' && 'Phone no. \n'}
                        {contactViewPhonenumber?.phoneNumber}
                      </Text>
                    </View>
                  ) : (
                    <View
                      style={[styles.phoneContainer, { alignItems: 'center' }]}>
                      <MyIcon name="call" size={30} color="#000" />
                      <Text
                        style={[styles.phoneNumber, { marginLeft: wp('3%') }]}>
                        Phone number is hidden by user.
                      </Text>
                    </View>
                  )}
                  {contactViewPhonenumber?.phoneNumber ==
                    'Phone number is hidden' ? (
                    <>
                      <View style={styles.phoneContainer}>
                        <MyIcon name="mail" size={30} color="#000" />
                        <Text style={styles.phoneNumber}>
                          Email {'\n'}
                          {contactViewPhonenumber?.email || '...'}
                        </Text>
                      </View>
                      <View style={styles.phoneContainer}>
                        <MyIcon name="logo-instagram" size={30} color="#000" />
                        <Text style={styles.phoneNumber}>
                          Instagram id. {'\n'}
                          {contactViewPhonenumber?.instagramId || '...'}
                        </Text>
                      </View>
                    </>
                  ) : null}
                </View>
              </>
            )}
            {viewContacts ? (
              <>
                {usecontactViewIdProfileMutation.isPending ? (
                  <></>
                ) : contactViewPhonenumber?.phoneNumber == undefined ? (
                  <>
                    <View style={styles.phoneContainer}>
                      <MyIcon name="mail" size={30} color="#000" />
                      <Text style={styles.phoneNumber}>
                        Email {'\n'}
                        {contactViewPhonenumber?.email || '...'}
                      </Text>
                    </View>
                    <View style={styles.phoneContainer}>
                      <MyIcon name="logo-instagram" size={30} color="#000" />
                      <Text style={styles.phoneNumber}>
                        Instagram id. {'\n'}
                        {contactViewPhonenumber?.instagramId || '...'}
                      </Text>
                    </View>
                  </>
                ) : null}
              </>
            ) : null}
          </View>
        </BottomModal>

        <CustomModal
          cancelokCheck={true}
          modalContainer={{ paddingTop: 0, margin: 0 }}
          modalStyle={{
            padding: 0,
            height: hp('100%'),
            width: wp('100%'),
          }}
          isVisible={isModalVisible}
          onCancelPress={handleCancel}
          onBackButtonPress={() => {
            setModalVisible(false);
          }}>
          <View style={{ flex: 1 }}>
            <ImageViewer imageUrls={Zommimages} />
          </View>
        </CustomModal>
      </>
      <Container style={{ flex: 1 }}>
        {isLoading ? (
          <View
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <LoadingSpinner />
          </View>
        ) : (
          <View style={{ flex: 1 }}>
            <CustomFlatList
              showsVerticalScrollIndicator={false}
              getItemLayout={(data, index) => ({
                length: height - 70,
                offset: height - 70 * index,
                index,
              })}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
              decelerationRate={0.8}
              snapToInterval={height - 70}
              style={{ flex: 1 }}
              data={accepteList}
              renderItem={renderItems}
              keyExtractor={item => item?.id?.toString()}
              ListEmptyComponent={() => {
                return (
                  <NotFound
                    label2check={true}
                    sourceImg={ImageUtils.Img.ACCEPTNOTICON}
                    label1={`Find your accepted connections here`}
                    label2={`Reach out & respond to profiles by sending or accepting interests to increase your acceptances`}
                    showViewMatches={true}
                    goBackPress={() => {
                      navigation.navigate('Home', {
                        screen: 'HomeScreen',
                      });
                    }}
                  />
                );
              }}
              scrollEnabled={accepteList?.length == 1 ? false : true}
            />
          </View>
        )}
      </Container>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    flex: 1,
    marginTop: hp('5'),
  },
  personImage: {
    height: hp('75%'),
    borderRadius: wp('5'),
    elevation: 2,
    shadowColor: '#fff',
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  personInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginLeft: wp('2'),
  },
  gradient: {
    height: hp('8.5%'),
    borderRadius: wp(3),
    marginTop: hp('1.5'),
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp('5'),
    marginTop: hp('1'),
    marginBottom: hp('0.5'),
  },
  textColor: {
    color: '#fff',
    fontSize: wp('3.5'),
    marginTop: hp('0.8'),
  },
  deductText: {
    color: '#000',
    fontSize: wp('4%'),
    textAlign: 'center',
    marginTop: hp('3'),
    marginBottom: hp('3'),
  },
  viewText: {
    color: 'red',
    fontSize: wp('5%'),
    fontWeight: '700',
    textDecorationLine: 'underline',
    marginTop: hp('5%'),
    textAlign: 'center',
  },
  infoContainer: {
    marginBottom: hp('3%'),
    marginLeft: wp('5'),
  },
  userNameStyle: {
    color: '#000',
    fontWeight: '500',
  },
  details: {
    color: 'gray',
  },
  phoneContainer: {
    flexDirection: 'row',
    marginVertical: hp('1%'),
  },
  phoneNumber: {
    marginLeft: wp('5%'),
    fontWeight: '500',
  },
  titleStyle: {
    fontSize: hp('4%'),
    fontWeight: '500',
    color: '#000',
    paddingBottom: hp('2%'),
    borderBottomWidth: 2,
    marginBottom: hp('3'),
    borderBottomColor: '#808080',
  },
  requestPhotoButton: {
  },
  requestPhotoText: {
    fontSize: wp('5'),
    borderWidth: 1.5,
    borderColor: '#000',
    paddingVertical: hp('1'),
    paddingHorizontal: wp('2'),
    borderRadius: wp('2'),
    color: '#000',
  }
});

export default AddDeclineScreen;
