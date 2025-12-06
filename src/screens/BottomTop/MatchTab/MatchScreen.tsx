import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ImageBackground,
  useWindowDimensions,
  RefreshControl,
  BackHandler,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import FastImage from 'react-native-fast-image';

import { uselookingforMeListDataFetch } from '../../../request/lookingforMeApi';
import { useCustomNavigation } from '../../../components/useCustomNavigation';
import { useFetchUserProfiles, useFilterProfileId } from '../../../request/searchApi';
import Toast from 'react-native-toast-message';
import { useFetchAllMatches } from '../../../request/allMatches';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import { MANProfile_URL, Profile_URL, WOMANProfile_URL } from '../../../environment/apiConfig';
import CustomButton from '../../../components/CustomButton';
import { useQueryClient } from '@tanstack/react-query';
import NotFound from '../../../components/NotFound';
import { ImageUtils } from '../../../utills/ImageUtils';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import LoadingSpinner from '../../../components/LoadingSpinner';
import { useUserDataFetch } from '../../../request/useRegister';
import { useSubscriptionServiceQuery } from '../../../request/referearn';
import BaseText from '../../../components/BaseText';
import CustomModal from '../../../components/CustomModal';
import { useSearchContext } from '../../../hooks/useSearchCriteria';
import { useFetchUserSubscriptionStatus } from '../../../request/razorpayApi';


const MatchScreen: React.FC = () => {
  const {
    data: subscriptionServiceData,
    isLoading: isDataLoading,
    refetch: refetchSubscriptionService
  } = useSubscriptionServiceQuery();

  const {
    data: subscriptionStatus,
    refetch: refetchSubscriptionStatus
  } = useFetchUserSubscriptionStatus();


  useFocusEffect(
    useCallback(() => {
      refetchSubscriptionService();  // 🔁 Real-time refetch
      refetchSubscriptionStatus();   // 🔁 Real-time refetch
    }, [])
  );

  useEffect(() => {
    console.log('🔁 match screen subscriptionServiceData:', subscriptionServiceData);
    console.log('🔁 match screen subscriptionStatus:', subscriptionStatus);
  }, [subscriptionServiceData, subscriptionStatus]);

  const advancedFilterData = subscriptionServiceData?.["lookingForMe"];



  // Your existing states and useFetchAllMatches hook
  const [page, setPage] = useState(0);
  const [page1, setPage1] = useState(0);

  const [loadingMore, setLoadingMore] = useState(false);
  const [hasError, setHasError] = useState(false); // New state to track 403 error
  const [hasError1, setHasError1] = useState(false); // New state to track 403 error

  const [loadingMore1, setLoadingMore1] = useState(false);

  const listRef = useRef(null); // Reference to the FlatList

  // Fetch matches based on the current page
  const { fetchAllMatchesData } = useFetchAllMatches();
  const { lookingforMeList } = uselookingforMeListDataFetch();



  const [FetchedMatches, setFetchedMatches] = useState([])

  // Add to MatchScreen.tsx at the top
  const navigateHistoryRef = useRef<string[]>([]);

  useEffect(() => {
    if (loadingMore) {
      fetchAllMatchesData.mutate({}, {
        onSuccess: (data: any) => {
          if (data?.length > 0) {
            setFetchedMatches(data);
          } else {
            setFetchedMatches([]);
          }
          setLoadingMore(false);
        },
        onError: () => {
          setHasError(true);
          setLoadingMore(false);
        },
      });
    }
  }, [loadingMore]);


  useEffect(() => {
    if (loadingMore1) {
      lookingforMeList.mutate({}, {
        onSuccess: (data: any) => {
          setLoadingMore1(false);
        },
        onError: () => {
          setLoadingMore(false);
          setHasError1(false)
        },
      });
    }
  }, [loadingMore1]);

  // Trigger loading more data
  const loadMoreData = () => {
    if (!loadingMore && !hasError) {
      setLoadingMore(true);  // Start loading
      setPage(prevPage => prevPage + 1);  // Increment the page
    }
  };


  const loadMoreData1 = () => {
    if (!loadingMore1 && !hasError1) {
      setLoadingMore1(true);  // Start loading
      setPage1(prevPage => prevPage + 1);  // Increment the page
    }
  };


  const navigation = useCustomNavigation();
  // const { filterprofileId } = useFilterProfileId();
  const { fetchUserProfiles } = useFetchUserProfiles();

  const { data: userInformation, refetch } = useUserDataFetch();

  const { setFilterdata } = useSearchContext();

  const route = useRoute();


const renderItem = ({ item }: { item: any }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => {
        fetchUserProfiles.mutate(
          { otherId: `${item.userId}` },
          {
            onSuccess: data => {
              if (data.message === 'User not found' || data.message === 'User profile is hidden') {
                Toast.show({
                  type: 'error',
                  text1: data.message,
                });
              } else {
                setFilterdata([data])
                navigateHistoryRef.current.push('MatchScreen');
                navigation.navigate('Home', {
                  screen: 'HomeScreen',
                  params: { 
                    navigateFrom: "MatchScreen",
                    tabIndex: 0,
                    navigateHistoryRef: navigateHistoryRef
                  },
                });
              }
            },
          },
        );
      }}
      style={{ margin: wp('2') }}>
      
      {/* Wrapper View to control image positioning */}
      <View style={styles.imageContainer}>
        {item?.profilePhoto ? (
          <FastImage
            style={styles.imageInner}
            source={{
              uri: `${item?.profilePhoto}`,
              priority: FastImage.priority.high,
            }}
            resizeMode={FastImage.resizeMode.cover}
          />
        ) : (
          <FastImage
            style={styles.imageInner}
            source={{
              uri: userInformation?.gender == "Male" ? WOMANProfile_URL : MANProfile_URL,
              priority: FastImage.priority.high,
            }}
            resizeMode={FastImage.resizeMode.cover}
          />
        )}
      </View>
    </TouchableOpacity>
  )
}

