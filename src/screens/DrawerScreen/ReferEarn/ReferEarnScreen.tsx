import React, {useCallback, useEffect} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
  Image,
  BackHandler,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Clipboard from '@react-native-clipboard/clipboard';
import BaseText from '../../../components/BaseText';
import {
  useAllgetRefferalCode,
  usegetAllCuponCode,
} from '../../../request/referearn';
import {useQueryClient} from '@tanstack/react-query';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import LoadingSpinner from '../../../components/LoadingSpinner';
import Share from 'react-native-share';
import files from '../../../utills/fileBase64';

const ReferEarnScreen = ({navigation}) => {
  const queryClient = useQueryClient();
  const isFocused = useIsFocused();

  const {data: getAllCuponCodedata, isLoading: isLoadingCuponCode} =
    usegetAllCuponCode();
  const {data: usergetRefferaCode, isLoading: isLoadingReffer} =
    useAllgetRefferalCode();

    console.log('getAllCuponCodedata ========>>>>>>>', getAllCuponCodedata);
    console.log('usergetRefferaCode ========>>>>>>>', usergetRefferaCode);
    
    

  useEffect(() => {
    queryClient.invalidateQueries({queryKey: ['cuponcode']});
    queryClient.invalidateQueries({queryKey: ['refferal']});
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


const handleShare = async () => {
  try {
    const referralCode = usergetRefferaCode?.referralCode || 'YOUR-DEFAULT-CODE';
    const offerDetails = `New Generation Matrimony App!! Get a discount on every successful signup using this referral code: ${referralCode}`;
    const appDownloadLink = 'https://play.google.com/store/apps/details?id=com.parinaysanskar';
    const message = `${offerDetails}\n\nDownload the app now: ${appDownloadLink}`;

    // const image = RNImage.resolveAssetSource(require('../../../assets/logo.png'));

    // const base64Image = await RNFS.readFileAssets(image.uri.replace('assets/', ''), 'base64');

    // console.log('Base64 Image:', base64Image); // Debugging line to check the base64 image
    
    const shareOptions = {
      title: 'Invite your friends to join our app!',
      message: message,
      url: files.logo,
    };

    await Share.open(shareOptions);
  } catch (error) {
    console.error('Error sharing:', error);
  }
};



  return (
    <BackgroundComponent
      headerShow={false}
      GoBacktitle="Refer"
      onPressBack={() => {
        navigation.goBack();
        navigation.openDrawer();
      }}>
      {isLoadingReffer || isLoadingCuponCode ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <LoadingSpinner />
        </View>
      ) : (
        <LinearGradient
          colors={['#FF6B6B', '#F57376']}
          style={styles.background}>
          <ScrollView contentContainerStyle={styles.scrollContainer}>
            {/* Referral Code Section */}
            <View style={styles.referralContainer}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  Clipboard.setString(`${usergetRefferaCode?.referralCode}`);
                  ToastAndroid.showWithGravityAndOffset(
                    'Copied to Clipboard!',
                    ToastAndroid.LONG,
                    ToastAndroid.BOTTOM,
                    25,
                    50,
                  );
                }}
                style={styles.dotBorder}>
                <BaseText
                  style={[styles.title, {color: 'red', fontWeight: '600'}]}
                  text={`${usergetRefferaCode?.referralCode}`}
                />
              </TouchableOpacity>
              <BaseText
                style={styles.helperText}
                text="Copy and share your unique referral code with friends. Get discount on every successful signup using your code!"
              />
              <TouchableOpacity
                style={styles.shareButton}
                activeOpacity={0.8}
                onPress={handleShare} // Updated Share Button
              >
                <Image
                  source={require('../../../assets/share.png')} // Replace with actual share icon
                  style={styles.shareIcon}
                />
                <Text style={styles.shareText}>Share</Text>
              </TouchableOpacity>
            </View>

            {getAllCuponCodedata?.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.couponItem}
                onPress={() => {
                  Clipboard.setString(`${item.cuponCode}`);
                  ToastAndroid.show('Copied to Clipboard!', ToastAndroid.SHORT);
                }}>
                <Text style={styles.couponText}>{item.cuponCode}</Text>
              </TouchableOpacity>
            ))}

            {/* How to Avail Offers */}
            <View style={styles.infoContainer}>
              <Text style={styles.infoTitle}>Referral Discount Offer</Text>
              <Text style={styles.infoItem}>
                1. {usergetRefferaCode?.desc1}
              </Text>
              <Text style={styles.infoItem}>
                2. {usergetRefferaCode?.desc2}
              </Text>
              <Text style={styles.infoItem}>
                3. {usergetRefferaCode?.desc3}
              </Text>
              <Text style={styles.infoItem}>
                4. Total referal used: {usergetRefferaCode?.totalreferUser}
              </Text>
            </View>
          </ScrollView>
        </LinearGradient>
      )}
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  scrollContainer: {
    paddingVertical: hp('2'),
    paddingHorizontal: wp('4'),
  },
  referralContainer: {
    alignItems: 'center',
    marginVertical: hp('2'),
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 1,
  },
  dotBorder: {
    width: wp('80'),
    height: hp('8'),
    borderWidth: 7,
    borderColor: 'red',
    borderStyle: 'dotted',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  title: {
    fontSize: wp('6'),
  },
  helperText: {
    textAlign: 'center',
    color: '#333',
    fontSize: wp('4'),
    marginVertical: 10,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEBEB',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  shareIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  shareText: {
    color: '#FF6B6B',
    fontSize: 14,
    fontWeight: 'bold',
  },
  couponItem: {
    padding: 12,
    backgroundColor: '#FFEBEB',
    borderRadius: 8,
    marginVertical: 8,
    alignItems: 'center',
  },
  couponText: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoContainer: {
    // marginTop: hp(''),
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 8,
  },
  infoItem: {
    fontSize: 14,
    marginVertical: 4,
    color: '#555',
  },
});

export default ReferEarnScreen;