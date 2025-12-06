import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ImageBackground,
  ActivityIndicator,
  useWindowDimensions,
  RefreshControl,
  Dimensions,
  BackHandler,
  Alert,
} from 'react-native';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  usedeclineListDataFetch,
  usetheyDeclineListDataFetch,
} from '../../../request/Tabbutton';
import LinearGradient from 'react-native-linear-gradient';
import MyIcon from '../../../components/MyIcon';
import Toast from 'react-native-toast-message';
import {
  useAcceptRequest,
  useApiphotoHideList,
  useApiphotoHoroList,
  useunDeclineRequest,
} from '../../../request/quickaction';
import { useQueryClient } from '@tanstack/react-query';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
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
import PersonInfoRow from '../../../components/PersonInfoRow';
import PersonUserid from '../../../components/PersonUserid';
import BaseText from '../../../components/BaseText';
import { Json1 } from './Jsondat1';
import LoadingSpinner from '../../../components/LoadingSpinner';
import CustomModal from '../../../components/CustomModal';
import ImageViewer from 'react-native-image-zoom-viewer';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import ImageCountDisplay from '../../../components/ImageCountDisplay';
import LoveHeart from '../../../components/LoveHeart';
import {
  sendFCMNotification,
  userOAuth20tokenFetch,
} from '../../../request/notificationApi';
import OnlineStatus from '../../../components/OnlineStatus';
import { MyColor } from '../../../utills/colors';
import SubscriptionBadge from '../../../components/SubscriptionBadge';
import { useSearchContext } from '../../../hooks/useSearchCriteria';
import CustomFlatList from '../../../components/CustomFlatList';
import { navigate } from '../../../utills/Navigations/NavigationService';
import { useFetchUserSubscriptionStatus } from '../../../request/razorpayApi';
import SubscriptionAlert from '../../../components/Subscription';
import RequestPhotoButton from '../../../components/RequestBtn';

