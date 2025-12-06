import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  useWindowDimensions,
  BackHandler,
  Alert,
  PermissionsAndroid,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { ImageUtils } from '../../../utills/ImageUtils';
import LinearGradient from 'react-native-linear-gradient';
import EditIcon from 'react-native-vector-icons/MaterialIcons';
import { useUserDataFetch } from '../../../request/useRegister';
import { usePartnerPreferenceFetch } from '../../../request/partnerPreferenceadd';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import GoBackHeaderComponent from '../../../components/GoBackHeaderComponent';
import CustomModal from '../../../components/CustomModal';
import { Profile_URL } from '../../../environment/apiConfig';
import { userequestphoto } from '../../../request/requestPhotoApi';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { useFocusEffect } from '@react-navigation/native';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import PersonInfoRow1 from '../../../components/PersonInfoRow1';
import RNFetchBlob from 'rn-fetch-blob';
import { useThemeContext } from '../../../context/ThemeContext';
import BaseText from '../../../components/BaseText';
import ImageViewer from 'react-native-image-zoom-viewer';
import MyIcon from '../../../components/MyIcon';
import LoadingSpinner from '../../../components/LoadingSpinner';

interface PartnerPreferenceViewProps {
  navigation: any;
}

const PartnerPreferenceView: React.FC<PartnerPreferenceViewProps> = ({
  navigation,
}) => {
  const { data: partnerData, isLoading, refetch } = usePartnerPreferenceFetch();
  const { data: userInformation } = useUserDataFetch();

  const { theme, currentThemeApplied } = useThemeContext()


  console.log('partnerData in card =======>>>>>', partnerData);
  console.log('userInformation =======>>>>>>', userInformation);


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



  const FirstRoute: React.FC = () => (
    <LinearGradient
      colors={['#E08C3F', '#D82F8A']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}>
      <View style={styles.personInfoContainer}>
        <PersonInfoRow1
          label="Min Height"
          value={partnerData?.heightMin}
        />
        <PersonInfoRow1
          label="Max Height"
          value={partnerData?.heightMax}
        />

        <PersonInfoRow1 label="Min Age" value={`${partnerData?.ageMin ?? ''} ${partnerData?.ageMin ? 'years' : ''}`}
        />
        <PersonInfoRow1 label="Max Age" value={`${partnerData?.ageMax ?? ''} ${partnerData?.ageMax ? 'years' : ''}`}
        />
        <PersonInfoRow1 label="Profile Handle By" value={partnerData?.handledBy} />
        <PersonInfoRow1
          label="Religion"
          value={
            partnerData?.religion?.length > 2
              ? partnerData.religion
              : partnerData?.religion?.join(", ")
          }
        />
        <PersonInfoRow1
          label="Caste"
          value={
            partnerData?.casteGroup?.length > 2
              ? partnerData.casteGroup
              : partnerData?.casteGroup?.join(", ")
          }
        />
        <PersonInfoRow1
          label="Subcaste"
          value={partnerData?.subCaste?.length > 2
            ? partnerData.subCaste
            : partnerData?.subCaste?.join(", ")}
        />
        <PersonInfoRow1
          value={
            partnerData?.motherTongue?.length > 2
              ? partnerData.motherTongue
              : partnerData?.motherTongue?.join(", ")
          }
          label="Mother Tongue" />
        <PersonInfoRow1 label="Country"
          value={
            partnerData?.country?.length > 2
              ? partnerData.country
              : partnerData?.country?.join(", ")
          }
        />
        <PersonInfoRow1 label="State"
          value={
            partnerData?.state?.length > 2
              ? partnerData.state
              : partnerData?.state?.join(", ")
          }
        />
        <PersonInfoRow1 label="City"
          value={
            partnerData?.city?.length > 2
              ? partnerData.city
              : partnerData?.city?.join(", ")
          } />
      </View>
    </LinearGradient>
  );



  const SecondRoute: React.FC = () => (
    <LinearGradient
      colors={['#E08C3F', '#D82F8A']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}>
      <View style={styles.personInfoContainer}>
        <PersonInfoRow1
          label="Marital Status"
          value={
            partnerData?.maritalStatus?.length > 2
              ? partnerData.maritalStatus
              : partnerData?.maritalStatus?.join(", ")
          }
        />
        <PersonInfoRow1
          label="Manglik Status"
          value={
            partnerData?.manglikStatus?.length > 2
              ? partnerData.manglikStatus
              : partnerData?.manglikStatus?.join(", ")
          }
        />
        <PersonInfoRow1
          label="Family Based Out"
          value={partnerData?.familyBasedOut}
        />
        <PersonInfoRow1
          label="Family Size"
          value={partnerData?.familySize}
        />
        <PersonInfoRow1
          label="Sisters"
          value={partnerData?.sistersCount}
        />
        <PersonInfoRow1
          label="Brothers"
          value={partnerData?.brothersCount}
        />

        <PersonInfoRow1
          label="CasteNoBar"
          value={partnerData?.casteNoBar}
        />
        <PersonInfoRow1
          label="Do you wants kids ?"
          value={partnerData?.kids}
        />
        <PersonInfoRow1
          label="Have Children"
          value={partnerData?.haveChildren}
        />
        {partnerData?.kids === "No" ? <PersonInfoRow1
          label="Adopt Kids"
          value={partnerData?.adoptKids}
        /> : null}


      </View>
    </LinearGradient>
  );


  const ThreeRoute: React.FC = () => (
    <LinearGradient
      colors={['#E08C3F', '#D82F8A']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}>
      <View style={styles.personInfoContainer}>
        <PersonInfoRow1
          label="Education"
          value={
            partnerData?.education?.length > 2
              ? partnerData.education
              : partnerData?.education?.join(", ")
          }
        />

        {partnerData?.education == undefined || partnerData?.education == "" || partnerData.education === "Other" ? null : <PersonInfoRow1
          label="Degree"
          value={
            partnerData?.degree?.length > 2
              ? partnerData.degree
              : partnerData?.degree?.join(", ")
          }
        />}

        <PersonInfoRow1
          label="Employed In"
          value={partnerData?.employedIn?.length > 2
            ? partnerData.employedIn
            : partnerData?.employedIn?.join(", ")}
        />

        {partnerData?.orgnizationType == "" ? "" : <PersonInfoRow1
          label="Orgnization Type"
          value={partnerData?.orgnizationType?.length > 2
            ? partnerData.orgnizationType
            : partnerData?.orgnizationType?.join(", ")}
        />}

        {partnerData?.orgnizationName == "" ? "" : <PersonInfoRow1
          label="Orgnization Name"
          value={partnerData?.orgnizationName?.length > 2
            ? partnerData.orgnizationName
            : partnerData?.orgnizationName?.join(", ")}
        />}

        {partnerData?.departmentName == "" ? "" : <PersonInfoRow1
          label="Department Name"
          value={partnerData?.departmentName?.length > 2
            ? partnerData.departmentName
            : partnerData?.departmentName?.join(", ")}
        />}


        {/* {partnerData?.notWorking == "" ? "" : <PersonInfoRow1
          label="Reason"
          value={partnerData?.notWorking?.length > 2
            ? partnerData.notWorking
            : partnerData?.notWorking?.join(", ")}
        />} */}

        {partnerData?.employedIn == "Not Working" ? <PersonInfoRow1
          label="Reason"
          value={partnerData?.notWorking?.length > 2
            ? partnerData.notWorking
            : partnerData?.notWorking?.join(", ")}
        />
          : null

        }



        <PersonInfoRow1
          label="Occupation"
          value={
            partnerData?.occupation?.length > 2
              ? partnerData.occupation
              : partnerData?.occupation?.join(", ")
          }
        />

        <PersonInfoRow1
          label="Min Income"
          value={partnerData?.incomeMin}
        />
        <PersonInfoRow1
          label="Max Income"
          value={partnerData?.incomeMax}
        />
        <PersonInfoRow1
          label="Preferred City"
          value={
            partnerData?.preferredCity?.length > 2
              ? partnerData.preferredCity
              : partnerData?.preferredCity?.join(", ")
          }
        />
        <PersonInfoRow1
          label="Possible Transfer Location"
          value={partnerData?.transferLocation}
        />
        <PersonInfoRow1
          label="Interested Settling In Abroad"
          value={partnerData?.isInterestedInSettlingAbroad}
        />
      </View>
    </LinearGradient>
  );


  const FourRoute: React.FC = () => (
    <LinearGradient
      colors={['#E08C3F', '#D82F8A']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}>
      <View style={styles.personInfoContainer}>
        <PersonInfoRow1
          label="Hobbies & Activities"
          value={
            partnerData?.hobbies?.length > 2
              ? partnerData.hobbies
              : partnerData?.hobbies?.join(", ")
          }
        />
        <PersonInfoRow1 label="Smoke"
          value={
            partnerData?.smoke?.length > 2
              ? partnerData.smoke
              : partnerData?.smoke?.join(", ")
          }
        />
        <PersonInfoRow1 label="Drink"
          value={
            partnerData?.drink?.length > 2
              ? partnerData.drink
              : partnerData?.drink?.join(", ")
          }
        />
        <PersonInfoRow1
          label="Diet"
          value={partnerData?.diet}
        />
        <PersonInfoRow1
          label="Health Issues"
          value={partnerData?.healthIssues}
        />
        <PersonInfoRow1
          label="Dressing Sense"
          value={
            partnerData?.dressingSense?.length > 2
              ? partnerData.dressingSense
              : partnerData?.dressingSense?.join(", ")
          }
        />
        <PersonInfoRow1
          label="Body Type"
          value={partnerData?.bodyType}
        />
        <PersonInfoRow1
          label="Face Cut"
          value={partnerData?.faceCut}
        />
        <PersonInfoRow1
          label="Expected Period of Marriage"
          value={partnerData?.periodofMarriage}
        />
      </View>
    </LinearGradient>
  );

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
    three: ThreeRoute,
    four: FourRoute,
  });


  const layout = useWindowDimensions();

  const [index, setIndex] = React.useState<number>(0);
  const [routes] = React.useState<{ key: string; title: string }[]>([
    { key: 'first', title: 'Basic Info' },
    { key: 'second', title: 'Family' },
    { key: 'three', title: 'Career' },
    { key: 'four', title: 'Lifestyle' },
  ]);


  const [isModalVisible, setModalVisible] = useState(false);
  const [ListViewProfile, setListViewProfile] = useState<any>()
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleCancel = () => {
    toggleModal();
  };

  const Zommimages = ListViewProfile;


  async function requestStoragePermission() {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'Storage Permission',
          message: 'This app needs access to your storage to save PDFs.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('You can use the storage');
      } else {
        console.log('Storage permission denied');
      }
    } catch (err) {
      console.warn(err);
    }
  }

  return (
    <>
      <CustomModal onBackButtonPress={() => {
        setModalVisible(false)
      }}
        modalContainer={{ paddingTop: 0, margin: 0 }}
        modalStyle={{
          padding: 0,
          height: hp('100%'),
          width: wp('100%')
        }}
        cancelokCheck={true}
        isVisible={isModalVisible}
        onCancelPress={handleCancel}


      >
        <View style={{ flex: 1 }}>

          <ImageViewer
            renderIndicator={(currentIndex, total) => (
              <View style={{
                position: 'absolute',
                top: 20,
                right: 20,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                borderRadius: 10,
                paddingHorizontal: 10,
                paddingVertical: 5,
              }}>
                <Text style={{ color: '#fff', fontSize: 16 }}>
                  {`${currentIndex} / ${total}`}
                </Text>
              </View>
            )} imageUrls={Zommimages} />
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
              setModalVisible(!isModalVisible)
            }}
          >
            <MyIcon name={"chevron-back-outline"} size={25} color="#fff" />
          </TouchableOpacity>
        </View>
      </CustomModal>

      <BackgroundComponent
        GoBacktitle="Notifications"
        headerShow={true}
        contentStyles={styles.customContent}>
        {isLoading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <LoadingSpinner />
          </View>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>


            <View style={{ marginTop: hp('4'), marginBottom: hp('1') }}>
              <TouchableOpacity
                onPress={() => {
                  const formattedData = [userInformation?.profilePhoto]?.map((url: any) => {
                    return {
                      url: `${url}`,
                      width: wp("100"),
                      height: hp("50"),
                    };
                  });
                  setListViewProfile(formattedData);
                  setModalVisible(true)
                }}
                activeOpacity={0.8}
                style={{ alignItems: 'center' }}>
                <Image
                  style={{
                    width: wp('30'),
                    height: hp('15'),
                    borderRadius: wp('20'),
                  }}
                  source={
                    userInformation?.profilePhoto
                      ? {
                        uri: `${userInformation?.profilePhoto}`,
                      }
                      : userInformation?.gender == "Male" ? ImageUtils.Img.DEFAUT_PROFILE_BOY : ImageUtils.Img.DEFAUT_PROFILE_WOMAN
                  }
                />
              </TouchableOpacity>
            </View>
            <Container>
              <View>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: "space-between" }}>
                  <View style={{ flexDirection: "row", alignItems: 'center' }}>
                    <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.titleStyle} text={"Partner Preferences"} />

                    <TouchableOpacity
                      onPress={() => {
                        navigation.navigate('PartnerPreference');
                      }}
                      activeOpacity={0.8}
                      style={{
                        paddingLeft: wp('2'),
                      }}>
                      <View>
                        <EditIcon name={'edit'} size={wp('6')} color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} />
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Container>
            <Container style={{ marginHorizontal: 0, marginTop: hp("3") }}>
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
                    labelStyle={styles.tabLabel}
                    tabStyle={styles.tabStyle}
                    renderLabel={({ route, focused, color }) => (
                      <Text
                        ellipsizeMode="tail"
                        style={{ color, ...styles.tabLabel }}
                      >
                        {route.title}
                      </Text>
                    )}
                  />
                )}
              />
            </Container>
          </ScrollView>
        )}
      </BackgroundComponent>
    </>

  );
};

const styles = StyleSheet.create({
  customContent: {
    marginBottom: hp('10%'),
  },
  titleStyle: {
    fontSize: hp('3%'),
  },
  tabtitleStyle: {
    fontSize: hp('2.5%'),
    color: '#ffff', // Example color
  },
  gradient: {
    borderRadius: wp('1'),
    paddingVertical: hp('1'),
    paddingHorizontal: wp('4'),
    marginTop: hp('3'),
    height: hp('46'),
  },
  personInfoContainer: {
    marginBottom: hp('2'), // Add some spacing between containers
  },

  tabContainer: {
    borderRadius: 10,
  },
  tab: {
    width: wp('25'),
    height: hp('8'),
    borderBottomWidth: 6,
    borderRadius: 1,
  },
  selectedTab: {
    width: wp('25'),
    height: hp('8'),
  },
  tabText: {
    fontSize: wp('4'),
  },
  content: {
    borderRadius: 10,
    marginBottom: hp('10'),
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
  tabStyle: {
    paddingHorizontal: wp('2%'),
  },
});

export default PartnerPreferenceView;
