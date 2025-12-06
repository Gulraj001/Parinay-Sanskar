import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  Image,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  Alert,
  BackHandler,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  UserSetprofilePhoto,
  UserdeletePhotoById,
  fetchUserImagesById,
  userGetImages,
} from '../../../request/ProfileUpload';
import {ImageUtils} from '../../../utills/ImageUtils';
import Toast from 'react-native-toast-message';
import {useQueryClient} from '@tanstack/react-query';
import {useUserDataFetch} from '../../../request/useRegister';
import EditIcon from 'react-native-vector-icons/MaterialIcons';
import MyIcon from '../../../components/MyIcon';
import BottomModal from '../../../components/BottomModal';
import {
  APIURL,
  MANProfile_URL,
  Profile_URL,
  WOMANProfile_URL,
} from '../../../environment/apiConfig';
import {AsyncStorageService} from '../../../utills/asyncstorage';
import {openCamera, openGallery} from '../../../utills/ImagePickerUtil';
import CustomModal from '../../../components/CustomModal';
import ImageViewer from 'react-native-image-zoom-viewer';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import {useThemeContext} from '../../../context/ThemeContext';
import {usePrivacyActions} from '../../../request/privacysettings';
import LoadingSpinner from '../../../components/LoadingSpinner';
import CustomFlatList from '../../../components/CustomFlatList';

interface MyProfileScreenProps {
  navigation: any;
}

