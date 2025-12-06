import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
  ActivityIndicator,
  ImageBackground,
  BackHandler,
  ToastAndroid,
  Dimensions,
  RefreshControl,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { ImageUtils } from '../../../utills/ImageUtils';
import {
  sendInterest,
  useActivityDrawer,
  useApiphotoHideList,
  useApiphotoHoroList,
  useCancelRequest,
  useDecline,
  useShortlist,
  useUnShortlist,
  useblockListList,
  useshortlistedList,
  useunBlockedRequest,
} from '../../../request/quickaction';
import LinearGradient from 'react-native-linear-gradient';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/AntDesign';
import IconFontisto from 'react-native-vector-icons/Fontisto';
import { useQueryClient } from '@tanstack/react-query';
import MyIcon from '../../../components/MyIcon';
import { userequestphoto } from '../../../request/requestPhotoApi';
import { useUserDataFetch } from '../../../request/useRegister';
import Iconblock from 'react-native-vector-icons/Entypo';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  MANProfile_URL,
  Profile_URL,
  WOMANProfile_URL,
} from '../../../environment/apiConfig';
import NotFound from '../../../components/NotFound';
import { fetchUserImagesById } from '../../../request/ProfileUpload';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import PersonInfoRow from '../../../components/PersonInfoRow';
import PersonUserid from '../../../components/PersonUserid';
import { useThemeContext } from '../../../context/ThemeContext';
import CustomModal from '../../../components/CustomModal';
import ImageViewer from 'react-native-image-zoom-viewer';
import BaseText from '../../../components/BaseText';
import LoadingSpinner from '../../../components/LoadingSpinner';
import ImageCountDisplay from '../../../components/ImageCountDisplay';
import LoveHeart from '../../../components/LoveHeart';
import {
  sendFCMNotification,
  userOAuth20tokenFetch,
} from '../../../request/notificationApi';
import OnlineStatus from '../../../components/OnlineStatus';
import SubscriptionBadge from '../../../components/SubscriptionBadge';
import { MyColor } from '../../../utills/colors';
import CustomFlatList from '../../../components/CustomFlatList';
import SubscriptionAlert from '../../../components/Subscription';
import { useFetchUserSubscriptionStatus } from '../../../request/razorpayApi';
import RequestPhotoButton from '../../../components/RequestBtn';

interface BlocklistScreenProps {
  navigation: any;
}

