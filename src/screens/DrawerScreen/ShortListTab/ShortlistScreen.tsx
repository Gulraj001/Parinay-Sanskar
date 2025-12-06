import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  ImageBackground,
  BackHandler,
  Dimensions,
  useWindowDimensions,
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
  useshortlistedList,
  usetheyshortlistedList,
  useunBlockedRequest,
} from '../../../request/quickaction';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/AntDesign';
import IconFontisto from 'react-native-vector-icons/Fontisto';
import { useQueryClient } from '@tanstack/react-query';
import MyIcon from '../../../components/MyIcon';
import { userequestphoto } from '../../../request/requestPhotoApi';
import { useUserDataFetch } from '../../../request/useRegister';
import Iconblock from 'react-native-vector-icons/Entypo';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import {
  MANProfile_URL,
  Profile_URL,
  WOMANProfile_URL,
} from '../../../environment/apiConfig';
import NotFound from '../../../components/NotFound';
import { fetchUserImagesById } from '../../../request/ProfileUpload';
import { useFocusEffect } from '@react-navigation/native';
import PersonInfoRow from '../../../components/PersonInfoRow';
import PersonUserid from '../../../components/PersonUserid';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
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
import CustomFlatList from '../../../components/CustomFlatList';
import { useFetchUserSubscriptionStatus } from '../../../request/razorpayApi';
import SubscriptionAlert from '../../../components/Subscription';
import RequestPhotoButton from '../../../components/RequestBtn';

interface ShortlistScreenProps {
  navigation: any;
}

