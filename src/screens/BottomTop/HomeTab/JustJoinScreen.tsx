import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  ActivityIndicator,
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
  useRecentlyJoinedDataFetch,
} from '../../../request/Tabbutton';
import LinearGradient from 'react-native-linear-gradient';
import MyIcon from '../../../components/MyIcon';
import {
  sendInterest,
  useActivityDrawer,
  useApiphotoHideList,
  useApiphotoHoroList,
  useCancelRequest,
  useDecline,
  useDeclineInterestRequest,
  useShortlist,
  useunBlockedRequest,
  useUnShortlist,
} from '../../../request/quickaction';
import { useQueryClient } from '@tanstack/react-query';
import { fetchUserImagesById } from '../../../request/ProfileUpload';
import { useCustomNavigation } from '../../../components/useCustomNavigation';
import {
  MANProfile_URL,
  Profile_URL,
  WOMANProfile_URL,
} from '../../../environment/apiConfig';
import NotFound from '../../../components/NotFound';
import { userequestphoto } from '../../../request/requestPhotoApi';
import { useUserDataFetch } from '../../../request/useRegister';
import BackgroundComponent from '../../../components/BackgroundComponent';
import { ImageUtils } from '../../../utills/ImageUtils';
import Icon from 'react-native-vector-icons/AntDesign';
import Iconblock from 'react-native-vector-icons/Entypo';
import IconFontisto from 'react-native-vector-icons/Fontisto';
import CustomModal from '../../../components/CustomModal';
import ImageViewer from 'react-native-image-zoom-viewer';
import PersonUserid from '../../../components/PersonUserid';
import PersonInfoRow from '../../../components/PersonInfoRow';
import LoadingSpinner from '../../../components/LoadingSpinner';
import BaseText from '../../../components/BaseText';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import ImageCountDisplay from '../../../components/ImageCountDisplay';
import LoveHeart from '../../../components/LoveHeart';
import {
  sendFCMNotification,
  userOAuth20tokenFetch,
} from '../../../request/notificationApi';
import OnlineStatus from '../../../components/OnlineStatus';
import SubscriptionBadge from '../../../components/SubscriptionBadge';
import { MyColor } from '../../../utills/colors';
import BlockedActionButtons from './BlockedActionButtons';
import { useSearchContext } from '../../../hooks/useSearchCriteria';
import CustomFlatList from '../../../components/CustomFlatList';
import {useFetchUserSubscriptionStatus} from '../../../request/razorpayApi';
import SubscriptionAlert from '../../../components/Subscription';
import RequestPhotoButton from '../../../components/RequestBtn';

