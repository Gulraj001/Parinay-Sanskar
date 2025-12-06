import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  RefreshControl,
  BackHandler
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import * as Animatable from 'react-native-animatable';
import Container from '../../../components/Container';
import LinearGradient from 'react-native-linear-gradient';
import MyIcon from '../../../components/MyIcon';
import Icon from 'react-native-vector-icons/AntDesign';
import Iconblock from 'react-native-vector-icons/Entypo';
import IconFontisto from 'react-native-vector-icons/Fontisto';
import { useQueryClient } from '@tanstack/react-query';
import {
  useFetchAllactivityCount,
  useFetchAllMatches,
} from '../../../request/allMatches';
import { fetchUserImagesById } from '../../../request/ProfileUpload';
import {
  sendInterest,
  useAcceptCancel,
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
import Toast from 'react-native-toast-message';
import { ImageUtils } from '../../../utills/ImageUtils';
import { userequestphoto } from '../../../request/requestPhotoApi';
import { useUserDataFetch } from '../../../request/useRegister';
import BottomModal from '../../../components/BottomModal';
import {
  updateViewCount,
  usecontactViewIdProfile,
  useFetchUserSubscriptionStatus,
} from '../../../request/razorpayApi';
import {
  MANProfile_URL,
  Profile_URL,
  WOMANProfile_URL,
} from '../../../environment/apiConfig';
import CustomModal from '../../../components/CustomModal';
import NotFound from '../../../components/NotFound';
import {
  useUserOffOnlineFetch,
} from '../../../request/allMessageApi';
import { useFocusEffect, useIsFocused, useScrollToTop } from '@react-navigation/native';
import ImageViewer from 'react-native-image-zoom-viewer';
import { useThemeContext } from '../../../context/ThemeContext';
import BaseText from '../../../components/BaseText';
import PersonInfoRow from '../../../components/PersonInfoRow';
import PersonUserid from '../../../components/PersonUserid';
import {
  useFilterUsers,
  useSearchCriteriaUsers,
} from '../../../request/filterApi';
import LoadingSpinner from '../../../components/LoadingSpinner';
import ImageCountDisplay from '../../../components/ImageCountDisplay';
import LoveHeart from '../../../components/LoveHeart';
import {
  sendFCMNotification,
} from '../../../request/notificationApi';
import OnlineStatus from '../../../components/OnlineStatus';
import LoadingIndicator from '../../../components/AnimatedLoadingIndicators';
import { COLORS, MyColor } from '../../../utills/colors';
import SubscriptionBadge from '../../../components/SubscriptionBadge';
import AcceptedActionButtons from './AcceptedActionButtons';
import ReferAndEarnModal from '../../../components/ReferAndEarnModal';
import { AsyncStorageServiceReferAndEarn } from '../../../utills/asyncstorage';
import { useSearchContext } from '../../../hooks/useSearchCriteria';
import CustomButton from '../../../components/CustomButton';
import DotIcon from 'react-native-vector-icons/Octicons';
import BlockedActionButtons from './BlockedActionButtons';
import CustomFlatList from '../../../components/CustomFlatList';
import FastImage from 'react-native-fast-image';
import { useSortUsers } from '../../../request/sortUserService';
import { useCachedAllMatches } from '../../../hooks/useCachedAllMatches';
import SubscriptionAlert from '../../../components/Subscription';
import ExitAlert from '../../../components/ExitAlert';
import RequestPhotoButton from '../../../components/RequestBtn';
import ActionFeedback from '../../../components/ActionFeedback';
import AnimatedButton from '../../../components/AnimatedButton';

const data: string[] = [
  'Received/sent',
  'New On PS',
  'Visitors',
  'Accepted',
  'Decline',
];

interface ReceivedItem {
  id: number;
  Age: number;
  height: string;
  firstName: string;
  lastName: string;
  state: string;
  courses: string[];
  income: number;
  url: any;
}

const AnimatedTouchable =
  Animatable.createAnimatableComponent(TouchableOpacity);

const HomeScreen: React.FC = ({ route, navigation }) => {
  const isFocused = useIsFocused();
  const FREE_USER_LIMIT = 50;
  const limitDataForFreeUsers = (data: any[]) => {
    if (!subscriptionStatus && data && data.length > FREE_USER_LIMIT) {
      return data.slice(0, FREE_USER_LIMIT);
    }
    return data;
  };
  const { theme, currentThemeApplied } = useThemeContext();
  const [hasError, setHasError] = useState(false);
  const { Criteriadata, searchCriteria, navigateFrom } = route.params || [];
  const { setFilterdata, Filterdata, TotalCount, setTotalCount, sortByCriteria } =
    useSearchContext();
  const [isImageModalVisible, setImageModalVisible] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState();
  const { data: userInformation, refetch } = useUserDataFetch();
  const { data: photoHideListdata } = useApiphotoHideList();
  const { data: photoHoroLisdata } = useApiphotoHoroList();
  const { filterUsers } = useFilterUsers();
  const { searchCriteriauser } = useSearchCriteriaUsers();
  const UserIdsBlurImage = photoHideListdata?.userIds || [];

  const UserIdsPaidBlurImage = photoHideListdata?.paidUserIds || [];
  const { data: datauseroffonline, refetch: refetchffOnline } = useUserOffOnlineFetch();
  const [filteredItems, setFilteredItems] = useState<any>(null);
  const [selectedTab, setSelectedTab] = useState<string>();
  const [page, setPage] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = React.useState(false);

  const { fetchAllMatchesData } = useFetchAllMatches();

  const { getUserImagesRequest } = fetchUserImagesById();
  const { sendInterestMutation } = sendInterest();
  const { sendInterestMutation: sendInterestMutationChat } = sendInterest();
  const { shortlistMutation } = useShortlist();
  const { useunShortlistMutation } = useUnShortlist();
  const { data: activityDrawerList } = useActivityDrawer();
  const { cancelRequestMutation } = useCancelRequest();
  const { unBlockedRequestMutation } = useunBlockedRequest();
  const { requestphotoMutation } = userequestphoto();
  const { declineMutation } = useDecline();
  const { declineInterestRequestMutation } = useDeclineInterestRequest();
  const { AcceptCancelRequestMutation } = useAcceptCancel();
  const queryClient = useQueryClient();
  const { data: actionCounts } = useFetchAllactivityCount();
  const Zommimages = selectedProfile;
  const { data: subscriptionStatus } = useFetchUserSubscriptionStatus();
  const { usecontactViewIdProfileMutation } = usecontactViewIdProfile();
  const { updateViewCountMutation } = updateViewCount();
  const [ContactmodalVisible, setContactmodalVisible] = useState(false);
  const [ContactmodalVisible1, setContactmodalVisible1] = useState(false);
  const [contactViewPhonenumber, setcontactViewPhonenumber] = useState<any>();
  const [currentUserData, setCurrentUserData] = useState<any>(null);
  const [viewContacts, setViewContacts] = useState(false);
  const [isReferAndEarnModalVisible, setReferAndEarnModalVisible] =
    useState(false);
  const [hasFetchedFilter, setHasFetchedFilter] = useState(false);

  const { data: subscriptionData, refetch: refetchSubscription } = useFetchUserSubscriptionStatus();

  const prevFilteredItems = useRef([]);

  const { data: cachedAllMatches } = useCachedAllMatches();

  const normalizedCachedMatches = useMemo(() => {
    if (!cachedAllMatches) {
      return [];
    }
    if (Array.isArray(cachedAllMatches)) {
      return cachedAllMatches;
    }
    if (Array.isArray((cachedAllMatches as any)?.users)) {
      return (cachedAllMatches as any).users;
    }
    return [];
  }, [cachedAllMatches]);

  const displayedItems = filteredItems?.length > 0
    ? filteredItems
    : prevFilteredItems.current?.length > 0
      ? prevFilteredItems.current
      : normalizedCachedMatches;
  const navigateHistoryRef = useRef<string[]>([]);
  const flatListRef = useRef<FlatList>(null);

  const { sortUser } = useSortUsers()

  const [totalAvailableCount, setTotalAvailableCount] = useState(0);
  const hasRefreshedAfterScroll = useRef(false);

  const [isAlertVisible, setIsAlertVisible] = useState(false);

  const [isExitAlertVisible, setIsExitAlertVisible] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<'interest' | 'shortlist' | 'ignore' | 'cancel-interest' | 'unshortlist' | 'unblock' | 'accept' | 'decline' | null>(null);
  useScrollToTop(flatListRef);

  useEffect(() => {
    if (normalizedCachedMatches.length > 0 && !filteredItems) {
      const cachedData = normalizedCachedMatches;
      const limitedData = limitDataForFreeUsers(cachedData);
      setFilteredItems(limitedData);
    }
  }, [normalizedCachedMatches, subscriptionStatus]);

  console.log('Route Params =>', route.params);

  useEffect(() => {
    if (Filterdata) {
      setFilteredItems(Filterdata);
      setPage(0);
      if (flatListRef.current) {
        flatListRef.current.scrollToOffset({ offset: 0, animated: true });
      }
    }
  }, [Filterdata]);

  const loadMoreData = () => {
    if (!subscriptionStatus && displayedItems.length >= FREE_USER_LIMIT) {
      setIsAlertVisible(true);
      return;
    }

    if (!loadingMore) {
      setLoadingMore(true);
      setPage(prevPage => prevPage + 1);
    }
  };

  useEffect(() => {
    console.log('Filterdata from sort by ======>>>', Filterdata);
    console.log('displayedItems =========>>>>>>', displayedItems);

  }, [Filterdata, displayedItems])



  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setPage(0);
    queryClient.removeQueries({ queryKey: ['allMatches'] });

    fetchAllMatchesData.mutate(
      {},
      {
        onSuccess: (data: any) => {
          if (data?.length > 0) {
            const limitedData = limitDataForFreeUsers(data);
            setFilteredItems(limitedData);
            setTotalCount(null);
            setPage(0);
            setRefreshing(false);
            queryClient.setQueryData(['allMatches'], limitedData);
            queryClient.invalidateQueries({ queryKey: ['Activity'] });
          } else {
            setFilteredItems([]);
            setTotalCount(null);
            setPage(0);
            setRefreshing(false);
          }
        },
        onError: () => {
          setTotalCount(null);
          setPage(0);
          setLoadingMore(false);
          setRefreshing(false);
          setHasError(true);
        },
      },
    );
  }, [subscriptionStatus]);

  useEffect(() => {
    if (Filterdata) {
      const limitedData = limitDataForFreeUsers(Filterdata);
      setFilteredItems(limitedData);
      setPage(0);
      if (flatListRef.current) {
        flatListRef.current.scrollToOffset({ offset: 0, animated: true });
      }
    }
  }, [Filterdata, subscriptionStatus]);

  useEffect(() => {


    console.log('hasFetchedFilter ====>>>>', hasFetchedFilter);

    console.log('loadingMore =====>>>>', loadingMore);

    console.log('displayedItems.length > 0 ====>>', displayedItems.length > 0);

    console.log('(page + 1) * 10 >= displayedItems.length =====>>', (page + 1) * 10 >= displayedItems.length);

    console.log('displayedItems.length >= totalAvailableCount ====>>>', displayedItems.length >= totalAvailableCount);


    console.log('hasRefreshedAfterScroll.current ====>>>>', hasRefreshedAfterScroll.current);





    if (loadingMore &&
      displayedItems.length > 0 &&
      displayedItems.length >= totalAvailableCount &&
      !hasRefreshedAfterScroll.current &&
      searchCriteria == undefined &&
      Criteriadata == undefined &&
      !sortByCriteria) {

      hasRefreshedAfterScroll.current = true;
      queryClient.setQueryData(['allMatches'], []);
      setHasFetchedFilter(false);
      setPage(0);

      fetchAllMatchesData.mutate(
        {},
        {
          onSuccess: (data: any) => {
            const newData = data.users || data;
            if (newData.length > 0) {
              const limitedData = limitDataForFreeUsers(newData);
              setFilteredItems(limitedData);
              setTotalAvailableCount(limitedData.length);
              queryClient.setQueryData(['allMatches'], limitedData);
            } else {
              setFilteredItems([]);
              queryClient.setQueryData(['allMatches'], []);
              setTotalAvailableCount(0);
            }
            setLoadingMore(false);
            hasRefreshedAfterScroll.current = false;
          },
          onError: () => {
            setLoadingMore(false);
            setHasError(true);
            hasRefreshedAfterScroll.current = false;
          },
        }
      );
      return;
    }

    if (loadingMore && !hasFetchedFilter) {
      if (Criteriadata !== undefined && !filterUsers.isPending) {
        console.log('Filter User total count =====>>>>>', TotalCount);
        if (TotalCount === 1 || TotalCount === 2 || TotalCount === 3) {
          setHasFetchedFilter(true);
        }

        filterUsers.mutate(
          { ...Criteriadata },
          {
            onSuccess: data => {
              if (data?.filteredUsers?.length > 0) {
                const limitedData = limitDataForFreeUsers(data.filteredUsers);
                setFilteredItems(limitedData);
                setTotalCount(data?.totalCount);
              } else {
                setFilteredItems([]);
                setTotalCount(null);
              }
              setLoadingMore(false);
            },
            onError: () => {
              Toast.show({
                type: 'error',
                text2: 'No users found with the given filter.',
              });
              setFilteredItems([]);
              setTotalCount(null);
              setLoadingMore(false);
              setHasError(true);
            },
          }
        );
      }

      if (searchCriteria !== undefined && !searchCriteriauser.isPending) {

        if (TotalCount === 1) {
          setHasFetchedFilter(true);
        }

        searchCriteriauser.mutate(
          { ...searchCriteria },
          {
            onSuccess: data => {
              if (data?.users?.length > 0) {
                const limitedData = limitDataForFreeUsers(data.users);
                setFilteredItems(limitedData);
                setTotalCount(data?.totalUsers);
              } else {
                setFilteredItems([]);
                setTotalCount(null);
              }
              setLoadingMore(false);
            },
            onError: () => {
              Toast.show({
                type: 'error',
                text2: 'No users found with the given filter.',
              });
              setFilteredItems([]);
              setTotalCount(null);
              setLoadingMore(false);
              setHasError(true);
            },
          }
        );
      }

      if (sortByCriteria && !sortUser.isPending) {
        sortUser.mutateAsync(
          { ...sortByCriteria },
          {
            onSuccess: data => {
              if (data?.length > 0) {
                const limitedData = limitDataForFreeUsers(data);
                setFilteredItems(limitedData);
                setTotalCount(data?.totalUsers);
              } else {
                setFilteredItems([]);
                setTotalCount(null);
              }
              setLoadingMore(false);
            },
            onError: () => {
              Toast.show({
                type: 'error',
                text2: 'No users found with the given filter.',
              });
              setFilteredItems([]);
              setTotalCount(null);
              setLoadingMore(false);
              setHasError(true);
            },
          }
        );
      }
    }

    const hasFilterData = (Filterdata?.length ?? 0) > 0;

    if (
      searchCriteria == undefined &&
      Criteriadata == undefined &&
      !hasFilterData &&
      !hasFetchedFilter &&
      normalizedCachedMatches.length === 0
    ) {

      fetchAllMatchesData.mutate(
        {},
        {
          onSuccess: (data: any) => {
            if (data.users?.length > 0 || data?.length > 0) {
              const rawData = data.users || data;
              const limitedData = limitDataForFreeUsers(rawData);
              setFilteredItems(limitedData);
              setTotalAvailableCount(limitedData.length);
            } else {
              setFilteredItems([]);
              queryClient.setQueryData(['allMatches'], []);
              setTotalAvailableCount(0);
            }
            setLoadingMore(false);
          },
          onError: () => {
            setLoadingMore(false);
            setHasError(true);
          },
        }
      );
    }

    if (normalizedCachedMatches.length > 0 && !filteredItems) {
      const cachedData = normalizedCachedMatches;
      const limitedData = limitDataForFreeUsers(cachedData);
      setFilteredItems(limitedData);
      setTotalAvailableCount(limitedData.length);
    }

  }, [loadingMore, Filterdata, normalizedCachedMatches, subscriptionStatus]);


  useEffect(() => {
    if (searchCriteria !== undefined || Criteriadata !== undefined || sortByCriteria) {
      hasRefreshedAfterScroll.current = false;
    }
  }, [searchCriteria, Criteriadata, sortByCriteria]);


  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ['activityCount'] });
  }, [isFocused]);

  useEffect(() => {
    const fetchContactView = async () => {
      if (!viewContacts && !contactViewPhonenumber?.phoneNumber) return;

      try {
        const response = await usecontactViewIdProfileMutation.mutateAsync({
          userId: userInformation?.userId,
          contactViewId: currentUserData?.userId,
        });

        const data = JSON.parse(response);
        if (data) {
          setContactmodalVisible(false);
          setcontactViewPhonenumber(data);
        }
      } catch (error) {
        console.error('Error fetching contact view:', error);
      }
    };

    fetchContactView();
  }, [viewContacts, contactViewPhonenumber?.phoneNumber]);

  useEffect(() => {
    checkReferPopupStatus();
  }, []);

  useFocusEffect(
    useCallback(() => {
      console.log('navigateFrom=======>>>>', navigateFrom);
      console.log('navigateHistoryRef=======>>>>', navigateHistoryRef.current);
      const handleBackPress = () => {
        if (
          navigateHistoryRef.current.includes('MatchScreen') &&
          navigateHistoryRef.current.includes('CandidateDetailsScreen')
        ) {
          navigation.navigate('Match', {
            screen: 'MatchScreen',
          });
          navigateHistoryRef.current = [];
          navigation.setParams({ navigateFrom: undefined });
          return true;
        }
        if (navigateFrom !== undefined) {
          navigation.navigate(navigateFrom);
          return true;
        } else {
          setIsExitAlertVisible(true);
          return true;
        }
      };

      BackHandler.addEventListener('hardwareBackPress', handleBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
      };
    }, [navigation, isFocused, navigateFrom, filteredItems]),
  );

  const handleTabPress = (tab: string) => {
    setSelectedTab(tab);
    setFilteredItems(null);

    const tabConfig: Record<string, { screen: string; queryKey?: string }> = {
      'Received/sent': { screen: 'ReceviedScreen', queryKey: 'receivdtListData' },
      'New On PS': { screen: 'JustJoinScreen', queryKey: 'recentlyJoinedData' },
      Visitors: { screen: 'VisitorsScreen' },
      Accepted: { screen: 'AcceptedScreen', queryKey: 'accepteListData' },
      Decline: { screen: 'AddDeclineScreen' },
    };

    const config = tabConfig[tab];
    if (config) {
      if (config.queryKey)
        queryClient.invalidateQueries({ queryKey: [config.queryKey] });
      navigation.navigate(config.screen);
    }
  };


  const renderItem = ({ item }: { item: string }) => {
    let count = 0;

    switch (item) {
      case 'Accepted':
        count = actionCounts?.accepted_count || 0;
        break;
      case 'Decline':
        count = actionCounts?.declinedCount || 0;
        break;
      case 'Received/sent':
        count = actionCounts?.received_count || 0;
        break;
      case 'New On PS':
        count = actionCounts?.justJoin || 0;
        break;
      case 'Visitors':
        count = actionCounts?.theyVisited || 0;
        break;
      default:
        count = 0;
        break;
    }

    const displayText = count > 99 ? '99+' : `${count}`;
    const badgeSize = Math.max(20, displayText.length * 8);

    return (
      <React.Fragment>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.tab,
            { backgroundColor: '#fff', borderWidth: 1, borderColor: '#bc3a3c' },
          ]}
          onPress={() => handleTabPress(item)}>
          <BaseText
            style={[styles.tabText, { color: '#000' }]}
            text={`${item}`}
          />
        </TouchableOpacity>
        {count === 0 || item === 'All Matches' ? null : (
          <LinearGradient
            colors={['#E08C3F', '#D82F8A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              position: 'absolute',
              right: wp('0.5'),
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: badgeSize / 2,
              zIndex: 1,
              width: badgeSize,
              height: badgeSize,
            }}>
            <BaseText
              style={[styles.tabText, { color: '#fff', fontSize: 11 }]}
              text={displayText}
            />
          </LinearGradient>
        )}
      </React.Fragment>
    );
  };

  const renderDisplayedItem = ({ item }) => {
    const isPaidUser = item?.paidUser !== 'inactive';

    const photoUserIdMatched = UserIdsBlurImage?.includes(item?.userId);

    const PaidUserIdMatched = UserIdsPaidBlurImage?.includes(item?.userId);

    const requestphotolist = photoHoroLisdata
      ?.filter((item: any) => item.content === 'photo')
      .map((item: any) => item.userId);


    let fixedshortlistedArray = activityDrawerList?.shortlisted_mem
      ?.split(',')
      .filter((item: string) => item !== '');
    const shortlistedCheck = fixedshortlistedArray?.includes(item?.userId);

    let fixedsend_memArray = activityDrawerList?.send_mem
      ?.split(',')
      .filter((item: string) => item !== '');

    const send_memCheck = fixedsend_memArray?.includes(item?.userId);

    let fixedblockedArray = activityDrawerList?.blocked_mem
      ?.split(',')
      .filter((item: string) => item !== '');

    const blockedCheck = fixedblockedArray?.includes(item?.userId);

    const isUserAccepted = activityDrawerList?.accepted_mem?.includes(
      item?.userId,
    );

    return (
      <>
        <View
          style={{
            marginBottom: wp(10),
            borderRadius: 10,
            flex: 1,
          }}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              navigation.navigate('CandidatedetailsScreen', {
                Candidatedetails: item,
                photoUserIdMatched: photoUserIdMatched,
                PaidUserIdMatched: PaidUserIdMatched,
                tappedProfilePhoto: item?.profilePhoto,
                RequestedCheck: requestphotolist?.includes(item.userId)
                  ? 'Requested photo'
                  : 'Request photo',
                photoUserIdMatchedmessage: photoUserIdMatched
                  ? 'Only to Interest Sent/Accepted'
                  : 'Only to Paid Matches',
                searchCriteria,
                Criteriadata,
                navigateFrom: navigateFrom,
                navigateHistoryRef: navigateHistoryRef,
              });
            }}>

            <View style={[
              styles.personImage,
              {
                overflow: 'hidden',
                borderWidth: isPaidUser ? 5 : 0,
                borderColor: isPaidUser ? MyColor.paidColor : 'transparent',
              }
            ]}>
              {item?.profilePhoto && (photoUserIdMatched || PaidUserIdMatched) ? (
                <Image
                  source={{
                    uri: item?.profilePhoto ||
                      (userInformation?.gender === 'Male' ? WOMANProfile_URL : MANProfile_URL)
                  }}
                  style={StyleSheet.absoluteFillObject}
                  blurRadius={8}
                  resizeMode="cover"
                />
              ) : (
                <FastImage
                  style={StyleSheet.absoluteFillObject}
                  source={{
                    uri: item?.profilePhoto ||
                      (userInformation?.gender === 'Male' ? WOMANProfile_URL : MANProfile_URL),
                    priority: FastImage.priority.high,
                  }}
                  resizeMode={FastImage.resizeMode.cover}
                />
              )}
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
                        onPress={async () => {
                          const { data: freshSubscriptionData } = await refetchSubscription();
                          console.log('freshSubscriptionData in homescreen ======>>>>>', freshSubscriptionData);

                          if (!freshSubscriptionData) {
                            // ✅ SINGLE ALERT - Show subscription alert
                            setIsAlertVisible(true);
                            return;
                          }

                          // ✅ If subscribed, fetch images
                          getUserImagesRequest.mutate(
                            { userId: item.userId },
                            {
                              onSuccess: data => {
                                console.log('Fetched images data =====>', data);

                                if (data.length > 0) {
                                  const uniqueUrlsSet = new Set();

                                  if (item?.profilePhoto) {
                                    uniqueUrlsSet.add(item.profilePhoto);
                                  }

                                  data.forEach((val: { profilePhoto: string }) => {
                                    if (val?.profilePhoto) {
                                      uniqueUrlsSet.add(val.profilePhoto);
                                    }
                                  });

                                  const uniqueUrls = Array.from(uniqueUrlsSet) as string[];;

                                  const formattedData = uniqueUrls.map((url: string) => ({
                                    url: `${url}`,
                                    width: wp('100'),
                                    height: hp('80'),
                                  }));


                                  console.log('Formatted data for ImageViewer =====>', formattedData);

                                  setSelectedProfile(formattedData);
                                  setImageModalVisible(true);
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

              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  flex: 1,
                  marginBottom: hp('2'),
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
                      text={'Only to Interest Sent/Accepted'}
                      style={{ fontSize: wp('5'), top: hp('1') }}
                    />
                  </>
                )}

                {item?.profilePhoto && PaidUserIdMatched && (
                  <>
                    <MyIcon
                      name={'eye-off-outline'}
                      size={wp('8')}
                      color={'#fff'}
                    />

                    <BaseText
                      text={'Only to Paid Matches'}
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
                <View style={styles.personInfoContainer}>
                  <PersonInfoRow
                    label="Occupation:"
                    value={item?.occupation}
                  />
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
                    setActionFeedback={setActionFeedback}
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

                {isUserAccepted && (
                  <AcceptedActionButtons
                    item={item}
                    navigation={navigation}
                    declineMutation={declineMutation}
                    declineInterestRequestMutation={
                      declineInterestRequestMutation
                    }
                    AcceptCancelRequestMutation={AcceptCancelRequestMutation}
                    queryClient={queryClient}
                    userInformation={userInformation}
                    handleContactPress={() => handleContactPress(item)}
                    usecontactViewIdProfileMutation={
                      usecontactViewIdProfileMutation
                    }
                    setActionFeedback={setActionFeedback}
                  />
                )}

                {!isUserAccepted && !blockedCheck && (
                  <LinearGradient
                    colors={['#E08C3F', '#D82F8A']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradient}>
                    <View style={styles.iconRow}>
                      {send_memCheck ? (
                        <AnimatedButton
                          onPress={() => {
                            setActionFeedback('cancel-interest');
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
                            <LoadingIndicator type="cancel-interest" size="medium" />
                          ) : (
                            <>
                              <View style={{ alignItems: 'center' }}>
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
                        </AnimatedButton>
                      ) : (
                        <AnimatedButton
                          onPress={() => {
                            setActionFeedback('interest');
                            sendInterestMutation.mutate(
                              { send_mem: item.userId },
                              {
                                onSuccess: data => {
                                  if (data) {
                                    sendFCMNotification(
                                      userInformation?.userId,
                                      item?.userId,
                                      `${userInformation?.username} has sent you an interest request. Check their profile now! ❤️`,
                                      userInformation?.username,
                                      '',
                                      item?.fcmToken,
                                    );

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
                            <LoadingIndicator type="interest" size="medium" />
                          ) : (
                            <>
                              <View style={{ alignItems: 'center' }}>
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
                        </AnimatedButton>
                      )}

                      <View>
                        {shortlistedCheck ? (
                          <AnimatedButton
                            onPress={() => {
                              setActionFeedback('unshortlist');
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
                              <LoadingIndicator type="unshortlist" size="medium" />
                            ) : (
                              <>
                                <View style={{ alignItems: 'center' }}>
                                  <Icon name="star" size={20} color="#fff" />
                                </View>
                                <Text style={styles.textColor}>
                                  Shortlisted
                                </Text>
                              </>
                            )}
                          </AnimatedButton>
                        ) : (
                          <AnimatedButton
                            onPress={() => {
                              setActionFeedback('shortlist');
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
                              <LoadingIndicator type="shortlist" size="medium" />
                            ) : (
                              <>
                                <View style={{ alignItems: 'center' }}>
                                  <Icon name="staro" size={20} color="#fff" />
                                </View>
                                <Text style={styles.textColor}>Shortlist</Text>
                              </>
                            )}
                          </AnimatedButton>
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
                                  activeScreen: 'HomeScreen',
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
                                        activeScreen: 'HomeScreen',
                                      },
                                    });
                                  }
                                },
                              },
                            );
                          }
                        }}>
                        <View style={{ alignItems: 'center' }}>
                          <Icon name="message1" size={20} color="#fff" />
                        </View>
                        <Text style={styles.textColor}>Chat</Text>
                      </TouchableOpacity>

                      <View>
                        {blockedCheck ? (
                          <AnimatedButton
                            onPress={() => {
                              setActionFeedback('unblock');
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
                              <LoadingIndicator type="unblock" size="medium" />
                            ) : (
                              <>
                                <View style={{ alignItems: 'center' }}>
                                  <Iconblock
                                    name="block"
                                    size={20}
                                    color="#fff"
                                  />
                                </View>

                                <Text style={[styles.textColor]}>Unblock</Text>
                              </>
                            )}
                          </AnimatedButton>
                        ) : (
                          <AnimatedButton
                            onPress={() => {
                              setActionFeedback('ignore');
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
                              <LoadingIndicator type="ignore" size="medium" />
                            ) : (
                              <>
                                <View style={{ alignItems: 'center' }}>
                                  <Iconblock
                                    name="block"
                                    size={20}
                                    color="#fff"
                                  />
                                </View>

                                <Text style={[styles.textColor]}>Ignore</Text>
                              </>
                            )}
                          </AnimatedButton>
                        )}
                      </View>
                    </View>
                  </LinearGradient>
                )}
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </>
    );
  };

  const toggleImageModal = () => {
    setImageModalVisible(!isImageModalVisible);
  };

  const closeImageModal = () => {
    toggleImageModal();
  };

  const parts = contactViewPhonenumber?.message
    ?.split(/(?=#)/)
    ?.map((part: string) => part.replace(/^#/, '').trim());

  const handleContactPress = (item: any) => {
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

            console.log('Profile Viewed!', data);
            setContactmodalVisible1(true);
            setContactmodalVisible(false);
            setcontactViewPhonenumber(data1);
          },
        },
      );
    } else {
      setContactmodalVisible(true);
    }
  };

  const checkReferPopupStatus = async () => {
    const hasSeenPopup = await AsyncStorageServiceReferAndEarn.getReferAndEarn(
      'refer_and_earn',
    );
    if (hasSeenPopup) {
      setReferAndEarnModalVisible(true);
    }
  };

  const setReferPopupStatus = async () => {
    await AsyncStorageServiceReferAndEarn.clearReferAndEarn('refer_and_earn');
  };

  const closeReferAndEarnModal = () => {
    setReferAndEarnModalVisible(false);
    setReferPopupStatus();
    navigation.navigate('ReferEarnScreen');
  };

  return (
    <BackgroundComponent
      matchestitle={TotalCount == null ? '' : `${TotalCount} matches found`}
      headerShow={true}
      GoBacktitle=""
      contentStyles={styles.customContent}>
      <>
        {actionFeedback && (
          <ActionFeedback
            type={actionFeedback}
            onComplete={() => setActionFeedback(null)}
          />
        )}
        <ExitAlert
          isVisible={isExitAlertVisible}
          onClose={() => setIsExitAlertVisible(false)}
          onExit={() => {
            console.log('Exit Pressed');
            refetchffOnline()
              .then(val => {
                console.log('refetchffOnline resolved with:', val.data);
                if (val) {
                  console.log('Exiting app...');
                  BackHandler.exitApp();
                }
              })
              .catch(err => {
                console.error('Error fetching online status:', err);
              });
          }}
        />
        <ReferAndEarnModal
          onBackButtonPress={() => {
            setReferAndEarnModalVisible(false);
            setReferPopupStatus();
          }}
          isVisible={isReferAndEarnModalVisible}
          onClose={closeReferAndEarnModal}
        />
        <CustomModal
          cancelokCheck={true}
          modalContainer={{ paddingTop: 0, margin: 0 }}
          modalStyle={{
            padding: 0,
            height: hp('100%'),
            width: wp('100%'),
          }}
          isVisible={isImageModalVisible}
          onCancelPress={closeImageModal}
          onBackButtonPress={() => {
            setImageModalVisible(false);
          }}>
          <View style={{ flex: 1 }}>
            <ImageViewer imageUrls={Zommimages} />
          </View>
        </CustomModal>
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
                  {contactViewPhonenumber?.phoneNumber ? (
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
                        Instagram id1. {'\n'}
                        {contactViewPhonenumber?.instagramId || '...'}
                      </Text>
                    </View>
                  </>
                ) : null}
              </>
            ) : null}
          </View>
        </BottomModal>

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
      </>
      {(fetchAllMatchesData.isPending) ||
        filterUsers.isPending ||
        searchCriteriauser.isPending || sortUser.isPending ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <LoadingSpinner subMessage="Loading your personalized experience... 🚀" />
        </View>
      ) : (
        <>
          <Container style={{ flex: 1 }}>
            <View style={{ flex: 0 }}>
              <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => {
                    navigation.navigate('AllFilterCandidateScreen', {
                      searchFilterList: displayedItems,
                      previousFilters: Criteriadata,
                    });
                  }}
                  style={{ marginRight: wp('3') }}>
                  <Icon
                    name={'filter'}
                    size={30}
                    color={
                      currentThemeApplied == 'light'
                        ? theme.colors.primary
                        : theme.colors.text
                    }
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => {
                    navigation.navigate('SortByScreen');
                    setFilterdata(displayedItems);
                  }}
                  style={{ marginRight: wp('3') }}>
                  <Image
                    tintColor={
                      currentThemeApplied == 'light'
                        ? theme.colors.primary
                        : theme.colors.text
                    }
                    style={{ width: wp('10'), height: hp('4') }}
                    resizeMode="contain"
                    source={ImageUtils.Img.SORTBY}
                  />
                </TouchableOpacity>
                <CustomFlatList
                  data={data}
                  renderItem={renderItem}
                  keyExtractor={item => item}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                />
              </View>
            </View>
            <CustomFlatList
              ref={flatListRef}
              initialNumToRender={50}
              style={{
                marginTop: hp('4.5'),
                borderRadius: 5,
              }}

              pagingEnabled
              showsVerticalScrollIndicator={false}
              snapToAlignment="start"
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
              data={displayedItems}
              ListEmptyComponent={() => {
                return (
                  <>
                    {hasError ? (
                      <NotFound
                        sourceImg={ImageUtils.Img.SEARCH_ENGINE_ICON}
                        label2={
                          'An unexpected error occurred. Please try again.'
                        }
                        showViewMatches={false}
                      />
                    ) : (
                      <NotFound
                        sourceImg={ImageUtils.Img.SEARCH_ENGINE_ICON}
                        label1={'No result'}
                        label2={
                          'Sorry, there are no results for this search, please try again'
                        }
                        showViewMatches={false}
                      />
                    )}
                  </>
                );
              }}
              renderItem={renderDisplayedItem}
              keyExtractor={item => item?.id?.toString()}
              onEndReached={loadMoreData}
              onEndReachedThreshold={2}
              ListFooterComponent={() => {
                if (!subscriptionStatus && displayedItems.length >= FREE_USER_LIMIT) {
                  return (
                    <View style={{
                      padding: 20,
                      alignItems: 'center',
                      backgroundColor: 'rgba(0,0,0,0.05)',
                      borderRadius: 10,
                      margin: 10,
                      marginBottom: 30
                    }}>
                      <Text style={{
                        fontSize: 16,
                        fontWeight: '600',
                        color: '#000',
                        textAlign: 'center',
                        marginBottom: 10
                      }}>
                        🎉 You've viewed all {FREE_USER_LIMIT} free matches!
                      </Text>
                      <Text style={{
                        fontSize: 14,
                        color: '#666',
                        textAlign: 'center',
                        marginBottom: 15
                      }}>
                        Upgrade now to see unlimited matches and unlock premium features
                      </Text>
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => navigation.navigate('SubscribeScreen')}
                        style={{
                          backgroundColor: '#bc3a3c',
                          paddingHorizontal: 30,
                          paddingVertical: 12,
                          borderRadius: 8
                        }}>
                        <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}>
                          Upgrade Now 🚀
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                }

                return filteredItems ? loadingMore : loadingMore ? <LoadingSpinner /> : null;
              }} />
          </Container>
        </>
      )}
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    marginVertical: hp('3'),
  },
  tab: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 10,
  },

  emptyLable: {
    color: '#fff',
    fontSize: 20,
  },
  tabText: {
    fontSize: wp('3%'),
  },
  content: {},
  text: {
    fontSize: 16,
    marginBottom: 5,
    color: '#fff',
  },
  personImage: {
    height: hp('65%'),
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
  gradient: {
    borderRadius: 16,
    marginTop: 10,
    paddingVertical: hp('2'),
    paddingHorizontal: wp('3'),
    elevation: 4,
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  buttonContainer: {
    alignItems: 'center',
    marginHorizontal: wp('2'),
  },
  textColor: {
    color: '#fff',
    fontSize: 12,
    marginTop: 5,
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
});

export default HomeScreen;