const ShortlistScreen: React.FC<ShortlistScreenProps> = ({ navigation }) => {
  const isFocused = useIsFocused();

  const { data: shortlistedListdata, isLoading } = useshortlistedList();

  const { data: theyshortlistedListdata, isLoading: isLoading1 } =
    usetheyshortlistedList();

  const { sendInterestMutation: sendInterestMutationChat } = sendInterest();

  const { shortlistMutation } = useShortlist();
  const { useunShortlistMutation } = useUnShortlist();

  const queryClient = useQueryClient();

  const { requestphotoMutation } = userequestphoto();
  const { data: userInformation, refetch } = useUserDataFetch();

  useEffect(() => {
    queryClient.invalidateQueries({
      queryKey: ['shortList'],
    });
    queryClient.invalidateQueries({
      queryKey: ['theyShortList'],
    });
    queryClient.invalidateQueries({ queryKey: ['photohideList'] });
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

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      queryClient.invalidateQueries({ queryKey: ['shortList'] });
      queryClient.invalidateQueries({ queryKey: ['theyShortList'] });
      queryClient.invalidateQueries({ queryKey: ['photohideList'] });
      setRefreshing(false);
    }, 1000);
  }, []);

  const layout = useWindowDimensions();

  const [index, setIndex] = React.useState<number>(0);

  const ishortlistedlength =
    shortlistedListdata?.length == undefined || shortlistedListdata?.length == 0
      ? ''
      : `(${shortlistedListdata?.length})`;
  const theyshortlistedlength =
    theyshortlistedListdata?.length == undefined ||
      theyshortlistedListdata?.length == 0
      ? ''
      : `(${theyshortlistedListdata?.length})`;

  const [routes] = React.useState<{ key: string; title: string }[]>([
    { key: 'first', title: `I SHORTLISTED` },
    { key: 'second', title: `THEY SHORTLISTED` },
  ]);

  const { height } = Dimensions.get('window');

  const FirstRoute = React.memo(() => {
    const { getUserImagesRequest } = fetchUserImagesById();
    const { sendInterestMutation } = sendInterest();
    const { cancelRequestMutation } = useCancelRequest();

    const { data: activityDrawerList } = useActivityDrawer();
    const { data: photoHideListdata } = useApiphotoHideList();
    const { data: photoHoroLisdata } = useApiphotoHoroList();
    const { sendInterestMutation: sendInterestMutationChat } = sendInterest();

    const UserIdsBlurImage = photoHideListdata?.userIds || [];
    const UserIdsPaidBlurImage = photoHideListdata?.paidUserIds || [];

    const [isModalVisible, setModalVisible] = useState(false);
    const [ListViewProfile, setListViewProfile] = useState();
    const { data: subscriptionStatus } = useFetchUserSubscriptionStatus();

    const [isAlertVisible, setIsAlertVisible] = useState(false);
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
        <CustomFlatList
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
          style={{ flex: 1 }}
          data={shortlistedListdata}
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
                      navigateFrom: 'ShortlistScreen',
                      Candidatedetails: item,
                      photoUserIdMatched: photoUserIdMatched,
                      PaidUserIdMatched: PaidUserIdMatched,
                      RequestedCheck: requestphotolist?.includes(item.userId)
                        ? 'Requested photo'
                        : 'Request photo',
                      photoUserIdMatchedmessage: photoUserIdMatched
                        ? 'Only to Interest Sent/Accepted'
                        : 'Only to Paid Matches',
                    });
                  }}>
                  <ImageBackground
                    resizeMode="cover"
                    blurRadius={photoUserIdMatched || PaidUserIdMatched ? 8 : 0}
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
                                <ActivityIndicator size="large" color="#fff" />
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
                                          item?.fcmToken, // fcmToken
                                        );
                                      }
                                    },
                                  },
                                );
                              }}>
                              {sendInterestMutation.isPending ? (
                                <ActivityIndicator size="large" color="#fff" />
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
                                        console.log('data =======>>>>', data);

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
                        </View>
                      </LinearGradient>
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
                sourceImg={ImageUtils.Img.SHORTLISTICON}
                label1={`Check out your shortlisted ${'\n'}profiles here`}
                label2={`Star and shortlist your favourite profiles!`}
                showViewMatches={false}
                goBackPress={() => {
                  navigation.navigate('Home', {
                    screen: 'HomeScreen',
                  });
                }}
              />
            );
          }}
          scrollEnabled={shortlistedListdata?.length == 1 ? false : true}
        />
      </>
    );
  });

  const SecondRoute = React.memo(() => {
    const { getUserImagesRequest } = fetchUserImagesById();
    const { sendInterestMutation } = sendInterest();
    const { cancelRequestMutation } = useCancelRequest();

    const { data: activityDrawerList } = useActivityDrawer();
    const { data: photoHideListdata } = useApiphotoHideList();
    const { data: photoHoroLisdata } = useApiphotoHoroList();
    const { sendInterestMutation: sendInterestMutationChat } = sendInterest();

    const UserIdsBlurImage = photoHideListdata?.userIds || [];
    const UserIdsPaidBlurImage = photoHideListdata?.paidUserIds || [];

    const [isModalVisible, setModalVisible] = useState(false);
    const [ListViewProfile, setListViewProfile] = useState();
    const [isAlertVisible, setIsAlertVisible] = useState(false);
    const { data: subscriptionStatus } = useFetchUserSubscriptionStatus();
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
        <CustomFlatList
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
          style={{ flex: 1 }}
          data={theyshortlistedListdata}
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
                      navigateFrom: 'ShortlistScreen',
                      Candidatedetails: item,
                      photoUserIdMatched: photoUserIdMatched,
                      PaidUserIdMatched: PaidUserIdMatched,
                      RequestedCheck: requestphotolist?.includes(item.userId)
                        ? 'Requested photo'
                        : 'Request photo',
                      photoUserIdMatchedmessage: photoUserIdMatched
                        ? 'Only to Interest Sent/Accepted'
                        : 'Only to Paid Matches',
                    });
                  }}>
                  <ImageBackground
                    resizeMode="cover"
                    blurRadius={photoUserIdMatched || PaidUserIdMatched ? 8 : 0}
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

                    {isPaidUser ? (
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
                                <ActivityIndicator size="large" color="#fff" />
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
                                          '', // senderId
                                          '', // recipientId
                                          'Your request has been sent successfully!',
                                          '', // senderUsername
                                          userInformation?.username, // recipientUsername
                                          item?.fcmToken, // fcmToken
                                        );
                                      }
                                    },
                                  },
                                );
                              }}>
                              {sendInterestMutation.isPending ? (
                                <ActivityIndicator size="large" color="#fff" />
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

                          {/* <View>
                            {blockedCheck ? (
                              <TouchableOpacity
                                onPress={() => {
                                  unBlockedRequestMutation.mutate(
                                    { blocked_mem: item.userId },
                                    {
                                      onSuccess: data => {
                                        console.log(data, 'data');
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

                                    <Text
                                      style={[
                                        styles.textColor,
                                      ]}>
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

                                    <Text
                                      style={[
                                        styles.textColor,
                                      ]}>
                                      Ignore
                                    </Text>
                                  </>
                                )}
                              </TouchableOpacity>
                            )}
                          </View> */}
                        </View>
                      </LinearGradient>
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
                sourceImg={ImageUtils.Img.SHORTLISTICON}
                label1={`Check out the profiles that have shortlisted you here !`}
                label2={`Star and shortlist your favourite profiles!`}
                showViewMatches={false}
                goBackPress={() => {
                  navigation.navigate('Home', {
                    screen: 'HomeScreen',
                  });
                }}
              />
            );
          }}
          scrollEnabled={theyshortlistedListdata?.length == 1 ? false : true}
        />
      </>
    );
  });

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  return (
    <BackgroundComponent
      GoBacktitle={'Shortlisted Profiles'}
      onPressBack={() => {
        navigation.goBack();
        navigation.openDrawer();
      }}
      headerShow={false}>
      <Container style={{ flex: 1, marginHorizontal: wp('0') }}>
        {isLoading || isLoading1 ? (
          <View
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <LoadingSpinner />
          </View>
        ) : (
          <View style={{ flex: 1 }}>
            <TabView
              navigationState={{ index, routes }}
              renderScene={renderScene}
              onIndexChange={setIndex}
              initialLayout={{ width: layout.width }}
              renderTabBar={props => (
                <>
                  <TabBar
                    {...props}
                    style={styles.tabBar}
                    indicatorStyle={styles.indicator}
                    renderLabel={({ route, focused, color }) => (
                      <Text
                        ellipsizeMode="tail"
                        style={{ color, ...styles.tabLabel }}>
                        {route.title == 'I SHORTLISTED'
                          ? `${route.title} ${ishortlistedlength}`
                          : `${route.title} ${theyshortlistedlength}`}
                      </Text>
                    )}
                  />
                </>
              )}
            />
          </View>
        )}
      </Container>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  content: {
    borderRadius: 10,
  },
  customContent: {
    flex: 1,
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
    width: wp('100%'),
    height: hp('30%'),
  },
  personImage: {
    height: hp('73%'),
    borderRadius: wp('5'),
    marginVertical: hp('5'),
    elevation: 2,
    shadowColor: '#fff',
    shadowOpacity: 0.1,
    shadowRadius: 6,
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
  tabBar: {
    backgroundColor: '#e64272',
  },
  indicator: {
    backgroundColor: '#ffeb3b',
  },
  tabLabel: {
    fontSize: responsiveFontSize(2),
    textTransform: 'none',
  },
});

export default ShortlistScreen;
