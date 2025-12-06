import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  BackHandler,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Picker } from '@react-native-picker/picker';
import LinearGradient from 'react-native-linear-gradient';
import {
  useFetchAllConversationList,
  useFetchAllStarers,
  useFetchAllUnreads,
  useStarteredUserId,
  useunStarteredUserId,
  useUserOnlineFetch,
} from '../../../request/allMessageApi';
import moment from 'moment';
import MyIcon from '../../../components/MyIcon';
import Toast from 'react-native-toast-message';
import { MANProfile_URL, Profile_URL, WOMANProfile_URL } from '../../../environment/apiConfig';
import DotIcon from 'react-native-vector-icons/Octicons';
import NotFound from '../../../components/NotFound';
import { ImageUtils } from '../../../utills/ImageUtils';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { useFetchUserProfiles } from '../../../request/searchApi';
import LoadingSpinner from '../../../components/LoadingSpinner';
import { useThemeContext } from '../../../context/ThemeContext';
import { useSearchContext } from '../../../hooks/useSearchCriteria';
import FastImage from 'react-native-fast-image';
import CustomFlatList from '../../../components/CustomFlatList';
import { useUserDataFetch } from '../../../request/useRegister';
import { messageListCache } from '../../../utills/messageListCache';

interface MessageListScreenProps {
  navigation: any;
}