interface JustJoinScreenProps { }
const JustJoinScreen: React.FC<JustJoinScreenProps> = ({ }) => {
  const { data: recentlyJoinedData, isLoading } = useRecentlyJoinedDataFetch();
  const navigation = useCustomNavigation();
  const { getUserImagesRequest } = fetchUserImagesById();
  const { sendInterestMutation } = sendInterest();
  const { sendInterestMutation: sendInterestMutationChat } = sendInterest();
  const { shortlistMutation } = useShortlist();
  const { useunShortlistMutation } = useUnShortlist();
  const { data: activityDrawerList } = useActivityDrawer();
  const { cancelRequestMutation } = useCancelRequest();
  const { unBlockedRequestMutation } = useunBlockedRequest();
  const { requestphotoMutation } = userequestphoto();
  const { data: userInformation, refetch } = useUserDataFetch();
  const { declineMutation } = useDecline();
  const { declineInterestRequestMutation } = useDeclineInterestRequest();
  const { height } = Dimensions.get('window');
  const { data: photoHideListdata } = useApiphotoHideList();
  const { data: photoHoroLisdata } = useApiphotoHoroList();
  const UserIdsBlurImage = photoHideListdata?.userIds || [];
  const UserIdsPaidBlurImage = photoHideListdata?.paidUserIds || [];
  const { setFilterdata } = useSearchContext();
  const queryClient = useQueryClient();
  const isFocused = useIsFocused();
  const [refreshing, setRefreshing] = React.useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [ListViewProfile, setListViewProfile] = useState();
  const {data: subscriptionStatus} = useFetchUserSubscriptionStatus();
  const [isAlertVisible, setIsAlertVisible] = useState(false);

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleCancel = () => {
    toggleModal();
  };

  const Zommimages = ListViewProfile;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isFocused) {
      const timeout = setTimeout(() => {
        const queryKeys = [
          'accepteListData',
          'Activity',
          'recentlyJoined',
          'photohideList',
          'photoHoroList',
        ];

        queryKeys.forEach(key =>
          queryClient.invalidateQueries({ queryKey: [key] }),
        );
      }, 100);

      return () => clearTimeout(timeout); // Cleanup on unmount
    }
  }, [isFocused]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);

    const timer = setTimeout(() => {
      ['accepteListData', 'Activity', 'recentlyJoined'].forEach(key =>
        queryClient.invalidateQueries({ queryKey: [key] }),
      );
      setRefreshing(false);
    }, 1000);

    return () => clearTimeout(timer); // Cleanup function to prevent memory leaks
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    // Clear the timeout if the component is unmounted
    return () => clearTimeout(timer);
  }, [navigation]);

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

  const renderItems = ({ item }: { item: any }) => {
    const isPaidUser = item?.paidUser !== 'inactive';

    const photoUserIdMatched = UserIdsBlurImage?.includes(item?.userId);
    const PaidUserIdMatched = UserIdsPaidBlurImage?.includes(item?.userId);

    const requestphotolist = photoHoroLisdata
      ?.filter((item: any) => item.content === 'photo')
      .map((item: any) => item.userId);

    let fixedshortlistedArray = activityDrawerList.shortlisted_mem
      .split(',')
      .filter((item: string) => item !== '');

    const shortlistedCheck = fixedshortlistedArray.includes(item.userId);
    let fixedsend_memArray = activityDrawerList.send_mem
      .split(',')
      .filter((item: string) => item !== '');

    const send_memCheck = fixedsend_memArray?.includes(item.userId);

    let fixedblockedArray = activityDrawerList.blocked_mem
      .split(',')
      .filter((item: string) => item !== '');

    const blockedCheck = fixedblockedArray?.includes(item.userId);
    return (
      <View
        style={{
          borderRadius: 10,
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
              navigateFrom: 'JustJoinScreen',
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
                borderWidth: isPaidUser ? 5 : 1.5,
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
                      photoHideListdata?.paidUserIds?.includes(item?.userId)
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

              {blockedCheck && (
                <BlockedActionButtons
                  item={item}
                  declineMutation={declineMutation}
                  unBlockedRequestMutation={declineInterestRequestMutation}
                  queryClient={queryClient}
                  userInformation={userInformation}
                  blockedCheck={blockedCheck}
                  unBlockeonPress={() => {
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
                            <Text style={styles.textColor}>Send interest</Text>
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
                            <ActivityIndicator size="large" color="#fff" />
                          ) : (
                            <>
                              <View style={{ marginLeft: wp('5') }}>
                                <Icon name="star" size={20} color="#fff" />
                              </View>
                              <Text style={styles.textColor}>Shortlisted</Text>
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
                            <ActivityIndicator size="large" color="#fff" />
                          ) : (
                            <>
                              <View style={{ marginLeft: wp('5') }}>
                                <Icon name="staro" size={20} color="#fff" />
                              </View>
                              <Text style={styles.textColor}>Shortlist</Text>
                            </>
                          )}
                        </TouchableOpacity>
                      )}
                    </View>
                    <TouchableOpacity
                      onPress={() => {
                        if (blockedCheck) return;

                        if (send_memCheck) {
                          navigation.navigate('Message', {
                            screen: 'MessageScreen',
                            params: {
                              Chatuser: item,
                              activeScreen: 'JustJoinScreen',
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
                                      activeScreen: 'JustJoinScreen',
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
                            <ActivityIndicator size="large" color="#fff" />
                          ) : (
                            <>
                              <View style={{ marginLeft: wp('4') }}>
                                <Iconblock
                                  name="block"
                                  size={20}
                                  color="#fff"
                                />
                              </View>

                              <Text style={[styles.textColor]}>Unblock</Text>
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
                            <ActivityIndicator size="large" color="#fff" />
                          ) : (
                            <>
                              <View style={{ marginLeft: wp('3') }}>
                                <Iconblock
                                  name="block"
                                  size={20}
                                  color="#fff"
                                />
                              </View>

                              <Text style={[styles.textColor]}>Ignore</Text>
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
  };

  const emptyList = () => {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center',marginBottom:'30%' }}>
      <NotFound
        sourceImg={ImageUtils.Img.SEARCH_ENGINE_ICON}
        label1={'No results'}
        label2={'Sorry, there are no results for this search, please try again'}
        showViewMatches={true}
        goBackPress={() => {
          navigation.navigate('Home', {
            screen: 'HomeScreen',
          });
        }}
      />
      </View>
    );
  };

  return (
    <BackgroundComponent
      headerShow={false}
      GoBacktitle="New On PS"
      contentStyles={styles.customContent}
      onPressBack={() => {
        navigation.goBack();
        setFilterdata([]);
      }}>
      <>
        <CustomModal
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
      {loading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <LoadingSpinner subMessage="Who just joined? Let’s find out... 👀" />
        </View>
      ) : (
        <Container style={{ flex: 1}}>
          {recentlyJoinedData?.length !== 1 ? (
            emptyList()
          ) : (
             emptyList()
        // <CustomFlatList
        //   showsVerticalScrollIndicator={false}
        //   getItemLayout={(data, index) => ({
        //     length: hp('85%'), // Fixed height based on design (adjust as needed)
        //     offset: hp('85%') * index, // Offset based on index
        //     index,
        //   })}
        //   refreshControl={
        //     <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        //   }
        //   decelerationRate={0.8}
        //   snapToInterval={hp('85%')}
        //   snapToAlignment="start"
        //   overScrollMode="never"
        //   maxToRenderPerBatch={5}
        //   initialNumToRender={5}
        //   contentContainerStyle={{
        //     flexGrow: 1,
        //     justifyContent: 'flex-start',
        //     minHeight: height,
        //   }}
        //   style={{ flex: 1 }}
        //   data={recentlyJoinedData}
        //   renderItem={renderItems}
        //   keyExtractor={item => item?.id?.toString()}
        //   // ListEmptyComponent={emptyList}
        //   scrollEnabled={recentlyJoinedData?.length === 1 ? false : true}
        // />
        )}
         </Container>
      )}
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    flex: 1,
    marginTop: hp('4.9'),
  },
  personImage: {
    height: hp('77%'),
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
    marginVertical: hp('10%'),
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
});

export default JustJoinScreen;
