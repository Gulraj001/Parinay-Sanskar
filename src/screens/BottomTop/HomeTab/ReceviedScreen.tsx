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
  ToastAndroid,
  Dimensions,
  Platform,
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
  usereceivdtListDataFetch,
  usesendListDataFetch,
} from '../../../request/Tabbutton';
import { useQueryClient } from '@tanstack/react-query';
import {
  useAcceptRequest,
  useActivityDrawer,
  useApiphotoHideList,
  useApiphotoHoroList,
  useCancelRequest,
  useDeclineInterestRequest,
  useunReceivedRequest,
} from '../../../request/quickaction';
import LinearGradient from 'react-native-linear-gradient';
import Toast from 'react-native-toast-message';
import { ImageUtils } from '../../../utills/ImageUtils';
import { fetchUserImagesById } from '../../../request/ProfileUpload';
import { useCustomNavigation } from '../../../components/useCustomNavigation';
import MyIcon from '../../../components/MyIcon';
import { userequestphoto } from '../../../request/requestPhotoApi';
import { useUserDataFetch } from '../../../request/useRegister';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import {
  MANProfile_URL,
  Profile_URL,
  WOMANProfile_URL,
} from '../../../environment/apiConfig';
import Clipboard from '@react-native-clipboard/clipboard';
import NotFound from '../../../components/NotFound';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import BackgroundComponent from '../../../components/BackgroundComponent';
import {
  updateViewCount,
  usecontactViewIdProfile,
  useFetchUserSubscriptionStatus,
} from '../../../request/razorpayApi';
import CustomModal from '../../../components/CustomModal';
import BottomModal from '../../../components/BottomModal';
import Icon from 'react-native-vector-icons/AntDesign';
import PersonInfoRow from '../../../components/PersonInfoRow';
import PersonUserid from '../../../components/PersonUserid';
import CustomTextInput from '../../../components/CustomTextInput';
import CustomButton from '../../../components/CustomButton';
import * as DropdownValues from '../../DrawerScreen/SettingTab/DropdownValues';
import CustomPicker from '../../../components/CustomPicker';
import LoadingSpinner from '../../../components/LoadingSpinner';
import ImageViewer from 'react-native-image-zoom-viewer';
import BaseText from '../../../components/BaseText';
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
import DotIcon from 'react-native-vector-icons/Octicons';
import { useSearchContext } from '../../../hooks/useSearchCriteria';
import SubscriptionAlert from '../../../components/Subscription';
import RequestPhotoButton from '../../../components/RequestBtn';

