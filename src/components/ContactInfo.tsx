import React, {useEffect} from 'react';
import {
  FlatList,
  View,
  Text,
  Image,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {usephonebookListFetch} from '../request/phonebookApi';
import {ImageUtils} from '../utills/ImageUtils'; // Assuming you have ImageUtils for image management
import {Profile_URL} from '../environment/apiConfig';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {useFetchUserProfiles} from '../request/searchApi';
import {useCustomNavigation} from './useCustomNavigation';
import {useQueryClient} from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import NotFound from './NotFound';
import {useThemeContext} from '../context/ThemeContext';
import BaseText from './BaseText';
import {useIsFocused} from '@react-navigation/native';
import LoadingSpinner from './LoadingSpinner';
import {useSearchContext} from '../hooks/useSearchCriteria';
import CustomFlatList from './CustomFlatList';

interface Item {
  username: number;
  phoneNumber: string;
  userId: string;
  image: string;
  InstagramId: string;
  email_id: string;
}

const ContactInfo: React.FC = () => {
  const {fetchUserProfiles} = useFetchUserProfiles();

  const navigation = useCustomNavigation();
  const isFocused = useIsFocused();

  const {data: phonebookListData, isLoading} = usephonebookListFetch();

  const queryClient = useQueryClient();

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      queryClient.invalidateQueries({queryKey: ['phonebook']});
      setRefreshing(false);
    }, 1000);
  }, []);

  useEffect(() => {
    queryClient.invalidateQueries({queryKey: ['phonebook']});
  }, [isFocused]);

  const {setFilterdata} = useSearchContext();

  const {theme, currentThemeApplied} = useThemeContext();

  console.log('phonebookListData ====>>>>', phonebookListData);
  // console.log('fetchUserProfiles ====>>>>',fetchUserProfiles);

  const renderItem = ({item}: {item: Item}) => (
    <View
      style={[
        styles.itemContainer,
        {
          backgroundColor: '#fff',
          shadowColor: '#000',
          shadowOffset: {width: 0, height: 4},
          shadowOpacity: 0.1, // iOS shadow opacity
          shadowRadius: 6, // iOS shadow radius
          elevation: 5, // Android shadow (elevation)
        },
      ]}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => {
          console.log('item ====>', item);

          fetchUserProfiles.mutate(
            {otherId: `${item.userId}`},
            {
              onSuccess: data => {
                console.log('user profile data ====>', data);

                if (
                  data.message === 'User not found' ||
                  data.message === 'User profile is hidden'
                ) {
                  Toast.show({
                    type: 'error',
                    text1: data.message,
                  });
                } else {
                  setFilterdata([data]);
                  navigation.navigate('Home', {
                    screen: 'HomeScreen',
                    params: {navigateFrom: 'PhonebookScreen'},
                  });
                }
              },
            },
          );
        }}
        style={styles.itemContent}>
        <Image
          resizeMode="cover"
          source={{
            uri:
              item?.image == null || item?.image == ''
                ? Profile_URL
                : `${item?.image} `,
          }}
          style={styles.itemImage}
        />
        <View>
          <BaseText
            style={{
              color: theme.colors.blackColor,
            }}
            text={`Name: ${item.username}`}
          />
          {/* <BaseText style={{
            color: theme.colors.blackColor
          }} text={`Contact: ${item.phoneNumber}`} />
          {item.InstagramId === " " ? <Text style={{
            color: theme.colors.blackColor
          }}>
            No Instagram ID
            </Text> 
            :
            <BaseText style={{
            color: theme.colors.blackColor
          }} text={`Ig: ${item.InstagramId}`} />  
        
        } */}

          {item.phoneNumber ? (
  <BaseText
    style={{color: theme.colors.blackColor}}
    text={`Contact: ${item.phoneNumber}`}
  />
) : (
  <>
    {item.email_id && item.email_id.trim() !== "" && (
      <BaseText
        style={{color: theme.colors.blackColor}}
        text={`Email: ${item.email_id}`}
      />
    )}
    {item.InstagramId && item.InstagramId.trim() !== "" ? (
      <BaseText
        style={{color: theme.colors.blackColor}}
        text={`Ig: ${item.InstagramId}`}
      />
    ) : (item.email_id && item.email_id.trim() !== "") ? null : (
      <Text style={{color: theme.colors.blackColor}}>
        No Contact Info
      </Text>
    )}
  </>
)}
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <>
      {isLoading || fetchUserProfiles.isPending ? (
        <LoadingSpinner />
      ) : (
        <CustomFlatList
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
          data={phonebookListData}
          renderItem={renderItem}
          keyExtractor={item => item.username.toString()}
          ListEmptyComponent={() => {
            return (
              <NotFound
                sourceImg={ImageUtils.Img.NO_PHONEBOOK}
                label1={`No contacts available`}
                label2={`You currently have no contacts in your phonebook. Add new contacts to see them here.`}
                showViewMatches={true}
                goBackPress={() => {
                  navigation.navigate('Home', {
                    screen: 'HomeScreen',
                  });
                }}
              />
            );
          }}
          contentContainerStyle={styles.flatListContent}
        />
      )}
    </>
  );
};

export default ContactInfo;

const styles = StyleSheet.create({
  itemContainer: {
    marginBottom: 10,
    paddingHorizontal: wp('5%'),
    borderRadius: wp('3%'),
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp('1%'),
  },
  itemImage: {
    width: wp('10'),
    height: hp('5'),
    borderRadius: 25,
    marginRight: 10,
  },
  itemText: {
    // color: '#000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp('10%'),
    height: '100%',
    marginTop: '15%',
  },
  emptyImage: {
    width: wp('35'),
    height: hp('25'),
    marginBottom: 20,
  },
  noNotificationText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  comeBackText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  flatListContent: {
    padding: wp('5%'),
  },
});