const BlocklistScreen: React.FC<BlocklistScreenProps> = ({
  route,
  navigation,
}) => {
  const { theme } = useThemeContext();
  const isFocused = useIsFocused();

  const { hedertitle } = route.params || {};
  const { data: shortlistedListdata, isLoading } = useshortlistedList();
  const { data: blockListListdata, isLoading: isLoadingblock } =
    useblockListList();

  const { sendInterestMutation } = sendInterest();

  const { sendInterestMutation: sendInterestMutationChat } = sendInterest();

  const { shortlistMutation } = useShortlist();
  const { useunShortlistMutation } = useUnShortlist();
  const { cancelRequestMutation } = useCancelRequest();

  const { data: activityDrawerList } = useActivityDrawer();
  const { declineMutation } = useDecline();
  const queryClient = useQueryClient();
  const { unBlockedRequestMutation } = useunBlockedRequest();
  const { getUserImagesRequest } = fetchUserImagesById();

  const { requestphotoMutation } = userequestphoto();
  const { data: userInformation, refetch } = useUserDataFetch();
  const { navigateFrom } = route.params || {};

  const [isAlertVisible, setIsAlertVisible] = useState(false);
  const { data: subscriptionStatus } = useFetchUserSubscriptionStatus();

  useEffect(() => {
    queryClient.invalidateQueries({
      queryKey: ['shortList'],
    });
    queryClient.invalidateQueries({
      queryKey: ['blockList'],
    });
    queryClient.invalidateQueries({ queryKey: ['photohideList'] });
    queryClient.invalidateQueries({ queryKey: ['photoHoroList'] });
  }, [isFocused]);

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

  const { height } = Dimensions.get('window');

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      queryClient.invalidateQueries({
        queryKey: ['shortList'],
      });
      queryClient.invalidateQueries({
        queryKey: ['blockList'],
      });
      queryClient.invalidateQueries({ queryKey: ['photohideList'] });
      queryClient.invalidateQueries({ queryKey: ['photoHoroList'] });
      setRefreshing(false);
    }, 800);
  }, []);

  const { data: photoHideListdata } = useApiphotoHideList();
  const { data: photoHoroLisdata } = useApiphotoHoroList();

  const UserIdsBlurImage = photoHideListdata?.userIds || [];
  const UserIdsPaidBlurImage = photoHideListdata?.paidUserIds || [];

  const [isModalVisible, setModalVisible] = useState(false);
  const [ListViewProfile, setListViewProfile] = useState();
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleCancel = () => {
    toggleModal();
  };

  const Zommimages = ListViewProfile;

  const { data: oAuth20token } = userOAuth20tokenFetch();

  return (
    <>
      <BackgroundComponent
        GoBacktitle={
          hedertitle
            ? blockListListdata?.length == 0
              ? 'Blocked/Ignored'
              : `Blocked/Ignored  (${blockListListdata?.length ?? 0})`
            : shortlistedListdata?.length == 0
              ? 'Shortlisted Profiles'
              : `Shortlisted Profiles (${shortlistedListdata?.length ?? 0})`
        }
        onPressBack={() => {
          navigation.goBack();
          navigation.openDrawer();
        }}
        headerShow={false}
        contentStyles={[
          styles.customContent,
          hedertitle
            ? {
              backgroundColor:
                blockListListdata?.length == 0 ||
                  blockListListdata?.length == undefined
                  ? theme.colors.background
                  : theme.colors.background,
            }
            : {
              backgroundColor:
                shortlistedListdata?.length == 0 ||
                  shortlistedListdata?.length == undefined
                  ? theme.colors.background
                  : theme.colors.background,
            },
        ]}>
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

        {isLoading || isLoadingblock ? (
          <View
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <LoadingSpinner />
          </View>
        ) : (
          <Container style={{ flex: 1 }}>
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
              data={hedertitle ? blockListListdata : shortlistedListdata}
              renderItem={({ item }) => {
                const photoUserIdMatched = UserIdsBlurImage?.includes(
                  item?.userId,
                );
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

                const isPaidUser = item?.paidUser !== 'inactive';

                return (
                  <View
                    style={{
                      height: height - 70,
                      borderRadius: 10,
                    }}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => {
                        navigation.navigate('CandidatedetailsScreen', {
                          Candidatedetails: item,
                          photoUserIdMatched: photoUserIdMatched,
                          PaidUserIdMatched: PaidUserIdMatched,
                          RequestedCheck: requestphotolist?.includes(
                            item.userId,
                          )
                            ? 'Requested photo'
                            : 'Request photo',
                          photoUserIdMatchedmessage: photoUserIdMatched
                            ? 'Only to Interest Sent/Accepted'
                            : 'Only to Paid Matches',
                          bottombutton: true,
                          navigateFrom: 'BlocklistScreen'
                        });
                      }}>
                      <ImageBackground
                        resizeMode="cover"
                        blurRadius={
                          photoUserIdMatched || PaidUserIdMatched ? 8 : 0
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
                            borderWidth: isPaidUser ? 5 : 0,
                            borderColor: isPaidUser
                              ? MyColor.paidColor
                              : 'transparent',
                          },
                        ]}>
                        {/* <View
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
                                <TouchableOpacity
                                  activeOpacity={0.8}
                                  onPress={() => {
                                    getUserImagesRequest.mutate(
                                      {userId: item.userId},
                                      {
                                        onSuccess: data => {
                                          if (data.length > 0) {
                                            const data1 = data?.map(
                                              (val: {profilePhoto: any}) =>
                                                val.profilePhoto,
                                            );
                                            const formattedData = data1?.map(
                                              (url: string) => ({
                                                url: `${url}`,
                                                width: wp('100'),
                                                height: hp('50'),
                                              }),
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
                        </View> */}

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

                          {item?.profilePhoto && photoUserIdMatched && (
                            <>
                              <MyIcon
                                name={'eye-off-outline'}
                                size={wp('8')}
                                color={'#fff'}
                              />
                              <BaseText
                                text={
                                  photoHideListdata?.paidUserIds.includes(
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
                            <PersonInfoRow
                              label="Name:"
                              value={item?.username}
                            />
                            <PersonInfoRow
                              label="Marital:"
                              value={item?.maritalStatus}
                            />
                          </View>
                          <View style={styles.personInfoContainer}>
                            <PersonInfoRow
                              label="Height:"
                              value={item?.height}
                            />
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

                          {hedertitle ? (
                            <LinearGradient
                              colors={['#E08C3F', '#D82F8A']}
                              start={{ x: 0, y: 0 }}
                              end={{ x: 1, y: 1 }}
                              style={styles.gradient}>
                              <View
                                style={[
                                  styles.iconRow,
                                  {
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  },
                                ]}>
                                {blockedCheck ? (
                                  <TouchableOpacity
                                    onPress={() => {
                                      unBlockedRequestMutation.mutate(
                                        { blocked_mem: item.userId },
                                        {
                                          onSuccess: data => {
                                            if (data) {
                                              Toast.show({
                                                type: 'success',
                                                text1: `${data}`,
                                              });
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

                                        <Text style={styles.textColor}>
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
                                              Toast.show({
                                                type: 'success',
                                                text1: `${data}`,
                                              });
                                              queryClient.invalidateQueries({
                                                queryKey: ['Activity'],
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

                                        <Text style={styles.textColor}>
                                          Ignore
                                        </Text>
                                      </>
                                    )}
                                  </TouchableOpacity>
                                )}
                              </View>
                            </LinearGradient>
                          ) : (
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
                                        <View style={{ marginLeft: wp('8') }}>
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
                                                  queryKey: ['shortList'],
                                                });
                                                queryClient.invalidateQueries({
                                                  queryKey: ['Activity'],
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
                                          <View style={{ marginLeft: wp('6') }}>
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
                                                  queryKey: ['shortList'],
                                                });
                                                queryClient.invalidateQueries({
                                                  queryKey: ['Activity'],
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
                                      navigation.navigate('Message', {
                                        screen: 'MessageScreen',
                                        params: {
                                          Chatuser: item,
                                          activeScreen: 'ShortlistScreen',
                                        },
                                      });
                                    } else {
                                      sendInterestMutationChat.mutate(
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
                                              navigation.navigate('Message', {
                                                screen: 'MessageScreen',
                                                params: {
                                                  Chatuser: item,
                                                  activeScreen:
                                                    'ShortlistScreen',
                                                },
                                              });
                                            }
                                          },
                                        },
                                      );
                                    }
                                  }}>
                                  <View style={{ marginLeft: wp('2') }}>
                                    <Icon
                                      name="message1"
                                      size={20}
                                      color="#fff"
                                    />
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
                                          <Text style={styles.textColor}>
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

                                          <Text style={styles.textColor}>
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
                    label2check={true}
                    sourceImg={
                      hedertitle
                        ? ImageUtils.Img.BLOCKEDUSERICON
                        : ImageUtils.Img.SHORTLISTICON
                    }
                    label1={
                      !hedertitle
                        ? `Check out your shortlisted profiles here`
                        : ' Review all your blocked profiles here!'
                    }
                    label2={
                      !hedertitle
                        ? `Star and shortlist your favourite profiles!`
                        : ''
                    }
                    showViewMatches={true}
                    goBackPress={() => {
                      navigation.navigate('Home', {
                        screen: 'HomeScreen',
                      });
                    }}
                  />
                );
              }}
              scrollEnabled={blockListListdata?.length == 1 ? false : true}
            />
          </Container>
        )}
      </BackgroundComponent>
    </>
  );
};

const styles = StyleSheet.create({
  content: {
    borderRadius: 10,
  },
  customContent: {
    marginTop: hp('5'),
  },
  title: {
    color: '#fff',
    fontSize: wp('5.5'),
    textAlign: 'center',
    fontWeight: '500',
    marginTop: hp('5'),
  },
  description: {
    color: '#fff',
    fontSize: wp('5'),
    textAlign: 'center',
    fontWeight: '400',
    marginVertical: hp('1'),
  },
  matches: {
    color: '#d70a31',
    fontSize: wp('5.5'),
    textAlign: 'center',
    fontWeight: '500',
    marginTop: hp(1),
  },
  profileImage: {
    width: wp('80%'),
    height: hp('30%'),
  },
  personImage: {
    height: hp('80%'),
    borderRadius: wp('5'),
  },
  personName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  personDetails: {
    fontSize: 16,
    color: '#fff',
  },
  personInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginHorizontal: 10,
  },
  personInfoRow: {
    flexDirection: 'row',
    marginBottom: 5,
    width: wp('45'),
  },
  label: {
    fontWeight: 'bold',
    marginRight: 5,
    color: '#fff',
    fontSize: responsiveFontSize(2),
  },
  value: {
    color: '#fff',
    fontSize: responsiveFontSize(2),
    flexShrink: 1,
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
});

export default BlocklistScreen;
