import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  BackHandler,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import CustomModal from '../../../components/CustomModal';
import MyIcon from '../../../components/MyIcon';
import { useUserDataFetch } from '../../../request/useRegister';
import { APIURL } from '../../../environment/apiConfig';
import Toast from 'react-native-toast-message';
import { AsyncStorageService } from '../../../utills/asyncstorage';
import { useFocusEffect } from '@react-navigation/native';
import { openGallery } from '../../../utills/ImagePickerUtil';
import { ImageUtils } from '../../../utills/ImageUtils';
import BaseText from '../../../components/BaseText';
import { useThemeContext } from '../../../context/ThemeContext';

const ReportScreen = ({ navigation }) => {
  const [message, setMessage] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const { data: userInformation } = useUserDataFetch();
  const [isModalVisible, setModalVisible] = useState(false);

  const toggleModal = () => setModalVisible(!isModalVisible);

  const handleCancel = () => toggleModal();

  const handleOpenGallery = async () => {
    try {

      const image = await openGallery();
      if (image) setSelectedImage(image.path);
    } catch (error) {
      console.error('Error opening gallery:', error);
      Toast.show({
        type: 'error',
        text1: 'Failed to open gallery.',
      });
    }
  };

  const sendMessage = async () => {
    const getUserToken = async () => (await AsyncStorageService.getUser()).token;

    try {
      if (message || selectedImage) {
        const token = await getUserToken();
        const myHeaders = new Headers();
        myHeaders.append("Authorization", `Bearer ${token}`);

        const formdata = new FormData();
        formdata.append('userId', `${userInformation.userId}`);
        formdata.append('reportDetails', message);

        if (selectedImage) {
          formdata.append('reportImage', {
            uri: selectedImage, // Ensure the URI is correct
            name: selectedImage, // Provide a name if not present
            type: 'image/png' || 'image/png' // Ensure the type is correct
          });
        }

        const requestOptions: RequestInit = {
          method: "POST",
          headers: myHeaders,
          body: formdata,
          redirect: "follow"
        };

        fetch(`${APIURL}/auth/user/report`, requestOptions)
          .then((response) => response.text())
          .then((result) => {
            if (result) {
              toggleModal();
              setTimeout(() => {
                setModalVisible(false);
                navigation.navigate('Home', { screen: 'HomeScreen' });
                setSelectedImage(null);
                setMessage('');
              }, 2000);
            }
          })
          .catch((error) => {
            Toast.show({
              type: 'error',
              text1: 'Failed to send message.',
            });
          });
      } else {
        Toast.show({
          type: 'error',
          text1: 'Message or image is required.',
        });
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Failed to send message.',
      });
    }
  };

  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        navigation.navigate('SettingsScreen');
        return true;
      };
      BackHandler.addEventListener('hardwareBackPress', handleBackPress);
      return () => BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
    }, [navigation]),
  );

  const { theme,currentThemeApplied } = useThemeContext()


  return (
    <>
      <BackgroundComponent
        GoBacktitle="Report a problem"
        headerShow={false}
        contentStyles={[styles.customContent,{backgroundColor: currentThemeApplied == "light" ? theme.colors.background : theme.colors.background}]}
        onPressBack={() => navigation.navigate('SettingsScreen')}
      >
        <CustomModal
          cancelokCheck
          isVisible={isModalVisible}
          onCancelPress={handleCancel}
          onOkPress={() => { }}
          modalStyle={{ borderRadius: wp('5'), marginTop: hp("30"), height: hp('27'), }}
        >
          <View style={{ justifyContent: 'center', alignItems: 'center', height: hp('20') }}>
            <View style={{ marginBottom: hp('2'), marginTop: hp('1') }}>
              <Image
                resizeMode="contain"
                style={{
                  width: wp('20'),
                  height: hp('10'),
                }}
                source={ImageUtils.Img.REPORTCHECKED}
              />
            </View>
            <Text
              style={{
                color: '#000',
                fontSize: wp('5'),
                textAlign: 'center',
                lineHeight: hp('4'),
              }}
            >
              Report submitted successfully {"\n"} Thank you!
            </Text>
          </View>
        </CustomModal>

        <View style={{ flex: 1 }}>
          <ScrollView scrollEnabled={false} contentContainerStyle={styles.scrollViewContent}>
            <View style={styles.textContainer}>
              <Image
                resizeMode="contain"
                style={{
                  width: wp('50'),
                  height: hp('20'),
                  marginBottom: hp('3'),
                  borderRadius: wp('2'),
                }}
                source={ImageUtils.Img.SHORTLISTICON}
              />
              <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.instructionText} text={`Report any issues you encounter, and we’ll ensure a seamless experience.`} />
            </View>
          </ScrollView>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.inputContainer}
          >
            <View style={styles.inputInnerContainer}>
              {selectedImage ? (
                <Image
                  source={{ uri: selectedImage }}
                  style={styles.selectedImage}
                  resizeMode="contain"
                />
              ) : null}
              <TextInput
                style={styles.textInput}
                placeholder="Type your message..."
                value={message}
                onChangeText={setMessage}
              />
              <TouchableOpacity
                onPress={handleOpenGallery}
                style={styles.imagePickerButton}
              >
                <MyIcon name="attach" size={24} color="#000" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={sendMessage}
                style={styles.sendButton}
              >
                <Text style={styles.sendButtonText}>Send</Text>
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </View>
      </BackgroundComponent>
    </>
  );
};

const styles = StyleSheet.create({
  customContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  textContainer: {
    alignItems: 'center',
    marginTop: hp('15'),
    marginBottom: hp("10")
  },
  instructionText: {
    fontSize: wp('5.5'),
    textAlign: 'center',
  },
  inputContainer: {
    backgroundColor: '#fff',
    borderTopColor: '#ccc',
    borderTopWidth: 1,
    marginBottom: hp("1"),
    borderRadius: 5,
  },
  inputInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp('1%'),
    paddingVertical: hp('0.5'),
  },
  textInput: {
    borderColor: 'gray',
    borderRadius: 5,
    paddingHorizontal: 10,
    flex: 1,
    fontSize: wp('5'),
  },
  imagePickerButton: {
    padding: wp('2%'),
  },
  sendButton: {
    backgroundColor: '#E08C3F',
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1.5%'),
    borderRadius: wp('2%'),
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  selectedImage: {
    width: wp('10%'),
    height: hp('10%'),
    marginRight: wp('2%'),
  },
});

export default ReportScreen;