const renderItem1 = ({ item }: { item: any }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => {
        fetchUserProfiles.mutate(
          { otherId: `${item.userId}` },
          {
            onSuccess: data => {
              if (data.message === 'User not found' || data.message === 'User profile is hidden') {
                Toast.show({
                  type: 'error',
                  text1: data.message,
                });
              } else {
                setFilterdata([data])
                navigateHistoryRef.current.push('MatchScreen')
                navigation.navigate('Home', {
                  screen: 'HomeScreen',
                  params: { 
                    navigateFrom: "MatchScreen",
                    tabIndex: 1,
                    navigateHistoryRef: navigateHistoryRef
                  },
                });
              }
            },
          },
        );
      }}
      style={{ margin: wp('2') }}>
      
      <View style={styles.imageContainer}>
        {item?.profilePhoto ? (
          <Image 
            blurRadius={!advancedFilterData ? 8 : 0} 
            resizeMode="cover" 
            source={{
              uri: `${item?.profilePhoto}`,
            }}
            style={styles.imageInner}
          />
        ) : (
          <ImageBackground 
            blurRadius={!advancedFilterData ? 8 : 0}
            source={{
              uri: userInformation.gender == "Male" ? WOMANProfile_URL : MANProfile_URL
            }}
            style={styles.imageInner}
          />
        )}
      </View>
    </TouchableOpacity>
  )
}


  const [refreshing, setRefreshing] = React.useState(false);
  const queryClient = useQueryClient();

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setPage(0)
    fetchAllMatchesData.mutate({}, {
      onSuccess: (data: any) => {
        if (data?.length > 0) {
          setFetchedMatches(data);
        } else {
          setFetchedMatches([]);
        }
        setLoadingMore(false);
      },
      onError: () => {
        setLoadingMore(false);
      },
    });
    queryClient.invalidateQueries({ queryKey: ['lookingforMe'] });
    setRefreshing(false);
  }, []);

  const FirstRoute = () => {
    return (
      <>
        {fetchAllMatchesData.isPending ? <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <LoadingSpinner subMessage='Matching you with like-minded people... 💞' />
        </View> :
          <FlatList ref={listRef}
            data={FetchedMatches}
            renderItem={renderItem}
            keyExtractor={item => item.userId.toString()}
            numColumns={2}
            showsVerticalScrollIndicator={false}
            style={{ marginTop: hp("1"), flex: 1 }}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
              />
            }
            onEndReached={loadMoreData}
            onEndReachedThreshold={0.5} // Adjust based on when you want to trigger loading more
            ListFooterComponent={() =>
              fetchAllMatchesData.isPending ? <LoadingSpinner /> : null
            }
            ListEmptyComponent={() => {
              return (
                <>
                  {hasError ? <NotFound sourceImg={ImageUtils.Img.SEARCH_ENGINE_ICON}
                    label2={
                      "An unexpected error occurred. Please try again."
                    }
                    showViewMatches={false}
                  /> : <NotFound sourceImg={ImageUtils.Img.SEARCH_ENGINE_ICON}
                    label1={
                      "No results"
                    }
                    label2={
                      "Sorry, there are no results for this search, please try again"
                    }
                    showViewMatches={false}
                  />}
                </>
              );
            }}
          />}

      </>
    )
  }

  const SecondRoute = () => {
    return (
      <>
        {lookingforMeList.isPending ? <>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <LoadingSpinner subMessage='Matching you with like-minded people... 💞' />
          </View>
        </> : <FlatList
          ref={listRef}
          data={lookingforMeList.data}
          renderItem={renderItem1}
          keyExtractor={item => item.userId.toString()}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          style={{ marginTop: hp("1"), flex: 1 }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          }
          ListEmptyComponent={() => {
            return (
              <>
                {hasError1 ? <NotFound sourceImg={ImageUtils.Img.SEARCH_ENGINE_ICON}
                  label2={
                    "An unexpected error occurred. Please try again."
                  }
                  showViewMatches={false}
                /> : <NotFound sourceImg={ImageUtils.Img.SEARCH_ENGINE_ICON}
                  label1={"No results"}
                  label2={"Sorry, there are no results for this search, please try again"}
                  showViewMatches={true}
                // goBackPress={() => {
                //   navigation.navigate('Home', {
                //     screen: 'HomeScreen',
                //     params: { navigateFrom: "MatchScreen" },
                //   });
                // }}
                />}
              </>
            )
          }}
          ListFooterComponent={() =>
            lookingforMeList.isPending ? <LoadingSpinner /> : null
          }
          onEndReached={loadMoreData1}
          onEndReachedThreshold={0.5} // Adjust based on when you want to trigger loading more
        />}

      </>
    )
  }


  const layout = useWindowDimensions();

  const [index, setIndex] = useState<number>(0);
  const [routes] = useState<{ key: string; title: string }[]>([
    { key: 'first', title: 'Matching' },
    { key: 'second', title: 'Looking for me' },
  ]);

  const renderScene = ({ route }) => {
    switch (route.key) {
      case 'first':
        return <FirstRoute />;
      case 'second':
        return <SecondRoute />;
      default:
        return null;
    }
  };


  const [isModalVisible, setModalVisible] = useState(false);


  const handleTabChange = (newIndex) => {
    setIndex(newIndex);
    if (routes[newIndex].key == 'second') {
      if (!advancedFilterData) {
        setModalVisible(true);
      }
    }
  };

  const toggleModal = () => {
    console.log('Toggling modal visibility...');
    setModalVisible(prev => !prev);  // Toggling the modal state
  };

  const handleCancel = () => {
    console.log('Canceling modal...');
    toggleModal();  // Closing the modal
  };


  useEffect(() => {
    console.log('Modal visibility state on focus:', isModalVisible);
  }, [isModalVisible]);

  const isFocused = useIsFocused();


  useEffect(() => {
    if (isFocused) {
      const tabIdx = route.params?.tabIndex ?? 0;
      setIndex(tabIdx);
    }
  }, [isFocused, route.params?.tabIndex]);  // Depend on `isFocused`, not `useIsFocused`

  //original code for back button handling

  // useFocusEffect(
  //   useCallback(() => {
  //     const handleBackPress = () => {
  //       navigation.navigate('Home', {
  //         screen: 'HomeScreen',
  //         params: { 
  //           refetchMatches: true,
  //           navigateFrom: "MatchScreen"
  //          },
  //       });
  //       setFilterdata([])
  //       return true;
  //     };

  //     BackHandler.addEventListener('hardwareBackPress', handleBackPress);

  //     return () => {
  //       BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
  //     };
  //   }, [navigation]),
  // );



  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        navigation.navigate('Home', {
          screen: 'HomeScreen',
          params: {
            refetchMatches: true,
            navigateFrom: undefined, // Clear navigateFrom to prevent loop
            navigateHistoryRef: navigateHistoryRef, // Pass navigateHistoryRef
          },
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

  return (
    <BackgroundComponent
      headerShow={true}
      GoBacktitle=""
      contentStyles={styles.customContent}>


      <CustomModal
        onBackButtonPress={() => {
          setModalVisible(false)
          navigation.navigate('Home', {
            screen: 'HomeScreen',
          });
        }}
        cancelokCheck
        isVisible={isModalVisible}
        onCancelPress={handleCancel}
        onOkPress={() => { }}
        modalStyle={{ height: hp('28'), borderRadius: wp('5'), justifyContent: 'center', alignItems: 'center', marginTop: hp("25") }}
      >
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <BaseText text='Get Premium' style={{ fontSize: wp("6"), fontWeight: "600" }} color='#000' />
          <BaseText text={`It seems like you're not subscribed. Please upgrade to access these features.`} style={styles.deductText} color='#000' />
          <CustomButton gradient={{ width: wp("40"), height: hp('5') }}
            colors={['#E08C3F', '#D82F8A']}
            onPress={() => {
              setModalVisible(false);
              navigation.navigate('Subscribe', {
                screen: 'SubscribeScreen',
              });
            }}
            title={'Upgrade'}
            disabled={false}
            buttonTextStyle={{ fontSize: wp("4") }}
          />
        </View>
      </CustomModal>
      {isDataLoading ? (
        <></>
      ) : (
        <Container style={{ flex: 1, marginBottom: hp("2") }}>
          <TabView
            navigationState={{ index, routes }}
            renderScene={renderScene}
            onIndexChange={setIndex}
            onIndexChange={handleTabChange}
            initialLayout={{ width: layout.width }}
            renderTabBar={props => (
              <TabBar
                {...props}
                style={styles.tabBar}
                indicatorStyle={styles.indicator}
                labelStyle={styles.Tablabel}
              />
            )}
          />
        </Container>
      )}
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('4%'),
    flex: 1,
  },
  tabContent: {
    flexGrow: 1,
  },
  image: {
    width: wp('42%'),
    height: hp('20%'),
    borderRadius: wp('3'),
  },
  imageContainer: {
    width: wp('42%'),
    height: hp('20%'),
    borderRadius: wp('3'),
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
  },
  imageInner: {
    width: '100%',
    height: '180%', 
    top: 0, 
    borderRadius: wp('3'),
  },
  tabBar: {
    backgroundColor: '#e64272',
  },
  indicator: {
    backgroundColor: '#ffeb3b',
  },
  Tablabel: {
    fontSize: wp('4'),
    fontWeight: '400',
    textTransform: 'none',
  },
});

export default MatchScreen;