const MessageListScreen: React.FC<MessageListScreenProps> = ({ navigation }) => {
  const { data: ConversationList, isLoading, refetch: refetch1 } = useFetchAllConversationList();
  const { data: starersList, refetch: refetch2 } = useFetchAllStarers();
  const { data: unreadsList, refetch: refetch3 } = useFetchAllUnreads();
  const isFocused = useIsFocused();
  const { data: userInformation } = useUserDataFetch();
  const currentUserId = userInformation?.userId;

  const [cachedConversationList, setCachedConversationList] = useState<any[] | null>(null);
  const [cachedStarersList, setCachedStarersList] = useState<any[] | null>(null);
  const [cachedUnreadsList, setCachedUnreadsList] = useState<any[] | null>(null);

  const resolvedConversationList = ConversationList ?? cachedConversationList ?? [];
  const resolvedStarersList = starersList ?? cachedStarersList ?? [];
  const resolvedUnreadsList = unreadsList ?? cachedUnreadsList ?? [];
  const hasAnyCachedData =
    (cachedConversationList?.length ?? 0) > 0 ||
    (cachedStarersList?.length ?? 0) > 0 ||
    (cachedUnreadsList?.length ?? 0) > 0;

  useEffect(() => {
    let isMounted = true;
    const hydrateCache = async () => {
      if (!currentUserId) {
        return;
      }
      try {
        const [conversation, starers, unreads] = await Promise.all([
          messageListCache.get('conversation', currentUserId),
          messageListCache.get('starers', currentUserId),
          messageListCache.get('unreads', currentUserId),
        ]);

        if (!isMounted) {
          return;
        }

        if (conversation) {
          setCachedConversationList(conversation);
        }
        if (starers) {
          setCachedStarersList(starers);
        }
        if (unreads) {
          setCachedUnreadsList(unreads);
        }
      } catch (error) {
        console.warn('Failed to hydrate message cache:', error);
      }
    };

    hydrateCache();

    return () => {
      isMounted = false;
    };
  }, [currentUserId]);

  useEffect(() => {
    if (currentUserId && Array.isArray(ConversationList)) {
      setCachedConversationList(ConversationList);
      messageListCache.set('conversation', currentUserId, ConversationList);
    }
  }, [ConversationList, currentUserId]);

  useEffect(() => {
    if (currentUserId && Array.isArray(starersList)) {
      setCachedStarersList(starersList);
      messageListCache.set('starers', currentUserId, starersList);
    }
  }, [starersList, currentUserId]);

  useEffect(() => {
    if (currentUserId && Array.isArray(unreadsList)) {
      setCachedUnreadsList(unreadsList);
      messageListCache.set('unreads', currentUserId, unreadsList);
    }
  }, [unreadsList, currentUserId]);



  const { starteredUserIdMutation } = useStarteredUserId();
  const { unstarteredUserIdMutation } = useunStarteredUserId();

  const { data: datauseronline, refetch: refetchOnline } = useUserOnlineFetch();


  useEffect(() => {
    refetch1();
    refetch2();
    refetch3();
    refetchOnline()
  }, [isFocused])

  const { fetchUserProfiles } = useFetchUserProfiles();

  const { setFilterdata } = useSearchContext();


  const renderItem = ({ item }: { item: { id: string; imageBytes: string, online: string, status: string, recipientId: string } }) => {
    const onlinecheck = item?.status == "Online"
    return <>
      <TouchableOpacity onPress={() => {
        fetchUserProfiles.mutate(
          { otherId: `${item.recipientId}` },
          {
            onSuccess: data => {
              if (data.message === 'User not found' || data.message === 'User profile is hidden') {
                Toast.show({
                  type: 'error',
                  text1: data.message,
                });
              } else {
                setFilterdata([data]);
                navigation.navigate('Home', {
                  screen: 'HomeScreen',
                  params: { navigateFrom: "MessageListScreen" },
                });
              }
            },
          },
        );
      }} style={[styles.profileImgContainer]}>
        <View style={{ flexDirection: "row", alignItems: 'center', }}>
          <FastImage
            style={styles.profileImg}
            source={{
              uri: item?.imageBytes == null ? Profile_URL : `${item?.imageBytes}`,
              priority: FastImage.priority.high,
            }}
            resizeMode={FastImage.resizeMode.cover}
          />
          <View style={{
            position: 'absolute',
            bottom: wp('-2%'),
            zIndex: 1,
            marginLeft: wp("11")
          }}>
            <DotIcon name={"dot-fill"} size={28} color={onlinecheck ? "green" : "#808080"} />
          </View>
        </View>
      </TouchableOpacity>
    </>
  }
  const [selectedValue, setSelectedValue] = useState('All');

  const renderMessageItem = ({
    item,
  }: {
    item: {
      receivernames: string;
      lastMessageTimestamp: string;
      id: string;
      receiverId: string;
      username: string;
      imageBytes: string;
      star: string;
      online: string;
      read: string;
      lastMessage: string;
      status: string;
    };
  }) => {
    console.log("item:::in profile ::", item);
    return <View
      style={[
        styles.itemContainer,
        {
          backgroundColor: item?.read == null ? "#FFC7A6" : "#FFEFE2",
          borderLeftColor: item?.status === "Online" ? "#4CAF50" : "#808080",
          borderLeftWidth: 5,
        },
      ]}
    >
      {/* Profile Image and Online Status */}
      <View style={styles.profileSection}>
        <FastImage
          style={styles.profileImg}
          source={{
            uri: item?.imageBytes && item.imageBytes.trim() !== ''
              ? item.imageBytes
              : (item?.gender === "Female" ? WOMANProfile_URL : MANProfile_URL),
            priority: FastImage.priority.high,
          }}
          resizeMode={FastImage.resizeMode.cover}
        />
        <View
          style={[
            styles.statusDot,
            { backgroundColor: item?.status === "Online" ? "#4CAF50" : "#808080" },
          ]}
        />
      </View>

      {/* Message Details */}
      <View style={styles.messageContent}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            const Chatuser = item;
            navigation.navigate("MessageScreen", { Chatuser });
          }}
        >
          <View style={styles.nameRow}>
            <Text style={styles.username}>{item.username}</Text>
            <Text style={styles.userId}>({item?.recipientId})</Text>
          </View>
          <Text style={styles.lastMessage} numberOfLines={1}>
            {item.lastMessage}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Timestamp and Star Icon */}
      <View style={styles.actionsSection}>
        <TouchableOpacity
          onPress={() => {
            if (item?.star === "yes") {
              unstarteredUserIdMutation.mutate(
                { starteredUserId: item.recipientId },
                {
                  onSuccess(data) {
                    if (data) {
                      refetch1();
                      refetch2();
                      refetch3();
                    }
                  },
                }
              );
            } else {
              starteredUserIdMutation.mutate(
                { starteredUserId: item.recipientId },
                {
                  onSuccess(data) {
                    if (data) {
                      refetch1();
                      refetch2();
                      refetch3();
                    }
                  },
                }
              );
            }
          }}
        >
          <MyIcon
            name={item?.star === "yes" ? "star-sharp" : "star-outline"}
            size={20}
            color="#000"
          />
        </TouchableOpacity>
        <Text style={styles.timestamp}>
          {moment(item?.lastMessageTimestamp).format("DD MMM, h:mm A")}
        </Text>
      </View>
    </View>
  }


  const { theme, currentThemeApplied } = useThemeContext();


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


  return (
    <BackgroundComponent

      contentStyles={{ flex: 1, paddingTop: hp('5%') }}
      headerShow={true}
      GoBacktitle="Message List">

      {(isLoading && !hasAnyCachedData) || fetchUserProfiles.isPending ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <LoadingSpinner subMessage='Your messages are on the way! 🚀' />
        </View>
      ) : (
        <Container style={{ marginHorizontal: wp('2'), flex: 1 }}>
          {resolvedConversationList?.length == 0 && resolvedStarersList?.length == 0 && resolvedUnreadsList?.length == 0 ? null : <FlatList
            style={{ marginBottom: hp("1") }} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}
            data={resolvedConversationList}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            horizontal={resolvedConversationList?.length == 0 ? false : true}
            ListEmptyComponent={resolvedConversationList?.length === 0 && resolvedStarersList?.length === 0 && resolvedUnreadsList?.length === 0 ? () => {
              return (
                <NotFound containerStyle={{ marginTop: 0 }} goBackPress={() => {
                  navigation.navigate('Home', {
                    screen: 'HomeScreen',
                    params: { navigateFrom: "MessageListScreen" },
                  });
                }} sourceImg={ImageUtils.Img.CHATLISTNOT}
                  label1="No Messages Yet!"
                  label2={`Start a Conversation to See Messages Here.`}
                  showViewMatches={false}
                />
              );
            } : null}
          />}

          {resolvedConversationList.length === 0 && resolvedStarersList.length === 0 && resolvedUnreadsList.length === 0 ? null :
            <LinearGradient
              colors={['#E08C3F', '#D82F8A']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradient}>
              <View style={styles.customPicker}>
                <Picker
                  placeholder="Messages"
                  style={{
                    width: '100%',
                    color: selectedValue ? '#000' : '#fff',
                  }}
                  dropdownIconColor={'#fff'}
                  selectedValue={selectedValue}
                  onValueChange={(itemValue, itemIndex) =>
                    setSelectedValue(itemValue)
                  }>
                  <Picker.Item label="All" value="All" />
                  <Picker.Item label="Starred" value="Starred" />
                  <Picker.Item label="Unread" value="Unread" />
                </Picker>
              </View>
            </LinearGradient>
          }
          <CustomFlatList
            style={{
              marginBottom: hp('1'),
              flexGrow: 0,
            }}
            contentContainerStyle={{
              minHeight: hp('50%'),
              paddingHorizontal: 8,
              borderRadius: 5,
              backgroundColor:
                selectedValue === 'All'
                  ? ConversationList?.length > 0
                    ? '#E3A785D9'
                    : currentThemeApplied === 'light'
                      ? theme.colors.background
                      : theme.colors.background
                  : selectedValue === 'Starred'
                    ? starersList?.length > 0
                      ? '#E3A785D9'
                      : currentThemeApplied === 'light'
                        ? theme.colors.background
                        : theme.colors.background
                    : unreadsList?.length > 0
                      ? '#E3A785D9'
                      : currentThemeApplied === 'light'
                        ? theme.colors.background
                        : theme.colors.background,
            }}
            data={
              selectedValue === 'All'
                ? resolvedConversationList
                : selectedValue === 'Starred'
                  ? resolvedStarersList
                  : resolvedUnreadsList
            }
            renderItem={renderMessageItem}
            keyExtractor={item => item.id}
            ListEmptyComponent={() => (
              <NotFound containerStyle={{ marginTop: 0 }}
                goBackPress={() => {
                  navigation.navigate('Home', {
                    screen: 'HomeScreen',
                    params: { navigateFrom: 'MessageListScreen' },
                  });
                }}
                sourceImg={ImageUtils.Img.CHATLISTNOT}
                label1="No Messages Yet!"
                label2="Start a Conversation to See Messages Here."
                showViewMatches={false}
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
    paddingTop: hp('5%'),
  },
  titleStyle: {
    fontSize: hp('3%'),
    fontWeight: '500',
    color: '#ffff',
  },
  tabtitleStyle: {
    fontSize: hp('2.5%'),
    color: '#ffff',
  },
  image: {
    width: wp('25%'),
    height: hp('10%'),
    borderRadius: wp('30%'),
    marginLeft: wp('5%'),
    overflow: 'hidden',
  },
  profileImgContainer: {
    marginLeft: 8,
    height: 80,
    width: 80,
    borderRadius: 40,
  },
  profileImg: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  profileImg1: {
    height: 40,
    width: 40,
    borderRadius: 40,
    marginRight: wp('5'),
  },
  profileSection: {
    position: "relative",
    marginRight: 10,
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    marginVertical: 5,
    borderRadius: 10,
    elevation: 2,
  },
  statusDot: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#fff",
  },
  innerContainer: {
    flexDirection: 'row',
    marginHorizontal: wp("3")
  },
  messageContent: {
    flex: 1,
  },
  nameRow: {
    // flexDirection: 'row',
    // alignItems: 'center',
    gap: wp(1),
    marginBottom: 5,
  },
  username: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  userId: {
    fontSize: 12,
    color: 'black'
  },
  lastMessage: {
    fontSize: 14,
    color: "#666",
  },
  actionsSection: {
    alignItems: "center",
  },
  timestamp: {
    fontSize: 12,
    color: "#666",
    marginTop: 5,
  },

  title: {
    color: '#000',
    fontWeight: '500',

  },
  subtitle: {
    color: '#000',
    marginRight: wp('13'),
  },
  currentTime: {
    color: '#000',
    top: hp("2"),
    fontSize: wp("3"),
  },
  customPickerContainer: {
    backgroundColor: '#EBF3FF',
    borderRadius: wp('2'),
    paddingHorizontal: wp('4'),
  },
  customPickerLabel: {
    fontSize: 18,
    color: '#000',
  },
  customPicker: {
    height: hp('7'),
    width: '100%',
  },
  customPickerError: {
    color: 'red',
    fontSize: hp('2%'),
    marginVertical: hp('0.4%'),
    left: wp('1'),
  },
  gradient: {
    borderRadius: wp(10),
    paddingHorizontal: wp('4'),
    marginVertical: hp('3'),
  },
  personInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default MessageListScreen;