const MyProfileScreen: React.FC<MyProfileScreenProps> = ({
  navigation,
  route,
}) => {
  const {routesName} = route.params || [];

  const queryClient = useQueryClient();
  const [addmoremodalVisible, setaddmoremodalVisible] = useState(false);

  const {data: fetchUserImages, isLoading, refetch} = userGetImages();
  const {getUserImagesRequest} = fetchUserImagesById();

  const {data: userInformation} = useUserDataFetch();

  const {setprofilePhoto} = UserSetprofilePhoto();

  const [sendRequest, setSendRequest] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      if (sendRequest) {
        let fetchUserImageslastId =
          fetchUserImages?.[fetchUserImages?.length - 1];
        setprofilePhoto.mutate(fetchUserImageslastId?.id, {
          onSuccess: data => {
            if (data) {
              queryClient.invalidateQueries({queryKey: ['userdata']});
              queryClient.invalidateQueries({queryKey: ['userImages']});
            }
          },
          onError: error => {
            console.log(error, 'datadata');
          },
        });
        setSendRequest(false);
      }
    }, 2000);
  }, [sendRequest]);

  const handleOpenGallery = async () => {
    const getUserToken = async () => {
      const user = await AsyncStorageService.getUser();
      return user;
    };
    const image = await openGallery();
    if (image) {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      const formdata = new FormData();
      formdata.append('image', {
        uri: image.path,
        type: image.mime,
        name: 'image.jpg',
      });

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: formdata,
        redirect: 'follow',
      };

      fetch(
        `${APIURL}/auth/user/uploadImage?userId=${userInformation.userId}`,
        requestOptions,
      )
        .then(response => {
          return response.text();
        })
        .then(result => {
          if (result) {
            Toast.show({
              type: 'success',
              text1: result,
            });
            queryClient.invalidateQueries({queryKey: ['userdata']});
            queryClient.invalidateQueries({queryKey: ['userImages']});
            setTimeout(() => {
              queryClient.invalidateQueries({queryKey: ['userImages']});
              setaddmoremodalVisible(false);
              // setSendRequest(true)
            }, 5000);
          }
        })
        .catch(error =>
          console.error(error, '-----error while uploading image'),
        );
    }
  };

  const handleOpenCamera = async () => {
    const getUserToken = async () => {
      const user = await AsyncStorageService.getUser();
      return user;
    };
    const image = await openCamera();
    if (image) {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      const formdata = new FormData();
      formdata.append('image', {
        uri: image.path,
        type: image.mime,
        name: 'image/jpeg',
      });

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: formdata,
        redirect: 'follow',
      };

      fetch(
        `${APIURL}/auth/user/uploadImage?userId=${userInformation.userId}`,
        requestOptions,
      )
        .then(response => {
          return response.text();
        })
        .then(result => {
          if (result) {
            Toast.show({
              type: 'success',
              text1: result,
            });
            queryClient.invalidateQueries({queryKey: ['userdata']});
            queryClient.invalidateQueries({queryKey: ['userImages']});
            setTimeout(() => {
              queryClient.invalidateQueries({queryKey: ['userImages']});
              setaddmoremodalVisible(false);
              // setSendRequest(true)
            }, 5000);
          }
        })
        .catch(error =>
          console.error(error, '-----error while uploading image'),
        );
    }
  };

  const [isModalVisible, setModalVisible] = useState(false);
  const [ListViewProfile, setListViewProfile] = useState();

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleCancel = () => {
    toggleModal();
  };

  const [selectedImgIndex, setSelectedImgIndex] = useState<any>();
  const {theme, currentThemeApplied} = useThemeContext();

  const renderItem = (item: {item: any; data: any; id: any; index: any}) => {
    const base64ProfileImage = `${item.item.profilePhoto}`;

    return (
      <TouchableOpacity
        onPress={() => {
          setSelectedImgIndex(item.index);
          const data1 = fetchUserImages?.map(
            (val: {profilePhoto: any}) => val?.profilePhoto,
          );

          const Imges_id = fetchUserImages?.map((val: {id: any}) => val?.id);

          setdelete_img_id1(item?.item?.id);

          const formattedData = data1?.map((url: string, index: number) => {
            return {
              url: `${url}`,
              width: wp('100'),
              height: hp('50'),
              delete_id: Imges_id[index],
            };
          });
          setListViewProfile(formattedData);
          setModalVisible(true);
        }}
        activeOpacity={0.8}
        style={{
          borderWidth: 3,
          borderColor:
            currentThemeApplied == 'light'
              ? theme.colors.blackColor
              : theme.colors.text,
          padding: wp('1.5'),
        }}>
        <ImageBackground
          source={
            base64ProfileImage
              ? {uri: base64ProfileImage}
              : userInformation?.gender == 'Male'
              ? ImageUtils.Img.DEFAUT_PROFILE_BOY
              : ImageUtils.Img.DEFAUT_PROFILE_WOMAN
          }
          resizeMode="cover"
          style={{
            width: wp('40'),
            height: hp('20%'),
          }}></ImageBackground>
      </TouchableOpacity>
    );
  };

  const Zommimages = ListViewProfile;

  const {deletePhotoById} = UserdeletePhotoById();

  const [delete_img_id, setdelete_img_id] = useState();
  const [delete_img_id1, setdelete_img_id1] = useState();

  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        navigation.navigate('ProfileEditScreen');
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', handleBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
      };
    }, [routesName]),
  );

  const {hidePhoneNumber, albumPrivacy, profileVisibility} =
    usePrivacyActions();

  useEffect(() => {
    if (userInformation?.profilePhoto == null) {
      albumPrivacy.mutate(
        {
          hideStage: 1,
        },
        {
          onSuccess: data => {},
          onError: () => {},
        },
      );
    }
  }, [isModalVisible]);
  return (
    <>
      <CustomModal
        onBackButtonPress={() => {
          setModalVisible(false);
        }}
        modalContainer={{paddingTop: 0, margin: 0}}
        modalStyle={{
          padding: 0,
          height: hp('100%'),
          width: wp('100%'),
        }}
        cancelokCheck={true}
        isVisible={isModalVisible}
        onCancelPress={handleCancel}>
        <View style={{flex: 1}}>
          {deletePhotoById.isPending ? (
            <LoadingSpinner />
          ) : (
            <>
              <ImageViewer
                index={selectedImgIndex}
                onChange={currentIndex => {
                  setdelete_img_id(Zommimages[currentIndex].delete_id);
                  setdelete_img_id1(undefined);
                }}
                renderIndicator={(currentIndex, total) => (
                  <View
                    style={{
                      position: 'absolute',
                      top: 20,
                      right: 20,
                      backgroundColor: 'rgba(0, 0, 0, 0.5)',
                      borderRadius: 10,
                      paddingHorizontal: 10,
                      paddingVertical: 5,
                    }}>
                    <Text style={{color: '#fff', fontSize: 16}}>
                      {`${currentIndex} / ${total}`}
                    </Text>
                  </View>
                )}
                imageUrls={Zommimages}
              />
              <TouchableOpacity
                style={{
                  position: 'absolute',
                  top: 20,
                  left: 20,
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  padding: 10,
                  borderRadius: 25,
                }}
                onPress={() => {
                  setModalVisible(!isModalVisible);
                }}>
                <MyIcon name={'chevron-back-outline'} size={25} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  position: 'absolute',
                  top: hp('30'),
                  right: 20,
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  padding: 10,
                  borderRadius: 25,
                }}
                onPress={() => {
                  Alert.alert(
                    'Confirm Delete',
                    'Are you sure you want to delete this image?',
                    [
                      {
                        text: 'Cancel',
                        onPress: () => console.log('Delete cancelled'),
                        style: 'cancel',
                      },
                      {
                        text: 'Delete',
                        onPress: () => {
                          console.log(
                            '🗑️ Delete button pressed for photo ID:',
                            delete_img_id1 || delete_img_id,
                          );

                          deletePhotoById.mutate(
                            delete_img_id1 || delete_img_id,
                            {
                              onSuccess: data => {
                                console.log(
                                  '✅ Photo deleted successfully:',
                                  data,
                                );

                                Toast.show({
                                  type: 'success',
                                  text1: `${data}`,
                                });

                                console.log(
                                  '♻️ Invalidating user data and image queries...',
                                );
                                queryClient.invalidateQueries({
                                  queryKey: ['userImages'],
                                });
                                queryClient.invalidateQueries({
                                  queryKey: ['userdata'],
                                });

                                setTimeout(() => {
                                  const updatedImages =
                                    queryClient.getQueryData(['userImages']);
                                  const remainingCount = Array.isArray(
                                    updatedImages,
                                  )
                                    ? updatedImages.length
                                    : 0;

                                  console.log(
                                    '📸 Remaining images count:',
                                    remainingCount,
                                  );

                                  if (remainingCount === 0) {
                                    console.log(
                                      '⚠️ No images left. Resetting album privacy...',
                                    );

                                    albumPrivacy.mutate(
                                      {hideStage: 1}, // or `null` if required
                                      {
                                        onSuccess: privacyData => {
                                          const jsonObject =
                                            JSON.parse(privacyData);
                                          console.log(
                                            '🔓 Privacy reset success:',
                                            jsonObject,
                                          );
                                          setTimeout(() => {
                                            setModalVisible(false);
                                          }, 2000);

                                          Toast.show({
                                            type: 'success',
                                            text1: `${jsonObject.message}`,
                                          });

                                          queryClient.invalidateQueries({
                                            queryKey: ['photoHideList'],
                                          });
                                          queryClient.invalidateQueries({
                                            queryKey: ['userdata'],
                                          });
                                        },
                                        onError: error => {
                                          console.log(
                                            '❌ Privacy reset failed:',
                                            error,
                                          );
                                        },
                                      },
                                    );
                                  } else {
                                    console.log(
                                      '✅ Images still present. No privacy reset needed.',
                                    );
                                  }

                                  setModalVisible(false);
                                }, 300);
                              },
                              onError: error => {
                                console.log('❌ Photo deletion failed:', error);
                              },
                            },
                          );
                        },
                        style: 'destructive',
                      },
                    ],
                    {cancelable: true},
                  );
                }}>
                <MyIcon name="trash-sharp" size={25} color="#fff" />
              </TouchableOpacity>
            </>
          )}
        </View>
      </CustomModal>
      <BackgroundComponent
        GoBacktitle="My Photos"
        headerShow={false}
        contentStyles={styles.customContent}
        onPressBack={() => {
          routesName == undefined
            ? navigation.goBack()
            : navigation.navigate(routesName);
        }}>
        {isLoading ||
        getUserImagesRequest.isPending ||
        setprofilePhoto.isPending ||
        sendRequest ? (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <LoadingSpinner />
          </View>
        ) : (
          <>
            <BottomModal
              onRequestClose={() => {
                setaddmoremodalVisible(false);
              }}
              visible={addmoremodalVisible}
              onClose={() => setaddmoremodalVisible(false)}>
              <View style={{borderBottomWidth: 1, paddingBottom: hp('5')}}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: hp('2'),
                  }}>
                  <Text
                    style={{
                      fontSize: hp('3%'),
                      fontWeight: '500',
                      color: '#000',
                    }}>
                    Choose from
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      setaddmoremodalVisible(false);
                    }}
                    activeOpacity={0.5}>
                    <MyIcon name={'close'} size={wp('7')} color={'#000'} />
                  </TouchableOpacity>
                </View>
                <View style={{flexDirection: 'row'}}>
                  <TouchableOpacity
                    onPress={handleOpenGallery}
                    style={{
                      height: hp('12'),
                      width: wp('30'),
                      backgroundColor: '#d8465c',
                      borderRadius: wp('2'),
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <View
                      style={{
                        borderRadius: wp('5'),
                        height: hp('4'),
                        justifyContent: 'center',
                        alignItems: 'center',
                        width: wp('8'),
                      }}>
                      <MyIcon
                        name={'image-outline'}
                        size={wp('7')}
                        color={'#fff'}
                      />
                    </View>
                    <Text style={{color: '#fff', marginTop: hp('0')}}>
                      Gallery
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={handleOpenCamera}
                    style={{
                      height: hp('12'),
                      width: wp('30'),
                      backgroundColor: '#35495e',
                      borderRadius: wp('2'),
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginLeft: wp('5'),
                    }}>
                    <View
                      style={{
                        borderRadius: wp('5'),
                        height: hp('4'),
                        justifyContent: 'center',
                        alignItems: 'center',
                        width: wp('8'),
                      }}>
                      <MyIcon
                        name={'camera-outline'}
                        size={wp('7')}
                        color={'#fff'}
                      />
                    </View>
                    <Text style={{color: '#fff', marginTop: hp('0.5')}}>
                      Camera
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  marginTop: hp('2'),
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: hp('2'),
                }}>
                <MyIcon name={'bulb-outline'} size={wp('7')} color={'#000'} />
                <Text
                  style={{
                    fontSize: hp('3%'),
                    fontWeight: '500',
                    color: '#000',
                    alignSelf: 'center',
                  }}>
                  {''} Here are a few tips
                </Text>
              </View>
              <Text
                style={{
                  fontSize: hp('1.8'),
                  color: '#000',
                  textAlign: 'center',
                }}>
                Avoid the following photos to highlight your profile better
              </Text>
            </BottomModal>
            <ScrollView style={{flex: 1}}>
              <Container style={{flex: 1}}>
                <TouchableOpacity
                  onPress={() => {
                    if (
                      userInformation?.profilePhoto == '' ||
                      userInformation?.profilePhoto == null
                    ) {
                    } else {
                      const data1 = fetchUserImages?.map(
                        (val: {profilePhoto: any}) => val?.profilePhoto,
                      );

                      const Imges_id = fetchUserImages?.map(
                        (val: {id: any}) => val?.id,
                      );

                      const formattedData = data1?.map(
                        (url: string, index: number) => {
                          return {
                            url: `${url}`,
                            width: wp('100'),
                            height: hp('50'),
                            delete_id: Imges_id[index],
                          };
                        },
                      );

                      const specificImage = formattedData.filter(
                        (image: {url: string}) =>
                          image.url == userInformation?.profilePhoto,
                      );

                      setdelete_img_id1(specificImage?.[0]?.delete_id);
                      setListViewProfile(specificImage);
                      setModalVisible(true);
                    }
                  }}>
                  <ImageBackground
                    source={{
                      uri: userInformation?.profilePhoto
                        ? `${userInformation?.profilePhoto}`
                        : userInformation?.gender == 'Male'
                        ? MANProfile_URL
                        : WOMANProfile_URL,
                    }}
                    resizeMode="cover"
                    style={styles.image}>
                    <TouchableOpacity
                      onPress={() => {
                        if (fetchUserImages?.length == 0) {
                        } else {
                          navigation.navigate('SelectProfileScreen', {
                            ViewProfile: false,
                            routesName: routesName,
                          });
                        }
                      }}
                      activeOpacity={0.5}
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'flex-end',
                        marginVertical: hp('2'),
                      }}>
                      <EditIcon
                        name={'edit'}
                        size={wp('5')}
                        color={'#bc3a3c'}
                        style={{marginTop: hp('1')}}
                      />
                      <Text style={styles.text}>Change profile picture</Text>
                    </TouchableOpacity>
                  </ImageBackground>
                </TouchableOpacity>

                <CustomFlatList
                  style={{marginVertical: hp('4')}}
                  data={fetchUserImages}
                  renderItem={renderItem}
                  keyExtractor={(item, index) => index.toString()}
                  numColumns={2}
                />
                <TouchableOpacity
                  onPress={() => {
                    setaddmoremodalVisible(true);
                  }}
                  style={{
                    height: hp('15'),
                    width: wp('30'),
                    backgroundColor: '#d8d8d8',
                    borderRadius: wp('2'),
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <View
                    style={{
                      backgroundColor: 'red',
                      borderRadius: wp('5'),
                      height: hp('4'),
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: wp('8'),
                    }}>
                    <MyIcon name={'add'} size={wp('5')} color={'#fff'} />
                  </View>
                  <Text style={{color: 'red', marginTop: hp('0.5')}}>
                    Add More
                  </Text>
                </TouchableOpacity>
              </Container>
            </ScrollView>
          </>
        )}
      </BackgroundComponent>
    </>
  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('5%'),
    flex: 1,
  },
  titleStyle: {
    fontSize: hp('1.5'),
    fontWeight: '500',
    color: '#000',
    textAlign: 'center',
    marginLeft: wp('4'),
  },
  paragraphStyle: {
    fontSize: hp('2.5%'),
    color: '#fff',
    textAlign: 'right',
  },
  tabtitleStyle: {
    fontSize: hp('2.5%'),
    color: '#ffff',
  },
  image: {
    justifyContent: 'flex-end',
    width: wp('90'),
    height: hp('45'),
    borderRadius: wp('20'),
    marginBottom: hp('4'),
  },
  text: {
    color: '#bc3a3c',
    fontWeight: '500',
    fontSize: hp('2.4%'),
    marginHorizontal: wp('3'),
  },
  header: {
    height: hp('8'),
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: hp('1.5'),
    marginHorizontal: wp('5'),
  },
  leftContainer: {
    flexDirection: 'row',
  },
  profileImage: {
    width: wp('10%'),
    height: hp('5%'),
    marginRight: wp('2'),
  },
});

export default MyProfileScreen;