interface AddDeclineScreenProps { }
const AddDeclineScreen: React.FC<AddDeclineScreenProps> = ({ }) => {
  const { setFilterdata } = useSearchContext();

  const { data: declineListData, isLoading: isLoading1 } =
    usedeclineListDataFetch();
  const { data: theyDeclineListData, isLoading: isLoading2 } =
    usetheyDeclineListDataFetch();
  const isFocused = useIsFocused();

  const navigation = useCustomNavigation();

  const { acceptRequestMutation } = useAcceptRequest();
  const { undeclineRequestRequestMutation } = useunDeclineRequest();

  const queryClient = useQueryClient();

  const layout = useWindowDimensions();

  const [index, setIndex] = React.useState<number>(0);
  const theydeclindlength =
    theyDeclineListData?.length == undefined || theyDeclineListData?.length == 0
      ? ''
      : `(${theyDeclineListData?.length})`;
  const ideclindlength =
    declineListData?.length == undefined || declineListData?.length == 0
      ? ''
      : `(${declineListData?.length})`;

  const [routes] = React.useState<{ key: string; title: string }[]>([
    { key: 'first', title: `I DECLINED` },
    { key: 'second', title: `THEY DECLINED` },
  ]);

  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ['declineList'] });
    queryClient.invalidateQueries({ queryKey: ['theyDeclineList'] });
    queryClient.invalidateQueries({ queryKey: ['Activity'] });
    queryClient.invalidateQueries({ queryKey: ['photohideList'] });
    queryClient.invalidateQueries({ queryKey: ['photoHoroList'] });
  }, [isFocused]);

  const { requestphotoMutation } = userequestphoto();
  const { data: userInformation, refetch } = useUserDataFetch();

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      queryClient.invalidateQueries({ queryKey: ['declineList'] });
      queryClient.invalidateQueries({ queryKey: ['theyDeclineList'] });
      queryClient.invalidateQueries({ queryKey: ['Activity'] });
      queryClient.invalidateQueries({ queryKey: ['photohideList'] });
      queryClient.invalidateQueries({ queryKey: ['photoHoroList'] });
      setRefreshing(false);
    }, 1000);
  }, []);

  const { height } = Dimensions.get('window');

  const { data: photoHideListdata } = useApiphotoHideList();
  const { data: photoHoroLisdata } = useApiphotoHoroList();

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

  const FirstRoute = React.memo(() => {
    const { getUserImagesRequest } = fetchUserImagesById();
    const UserIdsBlurImage = photoHideListdata?.userIds || [];
    const UserIdsPaidBlurImage = photoHideListdata?.paidUserIds || [];
    const { data: subscriptionStatus } = useFetchUserSubscriptionStatus();

    const [isModalVisible, setModalVisible] = useState(false);
    const [ListViewProfile, setListViewProfile] = useState();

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
          decelerationRate={0.8}
          snapToInterval={height - 100}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          data={declineListData}
          renderItem={({ item }) => {
            const photoUserIdMatched = UserIdsBlurImage?.includes(item?.userId);
            const PaidUserIdMatched = UserIdsPaidBlurImage?.includes(
              item?.userId,
            );

            const requestphotolist = photoHoroLisdata
              ?.filter((item: any) => item.content === 'photo')
              .map((item: any) => item.userId);

            const isPaidUser = item?.paidUser !== 'inactive';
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
                      navigateFrom: 'AddDeclineScreen',
                      photoUserIdMatched: photoUserIdMatched,
                      PaidUserIdMatched: PaidUserIdMatched,
                      RequestedCheck: requestphotolist?.includes(item.userId)
                        ? 'Requested photo'
                        : 'Request photo',
                      photoUserIdMatchedmessage: photoUserIdMatched
                        ? 'Only to Interest Sent/Accepted'
                        : 'Only to Paid Matches',
                      bottombutton: true,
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
                              photoHideListdata?.paidUserIds?.includes(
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
                        style={{
                          height: hp('8.5%'),
                          marginTop: hp('1'),
                          alignItems: 'center',
                        }}>
                        <View style={styles.iconRow}>
                          <TouchableOpacity
                            onPress={() => {
                              acceptRequestMutation.mutate(
                                { accepted_mem: item.userId },
                                {
                                  onSuccess: (data: any) => {
                                    if (data) {
                                      Toast.show({
                                        type: 'success',
                                        text1: `${data}`,
                                      });
                                      undeclineRequestRequestMutation.mutate(
                                        { declined_mem: item.userId },
                                        {
                                          onSuccess: (data: any) => {
                                            if (data) {
                                              queryClient.invalidateQueries({
                                                queryKey: ['declineList'],
                                              });
                                              queryClient.invalidateQueries({
                                                queryKey: ['Activity'],
                                              });
                                            }
                                          },
                                        },
                                      );
                                      queryClient.invalidateQueries({
                                        queryKey: ['receivdtListData'],
                                      });
                                      queryClient.invalidateQueries({
                                        queryKey: ['Activity'],
                                      });
                                      // navigation.navigate('Home', {
                                      //   screen: 'AcceptedScreen',
                                      // });
                                      sendFCMNotification(
                                        item?.userId,
                                        userInformation?.userId,
                                        'Congratulations! Your request has been accepted. Start a conversation now!',
                                        userInformation?.username,
                                        '',
                                        item?.fcmToken,
                                      );
                                    }
                                  },
                                },
                              );
                            }}>
                            {acceptRequestMutation.isPaused ? (
                              <ActivityIndicator size="large" color="#fff" />
                            ) : (
                              <>
                                <View style={{ marginLeft: wp('8') }}>
                                  <MyIcon
                                    name="checkmark-sharp"
                                    size={25}
                                    color="#fff"
                                  />
                                </View>
                                <Text style={styles.textColor}>
                                  Accept Interest
                                </Text>
                              </>
                            )}
                          </TouchableOpacity>
                        </View>
                      </LinearGradient>
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              </View>
            );
          }}
          ListEmptyComponent={() => {
            return (
              <NotFound
                label2check={true}
                sourceImg={ImageUtils.Img.DECLINENOT}
                label1={`You ${"haven't"} declined any profiles yet. Keep exploring`}
                label2={`Declined/Cancelled interests help you move ${'\n'} ahead with your search for perfect like ${'\n'} perfect`}
                showViewMatches={true}
                goBackPress={() => {
                  navigation.navigate('Home', {
                    screen: 'HomeScreen',
                  });
                }}
              />
            );
          }}
          keyExtractor={item => item?.id?.toString()}
          scrollEnabled={declineListData?.length == 1 ? false : true}
        />
      </>
    );
  });

  const SecondRoute = React.memo(() => {
    const { getUserImagesRequest } = fetchUserImagesById();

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

    const UserIdsBlurImage = photoHideListdata?.userIds || [];
    const UserIdsPaidBlurImage = photoHideListdata?.paidUserIds || [];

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
          decelerationRate={0.8}
          snapToInterval={height - 100}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          data={theyDeclineListData}
          renderItem={({ item }) => {
            const isPaidUser = item?.paidUser !== 'inactive';

            const photoUserIdMatched = UserIdsBlurImage?.includes(item?.userId);
            const PaidUserIdMatched = UserIdsPaidBlurImage?.includes(
              item?.userId,
            );

            const requestphotolist = photoHoroLisdata
              ?.filter((item: any) => item.content === 'photo')
              .map((item: any) => item.userId);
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
                      bottombutton: true,
                      navigateFrom: 'AddDeclineScreen'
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
                        <TouchableOpacity
                          disabled={requestphotolist.includes(item.userId)}
                          activeOpacity={0.8}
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
                          }}>
                          <Text
                            style={{
                              fontSize: wp('5'),
                              borderWidth: 1.5,
                              borderColor: '#000',
                              paddingVertical: hp('1'),
                              paddingHorizontal: wp('2'),
                              borderRadius: wp('2'),
                              color: '#000',
                            }}>
                            {requestphotolist.includes(item.userId)
                              ? 'Requested photo'
                              : 'Request photo'}
                          </Text>
                        </TouchableOpacity>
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
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              </View>
            );
          }}
          ListEmptyComponent={() => {
            return (
              <NotFound
                sourceImg={ImageUtils.Img.DECLINENOT}
                label2check={true}
                label1={`No one has declined your profile yet. Keep exploring!`}
                label2={`Declined/Cancelled interests help you move ${'\n'} ahead with your search for perfect like ${'\n'} perfect`}
                showViewMatches={true}
                goBackPress={() => {
                  navigation.navigate('Home', {
                    screen: 'HomeScreen',
                  });
                }}
              />
            );
          }}
          keyExtractor={item => item?.id?.toString()}
          scrollEnabled={declineListData?.length == 1 ? false : true}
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
      headerShow={false}
      GoBacktitle="Declined/Cancelled Interests"
      contentStyles={styles.customContent}
      onPressBack={() => {
        navigation.goBack();
      }}>
      <Container style={{ flex: 1, marginHorizontal: wp('0') }}>
        {isLoading1 || isLoading2 ? (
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
                <TabBar
                  {...props}
                  style={styles.tabBar}
                  indicatorStyle={styles.indicator}
                  renderLabel={({ route, focused, color }) => (
                    <Text
                      ellipsizeMode="tail"
                      style={{ color, ...styles.tabLabel }}>
                      {route.title == 'I DECLINED'
                        ? `${route.title} ${ideclindlength}`
                        : `${route.title} ${theydeclindlength}`}
                    </Text>
                  )}
                />
              )}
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
  gradient: {
    height: hp('8.5%'),
    borderRadius: wp(3),
    marginTop: hp('1.5'),
    alignItems: 'center',
  },
  emptyLable: {
    color: '#fff',
    fontSize: 20,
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
    fontSize: responsiveFontSize(2),
    textTransform: 'none',
  },
});

export default AddDeclineScreen;
