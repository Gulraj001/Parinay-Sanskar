import React, { useEffect } from 'react';
import { FlatList, View, Text, Image, TouchableOpacity, ActivityIndicator, StyleSheet, RefreshControl } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNotificationListDataFetch, useNotificationVisit } from '../request/notificationApi';
import { ImageUtils } from '../utills/ImageUtils';
import { useFetchUserProfiles } from '../request/searchApi';
import { useCustomNavigation } from './useCustomNavigation';
import { useQueryClient } from '@tanstack/react-query';
import { Profile_URL } from '../environment/apiConfig';
import Toast from 'react-native-toast-message';
import NotFound from './NotFound';
import LoadingSpinner from './LoadingSpinner';
import { useSearchContext } from '../hooks/useSearchCriteria';
import CustomFlatList from './CustomFlatList';

interface Item {
  content: string;
  userId: string;
  image: string;
  username: string;
  message: string;
}

const NotificationManager: React.FC = () => {
  const { fetchUserProfiles } = useFetchUserProfiles();
  const navigation = useCustomNavigation();
  const { setFilterdata } = useSearchContext();
  const queryClient = useQueryClient();

  const { data: notificationListData, isLoading } = useNotificationListDataFetch();
  const { mutate: markAsVisited } = useNotificationVisit();
  console.log('notificationListData:::', notificationListData)
  // Mark notifications as visited when component mounts
  useEffect(() => {
    if (notificationListData?.notifications && notificationListData.notifications.length > 0) {
      markAsVisited(undefined, {
        onSuccess: (data) => {
          console.log('✅ Notifications marked as visited:', data.message);
        },
        onError: (error) => {
          console.error('❌ Error marking notifications as visited:', error);
        },
      });
    }
  }, [notificationListData?.notifications?.length]);

  const renderItem = ({ item }: { item: Item }) => (
    <TouchableOpacity
      onPress={() => {
        fetchUserProfiles.mutate(
          { otherId: `${item.userId}` },
          {
            onSuccess: data => {
              console.log(data, 'datadata');
              if (data.message == 'User not found') {
                Toast.show({
                  type: 'error',
                  text1: data.message,
                });
              } else {
                navigation.navigate('Home', {
                  screen: 'HomeScreen',
                  params: { navigateFrom: 'NotificationsScreen' },
                });
                setFilterdata([data]);
              }
            },
          },
        );
      }}
      activeOpacity={1}>
      <View
        style={{
          marginBottom: hp('2'),
          backgroundColor: '#fff',
          paddingHorizontal: wp('5'),
          borderRadius: wp('3'),
          paddingVertical: hp('1'),
          elevation: 1,
        }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image
            resizeMode="cover"
            source={{
              uri:
                item?.image == null || item?.image == ''
                  ? Profile_URL
                  : `${item?.image}`,
            }}
            style={{ width: wp('12'), height: hp('6'), borderRadius: 25, marginRight: 10 }}
          />
          <View>
            <Text style={{ color: '#000', fontSize: wp('3.5'), width: wp('70') }}>
              {item.message}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      queryClient.invalidateQueries({ queryKey: ['notifaction'] });
      setRefreshing(false);
    }, 1000);
  }, []);

  return (
    <>
      {isLoading || fetchUserProfiles.isPending ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <LoadingSpinner />
        </View>
      ) : (
        <CustomFlatList
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          showsVerticalScrollIndicator={false}
          data={
            notificationListData?.notifications
              ? [...notificationListData.notifications].reverse()
              : []
          }
          renderItem={renderItem}
          keyExtractor={(item, index) => `${item.userId}-${index}`}
          ListEmptyComponent={() => {
            return (
              <NotFound
                label2check={true}
                sourceImg={ImageUtils.Img.NO_NOTIFICATION}
                label1={`No notifications yet`}
                label2={`Declined/Cancelled interests help you move ${'\n'} ahead with your search for perfect like ${'\n'} perfect`}
                showViewMatches={false}
                goBackPress={() => {
                  navigation.navigate('Home', {
                    screen: 'HomeScreen',
                  });
                }}
              />
            );
          }}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp('10'),
    flex: 1,
    marginTop: hp('10'),
  },
  emptyImage: {
    width: wp('50'),
    height: hp('25'),
    marginBottom: hp('2'),
    borderRadius: wp('2'),
  },
  noNotificationText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  comeBackText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 20,
    textAlign: 'center',
  },
});

export default NotificationManager;