interface ReceviedScreenProps { }
const ReceviedScreen: React.FC<ReceviedScreenProps> = ({ }) => {
  const queryClient = useQueryClient();
  const layout = useWindowDimensions();

  const navigation = useCustomNavigation();

  const { data: receivdtListData, isLoading: isLoading1 } =
    usereceivdtListDataFetch();

  const { data: sendListData, isLoading: isLoading2 } = usesendListDataFetch();
  const { acceptRequestMutation } = useAcceptRequest();
  const { data: activityDrawerList } = useActivityDrawer();

  const { declineInterestRequestMutation } = useDeclineInterestRequest();
  const { unReceivedRequestMutation } = useunReceivedRequest();
  const { requestphotoMutation } = userequestphoto();

  const { cancelRequestMutation } = useCancelRequest();

  const { data: userInformation, refetch } = useUserDataFetch();

  const [index, setIndex] = React.useState<number>(0);

  const { data: photoHideListdata } = useApiphotoHideList();
  const { data: photoHoroLisdata } = useApiphotoHoroList();

  const UserIdsBlurImage = photoHideListdata?.userIds || [];
  const UserIdsPaidBlurImage = photoHideListdata?.paidUserIds || [];

  console.log('UserIdsBlurImage ===>>', UserIdsBlurImage);

  const [refreshing, setRefreshing] = React.useState(false);

  const [isAlertVisible, setIsAlertVisible] = useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      queryClient.invalidateQueries({ queryKey: ['receivdtListData'] });
      queryClient.invalidateQueries({ queryKey: ['sendListData'] });
      queryClient.invalidateQueries({ queryKey: ['photohideList'] });
      queryClient.invalidateQueries({ queryKey: ['photoHoroList'] });
      setRefreshing(false);
    }, 1000);
  }, []);

  const receivdtListlength =
    receivdtListData?.length == undefined || receivdtListData?.length == 0
      ? ''
      : `(${receivdtListData?.length})`;
  const sendListlength =
    sendListData?.length == undefined || sendListData?.length == 0
      ? ''
      : `(${sendListData?.length})`;

  const { height } = Dimensions.get('window');

  const { setFilterdata } = useSearchContext();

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

    const [isConfirmationModalVisible, setIsConfirmationModalVisible] =
      useState(false);

    const [selectedItems, setSelectedItems] = useState<string[]>([]);

    const [selectedreason, setselectedreason] = useState('');
    const [declineInterestid, setdeclineInterestid] = useState('');

    const { getUserImagesRequest } = fetchUserImagesById();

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
        <BottomModal
          onRequestClose={() => { }}
          visible={isConfirmationModalVisible}
          onClose={() => setIsConfirmationModalVisible(false)}>
          <View>
            <View style={{ alignItems: 'flex-end' }}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setIsConfirmationModalVisible(!true);
                }}>
                <MyIcon name="close" size={30} color="#000" />
              </TouchableOpacity>
            </View>

            <View style={{ marginVertical: hp('4') }}>
              <CustomPicker
                label="Please Select Reason"
                selectedValue={selectedItems}
                onValueChange={(itemValue: any) => {
                  setSelectedItems(itemValue);
                }}
                options={DropdownValues.DeclineType}
                error={'' || undefined}
                placeholder="-- Select --"
              />
              {selectedItems == 'Other' ? (
                <>
                  <CustomTextInput
                    onChangeText={setselectedreason}
                    placeholder="type here"
                    style={{
                      borderBottomWidth: 1,
                      borderWidth: 0,
                      borderRadius: wp('2%'),
                      borderColor: '#00000091',
                      ...Platform.select({
                        ios: {
                          shadowColor: '#000',
                          shadowOffset: { width: 0, height: 2 },
                          shadowOpacity: 0,
                          shadowRadius: 0,
                        },
                        android: {
                          elevation: 0,
                        },
                      }),
                    }}
                  />
                </>
              ) : null}
              <CustomButton
                colors={['#E08C3F', '#D82F8A']}
                onPress={() => {
                  declineInterestRequestMutation.mutate(
                    { declined_mem: declineInterestid, reason: selectedreason },
                    {
                      onSuccess: (data: any) => {
                        if (data) {
                          Toast.show({
                            type: 'success',
                            text1: `${data}`,
                          });
                        }
                        setTimeout(() => {
                          queryClient.invalidateQueries({
                            queryKey: ['declineList'],
                          });
                          queryClient.invalidateQueries({
                            queryKey: ['theyDeclineList'],
                          });
                          queryClient.invalidateQueries({
                            queryKey: ['receivdtListData'],
                          });
                        }, 1000);
                        unReceivedRequestMutation.mutate(
                          { declined_mem: declineInterestid },
                          {
                            onSuccess: (data: any) => {
                              if (data) {
                                setIsConfirmationModalVisible(!true);
                                queryClient.invalidateQueries({
                                  queryKey: ['receivdtListData'],
                                });
                                setTimeout(() => {
                                  queryClient.invalidateQueries({
                                    queryKey: ['declineList'],
                                  });
                                  queryClient.invalidateQueries({
                                    queryKey: ['theyDeclineList'],
                                  });
                                  queryClient.invalidateQueries({
                                    queryKey: ['receivdtListData'],
                                  });
                                }, 2000);
                              }
                            },
                          },
                        );
                      },
                    },
                  );
                }}
                title={'Save'}
                disabled={false}
              />
            </View>
          </View>
        </BottomModal>
        <FlatList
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
          data={receivdtListData}
          ListEmptyComponent={() => {
            return (
              <NotFound
                sourceImg={ImageUtils.Img.LETTERICON}
                label2check={true}
                label1="No  interest received yet. Keep your profile active!"
                label2={`Remains on the top of the list and increase your ${'\n'} chances of receiving more interests`}
                showViewMatches={true}
                goBackPress={() => {
                  navigation.navigate('Home', {
                    screen: 'HomeScreen',
                  });
                }}
              />
            );
          }}
          renderItem={({ item }) => {
            // console.log('item in receivd scree ===>>', item);

            const isPaidUser = item?.paidUser !== 'inactive';

            // console.log('item?.userId ====>>>>', item?.userId);

            const photoUserIdMatched = UserIdsBlurImage?.includes(item?.userId);

            // console.log('photoUserIdMatched ===>>', photoUserIdMatched);

            const PaidUserIdMatched = UserIdsPaidBlurImage?.includes(
              item?.userId,
            );

            // console.log('PaidUserIdMatched ===>>', PaidUserIdMatched);

            const requestphotolist = photoHoroLisdata
              ?.filter((item: any) => item.content === 'photo')
              .map((item: any) => item.userId);

            let fixedsend_memArray = activityDrawerList?.accepted_mem
              .split(',')
              .filter((item: string) => item !== '');

            const send_memCheck = fixedsend_memArray?.includes(item.userId);

            let fixeddeclined_mem_memArray = activityDrawerList?.declined_mem
              .split(',')
              .filter((item: string) => item !== '');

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
                      bottombutton: true,
                      Candidatedetails: item,
                      photoUserIdMatched: photoUserIdMatched,
                      PaidUserIdMatched: PaidUserIdMatched,
                      RequestedCheck: requestphotolist?.includes(item.userId)
                        ? 'Requested photo'
                        : 'Request photo',
                      photoUserIdMatchedmessage: photoUserIdMatched
                        ? 'Only to Interest Sent/Accepted'
                        : 'Only to Paid Matches',
                      navigateFrom: 'ReceivedScreen'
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
                          <TouchableOpacity
                            onPress={() => {
                              acceptRequestMutation.mutate(
                                { accepted_mem: item.userId },
                                {
                                  onSuccess: (data: any) => {
                                    if (data) {
                                      queryClient.invalidateQueries({
                                        queryKey: ['receivdtListData'],
                                      });
                                      sendFCMNotification(
                                        userInformation?.userId,
                                        item?.userId,
                                        'Congratulations! Your request has been accepted. Start a conversation now!',
                                        userInformation?.username,
                                        '',
                                        item?.fcmToken,
                                      );
                                      unReceivedRequestMutation.mutate(
                                        { declined_mem: item.userId },
                                        {
                                          onSuccess: (data: any) => {
                                            queryClient.invalidateQueries({
                                              queryKey: ['receivdtListData'],
                                            });
                                          },
                                        },
                                      );
                                    }
                                    queryClient.invalidateQueries({
                                      queryKey: ['receivdtListData'],
                                    });
                                    queryClient.invalidateQueries({
                                      queryKey: ['Activity'],
                                    });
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
                          <View>
                            <TouchableOpacity
                              onPress={() => {
                                declineInterestRequestMutation.mutate(
                                  { declined_mem: item.userId },
                                  {
                                    onSuccess: (data: any) => {
                                      if (data) {
                                      }
                                      queryClient.invalidateQueries({
                                        queryKey: ['declineList'],
                                      });
                                      queryClient.invalidateQueries({
                                        queryKey: ['theyDeclineList'],
                                      });
                                      queryClient.invalidateQueries({
                                        queryKey: ['receivdtListData'],
                                      });

                                      unReceivedRequestMutation.mutate(
                                        { declined_mem: item.userId },
                                        {
                                          onSuccess: (data: any) => {
                                            if (data) {
                                              queryClient.invalidateQueries({
                                                queryKey: ['receivdtListData'],
                                              });
                                              queryClient.invalidateQueries({
                                                queryKey: ['declineList'],
                                              });
                                              queryClient.invalidateQueries({
                                                queryKey: ['theyDeclineList'],
                                              });
                                              queryClient.invalidateQueries({
                                                queryKey: ['receivdtListData'],
                                              });
                                            }
                                          },
                                        },
                                      );
                                    },
                                  },
                                );
                              }}>
                              {declineInterestRequestMutation.isPending ? (
                                <ActivityIndicator size="large" color="#fff" />
                              ) : (
                                <>
                                  <View style={{ marginLeft: wp('10') }}>
                                    <MyIcon
                                      name="close"
                                      size={25}
                                      color="#fff"
                                    />
                                  </View>
                                  <Text style={styles.textColor}>
                                    Decline Interest
                                  </Text>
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
          }}
          scrollEnabled={receivdtListData?.length == 1 ? false : true}
          keyExtractor={item => item?.id?.toString()}
        />
      </>
    );
  });

  const SecondRoute = React.memo(() => {
    const [isModalVisible, setModalVisible] = useState(false);
    const [ListViewProfile, setListViewProfile] = useState();
    const toggleModal = () => {
      setModalVisible(!isModalVisible);
    };

    const handleCancel = () => {
      toggleModal();
    };

    const Zommimages = ListViewProfile;

    const { getUserImagesRequest } = fetchUserImagesById();

    // Contact View

    const { data: subscriptionStatus } = useFetchUserSubscriptionStatus();
    const { usecontactViewIdProfileMutation } = usecontactViewIdProfile();
    const { updateViewCountMutation } = updateViewCount();
    const [ContactmodalVisible, setContactmodalVisible] = useState(false);
    const [ContactmodalVisible1, setContactmodalVisible1] = useState(false);
    const [contactViewPhonenumber, setcontactViewPhonenumber] = useState<any>();
    const [currentUserData, setCurrentUserData] = useState<any>(null);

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
              console.log('data1 =====>>>', data1);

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
    // console.log('usecontactViewIdProfileMutation ===>>',usecontactViewIdProfileMutation);

    return (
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
            {usecontactViewIdProfileMutation.isPaused && viewContacts ? (
              <>
                {contactViewPhonenumber?.phoneNumber == undefined ? (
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

        <FlatList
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
          data={sendListData}
          ListEmptyComponent={() => {
            return (
              <NotFound
                sourceImg={ImageUtils.Img.LETTERICON}
                label2check={true}
                label1="Express your interest and start connecting now!"
                label2={`Remains on the top of the list and increase your ${'\n'} chances of receiving more interests`}
                showViewMatches={true}
                goBackPress={() => {
                  navigation.navigate('Home', {
                    screen: 'HomeScreen',
                  });
                }}
              />
            );
          }}
          renderItem={({ item }) => {
            console.log('item in sent screen ===>>', item);
            const isPaidUser = item?.paidUser !== 'inactive';

            const photoUserIdMatched = UserIdsBlurImage?.includes(item?.userId);

            console.log('photoUserIdMatched ===>>', photoUserIdMatched);

            const PaidUserIdMatched = UserIdsPaidBlurImage?.includes(
              item?.userId,
            );

            console.log('PaidUserIdMatched ===>>', PaidUserIdMatched);

            const requestphotolist = photoHoroLisdata
              ?.filter((item: any) => item.content === 'photo')
              .map((item: any) => item.userId)||[];

            let fixedsend_memArray = activityDrawerList?.accepted_mem
              .split(',')
              .filter((item: string) => item !== '');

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
                      bottombutton: true,
                      navigateFrom: 'ReceivedScreen',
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
                        colors={['#E08C3F', '#D82F8A']} // Pass the colors prop to LinearGradient
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.gradient}>
                        <View style={styles.iconRow}>
                          <TouchableOpacity
                            onPress={() => {
                              cancelRequestMutation.mutate(
                                { send_mem: item.userId },
                                {
                                  onSuccess: (data: any) => {
                                    if (data) {
                                      queryClient.invalidateQueries({
                                        queryKey: ['sendListData'],
                                      });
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

                          <TouchableOpacity
                            onPress={() => {
                              navigation.navigate('Message', {
                                screen: 'MessageScreen',
                                params: { Chatuser: item },
                              });
                            }}>
                            <View style={{ marginLeft: wp('2') }}>
                              <Icon name="message1" size={20} color="#fff" />
                            </View>
                            <Text style={styles.textColor}>Chat</Text>
                          </TouchableOpacity>
                          <View>
                            <TouchableOpacity>
                              {usecontactViewIdProfileMutation.isPending ? (
                                <ActivityIndicator size="large" color="#fff" />
                              ) : (
                                <TouchableOpacity
                                  onPress={() => {
                                    if (subscriptionStatus) {
                                      setCurrentUserData(item);
                                      updateViewCountMutation.mutate(
                                        {
                                          userId: userInformation?.userId,
                                          contactViewId: item?.userId,
                                        },
                                        {
                                          onSuccess: (data: any) => {
                                            const data1 = JSON.parse(data);

                                            console.log(
                                              'Profile Viewed!',
                                              data,
                                            );
                                            setContactmodalVisible1(true);
                                            setContactmodalVisible(false);
                                            setcontactViewPhonenumber(data1);
                                          },
                                        },
                                      );
                                    } else {
                                      setContactmodalVisible(true);
                                    }
                                  }}>
                                  <View style={{ marginLeft: wp('4') }}>
                                    <MyIcon
                                      name="call"
                                      size={20}
                                      color="#fff"
                                    />
                                  </View>
                                  <Text style={styles.textColor}>Contact</Text>
                                </TouchableOpacity>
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
          }}
          keyExtractor={item => item?.id?.toString()}
          scrollEnabled={sendListData?.length == 1 ? false : true}
        />
      </>
    );
  });

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  const [routes] = React.useState<{ key: string; title: string }[]>([
    { key: 'first', title: 'RECEIVED' },
    { key: 'second', title: 'SENT' },
  ]);

  const isFocused = useIsFocused();

  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ['receivdtListData'] });
    queryClient.invalidateQueries({ queryKey: ['sendListData'] });
    queryClient.invalidateQueries({ queryKey: ['photohideList'] });
    queryClient.invalidateQueries({ queryKey: ['photoHoroList'] });
  }, [isFocused]);

  return (
    <BackgroundComponent
      headerShow={false}
      GoBacktitle="Received/Sent"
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
                      {route.title == 'RECEIVED'
                        ? `${route.title} ${receivdtListlength}`
                        : `${route.title} ${sendListlength}`}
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
  personInfoRowPersonInfoRow: {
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

  // Contact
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
    marginTop: hp('3%'),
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
    color: '#000',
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

  // Contact End
});

export default ReceviedScreen;
