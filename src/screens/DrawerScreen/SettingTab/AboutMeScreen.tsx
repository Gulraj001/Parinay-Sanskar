import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  useWindowDimensions,
  ImageBackground,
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
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import moment from 'moment';
import CustomModal from '../../../components/CustomModal';
import { Profile_URL } from '../../../environment/apiConfig';
import GoBackHeaderComponent from '../../../components/GoBackHeaderComponent';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { useFocusEffect } from '@react-navigation/native';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFetchBlob from 'rn-fetch-blob';
import PersonInfoRow1 from '../../../components/PersonInfoRow1';
import BaseText from '../../../components/BaseText';
import { useThemeContext } from '../../../context/ThemeContext';
import { userGetImages } from '../../../request/ProfileUpload';
import LoadingSpinner from '../../../components/LoadingSpinner';
import { usePartnerPreferenceFetch } from '../../../request/partnerPreferenceadd';

interface AboutMeScreenProps {
  navigation: any;
}

const AboutMeScreen: React.FC<AboutMeScreenProps> = ({ navigation }) => {
  const { data: userInformation, isLoading, refetch } = useUserDataFetch();
  const { data: partnerData, isLoading: isLoading1 } = usePartnerPreferenceFetch();

  const { theme, currentThemeApplied } = useThemeContext();

  useEffect(() => {
    console.log("userInformation about me::::::::;", userInformation);
  }, [userInformation]);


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

  // const dotformattedTime = userInformation?.dot == null ? "" : moment()
  //   .hours(userInformation?.dot[0])
  //   .minutes(userInformation?.dot[1])
  //   .format('hh:mm');

  const dotformattedTime = userInformation?.dot == null ? "" : userInformation.dot


  const FirstRoute: React.FC = () => (
    <View style={styles.Linearcontainer}>
      <LinearGradient
        colors={['#E08C3F', '#D82F8A']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}>
        <View style={styles.personInfoContainer}>
          <PersonInfoRow1
            label="User Name"
            value={userInformation?.username}
          />

          <PersonInfoRow1
            label="Birthday"
            value={userInformation?.dob ? moment(userInformation?.dob).format('D MMMM YYYY') : ""}
          />

          <View style={{ flexDirection: "row" }}>
            <BaseText style={{
              fontWeight: 'bold',
              marginRight: wp('2'),
              flex: 1,
              color: "#fff",
              fontSize: responsiveFontSize(1.5),
            }} text={"Horoscope"} />

            <BaseText style={{
              flex: 1,
              fontSize: responsiveFontSize(1.5),
            }}>{dotformattedTime == "" || dotformattedTime == undefined ? "" : `${dotformattedTime || ""}` + "  " + `${userInformation?.birthplace || ""}`}</BaseText>
          </View>
          <PersonInfoRow1 label="Gender" value={userInformation?.gender} />
          <PersonInfoRow1 label="Profile Handle By" value={userInformation?.handledBy} />
          <PersonInfoRow1 label="Age" value={`${userInformation?.age ?? ''} ${userInformation?.age ? 'years' : ''}`}
          />
          <PersonInfoRow1 label="Height" value={userInformation?.height} />
          <PersonInfoRow1 label="Religion" value={userInformation?.religion} />
          <PersonInfoRow1
            label="Caste"
            value={userInformation?.casteGroup}
          />
          <PersonInfoRow1
            label="Subcaste"
            value={userInformation?.subCaste}
          />
          <PersonInfoRow1 label="Mother Tongue" value={userInformation?.motherTongue} />
          <PersonInfoRow1 label="Country" value={userInformation?.country} />
          <PersonInfoRow1 label="Ethnicity" value={userInformation?.ethnicity} />
          <PersonInfoRow1 label="State" value={userInformation?.state} />
          <PersonInfoRow1 label="City" value={userInformation?.city} />
          <PersonInfoRow1 label="Email" value={userInformation?.email} />
          <PersonInfoRow1 label="Instagram Id" value={userInformation?.instagramId} />
        </View>
      </LinearGradient>
    </View>
  );




  const SecondRoute: React.FC = () => (
    <View style={styles.Linearcontainer}>
      <LinearGradient
        colors={['#E08C3F', '#D82F8A']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}>
        <View style={styles.personInfoContainer}>
          <PersonInfoRow1
            label="Marital Status"
            value={userInformation?.maritalStatus == "null" ? "" : userInformation?.maritalStatus}
          />
          {userInformation?.haveChildren && <PersonInfoRow1
            label="Have Children"
            value={userInformation?.haveChildren}
          />}

          <PersonInfoRow1
            label="Manglik Status"
            value={userInformation?.manglikStatus}
          />
          <PersonInfoRow1
            label="Family Based Out"
            value={userInformation?.familyBasedOut}
          />
          <PersonInfoRow1
            label="Family Type"
            value={userInformation?.familyType}
          />
          <PersonInfoRow1
            label="Family Size"
            value={userInformation?.familySize}
          />
          <PersonInfoRow1
            label="Brothers"
            value={userInformation?.brothersCount}
          />
          <PersonInfoRow1
            label="Sisters"
            value={userInformation?.sistersCount}
          />
          {/* <PersonInfoRow1
            label="Residential Status"
            value={userInformation?.residentStatus}
          /> */}

          <PersonInfoRow1
            label="CasteNoBar"
            value={userInformation?.casteNoBar}
          />

          <PersonInfoRow1
            label="Do you wants kids ?"
            value={userInformation?.kids}
          />
          <PersonInfoRow1
            label="Do you want to adopt kids ?"
            value={userInformation?.adoptKids}
          />
          <PersonInfoRow1
            label="Gothra"
            value={userInformation?.gotra}
          />

        </View>
      </LinearGradient>
    </View>
  );



  const ThreeRoute: React.FC = () => (
    <View style={styles.Linearcontainer}>
      <LinearGradient
        colors={['#E08C3F', '#D82F8A']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}>
        <View style={styles.personInfoContainer}>
          <PersonInfoRow1
            label="Education"
            value={userInformation?.education}
          />
          {userInformation?.degree && userInformation?.education && userInformation.education !== "Other" && (
            <PersonInfoRow1
              label="Degree"
              value={userInformation?.degree}
            />
          )}
          <PersonInfoRow1
            label="Employed In"
            value={userInformation?.employedIn}
          />
          {userInformation?.orgnizationType && <PersonInfoRow1
            label="Orgnization Type"
            value={userInformation?.orgnizationType}
          />}

          {userInformation?.orgnizationName && <PersonInfoRow1
            label="Enter your Orgnization"
            value={userInformation?.orgnizationName}
          />}

          {userInformation?.departmentName == "" || userInformation?.departmentName == null ? null : userInformation?.notWorking ? null : userInformation?.employedIn == "Private Sector" ? <></> : <PersonInfoRow1
            label="Department Name"
            value={userInformation?.departmentName}
          />}

          {userInformation?.employedIn == "Not Working" ? <PersonInfoRow1
            label="Reason"
            value={userInformation?.notWorking}
          /> : null}
          {userInformation?.employedIn == "Not Working" ? null : <PersonInfoRow1
            label="Occupation"
            value={userInformation?.occupation}
          />
          }


          <PersonInfoRow1
            label="Salary"
            value={userInformation?.incomeRange}
          />
          {userInformation?.country && <PersonInfoRow1
            label="Preferred City"
            value={userInformation?.preferredCity}
          />}
          {userInformation?.country && <PersonInfoRow1
            label="Possible Transfer Location"
            value={userInformation?.transferLocation}
          />}
          <PersonInfoRow1
            label="Interested Settling In Abroad"
            value={userInformation?.isInterestedInSettlingAbroad}
          />

        </View>
      </LinearGradient>
    </View>
  );

  const FourRoute: React.FC = () => (
    <View style={styles.Linearcontainer}>
      <LinearGradient
        colors={['#E08C3F', '#D82F8A']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}>
        <View style={styles.personInfoContainer}>
          <PersonInfoRow1
            label="Hobbies & Activities"
            value={userInformation?.hobbies?.join(", ")}
          />
          <PersonInfoRow1 label="Smoke" value={userInformation?.smoke} />
          <PersonInfoRow1 label="Drink" value={userInformation?.drink} />
          <PersonInfoRow1 label="Diet" value={userInformation?.diet} />

          <PersonInfoRow1
            label="Health Issues"
            value={userInformation?.healthIssues}
          />
          <PersonInfoRow1
            label="Eye Sight Requirement"
            value={userInformation?.eyesightRequirement}
          />
          <PersonInfoRow1
            label="Body Type"
            value={userInformation?.bodyType}
          />
          <PersonInfoRow1
            label="Face Cut"
            value={userInformation?.faceCut}
          />
          <PersonInfoRow1
            label="Dressing Sense"
            value={userInformation?.dressingSense?.join(", ")}
          />
          <PersonInfoRow1
            label="Expected Period of Marriage"
            value={userInformation?.periodofMarriage}
          />
        </View>
      </LinearGradient>
    </View>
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
    { key: 'first', title: 'About Me' },
    { key: 'second', title: 'Family' },
    { key: 'three', title: 'Career' },
    { key: 'four', title: 'Lifestyle' },
  ]);
  const [isModalVisible, setModalVisible] = useState(false);

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleCancel = () => {
    toggleModal();
  };

  const [isPdfLoading, setIsPdfLoading] = useState<boolean>(false);

  async function requestStoragePermission() {
    setIsPdfLoading(true)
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
        setIsPdfLoading(false)
      } else {
        console.log('Storage permission denied');
        setIsPdfLoading(false)
      }
    } catch (err) {
      setIsPdfLoading(false)
      console.warn(err);
    }
  }

  const { data: fetchUserImages, } = userGetImages();

  const data1 = fetchUserImages?.map((val: { profilePhoto: any; }) => val?.profilePhoto);


  const generatePDF = async () => {
    try {
      await requestStoragePermission();
      const htmlContent = `
      
      <div
        style="
          width: 600px;
          margin: 50px auto;
          padding: 20px;
          border: 3px solid #e64272;
          position: relative;
          background-color: white;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
          min-height: 90%; /* Ensures the div takes the full height */
          page-break-before: always;
        "
      >
        <!-- Watermark -->
        <div
          style="
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 40px;
            color: rgba(0, 0, 0, 0.1);
            font-weight: bold;
            z-index: 0;
            pointer-events: none;
            display: flex
          "
        >
          Parinay Sanskar 
        </div>
  
        <!-- Top-Left Corner -->
        <div
          style="
            position: absolute;
            top: -3px;
            left: -3px;
            width: 50px;
            height: 50px;
            border-top: 5px solid #e64272;
            border-left: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              top: 20px;
              left: 20px;
              width: 10px;
              height: 10px;
              border-top: 5px solid #e64272;
              border-left: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Top-Right Corner -->
        <div
          style="
            position: absolute;
            top: -3px;
            right: -3px;
            width: 50px;
            height: 50px;
            border-top: 5px solid #e64272;
            border-right: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              top: 20px;
              right: 20px;
              width: 10px;
              height: 10px;
              border-top: 5px solid #e64272;
              border-right: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Bottom-Left Corner -->
        <div
          style="
            position: absolute;
            bottom: -3px;
            left: -3px;
            width: 50px;
            height: 50px;
            border-bottom: 5px solid #e64272;
            border-left: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              bottom: 20px;
              left: 20px;
              width: 10px;
              height: 10px;
              border-bottom: 5px solid #e64272;
              border-left: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Bottom-Right Corner -->
        <div
          style="
            position: absolute;
            bottom: -3px;
            right: -3px;
            width: 50px;
            height: 50px;
            border-bottom: 5px solid #e64272;
            border-right: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              bottom: 20px;
              right: 20px;
              width: 10px;
              height: 10px;
              border-bottom: 5px solid #e64272;
              border-right: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Content Section -->
        <div style="text-align: center; margin-bottom: 10px;">
          <h2 style="margin: 0; font-weight: bold; z-index: 1;">${userInformation?.username || ""}</h2>
        </div>
  
        <div style="margin-top: 34;">
          <h2 style="font-size: 20px;">Personal Details</h4>
          ${userInformation?.dob ? `<p style="font-size: 20px; z-index: 1;"><strong>Birthday:</strong> ${moment(userInformation?.dob).format('D MMMM YYYY')}</p>` : ""}
          ${dotformattedTime && userInformation?.birthplace ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Horoscope:</strong> ${dotformattedTime + " : " + userInformation?.birthplace}</p>` : ""}
          ${userInformation?.handledBy ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Profile Handle By:</strong> ${userInformation?.handledBy}</p>` : ""}
          ${userInformation?.age ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Age:</strong> ${userInformation?.age} years</p>` : ""}
          ${userInformation?.height ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Height:</strong> ${userInformation?.height}</p>` : ""}
          ${userInformation?.religion ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Religion:</strong> ${userInformation?.religion}</p>` : ""}
          ${userInformation?.motherTongue ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Mother Tongue:</strong> ${userInformation?.motherTongue}</p>` : ""}
          ${userInformation?.country ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Country:</strong> ${userInformation?.country}</p>` : ""}
          ${userInformation?.state ?
          `<p style="font-size: 20px; z-index: 1;"><strong>State:</strong> ${userInformation?.state}</p>` : ""}
          ${userInformation?.city ?
          `<p style="font-size: 20px; z-index: 1;"><strong>City:</strong> ${userInformation?.city}</p>` : ""}
          ${userInformation?.maritalStatus && userInformation?.maritalStatus !== "null" ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Marital Status:</strong> ${userInformation?.maritalStatus}</p>` : ""}
          ${userInformation?.manglikStatus ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Manglik Status:</strong> ${userInformation?.manglikStatus}</p>` : ""}
          ${userInformation?.familyBasedOut ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Family Based Out:</strong> ${userInformation?.familyBasedOut}</p>` : ""}
           ${userInformation?.familySize ? ` <p style="font-size: 20px; z-index: 1;">
            <strong>Family Size:</strong> ${userInformation?.familySize || 'Not Available'}
          </p>` : ""}
        </div>
      </div>



       <div
        style="
          width: 600px;
          margin: 50px auto;
          padding: 20px;
          border: 3px solid #e64272;
          position: relative;
          background-color: white;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
          min-height: 90%; /* Ensures the div takes the full height */
          page-break-before: always;
        "
      >
        <!-- Watermark -->
        <div
          style="
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 40px;
            color: rgba(0, 0, 0, 0.1);
            font-weight: bold;
            z-index: 0;
            pointer-events: none;
          "
        >
          Parinay Sanskar 
        </div>
  
        <!-- Top-Left Corner -->
        <div
          style="
            position: absolute;
            top: -3px;
            left: -3px;
            width: 50px;
            height: 50px;
            border-top: 5px solid #e64272;
            border-left: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              top: 20px;
              left: 20px;
              width: 10px;
              height: 10px;
              border-top: 5px solid #e64272;
              border-left: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Top-Right Corner -->
        <div
          style="
            position: absolute;
            top: -3px;
            right: -3px;
            width: 50px;
            height: 50px;
            border-top: 5px solid #e64272;
            border-right: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              top: 20px;
              right: 20px;
              width: 10px;
              height: 10px;
              border-top: 5px solid #e64272;
              border-right: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Bottom-Left Corner -->
        <div
          style="
            position: absolute;
            bottom: -3px;
            left: -3px;
            width: 50px;
            height: 50px;
            border-bottom: 5px solid #e64272;
            border-left: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              bottom: 20px;
              left: 20px;
              width: 10px;
              height: 10px;
              border-bottom: 5px solid #e64272;
              border-left: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Bottom-Right Corner -->
        <div
          style="
            position: absolute;
            bottom: -3px;
            right: -3px;
            width: 50px;
            height: 50px;
            border-bottom: 5px solid #e64272;
            border-right: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              bottom: 20px;
              right: 20px;
              width: 10px;
              height: 10px;
              border-bottom: 5px solid #e64272;
              border-right: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Content Section -->
  
        <div style="margin-top: 34;">
           ${userInformation?.brothersCount ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Brothers:</strong> ${userInformation?.brothersCount}</p>` : ""}
          ${userInformation?.sistersCount ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Sisters:</strong> ${userInformation?.sistersCount}</p>` : ""}
          ${userInformation?.residentStatus ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Residential Status:</strong> ${userInformation?.residentStatus}</p>` : ""}
          ${userInformation?.casteGroup ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Caste:</strong> ${userInformation?.casteGroup}</p>` : ""}
          ${userInformation?.subCaste ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Subcaste:</strong> ${userInformation?.subCaste}</p>` : ""}
          ${userInformation?.casteNoBar ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Caste No Bar:</strong> ${userInformation?.casteNoBar}</p>` : ""}
          ${userInformation?.kids ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Do you want kids?:</strong> ${userInformation?.kids}</p>` : ""}
          ${userInformation?.education ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Education:</strong> ${userInformation?.education}</p>` : ""}
            ${userInformation?.degree ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Employed In:</strong> ${userInformation.degree}</p>` : ""}    
         ${userInformation?.employedIn ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Degree:</strong> ${userInformation.employedIn}</p>` : ""}    
           ${userInformation?.notWorking ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Reason:</strong> ${userInformation?.notWorking}</p>` : ""}
           ${userInformation?.occupation ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Occupation:</strong> ${userInformation?.occupation}</p>` : ""}
            ${userInformation?.incomeRange ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Salary:</strong> ${userInformation?.incomeRange}</p>` : ""}
            ${userInformation?.preferredCity ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Preferred City:</strong> ${userInformation?.preferredCity}</p>` : ""}
            ${userInformation?.transferLocation ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Possible Transfer Location:</strong> ${userInformation?.transferLocation}</p>` : ""}
              ${userInformation?.isInterestedInSettlingAbroad ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Interested in Settling Abroad:</strong> ${userInformation?.isInterestedInSettlingAbroad}</p>` : ""}
          ${userInformation?.hobbies && userInformation?.hobbies.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Hobbies:</strong> ${userInformation?.hobbies?.join(", ")}</p>` : ""}    
        </div>
      </div>



      <div
        style="
          width: 600px;
          margin: 50px auto;
          padding: 20px;
          border: 3px solid #e64272;
          position: relative;
          background-color: white;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
          min-height: 90%; /* Ensures the div takes the full height */
          page-break-before: always;
        "
      >
        <!-- Watermark -->
        <div
          style="
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 40px;
            color: rgba(0, 0, 0, 0.1);
            font-weight: bold;
            z-index: 0;
            pointer-events: none;
          "
        >
          Parinay Sanskar 
        </div>
  
        <!-- Top-Left Corner -->
        <div
          style="
            position: absolute;
            top: -3px;
            left: -3px;
            width: 50px;
            height: 50px;
            border-top: 5px solid #e64272;
            border-left: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              top: 20px;
              left: 20px;
              width: 10px;
              height: 10px;
              border-top: 5px solid #e64272;
              border-left: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Top-Right Corner -->
        <div
          style="
            position: absolute;
            top: -3px;
            right: -3px;
            width: 50px;
            height: 50px;
            border-top: 5px solid #e64272;
            border-right: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              top: 20px;
              right: 20px;
              width: 10px;
              height: 10px;
              border-top: 5px solid #e64272;
              border-right: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Bottom-Left Corner -->
        <div
          style="
            position: absolute;
            bottom: -3px;
            left: -3px;
            width: 50px;
            height: 50px;
            border-bottom: 5px solid #e64272;
            border-left: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              bottom: 20px;
              left: 20px;
              width: 10px;
              height: 10px;
              border-bottom: 5px solid #e64272;
              border-left: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Bottom-Right Corner -->
        <div
          style="
            position: absolute;
            bottom: -3px;
            right: -3px;
            width: 50px;
            height: 50px;
            border-bottom: 5px solid #e64272;
            border-right: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              bottom: 20px;
              right: 20px;
              width: 10px;
              height: 10px;
              border-bottom: 5px solid #e64272;
              border-right: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Content Section -->
  
        <div style="margin-top: 34;">
         ${userInformation?.smoke ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Smoke:</strong> ${userInformation?.smoke}</p>` : ""}
           ${userInformation?.drink ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Drink:</strong> ${userInformation?.drink}</p>` : ""}
          ${userInformation?.diet ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Diet:</strong> ${userInformation?.diet}</p>` : ""}
          ${userInformation?.healthIssues ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Health Issues:</strong> ${userInformation?.healthIssues}</p>` : ""}
          ${userInformation?.eyesightRequirement ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Eye Sight Requirement:</strong> ${userInformation?.eyesightRequirement}</p>` : ""}
            ${userInformation?.faceCut ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Dressing Sense:</strong> ${userInformation?.faceCut}</p>` : ""}
             ${userInformation?.dressingSense && userInformation?.dressingSense.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Hobbies:</strong> ${userInformation?.dressingSense?.join(", ")}</p>` : ""}    
              ${userInformation?.periodofMarriage ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Expected Period of Marriage:</strong> ${userInformation?.periodofMarriage}</p>` : ""}
        </div>
      </div>





      <div
        style="
          width: 600px;
          margin: 50px auto;
          padding: 20px;
          border: 3px solid #e64272;
          position: relative;
          background-color: white;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
          min-height: 90%; /* Ensures the div takes the full height */
          page-break-before: always;
        "
      >
        <!-- Watermark -->
        <div
          style="
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 40px;
            color: rgba(0, 0, 0, 0.1);
            font-weight: bold;
            z-index: 0;
            pointer-events: none;
          "
        >
          Parinay Sanskar 
        </div>
  
        <!-- Top-Left Corner -->
        <div
          style="
            position: absolute;
            top: -3px;
            left: -3px;
            width: 50px;
            height: 50px;
            border-top: 5px solid #e64272;
            border-left: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              top: 20px;
              left: 20px;
              width: 10px;
              height: 10px;
              border-top: 5px solid #e64272;
              border-left: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Top-Right Corner -->
        <div
          style="
            position: absolute;
            top: -3px;
            right: -3px;
            width: 50px;
            height: 50px;
            border-top: 5px solid #e64272;
            border-right: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              top: 20px;
              right: 20px;
              width: 10px;
              height: 10px;
              border-top: 5px solid #e64272;
              border-right: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Bottom-Left Corner -->
        <div
          style="
            position: absolute;
            bottom: -3px;
            left: -3px;
            width: 50px;
            height: 50px;
            border-bottom: 5px solid #e64272;
            border-left: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              bottom: 20px;
              left: 20px;
              width: 10px;
              height: 10px;
              border-bottom: 5px solid #e64272;
              border-left: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Bottom-Right Corner -->
        <div
          style="
            position: absolute;
            bottom: -3px;
            right: -3px;
            width: 50px;
            height: 50px;
            border-bottom: 5px solid #e64272;
            border-right: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              bottom: 20px;
              right: 20px;
              width: 10px;
              height: 10px;
              border-bottom: 5px solid #e64272;
              border-right: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Content Section -->
        <div style="text-align: center; margin-bottom: 10px;">
          <h2 style="margin: 0; font-weight: bold; z-index: 1;">Partner Preferences</h2>
        </div>
  
        <div style="margin-top: 34;">
         ${partnerData?.heightMin ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Min Height:</strong> ${partnerData?.heightMin}</p>` : ""}
         
          ${partnerData?.heightMax ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Max Height:</strong> ${partnerData?.heightMax}</p>` : ""}
          ${partnerData?.ageMin ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Min Age:</strong> ${partnerData?.ageMin} years</p>` : ""}
          ${partnerData?.ageMax ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Max Age:</strong> ${partnerData?.ageMax} years</p>` : ""}
          ${partnerData?.handledBy ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Profile Handle By:</strong> ${partnerData?.handledBy}</p>` : ""}
         
         ${partnerData?.religion && partnerData?.religion.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Religion:</strong> ${partnerData?.religion?.join(", ")}</p>` : ""}  
         ${partnerData?.motherTongue && partnerData?.motherTongue.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Mother Tongu:</strong> ${partnerData?.motherTongue?.join(", ")}</p>` : ""}  
          ${partnerData?.country && partnerData?.country.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Country:</strong> ${partnerData?.country?.join(", ")}</p>` : ""}  
          ${partnerData?.state && partnerData?.state.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>State:</strong> ${partnerData?.state?.join(", ")}</p>` : ""}  
          ${partnerData?.city && partnerData?.city.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>City:</strong> ${partnerData?.city.join(", ")}</p>` : ""}  
        ${partnerData?.maritalStatus && partnerData?.maritalStatus.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Marital Status:</strong> ${partnerData?.maritalStatus?.join(", ")}</p>` : ""} 
            ${partnerData?.manglikStatus && partnerData?.manglikStatus.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Manglik Status:</strong> ${partnerData?.manglikStatus?.join(", ")}</p>` : ""} 
          ${partnerData?.familyBasedOut ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Family Based Out:</strong> ${partnerData?.familyBasedOut}</p>` : ""}
            ${partnerData?.familySize ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Family Size:</strong> ${partnerData?.familySize}</p>` : ""}
           ${partnerData?.sistersCount ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Family Size:</strong> ${partnerData?.sistersCount}</p>` : ""}
         ${partnerData?.casteGroup && partnerData?.casteGroup.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Caste:</strong> ${partnerData.casteGroup.join(", ")}</p>` : ""}   
        ${partnerData?.subCaste && partnerData?.subCaste.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Subcaste:</strong> ${partnerData.subCaste.join(", ")}</p>` : ""}           
        </div>
      </div>


       <div
        style="
          width: 600px;
          margin: 50px auto;
          padding: 20px;
          border: 3px solid #e64272;
          position: relative;
          background-color: white;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
          min-height: 90%; /* Ensures the div takes the full height */
          page-break-before: always;
        "
      >
        <!-- Watermark -->
        <div
          style="
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 40px;
            color: rgba(0, 0, 0, 0.1);
            font-weight: bold;
            z-index: 0;
            pointer-events: none;
          "
        >
          Parinay Sanskar 
        </div>
  
        <!-- Top-Left Corner -->
        <div
          style="
            position: absolute;
            top: -3px;
            left: -3px;
            width: 50px;
            height: 50px;
            border-top: 5px solid #e64272;
            border-left: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              top: 20px;
              left: 20px;
              width: 10px;
              height: 10px;
              border-top: 5px solid #e64272;
              border-left: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Top-Right Corner -->
        <div
          style="
            position: absolute;
            top: -3px;
            right: -3px;
            width: 50px;
            height: 50px;
            border-top: 5px solid #e64272;
            border-right: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              top: 20px;
              right: 20px;
              width: 10px;
              height: 10px;
              border-top: 5px solid #e64272;
              border-right: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Bottom-Left Corner -->
        <div
          style="
            position: absolute;
            bottom: -3px;
            left: -3px;
            width: 50px;
            height: 50px;
            border-bottom: 5px solid #e64272;
            border-left: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              bottom: 20px;
              left: 20px;
              width: 10px;
              height: 10px;
              border-bottom: 5px solid #e64272;
              border-left: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Bottom-Right Corner -->
        <div
          style="
            position: absolute;
            bottom: -3px;
            right: -3px;
            width: 50px;
            height: 50px;
            border-bottom: 5px solid #e64272;
            border-right: 5px solid #e64272;
          "
        >
          <div
            style="
              position: absolute;
              bottom: 20px;
              right: 20px;
              width: 10px;
              height: 10px;
              border-bottom: 5px solid #e64272;
              border-right: 5px solid #e64272;
            "
          ></div>
        </div>
  
        <!-- Content Section -->
        <div style="margin-top: 34;">
         ${partnerData?.casteNoBar ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Caste No Bar:</strong> ${partnerData?.casteNoBar}</p>` : ""}
         
          ${partnerData?.kids ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Do you want kids?:</strong> ${partnerData?.kids}</p>` : ""}
          ${partnerData?.adoptKids ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Do you want to adopt kids?:</strong> ${partnerData?.adoptKids}</p>` : ""}
           ${partnerData?.education && partnerData?.education.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Education:</strong> ${partnerData.education.join(", ")}</p>` : ""}    
        ${partnerData?.degree && partnerData?.degree.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Degree:</strong> ${partnerData.degree.join(", ")}</p>` : ""} 
      ${partnerData?.employedIn && partnerData?.employedIn.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Employed In:</strong> ${partnerData.employedIn.join(", ")}</p>` : ""} 
      
        ${partnerData?.orgnizationType && partnerData?.orgnizationType.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Organization Type:</strong> ${partnerData.orgnizationType.join(", ")}</p>` : ""}    
      ${partnerData?.orgnizationName && partnerData?.orgnizationName.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Organization Name:</strong> ${partnerData.orgnizationName.join(", ")}</p>` : ""}      
       ${partnerData?.departmentName && partnerData?.departmentName.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Department Name:</strong> ${partnerData.departmentName.join(", ")}</p>` : ""}      
          ${partnerData?.notWorking && partnerData?.notWorking.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Reason:</strong> ${partnerData.notWorking.join(", ")}</p>` : ""}      
        ${partnerData?.occupation && partnerData?.occupation.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Occupation:</strong> ${partnerData.occupation.join(", ")}</p>` : ""}  
          ${partnerData?.incomeRange ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Salary:</strong> ${partnerData?.incomeRange}</p>` : ""}

        ${partnerData?.preferredCity && partnerData?.preferredCity.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Preferred City:</strong> ${partnerData.preferredCity.join(", ")}</p>` : ""}
         ${partnerData?.transferLocation && partnerData?.transferLocation.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Possible Transfer Location:</strong> ${partnerData.transferLocation.join(", ")}</p>` : ""}  
           ${partnerData?.isInterestedInSettlingAbroad ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Interested in Settling Abroad:</strong> ${partnerData?.isInterestedInSettlingAbroad}</p>` : ""}
         ${partnerData?.hobbies && partnerData?.hobbies.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Hobbies:</strong> ${partnerData.hobbies.join(", ")}</p>` : ""} 
         ${partnerData?.smoke && partnerData?.smoke.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Smoke:</strong> ${partnerData.smoke.join(", ")}</p>` : ""} 
         ${partnerData?.drink && partnerData?.drink.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Drink:</strong> ${partnerData.drink.join(", ")}</p>` : ""} 
         
            ${partnerData?.diet ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Diet:</strong> ${partnerData?.diet}</p>` : ""}
           ${partnerData?.healthIssues ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Health Issues:</strong> ${partnerData?.healthIssues}</p>` : ""}
              ${partnerData?.dressingSense && partnerData?.dressingSense.length > 0 ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Dressing Sense:</strong> ${partnerData.dressingSense.join(", ")}</p>` : ""} 
         ${partnerData?.bodyType ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Body Type:</strong> ${partnerData?.bodyType}</p>` : ""}
         ${partnerData?.faceCut ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Face Cut:</strong> ${partnerData?.faceCut}</p>` : ""}
         ${partnerData?.periodofMarriage ?
          `<p style="font-size: 20px; z-index: 1;"><strong>Expected Period of Marriage:</strong> ${partnerData?.periodofMarriage}</p>` : ""}

        </div>
      </div>
       <!-- Photo -->
          ${data1?.map((url: any, index: any) => `
            <div key="${index}">
              <img
                src="${url}"
                alt="User Photo ${index + 1}"
                style="
                  width: 100%; /* Full width */
                  height: 50%; /* Set fixed height */
                  object-fit: cover;
                "
              />
            </div>
          `).join('')}
      `;
      const pdfOptions = {
        html: htmlContent,
        fileName: 'UserProfile',
        directory: 'Documents',
      };

      // Generate the PDF
      const file = await RNHTMLtoPDF.convert(pdfOptions);

      const { fs, android } = RNFetchBlob;
      const downloadsDir = fs.dirs.DownloadDir;

      // Save directly in the Downloads folder
      const newFilePath = `${downloadsDir}/${userInformation?.username}.profile.pdf`;

      // Move the generated file
      await fs.mv(file.filePath, newFilePath);
      setIsPdfLoading(false)
      // Notify the media scanner to update the Downloads folder
      android.actionViewIntent(newFilePath, 'application/pdf');
    } catch (error) {
      console.error(error);
      setIsPdfLoading(false)
      Alert.alert('Error', 'Failed to generate PDF');
    }
  };




  return (
    <BackgroundComponent
      GoBacktitle="Notifications"
      headerShow={true}
      contentStyles={styles.customContent}>
      {isLoading || isPdfLoading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <LoadingSpinner />
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <CustomModal cancelokCheck={true} modalStyle={{
            height: hp('100%'),
            width: wp('100%'),
            padding: 0,
          }}
            isVisible={isModalVisible}
            toggleModal={toggleModal}
            onCancelPress={handleCancel}
          >
            <View>
              <ImageBackground
                source={{
                  uri: userInformation?.profilePhoto == null ? Profile_URL : `${userInformation?.profilePhoto}`,
                }}
                style={{
                  height: hp('100'),
                  width: wp("100")
                }}>
                <GoBackHeaderComponent iconStyle={{ paddingTop: hp("1") }}
                  GoBacktitle={""}
                  IconName={""}
                  onPressBack={() => {
                    setModalVisible(false)
                  }}
                />
              </ImageBackground>
            </View>
          </CustomModal>
          <View
            style={{
              alignItems: 'center',
              marginTop: hp('4'), marginBottom: hp('3')
            }}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('ProfileEditScreen', { routesName: "ProfileEditScreen" })}
            >
              <Image
                style={{
                  width: wp('30%'),
                  height: hp('14%'),
                  borderRadius: wp('15%'),
                  alignItems: 'center',
                }}
                source={
                  userInformation?.profilePhoto
                    ? { uri: `${userInformation?.profilePhoto}` }
                    : userInformation?.gender == "Male" ? ImageUtils.Img.DEFAUT_PROFILE_BOY : ImageUtils.Img.DEFAUT_PROFILE_WOMAN
                }
              />
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.8}
              onPress={() =>
                navigation.navigate('ProfileEditScreen', { routesName: "ProfileEditScreen" })} style={{ bottom: hp('0'), position: 'absolute', paddingLeft: wp("10") }}>
              <EditIcon name={'edit'} size={wp('6')} color={'#fff'} />
            </TouchableOpacity>
          </View>
          <Container>
            <View>
              <View style={{ flexDirection: 'row', justifyContent: "space-between" }}>
                <View style={{ flexDirection: "row", alignItems: 'center' }}>
                  <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.titleStyle} text={"About Me"} />
                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('ProfileEditScreen');
                    }}
                    activeOpacity={0.8}
                    style={{
                      paddingLeft: wp('2'),
                    }}>
                    <View
                      style={{
                      }}>
                      <EditIcon name={'edit'} size={wp('6')} color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} />
                    </View>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity onPress={generatePDF} activeOpacity={0.8}>
                  <Image
                    style={{ width: wp('10'), height: hp('4') }}
                    resizeMode="contain"
                    source={ImageUtils.Img.DOWNLOADPDFICON}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </Container>
          <Container style={{ marginHorizontal: 0, marginTop: hp("3"), flex: 1 }}>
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
  );
};

const styles = StyleSheet.create({
  customContent: {
    marginBottom: hp('0'),
    flex: 1,
  },
  titleStyle: {
    fontSize: hp('3%'),
  },
  tabtitleStyle: {
    fontSize: hp('2.5%'),
    color: '#ffff',
  },
  Linearcontainer: {
    flex: 1,
  },
  gradient: {
    borderRadius: wp('1'),
    paddingVertical: hp('1'),
    paddingHorizontal: wp('4'),
    marginTop: hp('3'),
    flex: 1,
  },
  personInfoContainer: {
    marginBottom: hp('2'),
  },
  tabContainer: {
    borderRadius: 10,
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

export default AboutMeScreen;
