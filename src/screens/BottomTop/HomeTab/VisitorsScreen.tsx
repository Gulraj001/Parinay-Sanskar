import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
  ActivityIndicator,
  useWindowDimensions,
  ToastAndroid,
  RefreshControl,
  Dimensions,
  Alert,
} from 'react-native';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import ToggleButton from '../../../components/ToggleButton';
import LinearGradient from 'react-native-linear-gradient';
import IconFontisto from 'react-native-vector-icons/Fontisto';
import Icon from 'react-native-vector-icons/AntDesign';
import {
  matchingVisiterListDataFetch,
  useIvisitedProfileId,
  usevisitProfileDataFetch,
} from '../../../request/visitApi';
import { useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import {
  sendInterest,
  useActivityDrawer,
  useApiphotoHideList,
  useApiphotoHoroList,
  useCancelRequest,
  useDecline,
  useDeclineInterestRequest,
  useShortlist,
  useUnShortlist,
  useunBlockedRequest,
} from '../../../request/quickaction';
import { ImageUtils } from '../../../utills/ImageUtils';
import { userequestphoto } from '../../../request/requestPhotoApi';
import { useUserDataFetch } from '../../../request/useRegister';
import MyIcon from '../../../components/MyIcon';
import { useCustomNavigation } from '../../../components/useCustomNavigation';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import { fetchUserImagesById } from '../../../request/ProfileUpload';
import {
  MANProfile_URL,
  Profile_URL,
  WOMANProfile_URL,
} from '../../../environment/apiConfig';
import Clipboard from '@react-native-clipboard/clipboard';
import NotFound from '../../../components/NotFound';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import Iconblock from 'react-native-vector-icons/Entypo';
import BackgroundComponent from '../../../components/BackgroundComponent';
import PersonUserid from '../../../components/PersonUserid';
import PersonInfoRow from '../../../components/PersonInfoRow';
import BaseText from '../../../components/BaseText';
import CustomModal from '../../../components/CustomModal';
import ImageViewer from 'react-native-image-zoom-viewer';
import LoadingSpinner from '../../../components/LoadingSpinner';
import { useIsFocused } from '@react-navigation/native';
import ImageCountDisplay from '../../../components/ImageCountDisplay';
import LoveHeart from '../../../components/LoveHeart';
import {
  sendFCMNotification,
  userOAuth20tokenFetch,
} from '../../../request/notificationApi';
import OnlineStatus from '../../../components/OnlineStatus';
import { MyColor } from '../../../utills/colors';
import SubscriptionBadge from '../../../components/SubscriptionBadge';
import BlockedActionButtons from './BlockedActionButtons';
import { useFetchUserSubscriptionStatus } from '../../../request/razorpayApi';
import { navigate } from '../../../utills/Navigations/NavigationService';
import SubscriptionAlert from '../../../components/Subscription';
import RequestPhotoButton from '../../../components/RequestBtn';

const VisitorsScreen: React.FC = () => {
  const queryClient = useQueryClient();
  const navigation = useCustomNavigation();

  const { data: visitListData, isLoading } = usevisitProfileDataFetch();
  const { data: matchingListData } = matchingVisiterListDataFetch();

  const { data: IvisitedListData } = useIvisitedProfileId();

  const { requestphotoMutation } = userequestphoto();
  const { data: userInformation, refetch } = useUserDataFetch();

  const [isEnabled, setIsEnabled] = useState(false);

  const [isAlertVisible, setIsAlertVisible] = useState(false);

  const toggleSwitch = () => {
    setIsEnabled(previousState => !previousState);
  };

  const isFocused = useIsFocused();

  useEffect(() => {
    if (isEnabled) {
      queryClient.invalidateQueries({ queryKey: ['matchingVisiterList'] });
      queryClient.invalidateQueries({ queryKey: ['iVisitList'] });
      queryClient.invalidateQueries({ queryKey: ['visitListProfile'] });
      queryClient.invalidateQueries({ queryKey: ['photohideList'] });
      queryClient.invalidateQueries({ queryKey: ['photoHoroList'] });
    } else {
      queryClient.invalidateQueries({ queryKey: ['matchingVisiterList'] });
      queryClient.invalidateQueries({ queryKey: ['iVisitList'] });
      queryClient.invalidateQueries({ queryKey: ['visitListProfile'] });
      queryClient.invalidateQueries({ queryKey: ['photohideList'] });
      queryClient.invalidateQueries({ queryKey: ['photoHoroList'] });
    }
  }, [isEnabled, isFocused]);

  const matchingListlength =
    matchingListData?.length == undefined || matchingListData?.length == 0
      ? ''
      : `(${matchingListData?.length})`;
  const visitListlength =
    visitListData?.length == undefined || visitListData?.length == 0
      ? ''
      : `(${visitListData?.length})`;
  const ivisitListlength =
    IvisitedListData?.length == undefined || IvisitedListData?.length == 0
      ? ''
      : `(${IvisitedListData?.length})`;

  const layout = useWindowDimensions();

  const [index, setIndex] = React.useState<number>(0);
  const [routes] = React.useState<{ key: string; title: string }[]>([
    { key: 'first', title: 'VIEWED BY OTHERS' },
    { key: 'second', title: 'VIEWED BY ME' },
  ]);

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      queryClient.invalidateQueries({ queryKey: ['matchingVisiterList'] });
      queryClient.invalidateQueries({ queryKey: ['iVisitList'] });
      queryClient.invalidateQueries({ queryKey: ['visitListProfile'] });
      queryClient.invalidateQueries({ queryKey: ['photohideList'] });
      queryClient.invalidateQueries({ queryKey: ['photoHoroList'] });
      setRefreshing(false);
    }, 1000);
  }, []);

  const { height } = Dimensions.get('window');

  const FirstRoute = React.memo(() => {
    const { getUserImagesRequest } = fetchUserImagesById();

    const { data: photoHideListdata } = useApiphotoHideList();
    const { data: photoHoroLisdata } = useApiphotoHoroList();

    const UserIdsBlurImage = photoHideListdata?.userIds || [];
    const UserIdsPaidBlurImage = photoHideListdata?.paidUserIds || [];
    const { sendInterestMutation } = sendInterest();
    const { sendInterestMutation: sendInterestMutationChat } = sendInterest();

    const { shortlistMutation } = useShortlist();
    const { declineMutation } = useDecline();
    const { useunShortlistMutation } = useUnShortlist();
    const { data: activityDrawerList } = useActivityDrawer();
    const { cancelRequestMutation } = useCancelRequest();
    const { unBlockedRequestMutation } = useunBlockedRequest();

    const [isModalVisible, setModalVisible] = useState(false);
    const [ListViewProfile, setListViewProfile] = useState();
    const { data: subscriptionStatus } = useFetchUserSubscriptionStatus();
    const toggleModal = () => {
      setModalVisible(!isModalVisible);
    };

    const handleCancel = () => {
      toggleModal();
    };

    const Zommimages = ListViewProfile;
    const { declineInterestRequestMutation } = useDeclineInterestRequest();

    return (
      <React.Fragment>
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
        <View style={styles.profileVisitorContainer}>
          <View style={styles.header}>
            <Text style={styles.titleStyle}>Matching Profile Visitors</Text>
            <ToggleButton onPress={toggleSwitch} isEnabled={isEnabled} />
          </View>
        </View>
        <FlatList
          showsVerticalScrollIndicator={false}
          getItemLayout={(data, index) => ({
            length: hp('75%'), // Standardized height
            offset: hp('75%') * index, // Offset based on new height
            index,
          })}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          decelerationRate={0.8}
          snapToInterval={hp('75%')} // Match the item height
          snapToAlignment="start"
          overScrollMode="never" // Prevent overscroll
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent:
              (isEnabled
                ? matchingListData?.length
                : IvisitedListData?.length) === 1
                ? 'center'
                : 'flex-start',
            minHeight: height, // Fill the screen
            paddingBottom: hp('2%'), // Small padding to avoid cutting off the last item
          }}
          style={{ flex: 1, marginTop: hp('1') }}
          data={isEnabled ? matchingListData : IvisitedListData}
          renderItem={({ item }) => {
            const isPaidUser = item?.paidUser !== 'inactive';
            const photoUserIdMatched = UserIdsBlurImage?.includes(item?.userId);
            const PaidUserIdMatched = UserIdsPaidBlurImage?.includes(
              item?.userId,
            );
            const requestphotolist = photoHoroLisdata
              ?.filter((item: any) => item.content === 'photo')
              .map((item: any) => item.userId);
            let fixedshortlistedArray = activityDrawerList.shortlisted_mem
              .split(',')
              .filter((item: string) => item !== '');
            const shortlistedCheck = fixedshortlistedArray.includes(
              item.userId,
            );
            let fixedsend_memArray = activityDrawerList.send_mem
              .split(',')
              .filter((item: string) => item !== '');
            const send_memCheck = fixedsend_memArray.includes(item.userId);
            let fixedblockedArray = activityDrawerList.blocked_mem
              .split(',')
              .filter((item: string) => item !== '');
            const blockedCheck = fixedblockedArray.includes(item.userId);

            return (
              <View
                style={{
                  height: hp('75%'), // Standardized height
                  borderRadius: 10,
                  marginHorizontal: wp('5'),
                }}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    navigation.navigate('CandidatedetailsScreen', {
                      Candidatedetails: item,
                      photoUserIdMatched: photoUserIdMatched,
                      PaidUserIdMatched: PaidUserIdMatched,
                      RequestedCheck: requestphotolist?.includes(item.userId)
                        ? 'Requested photo'
                        : 'Request photo',
                      photoUserIdMatchedmessage: photoUserIdMatched
                        ? 'Only to Interest Sent/Accepted'
                        : 'Only to Paid Matches',
                      navigateFrom: 'VisitorsScreen',
                    });
                  }}>
                  <ImageBackground
                    resizeMode="cover"
                    // blurRadius={photoUserIdMatched || PaidUserIdMatched ? 8 : 0}
                    blurRadius={
                      item?.profilePhoto &&
                        (photoUserIdMatched || PaidUserIdMatched)
                        ? 8
                        : 0
                    }
                    source={{
                      uri: item?.profilePhoto
                        ? `${item?.profilePhoto}`
                        : userInformation.gender === 'Male'
                          ? WOMANProfile_URL
                          : MANProfile_URL,
                    }}
                    style={[
                      styles.personImage,
                      {
                        overflow: 'hidden',
                        borderWidth: isPaidUser ? 5 : 1,
                        borderColor: isPaidUser
                          ? MyColor.paidColor
                          : 'transparent',
                      },
                    ]}>
                    {/* Rest of the existing renderItem content remains unchanged */}
                    <View
                      style={{
                        flexDirection: `row`,
                        justifyContent: 'space-between',
                      }}>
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
                            //   onPress={() => {
                            //     getUserImagesRequest.mutate(
                            //       {userId: item.userId},
                            //       {
                            //         onSuccess: data => {
                            //           if (data.length > 0) {
                            //             const data1 = data?.map(
                            //               (val: {profilePhoto: any}) =>
                            //                 val.profilePhoto,
                            //             );
                            //             const formattedData = data1?.map(
                            //               (url: string) => ({
                            //                 url: `${url}`,
                            //                 width: wp('100'),
                            //                 height: hp('50'),
                            //               }),
                            //             );
                            //             setListViewProfile(formattedData);
                            //             setModalVisible(true);
                            //           }
                            //         },
                            //       },
                            //     );
                            //   }}>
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
                                  //         navigation.navigate(
                                  //           'SubscribeScreen',
                                  //         ),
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
                                      console.log(
                                        'Fetched images data =====>',
                                        data,
                                      );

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
                                        data.forEach(
                                          (val: { profilePhoto: string }) => {
                                            if (val?.profilePhoto) {
                                              uniqueUrlsSet.add(
                                                val.profilePhoto,
                                              );
                                            }
                                          },
                                        );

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
                      {item?.profilePhoto && photoUserIdMatched && (
                        <>
                          <MyIcon
                            name={'eye-off-outline'}
                            size={wp('8')}
                            color={'#fff'}
                          />
                          <BaseText
                            text={
                              Array.isArray(photoHideListdata?.paidUserIds) &&
                                photoHideListdata.paidUserIds.includes(
                                  item?.userId,
                                )
                                ? 'Only to Paid Matches'
                                : 'Only to Interest Sent/Accepted'
                            }
                            style={{ fontSize: wp('5'), top: hp('1') }}
                          />
                        </>
                      )}
                    </View>
                    {item?.paidUser === 'Astro' ||
                      item?.paidUser ===
                      'Relationship Counsellor' ? null : isPaidUser ? (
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
                        <PersonInfoRow
                          label="Manglik:"
                          value={item?.manglikStatus}
                        />
                      </View>
                      <View style={styles.personInfoContainer}>
                        <PersonInfoRow label="Name:" value={item?.username} />
                        <PersonInfoRow
                          label="Marital:"
                          value={item?.maritalStatus}
                        />
                      </View>
                      <View style={styles.personInfoContainer}>
                        <PersonInfoRow label="Height:" value={item?.height} />
                        <PersonInfoRow
                          label="Age:"
                          value={`${item?.age ?? ''} ${item?.age ? 'years' : ''
                            }`}
                        />
                      </View>
                      <View style={styles.personInfoContainer}>
                        <PersonInfoRow
                          label="Salary:"
                          value={item.incomeRange}
                        />
                        <PersonInfoRow label="State:" value={item?.state} />
                      </View>
                      {item?.isOnline === 'Online' && <OnlineStatus />}
                      {blockedCheck && (
                        <BlockedActionButtons
                          item={item}
                          declineMutation={declineMutation}
                          unBlockedRequestMutation={
                            declineInterestRequestMutation
                          }
                          queryClient={queryClient}
                          userInformation={userInformation}
                          blockedCheck={blockedCheck}
                          unBlockeonPress={() => {
                            unBlockedRequestMutation.mutate(
                              { blocked_mem: item.userId },
                              {
                                onSuccess: data => {
                                  if (data) {
                                    queryClient.invalidateQueries({
                                      queryKey: ['Activity'],
                                    });
                                    queryClient.invalidateQueries({
                                      queryKey: ['blockList'],
                                    });
                                  }
                                },
                              },
                            );
                          }}
                        />
                      )}
                      {!blockedCheck && (
                        <LinearGradient
                          colors={['#E08C3F', '#D82F8A']}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          style={styles.gradient}>
                          <View style={styles.iconRow}>
                            {send_memCheck ? (
                              <TouchableOpacity
                                onPress={() => {
                                  cancelRequestMutation.mutate(
                                    { send_mem: item.userId },
                                    {
                                      onSuccess: (data: any) => {
                                        if (data) {
                                          queryClient.invalidateQueries({
                                            queryKey: ['Activity'],
                                          });
                                        }
                                      },
                                    },
                                  );
                                }}>
                                {cancelRequestMutation.isPending ? (
                                  <ActivityIndicator
                                    size="large"
                                    color="#fff"
                                  />
                                ) : (
                                  <>
                                    <View style={{ marginLeft: wp('8') }}>
                                      <MyIcon
                                        name="chatbox-ellipses-outline"
                                        size={20}
                                        color="#fff"
                                      />
                                    </View>
                                    <Text style={styles.textColor}>
                                      Cancel Interest
                                    </Text>
                                  </>
                                )}
                              </TouchableOpacity>
                            ) : (
                              <TouchableOpacity
                                onPress={() => {
                                  sendInterestMutation.mutate(
                                    { send_mem: item.userId },
                                    {
                                      onSuccess: data => {
                                        if (data) {
                                          queryClient.invalidateQueries({
                                            queryKey: ['Activity'],
                                          });
                                          queryClient.invalidateQueries({
                                            queryKey: ['shortList'],
                                          });
                                        }
                                      },
                                    },
                                  );
                                }}>
                                {sendInterestMutation.isPending ? (
                                  <ActivityIndicator
                                    size="large"
                                    color="#fff"
                                  />
                                ) : (
                                  <>
                                    <View style={{ marginLeft: wp('6') }}>
                                      <IconFontisto
                                        name="email"
                                        size={20}
                                        color="#fff"
                                      />
                                    </View>
                                    <Text style={styles.textColor}>
                                      Send interest
                                    </Text>
                                  </>
                                )}
                              </TouchableOpacity>
                            )}
                            <View>
                              {shortlistedCheck ? (
                                <TouchableOpacity
                                  onPress={() => {
                                    useunShortlistMutation.mutate(
                                      { shortlisted_mem: item.userId },
                                      {
                                        onSuccess: data => {
                                          if (data) {
                                            queryClient.invalidateQueries({
                                              queryKey: ['Activity'],
                                            });
                                            queryClient.invalidateQueries({
                                              queryKey: ['shortList'],
                                            });
                                          }
                                        },
                                      },
                                    );
                                  }}>
                                  {useunShortlistMutation.isPending ? (
                                    <ActivityIndicator
                                      size="large"
                                      color="#fff"
                                    />
                                  ) : (
                                    <>
                                      <View style={{ marginLeft: wp('5') }}>
                                        <Icon
                                          name="star"
                                          size={20}
                                          color="#fff"
                                        />
                                      </View>
                                      <Text style={styles.textColor}>
                                        Shortlisted
                                      </Text>
                                    </>
                                  )}
                                </TouchableOpacity>
                              ) : (
                                <TouchableOpacity
                                  onPress={() => {
                                    shortlistMutation.mutate(
                                      { shortlisted_mem: item.userId },
                                      {
                                        onSuccess: data => {
                                          if (data) {
                                            queryClient.invalidateQueries({
                                              queryKey: ['Activity'],
                                            });
                                            queryClient.invalidateQueries({
                                              queryKey: ['shortList'],
                                            });
                                          }
                                        },
                                      },
                                    );
                                  }}>
                                  {shortlistMutation.isPending ? (
                                    <ActivityIndicator
                                      size="large"
                                      color="#fff"
                                    />
                                  ) : (
                                    <>
                                      <View style={{ marginLeft: wp('3') }}>
                                        <Icon
                                          name="staro"
                                          size={20}
                                          color="#fff"
                                        />
                                      </View>
                                      <Text style={styles.textColor}>
                                        Shortlist
                                      </Text>
                                    </>
                                  )}
                                </TouchableOpacity>
                              )}
                            </View>
                            <TouchableOpacity
                              onPress={() => {
                                if (send_memCheck) {
                                  navigation.navigate('Message', {
                                    screen: 'MessageScreen',
                                    params: {
                                      Chatuser: item,
                                      activeScreen: 'VisitorsScreen',
                                    },
                                  });
                                } else {
                                  sendInterestMutationChat.mutate(
                                    { send_mem: item.userId },
                                    {
                                      onSuccess: data => {
                                        if (data) {
                                          queryClient.invalidateQueries({
                                            queryKey: ['Activity'],
                                          });
                                          queryClient.invalidateQueries({
                                            queryKey: ['shortList'],
                                          });
                                          navigation.navigate('Message', {
                                            screen: 'MessageScreen',
                                            params: {
                                              Chatuser: item,
                                              activeScreen: 'VisitorsScreen',
                                            },
                                          });
                                        }
                                      },
                                    },
                                  );
                                }
                              }}>
                              <View style={{ marginLeft: wp('2') }}>
                                <Icon name="message1" size={20} color="#fff" />
                              </View>
                              <Text style={styles.textColor}>Chat</Text>
                            </TouchableOpacity>
                            <View>
                              {blockedCheck ? (
                                <TouchableOpacity
                                  onPress={() => {
                                    unBlockedRequestMutation.mutate(
                                      { blocked_mem: item.userId },
                                      {
                                        onSuccess: data => {
                                          if (data) {
                                            queryClient.invalidateQueries({
                                              queryKey: ['Activity'],
                                            });
                                            queryClient.invalidateQueries({
                                              queryKey: ['blockList'],
                                            });
                                          }
                                        },
                                      },
                                    );
                                  }}>
                                  {unBlockedRequestMutation.isPending ? (
                                    <ActivityIndicator
                                      size="large"
                                      color="#fff"
                                    />
                                  ) : (
                                    <>
                                      <View style={{ marginLeft: wp('4') }}>
                                        <Iconblock
                                          name="block"
                                          size={20}
                                          color="#fff"
                                        />
                                      </View>
                                      <Text style={[styles.textColor]}>
                                        Unblock
                                      </Text>
                                    </>
                                  )}
                                </TouchableOpacity>
                              ) : (
                                <TouchableOpacity
                                  onPress={() => {
                                    declineMutation.mutate(
                                      { blocked_mem: item.userId },
                                      {
                                        onSuccess: data => {
                                          if (data) {
                                            queryClient.invalidateQueries({
                                              queryKey: ['Activity'],
                                            });
                                            queryClient.invalidateQueries({
                                              queryKey: ['blockList'],
                                            });
                                          }
                                        },
                                      },
                                    );
                                  }}>
                                  {declineMutation.isPending ? (
                                    <ActivityIndicator
                                      size="large"
                                      color="#fff"
                                    />
                                  ) : (
                                    <>
                                      <View style={{ marginLeft: wp('3') }}>
                                        <Iconblock
                                          name="block"
                                          size={20}
                                          color="#fff"
                                        />
                                      </View>
                                      <Text style={[styles.textColor]}>
                                        Ignore
                                      </Text>
                                    </>
                                  )}
                                </TouchableOpacity>
                              )}
                            </View>
                          </View>
                        </LinearGradient>
                      )}
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              </View>
            );
          }}
          keyExtractor={item => item?.id?.toString()}
          ListEmptyComponent={() => {
            return (
              <NotFound
                goBackPress={() => {
                  navigation.navigate('Home', {
                    screen: 'HomeScreen',
                  });
                }}
                showViewMatches={true}
                sourceImg={ImageUtils.Img.VISITORSSNOTICON}
                label1="No results"
                label2={`Sorry, there are no results for this search, ${'\n'} please try again`}
              />
            );
          }}
          scrollEnabled={
            (isEnabled ? visitListData?.length : IvisitedListData?.length) === 1
              ? false
              : true
          }
        />
      </React.Fragment>
    );
  });

  const SecondRoute = React.memo(() => {
    const { getUserImagesRequest } = fetchUserImagesById();
    const { declineInterestRequestMutation } = useDeclineInterestRequest();

    const { data: photoHideListdata } = useApiphotoHideList();
    const { data: photoHoroLisdata } = useApiphotoHoroList();

    const UserIdsBlurImage = photoHideListdata?.userIds || [];
    const UserIdsPaidBlurImage = photoHideListdata?.paidUserIds || [];
    const { sendInterestMutation } = sendInterest();
    const { sendInterestMutation: sendInterestMutationChat } = sendInterest();

    const { shortlistMutation } = useShortlist();
    const { declineMutation } = useDecline();
    const { useunShortlistMutation } = useUnShortlist();
    const { data: activityDrawerList } = useActivityDrawer();
    const { cancelRequestMutation } = useCancelRequest();
    const { unBlockedRequestMutation } = useunBlockedRequest();

    const [isModalVisible, setModalVisible] = useState(false);
    const [ListViewProfile, setListViewProfile] = useState();
    const { data: subscriptionStatus } = useFetchUserSubscriptionStatus();
    const toggleModal = () => {
      setModalVisible(!isModalVisible);
    };

    const handleCancel = () => {
      toggleModal();
    };

    const Zommimages = ListViewProfile;

    const { data: oAuth20token } = userOAuth20tokenFetch();

    const [isAlertVisible, setIsAlertVisible] = useState(false);

    return (
      <>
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
        <FlatList
          getItemLayout={(data, index) => ({
            length: height - 100,
            offset: height - 100 * index,
            index,
          })}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          decelerationRate={0.8}
          snapToInterval={height - 100}
          style={{ flex: 1, paddingTop: hp('5') }}
          data={visitListData}
          renderItem={({ item }) => {
            const isPaidUser = item?.paidUser !== 'inactive';

            const photoUserIdMatched = UserIdsBlurImage?.includes(item?.userId);
            const PaidUserIdMatched = UserIdsPaidBlurImage?.includes(
              item?.userId,
            );

            const requestphotolist = photoHoroLisdata
              ?.filter((item: any) => item.content === 'photo')
              .map((item: any) => item.userId);

            let fixedshortlistedArray = activityDrawerList.shortlisted_mem
              .split(',')
              .filter((item: string) => item !== '');

            const shortlistedCheck = fixedshortlistedArray.includes(
              item.userId,
            );
            let fixedsend_memArray = activityDrawerList.send_mem
              .split(',')
              .filter((item: string) => item !== '');

            const send_memCheck = fixedsend_memArray.includes(item.userId);

            let fixedblockedArray = activityDrawerList.blocked_mem
              .split(',')
              .filter((item: string) => item !== '');

            const blockedCheck = fixedblockedArray.includes(item.userId);
            return (
              <View
                style={{
                  height: height - 100,
                  borderRadius: 10,
                  marginHorizontal: wp('5'),
                }}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    navigation.navigate('CandidatedetailsScreen', {
                      Candidatedetails: item,
                      photoUserIdMatched: photoUserIdMatched,
                      PaidUserIdMatched: PaidUserIdMatched,
                      RequestedCheck: requestphotolist?.includes(item.userId)
                        ? 'Requested photo'
                        : 'Request photo',
                      photoUserIdMatchedmessage: photoUserIdMatched
                        ? 'Only to Interest Sent/Accepted'
                        : 'Only to Paid Matches',
                      navigateFrom: 'VisitorsScreen'
                    });
                  }}>
                  <ImageBackground
                    resizeMode="cover"
                    // blurRadius={photoUserIdMatched || PaidUserIdMatched ? 8 : 0}
                    blurRadius={
                      item?.profilePhoto &&
                        (photoUserIdMatched || PaidUserIdMatched)
                        ? 8
                        : 0
                    }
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
                        height: hp('73%'),
                        borderWidth: isPaidUser ? 5 : 0,
                        borderColor: isPaidUser
                          ? MyColor.paidColor
                          : 'transparent',
                      },
                    ]}>
                    <View
                      style={{
                        flexDirection: `row`,
                        justifyContent: 'space-between',
                      }}>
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
                            //   onPress={() => {
                            //     getUserImagesRequest.mutate(
                            //       {userId: item.userId},
                            //       {
                            //         onSuccess: data => {
                            //           if (data.length > 0) {
                            //             const data1 = data?.map(
                            //               (val: {profilePhoto: any}) =>
                            //                 val.profilePhoto,
                            //             );
                            //             const formattedData = data1?.map(
                            //               (url: string) => ({
                            //                 url: `${url}`,
                            //                 width: wp('100'),
                            //                 height: hp('50'),
                            //               }),
                            //             );
                            //             setListViewProfile(formattedData);
                            //             setModalVisible(true);
                            //           }
                            //         },
                            //       },
                            //     );
                            //   }}
                            //   style={{
                            //     top: hp('2'),
                            //   }}>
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
                                  //         navigation.navigate(
                                  //           'SubscribeScreen',
                                  //         ),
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
                                      console.log(
                                        'Fetched images data =====>',
                                        data,
                                      );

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
                                        data.forEach(
                                          (val: { profilePhoto: string }) => {
                                            if (val?.profilePhoto) {
                                              uniqueUrlsSet.add(
                                                val.profilePhoto,
                                              );
                                            }
                                          },
                                        );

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

                      {item?.profilePhoto && photoUserIdMatched && (
                        <>
                          <MyIcon
                            name={'eye-off-outline'}
                            size={wp('8')}
                            color={'#fff'}
                          />
                          <BaseText
                            text={
                              Array.isArray(photoHideListdata?.paidUserIds) &&
                                photoHideListdata.paidUserIds.includes(
                                  item?.userId,
                                )
                                ? 'Only to Paid Matches'
                                : 'Only to Interest Sent/Accepted'
                            }
                            style={{ fontSize: wp('5'), top: hp('1') }}
                          />
                        </>
                      )}
                    </View>

                    {item?.paidUser == 'Astro' ||
                      item?.paidUser ==
                      'Relationship Counsellor' ? null : isPaidUser ? (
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
                        <PersonInfoRow
                          label="Manglik:"
                          value={item?.manglikStatus}
                        />
                      </View>
                      <View style={styles.personInfoContainer}>
                        <PersonInfoRow label="Name:" value={item?.username} />
                        <PersonInfoRow
                          label="Marital:"
                          value={item?.maritalStatus}
                        />
                      </View>
                      <View style={styles.personInfoContainer}>
                        <PersonInfoRow label="Height:" value={item?.height} />
                        <PersonInfoRow
                          label="Age:"
                          value={`${item?.age ?? ''} ${item?.age ? 'years' : ''
                            }`}
                        />
                      </View>

                      <View style={styles.personInfoContainer}>
                        <PersonInfoRow
                          label="Salary:"
                          value={item.incomeRange}
                        />
                        <PersonInfoRow label="State:" value={item?.state} />
                      </View>
                      {item?.isOnline == 'Online' && <OnlineStatus />}

                      {blockedCheck && (
                        <BlockedActionButtons
                          item={item}
                          declineMutation={declineMutation}
                          unBlockedRequestMutation={
                            declineInterestRequestMutation
                          }
                          queryClient={queryClient}
                          userInformation={userInformation}
                          blockedCheck={blockedCheck}
                          unBlockeonPress={() => {
                            unBlockedRequestMutation.mutate(
                              { blocked_mem: item.userId },
                              {
                                onSuccess: data => {
                                  // console.log(data, 'data');
                                  if (data) {
                                    queryClient.invalidateQueries({
                                      queryKey: ['Activity'],
                                    });
                                    queryClient.invalidateQueries({
                                      queryKey: ['blockList'],
                                    });
                                  }
                                },
                              },
                            );
                          }}
                        />
                      )}

                      {!blockedCheck && (
                        <LinearGradient
                          colors={['#E08C3F', '#D82F8A']}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          style={styles.gradient}>
                          <View style={styles.iconRow}>
                            {send_memCheck ? (
                              <TouchableOpacity
                                onPress={() => {
                                  cancelRequestMutation.mutate(
                                    { send_mem: item.userId },
                                    {
                                      onSuccess: (data: any) => {
                                        if (data) {
                                          queryClient.invalidateQueries({
                                            queryKey: ['Activity'],
                                          });
                                          queryClient.invalidateQueries({
                                            queryKey: ['shortList'],
                                          });
                                        }
                                      },
                                    },
                                  );
                                }}>
                                {cancelRequestMutation.isPending ? (
                                  <ActivityIndicator
                                    size="large"
                                    color="#fff"
                                  />
                                ) : (
                                  <>
                                    <View style={{ marginLeft: wp('8') }}>
                                      <MyIcon
                                        name="chatbox-ellipses-outline"
                                        size={20}
                                        color="#fff"
                                      />
                                    </View>
                                    <Text style={styles.textColor}>
                                      Cancel Interest
                                    </Text>
                                  </>
                                )}
                              </TouchableOpacity>
                            ) : (
                              <TouchableOpacity
                                onPress={() => {
                                  sendInterestMutation.mutate(
                                    { send_mem: item.userId },
                                    {
                                      onSuccess: data => {
                                        if (data) {
                                          queryClient.invalidateQueries({
                                            queryKey: ['Activity'],
                                          });
                                          queryClient.invalidateQueries({
                                            queryKey: ['shortList'],
                                          });
                                          sendFCMNotification(
                                            userInformation?.userId,
                                            item?.userId,
                                            'Your request has been sent successfully!',
                                            userInformation?.username,
                                            '',
                                            item?.fcmToken,
                                          );
                                        }
                                      },
                                    },
                                  );
                                }}>
                                {sendInterestMutation.isPending ? (
                                  <ActivityIndicator
                                    size="large"
                                    color="#fff"
                                  />
                                ) : (
                                  <>
                                    <View style={{ marginLeft: wp('6') }}>
                                      <IconFontisto
                                        name="email"
                                        size={20}
                                        color="#fff"
                                      />
                                    </View>
                                    <Text style={styles.textColor}>
                                      Send interest
                                    </Text>
                                  </>
                                )}
                              </TouchableOpacity>
                            )}

                            <View>
                              {shortlistedCheck ? (
                                <TouchableOpacity
                                  onPress={() => {
                                    useunShortlistMutation.mutate(
                                      { shortlisted_mem: item.userId },
                                      {
                                        onSuccess: data => {
                                          if (data) {
                                            queryClient.invalidateQueries({
                                              queryKey: ['Activity'],
                                            });
                                            queryClient.invalidateQueries({
                                              queryKey: ['shortList'],
                                            });
                                          }
                                        },
                                      },
                                    );
                                  }}>
                                  {useunShortlistMutation.isPending ? (
                                    <ActivityIndicator
                                      size="large"
                                      color="#fff"
                                    />
                                  ) : (
                                    <>
                                      <View style={{ marginLeft: wp('5') }}>
                                        <Icon
                                          name="star"
                                          size={20}
                                          color="#fff"
                                        />
                                      </View>
                                      <Text style={styles.textColor}>
                                        Shortlisted
                                      </Text>
                                    </>
                                  )}
                                </TouchableOpacity>
                              ) : (
                                <TouchableOpacity
                                  onPress={() => {
                                    shortlistMutation.mutate(
                                      { shortlisted_mem: item.userId },
                                      {
                                        onSuccess: data => {
                                          if (data) {
                                            queryClient.invalidateQueries({
                                              queryKey: ['Activity'],
                                            });
                                            queryClient.invalidateQueries({
                                              queryKey: ['shortList'],
                                            });
                                          }
                                        },
                                      },
                                    );
                                  }}>
                                  {shortlistMutation.isPending ? (
                                    <ActivityIndicator
                                      size="large"
                                      color="#fff"
                                    />
                                  ) : (
                                    <>
                                      <View style={{ marginLeft: wp('5') }}>
                                        <Icon
                                          name="staro"
                                          size={20}
                                          color="#fff"
                                        />
                                      </View>
                                      <Text style={styles.textColor}>
                                        Shortlist
                                      </Text>
                                    </>
                                  )}
                                </TouchableOpacity>
                              )}
                            </View>
                            <TouchableOpacity
                              onPress={() => {
                                if (send_memCheck) {
                                  if (item) {
                                    navigation.navigate('Message', {
                                      screen: 'MessageScreen',
                                      params: {
                                        Chatuser: item,
                                        activeScreen: 'ShortlistScreen',
                                      },
                                    });
                                  }
                                } else {
                                  sendInterestMutationChat.mutate(
                                    { send_mem: item.userId },
                                    {
                                      onSuccess: data => {
                                        if (data) {
                                          queryClient.invalidateQueries({
                                            queryKey: ['Activity'],
                                          });
                                          queryClient.invalidateQueries({
                                            queryKey: ['shortList'],
                                          });
                                          navigation.navigate('Message', {
                                            screen: 'MessageScreen',
                                            params: {
                                              Chatuser: item,
                                              activeScreen: 'ShortlistScreen',
                                            },
                                          });
                                        }
                                      },
                                    },
                                  );
                                }
                              }}>
                              <View style={{ marginLeft: wp('2') }}>
                                <Icon name="message1" size={20} color="#fff" />
                              </View>
                              <Text style={styles.textColor}>Chat</Text>
                            </TouchableOpacity>

                            <View>
                              {blockedCheck ? (
                                <TouchableOpacity
                                  onPress={() => {
                                    unBlockedRequestMutation.mutate(
                                      { blocked_mem: item.userId },
                                      {
                                        onSuccess: data => {
                                          // console.log(data, 'data');
                                          if (data) {
                                            queryClient.invalidateQueries({
                                              queryKey: ['Activity'],
                                            });
                                            queryClient.invalidateQueries({
                                              queryKey: ['blockList'],
                                            });
                                          }
                                        },
                                      },
                                    );
                                  }}>
                                  {unBlockedRequestMutation.isPending ? (
                                    <ActivityIndicator
                                      size="large"
                                      color="#fff"
                                    />
                                  ) : (
                                    <>
                                      <View style={{ marginLeft: wp('4') }}>
                                        <Iconblock
                                          name="block"
                                          size={20}
                                          color="#fff"
                                        />
                                      </View>

                                      <Text style={[styles.textColor]}>
                                        Unblock
                                      </Text>
                                    </>
                                  )}
                                </TouchableOpacity>
                              ) : (
                                <TouchableOpacity
                                  onPress={() => {
                                    declineMutation.mutate(
                                      { blocked_mem: item.userId },
                                      {
                                        onSuccess: data => {
                                          if (data) {
                                            queryClient.invalidateQueries({
                                              queryKey: ['Activity'],
                                            });
                                            queryClient.invalidateQueries({
                                              queryKey: ['blockList'],
                                            });
                                          }
                                        },
                                      },
                                    );
                                  }}>
                                  {declineMutation.isPending ? (
                                    <ActivityIndicator
                                      size="large"
                                      color="#fff"
                                    />
                                  ) : (
                                    <>
                                      <View style={{ marginLeft: wp('3') }}>
                                        <Iconblock
                                          name="block"
                                          size={20}
                                          color="#fff"
                                        />
                                      </View>

                                      <Text style={[styles.textColor]}>
                                        Ignore
                                      </Text>
                                    </>
                                  )}
                                </TouchableOpacity>
                              )}
                            </View>
                          </View>
                        </LinearGradient>
                      )}
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              </View>
            );
          }}
          keyExtractor={item => item?.id?.toString()}
          ListEmptyComponent={() => {
            return (
              <NotFound
                showViewMatches={true}
                goBackPress={() => {
                  navigation.navigate('Home', {
                    screen: 'HomeScreen',
                  });
                }}
                sourceImg={ImageUtils.Img.VISITORSSNOTICON}
                label1="No results"
                label2={`Sorry, there are no results for this search, ${'\n'} please try again`}
              />
            );
          }}
          scrollEnabled={visitListData?.length == 1 ? false : true}
        />
      </>
    );
  });
  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  const { width } = Dimensions.get('window');

  // Custom scaling factor
  const scale = width / 375; // Assume 375 is the base width of the device (iPhone 6/7/8)

  // Create a scale function for font size
  const scaleFont = (size: number) => Math.round(size * scale);

  return (
    <BackgroundComponent
      headerShow={false}
      GoBacktitle="Profile Visits"
      contentStyles={styles.customContent}
      onPressBack={() => {
        navigation.goBack();
      }}>
      <Container style={{ marginHorizontal: wp('0'), flex: 1 }}>
        {isLoading ? (
          <View
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <LoadingSpinner />
          </View>
        ) : (
          <TabView
            navigationState={{ index, routes }}
            renderScene={renderScene}
            onIndexChange={setIndex}
            initialLayout={{ width: layout.width }}
            renderTabBar={props => (
              <TabBar
                {...props}
                style={styles.tabBar}
                indicatorStyle={styles.indicator}
                renderLabel={({ route, focused, color }) => (
                  <View style={{ width: wp('50') }}>
                    <Text
                      style={[
                        styles.tabLabel,
                        { color, fontSize: scaleFont(13) },
                      ]}>
                      {route.title == 'VIEWED BY OTHERS'
                        ? `${route.title} ${isEnabled ? matchingListlength : ivisitListlength
                        }`
                        : `${route.title} ${visitListlength}`}
                    </Text>
                  </View>
                )}
              />
            )}
          />
        )}
      </Container>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('0%'),
  },
  titleStyle: {
    fontSize: hp('2%'),
    fontWeight: '500',
    color: '#000',
  },
  profileVisitorContainer: {
    marginTop: hp('2'),
  },
  header: {
    backgroundColor: '#D9D9D9',
    paddingVertical: hp('2'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp('2'),
  },
  subHeader: {
    backgroundColor: '#958D8D',
    paddingVertical: hp('1'),
    paddingHorizontal: wp('2'),
  },
  personImage: {
    height: hp('65%'),
    borderRadius: wp('5'),
    elevation: 2,
    shadowColor: '#fff',
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  personImage1: {
    height: hp('50%'),
    marginVertical: hp('3'),
    borderRadius: wp('5'),
    borderTopLeftRadius: wp('5'),
  },
  gradient: {
    height: hp('8.5%'),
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
  personDetails: {
    color: '#000',
    fontWeight: '500',
    fontSize: hp('2%'),
  },
  personInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: wp('2'),
  },
  tabBar: {
    backgroundColor: '#e64272',
  },
  indicator: {
    backgroundColor: '#ffeb3b',
  },
  tabLabel: {
    textTransform: 'none',
    paddingHorizontal: wp('2%'),
    flexShrink: 1,
    textAlign: 'center',
  },
});

export default VisitorsScreen;
