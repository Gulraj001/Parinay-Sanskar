// import React, {useCallback, useEffect, useState} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   ScrollView,
//   TouchableOpacity,
//   FlatList,
//   ActivityIndicator,
//   useWindowDimensions,
//   ToastAndroid,
//   ImageBackground,
//   Dimensions,
//   BackHandler,
//   Alert,
// } from 'react-native';
// import BackgroundComponent from '../../../components/BackgroundComponent';
// import Container from '../../../components/Container';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import LinearGradient from 'react-native-linear-gradient';
// import MyIcon from '../../../components/MyIcon';
// import {
//   fetchUserImagesById,
//   userGetImages,
// } from '../../../request/ProfileUpload';
// import {
//   sendInterest,
//   useAcceptCancel,
//   useActivityDrawer,
//   useApiphotoHoroList,
//   useCancelRequest,
//   useDecline,
//   useDeclineInterestRequest,
//   useShortlist,
//   useUnShortlist,
//   useunBlockedRequest,
// } from '../../../request/quickaction';
// import Icon from 'react-native-vector-icons/AntDesign';
// import IconFontisto from 'react-native-vector-icons/Fontisto';
// import {useQueryClient} from '@tanstack/react-query';
// import {useVisitViewProfile} from '../../../request/visitApi';
// import {SceneMap, TabBar, TabView} from 'react-native-tab-view';
// import moment from 'moment';
// import {useUserDataFetch} from '../../../request/useRegister';
// import {userequestphoto} from '../../../request/requestPhotoApi';
// import {
//   MANProfile_URL,
//   Profile_URL,
//   WOMANProfile_URL,
// } from '../../../environment/apiConfig';
// import Clipboard from '@react-native-clipboard/clipboard';
// import {useCustomNavigation} from '../../../components/useCustomNavigation';
// import Iconblock from 'react-native-vector-icons/Entypo';
// import PersonInfoRow1 from '../../../components/PersonInfoRow1';
// import BaseText from '../../../components/BaseText';
// import {responsiveFontSize} from 'react-native-responsive-dimensions';
// import CustomModal from '../../../components/CustomModal';
// import ImageViewer from 'react-native-image-zoom-viewer';
// import LoadingSpinner from '../../../components/LoadingSpinner';
// import {
//   sendFCMNotification,
//   userOAuth20tokenFetch,
// } from '../../../request/notificationApi';
// import BottomModal from '../../../components/BottomModal';
// import AcceptedActionButtons from './AcceptedActionButtons';
// import {
//   updateViewCount,
//   usecontactViewIdProfile,
//   useFetchUserSubscriptionStatus,
// } from '../../../request/razorpayApi';
// import {useFocusEffect} from '@react-navigation/native';
// import CustomButton from '../../../components/CustomButton';
// import DotIcon from 'react-native-vector-icons/Octicons';
// import BlockedActionButtons from './BlockedActionButtons';

// interface UserItem {
//   userId: string;
//   username?: string;
//   profilePhoto?: string;
//   age?: number;
//   height?: string;
//   maritalStatus?: string;
//   incomeRange?: string;
//   paidUser?: string;
// }

// interface RouteParams {
//   bottombutton?: boolean;
//   Candidatedetails?: UserItem;
//   photoUserIdMatched?: boolean;
//   PaidUserIdMatched?: boolean;
//   RequestedCheck?: string;
//   photoUserIdMatchedmessage?: string;
//   navigateFrom?: string;
//   searchCriteria?: any;
//   Criteriadata?: any;
//   userInformation?: {userId: string};
// }

// const CandidatedetailsScreen: React.FC<{route: any}> = ({route}) => {
//   const {
//     Candidatedetails,
//     photoUserIdMatched,
//     PaidUserIdMatched,
//     photoUserIdMatchedmessage,
//     navigateFrom,
//     searchCriteria,
//     Criteriadata,
//   } = route.params || ({} as RouteParams);

//   useEffect(() => {
//     console.log('Candidatedetails:::::::::', Candidatedetails);
//   }, [Candidatedetails]);

//   const {data: subscriptionData} = useFetchUserSubscriptionStatus();
//   const {getUserImagesRequest} = fetchUserImagesById();

//   const {data: photoHoroLisdata} = useApiphotoHoroList();

//   const requesthoroscopelist = photoHoroLisdata
//     ?.filter((item: any) => item.content === 'horoscope')
//     .map((item: any) => item.userId);

//   const requestphotolist = photoHoroLisdata
//     ?.filter((item: any) => item.content === 'photo')
//     .map((item: any) => item.userId);

//   const [getByImages, setgetByImages] = useState<any>();

//   useEffect(() => {
//     getUserImagesRequest.mutate(
//       {userId: Candidatedetails?.userId},
//       {
//         onSuccess: data => {
//           if (data.length > 0) {
//             setgetByImages(data);
//           } else {
//             setgetByImages([data]);
//           }
//         },
//       },
//     );
//   }, [Candidatedetails]);

//   const {cancelRequestMutation} = useCancelRequest();
//   const queryClient = useQueryClient();
//   const {data: activityDrawerList} = useActivityDrawer();
//   const {visitProfileMutation} = useVisitViewProfile();
//   const {declineInterestRequestMutation} = useDeclineInterestRequest();
//   const {AcceptCancelRequestMutation} = useAcceptCancel();

//   let fixedshortlistedArray = activityDrawerList?.shortlisted_mem
//     .split(',')
//     .filter((item: string) => item !== ''); // Split the single string element into an array of strings

//   const shortlistedCheck = fixedshortlistedArray.includes(
//     Candidatedetails?.userId,
//   );
//   let fixedsend_memArray = activityDrawerList?.send_mem
//     .split(',')
//     .filter((item: string) => item !== ''); // Split the single string element into an array of strings

//   const send_memCheck = fixedsend_memArray.includes(Candidatedetails.userId);

//   let fixedblockedArray = activityDrawerList?.blocked_mem
//     .split(',')
//     .filter((item: string) => item !== ''); // Split the single string element into an array of strings

//   const blockedCheck = fixedblockedArray.includes(Candidatedetails.userId);

//   const isUserAccepted = activityDrawerList?.accepted_mem?.includes(
//     Candidatedetails?.userId,
//   );

//   const {sendInterestMutation} = sendInterest();
//   const {shortlistMutation} = useShortlist();
//   const {declineMutation} = useDecline();
//   const {useunShortlistMutation} = useUnShortlist();
//   const {unBlockedRequestMutation} = useunBlockedRequest();

//   useEffect(() => {
//     visitProfileMutation.mutate(
//       {visitedProfileId: Candidatedetails.userId},
//       {},
//     );
//   }, []);

//   const renderItem1 = (item: {
//     item: any;
//     data: any;
//     index: any;
//     uri: any;
//     id: any;
//   }) => {
//     const base64ProfileImage = item?.item?.profilePhoto;

//     return (
//       <>
//         {item?.item.profilePhoto ? (
//           <TouchableOpacity
//             style={{flex: 1}}
//             onPress={() => {
//               if (
//                 photoUserIdMatchedmessage == 'Only to Interest Sent/Accepted'
//               ) {
//                 getUserImagesRequest.mutate(
//                   {userId: item.item?.id},
//                   {
//                     onSuccess: data => {
//                       if (data.length > 0) {
//                         const data1 = data?.map(
//                           (val: {profilePhoto: any}) => val.profilePhoto,
//                         );
//                         const formattedData = data1?.map((url: string) => ({
//                           url: url,
//                           width: wp('100'),
//                           height: hp('50'),
//                         }));
//                         setListViewProfile(formattedData);
//                         setImageModalVisible(true);
//                       }
//                     },
//                   },
//                 );
//               }

//               if (photoUserIdMatched == PaidUserIdMatched) {
//                 if (!subscriptionData) {
//                   Alert.alert(
//                     'Upgrade Required',
//                     'Please upgrade your subscription to view this photo.',
//                     [
//                       {
//                         text: 'Cancel',
//                         style: 'cancel',
//                       },
//                       {
//                         text: 'Upgrade Now',
//                         onPress: () => navigation.navigate('SubscribeScreen'),
//                       },
//                     ],
//                   );
//                   return;
//                 }
//                 getUserImagesRequest.mutate(
//                   {userId: item.item?.userId},
//                   {
//                     onSuccess: data => {
//                       if (data.length > 0) {
//                         const data1 = data?.map(
//                           (val: {data: any}) => val.profilePhoto,
//                         );
//                         const formattedData = data1?.map((url: string) => ({
//                           url: url,
//                           width: wp('100'),
//                           height: hp('50'),
//                         }));
//                         setSelectedProfile(formattedData);
//                         setImageModalVisible(true);
//                       }
//                     },
//                   },
//                 );
//               }
//             }}>
//             <ImageBackground
//               blurRadius={
//                 Candidatedetails.profilePhoto == null ||
//                 photoUserIdMatched ||
//                 PaidUserIdMatched
//                   ? 10
//                   : 0
//               }
//               source={{
//                 uri: item?.item
//                   ? base64ProfileImage
//                   : userInformation.gender == 'Male'
//                   ? WOMANProfile_URL
//                   : MANProfile_URL,
//               }}
//               style={{
//                 height: hp('50%'),
//                 width: wp('100%'),
//               }}
//               resizeMode="cover">
//               {photoUserIdMatched || PaidUserIdMatched ? (
//                 <View
//                   style={{
//                     justifyContent: 'center',
//                     alignItems: 'center',
//                     flex: 1,
//                   }}>
//                   <MyIcon
//                     name={'eye-off-outline'}
//                     size={wp('8')}
//                     color={'#fff'}
//                   />
//                   <BaseText
//                     text={photoUserIdMatchedmessage}
//                     style={{fontSize: wp('5'), top: hp('1')}}
//                   />
//                 </View>
//               ) : null}
//             </ImageBackground>
//           </TouchableOpacity>
//         ) : (
//           <ImageBackground
//             resizeMode="cover"
//             source={{
//               uri:
//                 userInformation.gender == 'Male'
//                   ? WOMANProfile_URL
//                   : MANProfile_URL,
//             }}
//             style={{
//               height: hp('40%'),
//               width: wp('100%'),
//             }}>
//             <View
//               style={{
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 flex: 1,
//               }}>
//               <TouchableOpacity
//                 disabled={requestphotolist.includes(Candidatedetails.userId)}
//                 activeOpacity={0.8}
//                 onPress={() => {
//                   requestphotoMutation.mutate(
//                     {
//                       notificationId: Candidatedetails.userId,
//                       userId: userInformation.userId,
//                       content: 'photo',
//                     },
//                     {
//                       onSuccess: data => {
//                         if (data) {
//                           queryClient.invalidateQueries({
//                             queryKey: ['photoHoroList'],
//                           });
//                         }
//                       },
//                     },
//                   );
//                 }}>
//                 <Text
//                   style={{
//                     fontSize: wp('5'),
//                     borderWidth: 1.5,
//                     borderColor: '#000',
//                     paddingVertical: hp('1'),
//                     paddingHorizontal: wp('2'),
//                     borderRadius: wp('2'),
//                     color: '#000',
//                   }}>
//                   {requestphotolist.includes(Candidatedetails.userId)
//                     ? 'Requested photo'
//                     : 'Request photo'}
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </ImageBackground>
//         )}
//       </>
//     );
//   };

//   const {data: userInformation} = useUserDataFetch();
//   const {requestphotoMutation} = userequestphoto();

//   const dotformattedTime =
//     Candidatedetails?.dot == null || userInformation?.dot == null
//       ? ''
//       : moment()
//           .hours(userInformation?.dot[0] || 0)
//           .minutes(userInformation?.dot[1] || 0)
//           .format('hh:mm');

//   const {width, height} = Dimensions.get('screen');

//   const FirstRoute = () => (
//     <LinearGradient
//       colors={['#E08C3F', '#D82F8A']}
//       start={{x: 0, y: 0}}
//       end={{x: 1, y: 1}}
//       style={[styles.gradient]}>
//       <View style={{marginBottom: hp('10'), height: height * 0.55}}>
//         <View style={styles.personInfoContainer}>
//           <View
//             style={{
//               flexDirection: 'row',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//             }}>
//             <BaseText
//               text={'UserId'}
//               style={{
//                 fontWeight: 'bold',
//               }}
//             />

//             <View style={{flexDirection: 'row', left: wp('4')}}>
//               <BaseText
//                 text={Candidatedetails?.userId}
//                 style={{
//                   marginRight: wp('2'),
//                 }}
//               />
//               <TouchableOpacity
//                 style={{bottom: hp('0')}}
//                 onPress={() => {
//                   Clipboard.setString(`${Candidatedetails?.userId}`);
//                   ToastAndroid.showWithGravityAndOffset(
//                     'Copied to Clipboard!',
//                     ToastAndroid.LONG,
//                     ToastAndroid.BOTTOM,
//                     25,
//                     50,
//                   );
//                 }}>
//                 <MyIcon name="copy-outline" size={20} />
//               </TouchableOpacity>
//             </View>

//             <Text></Text>
//           </View>
//           <PersonInfoRow1
//             label="User Name"
//             value={Candidatedetails?.username}
//           />
//           <PersonInfoRow1
//             label="Birthday"
//             value={`${moment(Candidatedetails?.dob).format('DD MMMM YYYY')}`}
//           />

//           <View style={{flexDirection: 'row'}}>
//             <BaseText
//               style={{
//                 fontWeight: 'bold',
//                 marginRight: wp('2'),
//                 flex: 1,
//                 color: '#fff',
//                 fontSize: responsiveFontSize(1.5),
//               }}
//               text={'Horoscope'}
//             />

//             <BaseText
//               style={{
//                 flex: 1,
//                 fontSize: responsiveFontSize(1.5),
//               }}>
//               {dotformattedTime == ''
//                 ? ''
//                 : `${dotformattedTime || ''}` +
//                   '  ' +
//                   `${Candidatedetails?.birthplace || ''}`}
//             </BaseText>
//           </View>
//           <PersonInfoRow1 label="Gender" value={Candidatedetails?.gender} />
//           <PersonInfoRow1
//             label="Profile Handle By"
//             value={Candidatedetails?.handledBy}
//           />
//           <PersonInfoRow1 label="Height" value={Candidatedetails?.height} />

//           <PersonInfoRow1
//             label="Age"
//             value={`${Candidatedetails?.age ?? ''} ${
//               Candidatedetails?.age ? 'years' : ''
//             }`}
//           />
//           <PersonInfoRow1 label="Religion" value={Candidatedetails?.religion} />
//           <PersonInfoRow1
//             label="Mother Tongue"
//             value={Candidatedetails?.motherTongue}
//           />
//           <PersonInfoRow1 label="Country" value={Candidatedetails?.country} />
//           <PersonInfoRow1 label="State" value={Candidatedetails?.state} />
//           <PersonInfoRow1 label="City" value={Candidatedetails?.city} />

//           {Candidatedetails?.dot == null ||
//           Candidatedetails?.dot == '' ||
//           Candidatedetails?.birthplace == null ||
//           Candidatedetails.birthplace == '' ? (
//             <TouchableOpacity
//               disabled={requesthoroscopelist.includes(Candidatedetails.userId)}
//               onPress={() => {
//                 requestphotoMutation.mutate(
//                   {
//                     notificationId: Candidatedetails.userId,
//                     userId: userInformation.userId,
//                     content: 'horoscope',
//                   },
//                   {
//                     onSuccess: (data: any) => {
//                       if (data) {
//                         queryClient.invalidateQueries({
//                           queryKey: ['photoHoroList'],
//                         });
//                       }
//                     },
//                   },
//                 );
//               }}
//               activeOpacity={0.8}>
//               <Text
//                 style={{
//                   fontSize: wp('3'),
//                   paddingRight: 3,
//                   borderWidth: 1,
//                   borderColor: '#fff',
//                   paddingVertical: hp('0.7'),
//                   paddingHorizontal: wp('2'),
//                   borderRadius: wp('2'),
//                   color: '#fff',
//                   marginVertical: hp('1'),
//                   width: '45%',
//                 }}>
//                 {requesthoroscopelist.includes(Candidatedetails.userId)
//                   ? 'Requested Horoscope'
//                   : 'Request Horoscope'}
//               </Text>
//             </TouchableOpacity>
//           ) : null}
//         </View>
//       </View>
//     </LinearGradient>
//   );

//   const SecondRoute = () => (
//     <LinearGradient
//       colors={['#E08C3F', '#D82F8A']}
//       start={{x: 0, y: 0}}
//       end={{x: 1, y: 1}}
//       style={styles.gradient}>
//       <View style={{marginBottom: hp('10'), height: height * 0.55}}>
//         <View style={styles.personInfoContainer}>
//           <PersonInfoRow1
//             label="Marital Status"
//             value={Candidatedetails?.maritalStatus}
//           />
//           <PersonInfoRow1
//             label="Manglik Status"
//             value={Candidatedetails?.manglikStatus}
//           />
//           <PersonInfoRow1
//             label="Family Based Out"
//             value={Candidatedetails?.familyBasedOut}
//           />
//           <PersonInfoRow1
//             label="Family Type"
//             value={Candidatedetails?.familyType}
//           />
//           <PersonInfoRow1
//             label="Family Size"
//             value={Candidatedetails?.familySize}
//           />
//           <PersonInfoRow1
//             label="Brothers"
//             value={Candidatedetails?.brothersCount}
//           />
//           <PersonInfoRow1
//             label="Sisters"
//             value={Candidatedetails?.sistersCount}
//           />
//           <PersonInfoRow1
//             label="Residential Status"
//             value={userInformation?.residentStatus}
//           />
//           <PersonInfoRow1 label="Caste" value={Candidatedetails?.casteGroup} />
//           <PersonInfoRow1 label="Subcaste" value={Candidatedetails?.subCaste} />
//           <PersonInfoRow1
//             label="Do you wants kids ?"
//             value={Candidatedetails?.kids}
//           />
//         </View>
//       </View>
//     </LinearGradient>
//   );

//   const ThreeRoute = () => (
//     <LinearGradient
//       colors={['#E08C3F', '#D82F8A']}
//       start={{x: 0, y: 0}}
//       end={{x: 1, y: 1}}
//       style={styles.gradient}>
//       <View style={{marginBottom: hp('10'), height: height * 0.55}}>
//         <View style={styles.personInfoContainer}>
//           <View style={styles.personInfoContainer}>
//             <PersonInfoRow1
//               label="Education"
//               value={Candidatedetails?.education}
//             />
//             <PersonInfoRow1 label="Degree" value={Candidatedetails?.degree} />
//             <PersonInfoRow1
//               label="Employed In"
//               value={Candidatedetails?.employedIn}
//             />
//             <PersonInfoRow1
//               label="Occupation"
//               value={Candidatedetails?.occupation}
//             />
//             <PersonInfoRow1
//               label="Salary"
//               value={Candidatedetails?.incomeRange}
//             />
//             <PersonInfoRow1
//               label="Preferred City"
//               value={Candidatedetails?.preferredCity}
//             />
//             <PersonInfoRow1
//               label="Possible Transfer Location"
//               value={Candidatedetails?.transferLocation}
//             />
//             <PersonInfoRow1
//               label="Interested Settling In Abroad"
//               value={Candidatedetails?.isInterestedInSettlingAbroad}
//             />
//           </View>
//         </View>
//       </View>
//     </LinearGradient>
//   );

//   const FourRoute = () => (
//     <LinearGradient
//       colors={['#E08C3F', '#D82F8A']}
//       start={{x: 0, y: 0}}
//       end={{x: 1, y: 1}}
//       style={styles.gradient}>
//       <View style={{marginBottom: hp('10'), height: height * 0.55}}>
//         <View style={styles.personInfoContainer}>
//           <PersonInfoRow1
//             label="Hobbies & Activities"
//             value={Candidatedetails?.hobbies}
//           />
//           <PersonInfoRow1 label="Smoke" value={Candidatedetails?.smoke} />
//           <PersonInfoRow1 label="Drink" value={Candidatedetails?.drink} />
//           <PersonInfoRow1 label="Diet" value={Candidatedetails?.diet} />
//           <PersonInfoRow1
//             label="Health Issues"
//             value={Candidatedetails?.healthIssues}
//           />
//           <PersonInfoRow1
//             label="Eye Sight Requirement"
//             value={Candidatedetails?.eyesightRequirement}
//           />
//           <PersonInfoRow1
//             label="Body Type"
//             value={Candidatedetails?.bodyType}
//           />
//           <PersonInfoRow1 label="Face Cut" value={Candidatedetails?.faceCut} />
//           <PersonInfoRow1
//             label="Dressing Sense"
//             value={Candidatedetails?.dressingSense}
//           />
//           <PersonInfoRow1
//             label="Expected Period of Marriage"
//             value={Candidatedetails?.periodofMarriage}
//           />
//         </View>
//       </View>
//     </LinearGradient>
//   );

//   const renderScene = SceneMap({
//     first: FirstRoute,
//     second: SecondRoute,
//     three: ThreeRoute,
//     four: FourRoute,
//   });

//   const layout = useWindowDimensions();

//   const [index, setIndex] = useState<number>(0);
//   const [routes] = useState<{key: string; title: string}[]>([
//     {key: 'first', title: 'About'},
//     {key: 'second', title: 'Family'},
//     {key: 'three', title: 'Career'},
//     {key: 'four', title: 'Lifestyle'},
//   ]);
//   const navigation = useCustomNavigation();

//   const [isImageModalVisible, setImageModalVisible] = useState(false);
//   const [selectedProfile, setSelectedProfile] = useState();

//   const toggleImageModal = () => {
//     setImageModalVisible(!isImageModalVisible);
//   };

//   const closeImageModal = () => {
//     toggleImageModal();
//   };

//   const Zommimages = selectedProfile;

//   const {data: oAuth20token} = userOAuth20tokenFetch();

//   // Contact View

//   const {data: subscriptionStatus} = useFetchUserSubscriptionStatus();
//   const {usecontactViewIdProfileMutation} = usecontactViewIdProfile();
//   const {updateViewCountMutation} = updateViewCount();

//   const [ContactmodalVisible, setContactmodalVisible] = useState(false);
//   const [ContactmodalVisible1, setContactmodalVisible1] = useState(false);
//   const [contactViewPhonenumber, setcontactViewPhonenumber] = useState<any>();
//   const [currentUserData, setCurrentUserData] = useState<any>(null);

//   const [isModalVisible, setModalVisible] = useState(false);
//   const [ListViewProfile, setListViewProfile] = useState();
//   const toggleModal = () => {
//     setModalVisible(!isModalVisible);
//   };

//   const handleCancel = () => {
//     toggleModal();
//   };

//   const [viewContacts, setViewContacts] = useState(false);

//   // view profile api implementation
//   useEffect(() => {
//     if (viewContacts || contactViewPhonenumber?.phoneNumber) {
//       usecontactViewIdProfileMutation.mutate(
//         {
//           userId: userInformation?.userId,
//           contactViewId: currentUserData?.userId,
//         },
//         {
//           onSuccess: (data: any) => {
//             const data1 = JSON.parse(data);
//             if (data1) {
//               setContactmodalVisible(false);
//               setcontactViewPhonenumber(data1);
//             }
//           },
//         },
//       );
//     }
//   }, [viewContacts, contactViewPhonenumber?.phoneNumber]);

//   // contactViewPhonenumber?.message

//   // Split the message at '#' while keeping '#' with the split parts
//   const parts = contactViewPhonenumber?.message
//     ?.split(/(?=#)/)
//     ?.map((part: string) => part.replace(/^#/, '').trim()); // Remove leading '#' only

//   const handleContactPress = (item: any) => {
//     if (subscriptionStatus) {
//       setCurrentUserData(item);
//       updateViewCountMutation.mutate(
//         {
//           userId: userInformation?.userId,
//           contactViewId: item?.userId,
//         },
//         {
//           onSuccess: (data: any) => {
//             const data1 = JSON.parse(data);

//             console.log('Profile Viewed!', data);
//             setContactmodalVisible1(true);
//             setContactmodalVisible(false);
//             setcontactViewPhonenumber(data1);
//           },
//         },
//       );
//     } else {
//       setContactmodalVisible(true);
//     }
//   };

//   // Contact View End

//   // useFocusEffect(
//   //   useCallback(() => {
//   //     console.log('navigateFrom2====>', navigateFrom);

//   //     const handleBackPress = () => {
//   //       navigateFrom
//   //         ? navigation.navigate(navigateFrom, {navigateFrom: null})
//   //         : navigation.navigate('Home', {
//   //             screen: 'HomeScreen',
//   //             params: {
//   //               searchCriteria,
//   //               Criteriadata,
//   //             },
//   //           });
//   //       return true;
//   //     };

//   //     BackHandler.addEventListener('hardwareBackPress', handleBackPress);

//   //     return () => {
//   //       BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
//   //     };
//   //   }, [navigation]),
//   // );

//   useFocusEffect(
//     useCallback(() => {
//       console.log('navigateFrom2====>', navigateFrom);

//       const handleBackPress = () => {
//         if (
//           navigateFrom === 'BlocklistScreen' ||
//           navigateFrom === 'ShortlistScreen' ||
//           navigateFrom === 'ReceivedScreen'  ||
//           navigateFrom === 'AddDeclineScreen' 

//         ) {
//           navigation.goBack();
//         } else {
//           navigation.navigate('Home', {
//             screen: 'HomeScreen',
//             params: {
//               searchCriteria,
//               Criteriadata,
//               navigateFrom,
//             },
//           });
//         }
//         return true;
//       };

//       BackHandler.addEventListener('hardwareBackPress', handleBackPress);

//       return () => {
//         BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
//       };
//     }, [navigation, navigateFrom, searchCriteria, Criteriadata]),
//   );

//   return (
//     <BackgroundComponent
//       headerShow={false}
//       GoBacktitle=""
//       contentStyles={styles.customContent}>
//       <CustomModal
//         cancelokCheck={true}
//         modalContainer={{paddingTop: 0, margin: 0}}
//         modalStyle={{
//           padding: 0,
//           height: hp('100%'),
//           width: wp('100%'),
//         }}
//         isVisible={isImageModalVisible}
//         onCancelPress={closeImageModal}
//         onBackButtonPress={() => {
//           setImageModalVisible(false);
//         }}>
//         <View style={{flex: 1}}>
//           <ImageViewer imageUrls={Zommimages} />
//         </View>
//       </CustomModal>

//       {/* <BottomModal
//         visible={ContactmodalVisible}
//         onClose={() => setContactmodalVisible(false)}>
//         <View style={{height: hp('30')}}>
//           <View style={{alignItems: 'flex-end'}}>
//             <TouchableOpacity
//               activeOpacity={0.8}
//               onPress={() => {
//                 setContactmodalVisible(false);
//               }}>
//               <MyIcon name="close-circle" size={30} color="#000" />
//             </TouchableOpacity>
//           </View>

//           <>
//             <TouchableOpacity
//               activeOpacity={0.8}
//               onPress={() => {
//                 setContactmodalVisible(false);
//                 navigation.navigate('Subscribe', {
//                   screen: 'SubscribeScreen',
//                 });
//               }}>
//               <Text style={styles.viewText}>Upgrade</Text>
//             </TouchableOpacity>
//           </>
//         </View>
//       </BottomModal>

//       <BottomModal
//         visible={ContactmodalVisible1}
//         onClose={() => setContactmodalVisible1(false)}>
//         <View>
//           <View style={{alignItems: 'flex-end'}}>
//             <TouchableOpacity
//               activeOpacity={0.8}
//               onPress={() => {
//                 setContactmodalVisible1(false);
//                 setViewContacts(false);
//               }}>
//               <MyIcon name="close-circle" size={30} color="#000" />
//             </TouchableOpacity>
//           </View>
//           <View style={{flexDirection: 'row'}}>
//             <Image
//               source={{
//                 uri:
//                   currentUserData?.profilePhoto == '' ||
//                   currentUserData?.profilePhoto == null
//                     ? Profile_URL
//                     : `${currentUserData?.profilePhoto}`,
//               }}
//               style={{
//                 overflow: 'hidden',
//               }}
//               height={hp('12')}
//               width={wp('25')}
//               resizeMode="cover"
//               borderRadius={wp('20')}
//             />
//             <View style={styles.infoContainer}>
//               <Text style={styles.userNameStyle}>
//                 {currentUserData?.username} {'\n'}
//                 {''}
//                 {'\n'}
//                 <Text style={styles.details}>
//                   {currentUserData?.age} years, {currentUserData?.height}
//                 </Text>
//                 {'\n'}
//                 <Text style={styles.details}>
//                   {currentUserData?.maritalStatus}
//                 </Text>
//                 {'\n'}
//                 <Text numberOfLines={1} style={styles.details}>
//                   {currentUserData?.incomeRange}
//                 </Text>
//               </Text>
//             </View>
//           </View>
//           {!contactViewPhonenumber?.phoneNumber && !viewContacts
//             ? contactViewPhonenumber?.message && (
//                 <View style={{marginVertical: hp(1)}}>
//                   <View style={{flexDirection: 'row'}}>
//                     <View style={{width: '90%'}}>
//                       {parts?.[0] && (
//                         <View style={{flexDirection: 'row', marginLeft: 5}}>
//                           {parts?.[0] == 'Phone number Hidden By User.' ? (
//                             <MyIcon name="call" size={18} color="gray" />
//                           ) : (
//                             <DotIcon
//                               name={'dot-fill'}
//                               size={18}
//                               color={'gray'}
//                             />
//                           )}
//                           <Text
//                             style={[
//                               styles.phoneNumber,
//                               {
//                                 marginLeft: wp('3%'),
//                                 marginBottom: 5,
//                                 color:
//                                   parts?.[0] == 'Phone number Hidden By User.'
//                                     ? '#000'
//                                     : 'gray',
//                               },
//                             ]}>
//                             {parts?.[0]}
//                           </Text>
//                         </View>
//                       )}
//                       {parts?.[1] && (
//                         <View style={{flexDirection: 'row', marginLeft: 5}}>
//                           <DotIcon name={'dot-fill'} size={18} color={'gray'} />
//                           <Text
//                             style={[
//                               styles.phoneNumber,
//                               {
//                                 marginLeft: wp('3%'),
//                                 marginBottom: 5,
//                                 color: 'gray',
//                               },
//                             ]}>
//                             {parts?.[1]}
//                           </Text>
//                         </View>
//                       )}
//                       {parts?.[2] && (
//                         <View style={{flexDirection: 'row', marginLeft: 5}}>
//                           <DotIcon name={'dot-fill'} size={18} color={'gray'} />
//                           <Text
//                             style={[
//                               styles.phoneNumber,
//                               {
//                                 marginLeft: wp('3%'),
//                                 marginBottom: 5,
//                                 color: 'gray',
//                               },
//                             ]}>
//                             {parts?.[2]}
//                           </Text>
//                         </View>
//                       )}
//                       {parts?.[3] && (
//                         <View style={{flexDirection: 'row', marginLeft: 5}}>
//                           <DotIcon name={'dot-fill'} size={18} color={'gray'} />
//                           <Text
//                             style={[
//                               styles.phoneNumber,
//                               {
//                                 marginLeft: wp('3%'),
//                                 marginBottom: 5,
//                                 color: 'gray',
//                               },
//                             ]}>
//                             {parts?.[3]}
//                           </Text>
//                         </View>
//                       )}
//                       {parts?.[4] && (
//                         <View style={{flexDirection: 'row', marginLeft: 5}}>
//                           <DotIcon name={'dot-fill'} size={18} color={'gray'} />
//                           <Text
//                             style={[
//                               styles.phoneNumber,
//                               {
//                                 marginLeft: wp('3%'),
//                                 marginBottom: 5,
//                                 color: 'gray',
//                               },
//                             ]}>
//                             {parts?.[4]}
//                           </Text>
//                         </View>
//                       )}
//                     </View>
//                   </View>
//                 </View>
//               )
//             : null}
//           {!contactViewPhonenumber?.phoneNumber ? (
//             !viewContacts && (
//               <View style={{alignItems: 'center'}}>
//                 <CustomButton
//                   gradient={{
//                     height: hp('4%'),
//                     borderRadius: 4,
//                     marginTop: hp('0%'),
//                     marginRight: wp('3'),
//                     width: wp('30%'),
//                   }}
//                   disabled={false}
//                   colors={['#E08C3F', '#D82F8A']}
//                   title={'View'}
//                   onPress={() => setViewContacts(true)}
//                   buttonTextStyle={{color: '#fff', fontSize: hp('1.6%')}}
//                 />
//               </View>
//             )
//           ) : (
//             <>
//               <View style={[styles.phoneContainer, {flexDirection: 'column'}]}>
//                 {contactViewPhonenumber?.phoneNumber ? (
//                   <View style={[styles.phoneContainer, {alignItems: 'center'}]}>
//                     <MyIcon name="call" size={30} color="#000" />
//                     <Text style={styles.phoneNumber}>
//                       {contactViewPhonenumber?.phoneNumber !==
//                         'Phone number is hidden' && 'Phone no. \n'}
//                       {contactViewPhonenumber?.phoneNumber}
//                     </Text>
//                   </View>
//                 ) : (
//                   <View style={[styles.phoneContainer, {alignItems: 'center'}]}>
//                     <MyIcon name="call" size={30} color="#000" />
//                     <Text style={[styles.phoneNumber, {marginLeft: wp('3%')}]}>
//                       Phone number is hidden by user.
//                     </Text>
//                   </View>
//                 )}
//                 {contactViewPhonenumber?.phoneNumber ? (
//                   <>
//                     <View style={styles.phoneContainer}>
//                       <MyIcon name="mail" size={30} color="#000" />
//                       <Text style={styles.phoneNumber}>
//                         Email {'\n'}
//                         {contactViewPhonenumber?.email || '...'}
//                       </Text>
//                     </View>
//                     <View style={styles.phoneContainer}>
//                       <MyIcon name="logo-instagram" size={30} color="#000" />
//                       <Text style={styles.phoneNumber}>
//                         Instagram id. {'\n'}
//                         {contactViewPhonenumber?.instagramId || '...'}
//                       </Text>
//                     </View>
//                   </>
//                 ) : null}
//               </View>
//             </>
//           )}
//           {usecontactViewIdProfileMutation.isPaused && viewContacts ? (
//             <>
//               {contactViewPhonenumber?.phoneNumber == undefined ? (
//                 <>
//                   <View style={styles.phoneContainer}>
//                     <MyIcon name="mail" size={30} color="#000" />
//                     <Text style={styles.phoneNumber}>
//                       Email {'\n'}
//                       {contactViewPhonenumber?.email || '...'}
//                     </Text>
//                   </View>
//                   <View style={styles.phoneContainer}>
//                     <MyIcon name="logo-instagram" size={30} color="#000" />
//                     <Text style={styles.phoneNumber}>
//                       Instagram id1. {'\n'}
//                       {contactViewPhonenumber?.instagramId || '...'}
//                     </Text>
//                   </View>
//                 </>
//               ) : null}
//             </>
//           ) : null}
//         </View>
//       </BottomModal> */}

//       <BottomModal
//         visible={ContactmodalVisible}
//         onClose={() => setContactmodalVisible(false)}>
//         <View style={{height: hp('30')}}>
//           <View style={{alignItems: 'flex-end'}}>
//             <TouchableOpacity
//               activeOpacity={0.8}
//               onPress={() => {
//                 setContactmodalVisible(false);
//               }}>
//               <MyIcon name="close-circle" size={30} color="#000" />
//             </TouchableOpacity>
//           </View>

//           <>
//             <TouchableOpacity
//               activeOpacity={0.8}
//               onPress={() => {
//                 setContactmodalVisible(false);
//                 navigation.navigate('Subscribe', {
//                   screen: 'SubscribeScreen',
//                 });
//               }}>
//               <Text style={styles.viewText}>Upgrade</Text>
//             </TouchableOpacity>
//           </>
//         </View>
//       </BottomModal>

//       <BottomModal
//         visible={ContactmodalVisible1}
//         onClose={() => setContactmodalVisible1(false)}>
//         <View>
//           <View style={{alignItems: 'flex-end'}}>
//             <TouchableOpacity
//               activeOpacity={0.8}
//               onPress={() => {
//                 setContactmodalVisible1(false);
//                 setViewContacts(false);
//               }}>
//               <MyIcon name="close-circle" size={30} color="#000" />
//             </TouchableOpacity>
//           </View>
//           <View style={{flexDirection: 'row'}}>
//             <Image
//               source={{
//                 uri:
//                   currentUserData?.profilePhoto == '' ||
//                   currentUserData?.profilePhoto == null
//                     ? Profile_URL
//                     : `${currentUserData?.profilePhoto}`,
//               }}
//               style={{
//                 overflow: 'hidden',
//               }}
//               height={hp('12')}
//               width={wp('25')}
//               resizeMode="cover"
//               borderRadius={wp('20')}
//             />
//             <View style={styles.infoContainer}>
//               <Text style={styles.userNameStyle}>
//                 {currentUserData?.username} {'\n'}
//                 {''}
//                 {'\n'}
//                 <Text style={styles.details}>
//                   {currentUserData?.age} years, {currentUserData?.height}
//                 </Text>
//                 {'\n'}
//                 <Text style={styles.details}>
//                   {currentUserData?.maritalStatus}
//                 </Text>
//                 {'\n'}
//                 <Text numberOfLines={1} style={styles.details}>
//                   {currentUserData?.incomeRange}
//                 </Text>
//               </Text>
//             </View>
//           </View>
//           {!contactViewPhonenumber?.phoneNumber && !viewContacts
//             ? contactViewPhonenumber?.message && (
//                 <View style={{marginVertical: hp(1)}}>
//                   <View style={{flexDirection: 'row'}}>
//                     <View style={{width: '90%'}}>
//                       {parts?.[0] && (
//                         <View style={{flexDirection: 'row', marginLeft: 5}}>
//                           {parts?.[0] == 'Phone number Hidden By User.' ? (
//                             <MyIcon name="call" size={18} color="gray" />
//                           ) : (
//                             <DotIcon
//                               name={'dot-fill'}
//                               size={18}
//                               color={'gray'}
//                             />
//                           )}
//                           <Text
//                             style={[
//                               styles.phoneNumber,
//                               {
//                                 marginLeft: wp('3%'),
//                                 marginBottom: 5,
//                                 color:
//                                   parts?.[0] == 'Phone number Hidden By User.'
//                                     ? '#000'
//                                     : 'gray',
//                               },
//                             ]}>
//                             {parts?.[0]}
//                           </Text>
//                         </View>
//                       )}
//                       {parts?.[1] && (
//                         <View style={{flexDirection: 'row', marginLeft: 5}}>
//                           <DotIcon name={'dot-fill'} size={18} color={'gray'} />
//                           <Text
//                             style={[
//                               styles.phoneNumber,
//                               {
//                                 marginLeft: wp('3%'),
//                                 marginBottom: 5,
//                                 color: 'gray',
//                               },
//                             ]}>
//                             {parts?.[1]}
//                           </Text>
//                         </View>
//                       )}
//                       {parts?.[2] && (
//                         <View style={{flexDirection: 'row', marginLeft: 5}}>
//                           <DotIcon name={'dot-fill'} size={18} color={'gray'} />
//                           <Text
//                             style={[
//                               styles.phoneNumber,
//                               {
//                                 marginLeft: wp('3%'),
//                                 marginBottom: 5,
//                                 color: 'gray',
//                               },
//                             ]}>
//                             {parts?.[2]}
//                           </Text>
//                         </View>
//                       )}
//                       {parts?.[3] && (
//                         <View style={{flexDirection: 'row', marginLeft: 5}}>
//                           <DotIcon name={'dot-fill'} size={18} color={'gray'} />
//                           <Text
//                             style={[
//                               styles.phoneNumber,
//                               {
//                                 marginLeft: wp('3%'),
//                                 marginBottom: 5,
//                                 color: 'gray',
//                               },
//                             ]}>
//                             {parts?.[3]}
//                           </Text>
//                         </View>
//                       )}
//                       {parts?.[4] && (
//                         <View style={{flexDirection: 'row', marginLeft: 5}}>
//                           <DotIcon name={'dot-fill'} size={18} color={'gray'} />
//                           <Text
//                             style={[
//                               styles.phoneNumber,
//                               {
//                                 marginLeft: wp('3%'),
//                                 marginBottom: 5,
//                                 color: 'gray',
//                               },
//                             ]}>
//                             {parts?.[4]}
//                           </Text>
//                         </View>
//                       )}
//                     </View>
//                   </View>
//                 </View>
//               )
//             : null}
//           {!contactViewPhonenumber?.phoneNumber ? (
//             !viewContacts && (
//               <View style={{alignItems: 'center'}}>
//                 <CustomButton
//                   gradient={{
//                     height: hp('4%'),
//                     borderRadius: 4,
//                     marginTop: hp('0%'),
//                     marginRight: wp('3'),
//                     width: wp('30%'),
//                   }}
//                   disabled={false}
//                   colors={['#E08C3F', '#D82F8A']}
//                   title={'View'}
//                   onPress={() => setViewContacts(true)}
//                   buttonTextStyle={{color: '#fff', fontSize: hp('1.6%')}}
//                 />
//               </View>
//             )
//           ) : (
//             <>
//               <View style={[styles.phoneContainer, {flexDirection: 'column'}]}>
//                 {contactViewPhonenumber?.phoneNumber ? (
//                   <View style={[styles.phoneContainer, {alignItems: 'center'}]}>
//                     <MyIcon name="call" size={30} color="#000" />
//                     <Text style={styles.phoneNumber}>
//                       {contactViewPhonenumber?.phoneNumber !==
//                         'Phone number is hidden' && 'Phone no. \n'}
//                       {contactViewPhonenumber?.phoneNumber}
//                     </Text>
//                   </View>
//                 ) : (
//                   <View style={[styles.phoneContainer, {alignItems: 'center'}]}>
//                     <MyIcon name="call" size={30} color="#000" />
//                     <Text style={[styles.phoneNumber, {marginLeft: wp('3%')}]}>
//                       Phone number is hidden by user.
//                     </Text>
//                   </View>
//                 )}
//                 {contactViewPhonenumber?.phoneNumber ==
//                 'Phone number is hidden' ? (
//                   <>
//                     <View style={styles.phoneContainer}>
//                       <MyIcon name="mail" size={30} color="#000" />
//                       <Text style={styles.phoneNumber}>
//                         Email {'\n'}
//                         {contactViewPhonenumber?.email || '...'}
//                       </Text>
//                     </View>
//                     <View style={styles.phoneContainer}>
//                       <MyIcon name="logo-instagram" size={30} color="#000" />
//                       <Text style={styles.phoneNumber}>
//                         Instagram id. {'\n'}
//                         {contactViewPhonenumber?.instagramId || '...'}
//                       </Text>
//                     </View>
//                   </>
//                 ) : null}
//               </View>
//             </>
//           )}
//           {usecontactViewIdProfileMutation.isPaused && viewContacts ? (
//             <>
//               {contactViewPhonenumber?.phoneNumber == undefined ? (
//                 <>
//                   <View style={styles.phoneContainer}>
//                     <MyIcon name="mail" size={30} color="#000" />
//                     <Text style={styles.phoneNumber}>
//                       Email {'\n'}
//                       {contactViewPhonenumber?.email || '...'}
//                     </Text>
//                   </View>
//                   <View style={styles.phoneContainer}>
//                     <MyIcon name="logo-instagram" size={30} color="#000" />
//                     <Text style={styles.phoneNumber}>
//                       Instagram id. {'\n'}
//                       {contactViewPhonenumber?.instagramId || '...'}
//                     </Text>
//                   </View>
//                 </>
//               ) : null}
//             </>
//           ) : null}
//         </View>
//       </BottomModal>

//       {getByImages === undefined ||
//       getByImages === null ||
//       getUserImagesRequest.isPending ? (
//         <LoadingSpinner />
//       ) : (
//         <>
//           <View style={{flex: 1.2}}>
//             <FlatList
//               data={getByImages}
//               renderItem={renderItem1}
//               keyExtractor={(item, index) => index.toString()}
//               horizontal
//               initialScrollIndex={0}
//             />
//           </View>
//           <View style={{flex: 2}}>
//             <TabView
//               navigationState={{index, routes}}
//               renderScene={renderScene}
//               onIndexChange={setIndex}
//               initialLayout={{width: layout.width}}
//               renderTabBar={props => (
//                 <TabBar
//                   {...props}
//                   style={styles.tabBar}
//                   indicatorStyle={styles.indicator}
//                   labelStyle={styles.tabLabel}
//                   tabStyle={styles.tabStyle}
//                   renderLabel={({route, focused, color}) => (
//                     <Text
//                       numberOfLines={1}
//                       ellipsizeMode="tail"
//                       style={{color, ...styles.tabLabel}}>
//                       {route.title}
//                     </Text>
//                   )}
//                 />
//               )}
//             />
//           </View>

//           {blockedCheck && (
//             <BlockedActionButtons
//               item={Candidatedetails}
//               declineMutation={declineMutation}
//               unBlockedRequestMutation={declineInterestRequestMutation}
//               queryClient={queryClient}
//               userInformation={userInformation}
//               blockedCheck={blockedCheck}
//               unBlockeonPress={() => {
//                 unBlockedRequestMutation.mutate(
//                   {blocked_mem: Candidatedetails.userId},
//                   {
//                     onSuccess: data => {
//                       console.log(data, 'data');
//                       if (data) {
//                         queryClient.invalidateQueries({
//                           queryKey: ['Activity'],
//                         });
//                         queryClient.invalidateQueries({
//                           queryKey: ['blockList'],
//                         });
//                       }
//                     },
//                   },
//                 );
//               }}
//             />
//           )}

//           {isUserAccepted && (
//             <AcceptedActionButtons
//               item={Candidatedetails}
//               navigation={navigation}
//               declineMutation={declineMutation}
//               declineInterestRequestMutation={declineInterestRequestMutation}
//               AcceptCancelRequestMutation={AcceptCancelRequestMutation}
//               queryClient={queryClient}
//               userInformation={userInformation}
//               handleContactPress={() => handleContactPress(Candidatedetails)}
//             />
//           )}
//           {!isUserAccepted && !blockedCheck && (
//             <View style={{flex: 0.4, justifyContent: 'flex-end'}}>
//               <LinearGradient
//                 colors={['#E08C3F', '#D82F8A']}
//                 start={{x: 0, y: 0}}
//                 end={{x: 1, y: 1}}
//                 style={{
//                   height: hp('8.5%'),
//                   borderRadius: wp(1),
//                   marginTop: hp('1.5'),
//                 }}>
//                 <View style={styles.iconRow}>
//                   {send_memCheck ? (
//                     <TouchableOpacity
//                       onPress={() => {
//                         cancelRequestMutation.mutate(
//                           {send_mem: Candidatedetails.userId},
//                           {
//                             onSuccess: (data: any) => {
//                               if (data) {
//                                 queryClient.invalidateQueries({
//                                   queryKey: ['Activity'],
//                                 });
//                               }
//                             },
//                           },
//                         );
//                       }}>
//                       {cancelRequestMutation.isPending ? (
//                         <ActivityIndicator size="large" color="#fff" />
//                       ) : (
//                         <>
//                           <View style={{marginLeft: wp('8')}}>
//                             <MyIcon
//                               name="chatbox-ellipses-outline"
//                               size={20}
//                               color="#fff"
//                             />
//                           </View>
//                           <Text style={styles.textColor}>Cancel Interest</Text>
//                         </>
//                       )}
//                     </TouchableOpacity>
//                   ) : (
//                     <TouchableOpacity
//                       onPress={() => {
//                         sendInterestMutation.mutate(
//                           {send_mem: Candidatedetails.userId},
//                           {
//                             onSuccess: data => {
//                               if (data) {
//                                 queryClient.invalidateQueries({
//                                   queryKey: ['Activity'],
//                                 });
//                                 queryClient.invalidateQueries({
//                                   queryKey: ['shortList'],
//                                 });
//                                 sendFCMNotification(
//                                   userInformation?.userId,
//                                   Candidatedetails?.userId,
//                                   'Your request has been sent successfully!',
//                                   userInformation?.username,
//                                   '',
//                                   Candidatedetails?.fcmToken,
//                                 );
//                               }
//                             },
//                           },
//                         );
//                       }}>
//                       {sendInterestMutation.isPending ? (
//                         <ActivityIndicator size="large" color="#fff" />
//                       ) : (
//                         <>
//                           <View style={{marginLeft: wp('8')}}>
//                             <IconFontisto name="email" size={20} color="#fff" />
//                           </View>
//                           <Text style={styles.textColor}>Send interest</Text>
//                         </>
//                       )}
//                     </TouchableOpacity>
//                   )}

//                   {/* <View>
//                     {shortlistedCheck ? (
//                       <TouchableOpacity
//                         onPress={() => {
//                           useunShortlistMutation.mutate(
//                             {shortlisted_mem: Candidatedetails.userId},
//                             {
//                               onSuccess: (data: any) => {
//                                 if (data) {
//                                   queryClient.invalidateQueries({
//                                     queryKey: ['Activity'],
//                                   });
//                                   queryClient.invalidateQueries({
//                                     queryKey: ['shortList'],
//                                   });
//                                 }
//                               },
//                             },
//                           );
//                         }}>
//                         {useunShortlistMutation.isPending ? (
//                           <ActivityIndicator size="large" color="#fff" />
//                         ) : (
//                           <>
//                             <View style={{marginLeft: wp('6')}}>
//                               <Icon name="star" size={20} color="#fff" />
//                             </View>
//                             <Text style={styles.textColor}>Shortlisted</Text>
//                           </>
//                         )}
//                       </TouchableOpacity>
//                     ) : (
//                       <TouchableOpacity
//                         onPress={() => {
//                           shortlistMutation.mutate(
//                             {shortlisted_mem: Candidatedetails.userId},
//                             {
//                               onSuccess: data => {
//                                 if (data) {
//                                   queryClient.invalidateQueries({
//                                     queryKey: ['Activity'],
//                                   });
//                                   queryClient.invalidateQueries({
//                                     queryKey: ['shortList'],
//                                   });
//                                 }
//                               },
//                             },
//                           );
//                         }}>
//                         {shortlistMutation.isPending ? (
//                           <ActivityIndicator size="large" color="#fff" />
//                         ) : (
//                           <>
//                             <View style={{marginLeft: wp('5')}}>
//                               <Icon name="staro" size={20} color="#fff" />
//                             </View>
//                             <Text style={styles.textColor}>Shortlist</Text>
//                           </>
//                         )}
//                       </TouchableOpacity>
//                     )}
//                   </View>
//                   <TouchableOpacity
//                     activeOpacity={0.8}
//                     onPress={() => {
//                       navigation.navigate('Message', {
//                         screen: 'MessageScreen',
//                         params: {Chatuser: Candidatedetails},
//                       });
//                     }}>
//                     <View style={{marginLeft: wp('2')}}>
//                       <Icon name="message1" size={20} color="#fff" />
//                     </View>
//                     <Text style={styles.textColor}> Chat</Text>
//                   </TouchableOpacity> */}

//                   {route.params?.navigateFrom === 'ReceivedScreen' ? (
//                     // Case: FROM RecievedScreen — Hide shortlist, move chat left
//                     <TouchableOpacity
//                       activeOpacity={0.8}
//                       onPress={() => {
//                         navigation.navigate('Message', {
//                           screen: 'MessageScreen',
//                           params: {Chatuser: Candidatedetails},
//                         });
//                       }}>
//                       <View
//                         style={{marginLeft: wp('-5'), alignItems: 'center'}}>
//                         <Icon name="message1" size={20} color="#fff" />
//                         <Text style={styles.textColor}>Chat</Text>
//                       </View>
//                     </TouchableOpacity>
//                   ) : (
//                     <>
//                       {/* Shortlist Section (only if NOT from RecievedScreen) */}
//                       <View>
//                         {shortlistedCheck ? (
//                           <TouchableOpacity
//                             onPress={() => {
//                               useunShortlistMutation.mutate(
//                                 {shortlisted_mem: Candidatedetails.userId},
//                                 {
//                                   onSuccess: (data: any) => {
//                                     if (data) {
//                                       queryClient.invalidateQueries({
//                                         queryKey: ['Activity'],
//                                       });
//                                       queryClient.invalidateQueries({
//                                         queryKey: ['shortList'],
//                                       });
//                                     }
//                                   },
//                                 },
//                               );
//                             }}>
//                             {useunShortlistMutation.isPending ? (
//                               <ActivityIndicator size="large" color="#fff" />
//                             ) : (
//                               <>
//                                 <View style={{marginLeft: wp('6')}}>
//                                   <Icon name="star" size={20} color="#fff" />
//                                 </View>
//                                 <Text style={styles.textColor}>
//                                   Shortlisted
//                                 </Text>
//                               </>
//                             )}
//                           </TouchableOpacity>
//                         ) : (
//                           <TouchableOpacity
//                             onPress={() => {
//                               shortlistMutation.mutate(
//                                 {shortlisted_mem: Candidatedetails.userId},
//                                 {
//                                   onSuccess: data => {
//                                     if (data) {
//                                       queryClient.invalidateQueries({
//                                         queryKey: ['Activity'],
//                                       });
//                                       queryClient.invalidateQueries({
//                                         queryKey: ['shortList'],
//                                       });
//                                     }
//                                   },
//                                 },
//                               );
//                             }}>
//                             {shortlistMutation.isPending ? (
//                               <ActivityIndicator size="large" color="#fff" />
//                             ) : (
//                               <>
//                                 <View style={{marginLeft: wp('5')}}>
//                                   <Icon name="staro" size={20} color="#fff" />
//                                 </View>
//                                 <Text style={styles.textColor}>Shortlist</Text>
//                               </>
//                             )}
//                           </TouchableOpacity>
//                         )}
//                       </View>

//                       {/* Chat Button (in original position) */}
//                       <TouchableOpacity
//                         activeOpacity={0.8}
//                         onPress={() => {
//                           navigation.navigate('Message', {
//                             screen: 'MessageScreen',
//                             params: {Chatuser: Candidatedetails},
//                           });
//                         }}>
//                         <View style={{marginLeft: wp('5')}}>
//                           <Icon name="message1" size={20} color="#fff" />
//                         </View>
//                         <Text style={styles.chatTextColor}> Chat</Text>
//                       </TouchableOpacity>
//                     </>
//                   )}

//                   {/* <View>
//                     {blockedCheck ? (
//                       <TouchableOpacity
//                         onPress={() => {
//                           unBlockedRequestMutation.mutate(
//                             {blocked_mem: Candidatedetails.userId},
//                             {
//                               onSuccess: data => {
//                                 if (data) {
//                                   queryClient.invalidateQueries({
//                                     queryKey: ['Activity'],
//                                   });
//                                   queryClient.invalidateQueries({
//                                     queryKey: ['blockList'],
//                                   });
//                                 }
//                               },
//                             },
//                           );
//                         }}>
//                         {unBlockedRequestMutation.isPending ? (
//                           <ActivityIndicator size="large" color="#fff" />
//                         ) : (
//                           <>
//                             <View style={{marginLeft: wp('4')}}>
//                               <Iconblock name="block" size={20} color="#fff" />
//                             </View>
//                             <Text style={[styles.textColor]}>Unblock</Text>
//                           </>
//                         )}
//                       </TouchableOpacity>
//                     ) : (
//                       <TouchableOpacity
//                         onPress={() => {
//                           declineMutation.mutate(
//                             {blocked_mem: Candidatedetails.userId},
//                             {
//                               onSuccess: data => {
//                                 if (data) {
//                                   queryClient.invalidateQueries({
//                                     queryKey: ['Activity'],
//                                   });
//                                   queryClient.invalidateQueries({
//                                     queryKey: ['blockList'],
//                                   });
//                                 }
//                               },
//                             },
//                           );
//                         }}>
//                         {/* {declineMutation.isPending ? (
//                           <ActivityIndicator size="large" color="#fff" />
//                         ) : (
//                           <>
//                             <View style={{marginLeft: wp('3')}}>
//                               <Iconblock name="block" size={20} color="#fff" />
//                             </View>
//                             <Text style={[styles.textColor]}>Ignore</Text>
//                           </>
//                         )} */}

//                   {/* {navigateFrom !== 'ShortlistScreen' &&
//                           (declineMutation.isPending ? (
//                             <ActivityIndicator size="large" color="#fff" />
//                           ) : (
//                             <>
//                               <View style={{marginLeft: wp('3')}}>
//                                 <Iconblock
//                                   name="block"
//                                   size={20}
//                                   color="#fff"
//                                 />
//                               </View>
//                               <Text style={[styles.textColor]}>Ignore</Text>
//                             </>
//                           ))} */}
//                   {/* </TouchableOpacity>
//                     )}
//                   </View> */}

//                   <View>
//                     {/* ✅ CASE 1: RecievedScreen – show contact instead of ignore */}
//                     {navigateFrom === 'ReceivedScreen' ? (
//                       <TouchableOpacity>
//                         {usecontactViewIdProfileMutation.isPending ? (
//                           <ActivityIndicator size="large" color="#fff" />
//                         ) : (
//                           <TouchableOpacity
//                             onPress={() => {
//                               if (subscriptionStatus) {
//                                 setCurrentUserData(Candidatedetails); // or Candidatedetails if that's your data
//                                 updateViewCountMutation.mutate(
//                                   {
//                                     userId: userInformation?.userId,
//                                     contactViewId: Candidatedetails?.userId,
//                                   },
//                                   {
//                                     onSuccess: (data: any) => {
//                                       const data1 = JSON.parse(data);
//                                       console.log('Profile Viewed!', data);
//                                       setContactmodalVisible1(true);
//                                       setContactmodalVisible(false);
//                                       setcontactViewPhonenumber(data1);
//                                     },
//                                   },
//                                 );
//                               } else {
//                                 setContactmodalVisible(true);
//                               }
//                             }}>
//                             <View style={{marginLeft: wp('4')}}>
//                               <MyIcon name="call" size={20} color="#fff" />
//                             </View>
//                             <Text style={styles.textColor}>Contact</Text>
//                           </TouchableOpacity>
//                         )}
//                       </TouchableOpacity>
//                     ) : navigateFrom ===
//                       'ShortlistScreen' ? null : // ✅ CASE 3: All other screens – show ignore/unblock as usual // ❌ Skip if ShortlistScreen
//                     blockedCheck ? (
//                       <TouchableOpacity
//                         onPress={() => {
//                           unBlockedRequestMutation.mutate(
//                             {blocked_mem: Candidatedetails.userId},
//                             {
//                               onSuccess: data => {
//                                 if (data) {
//                                   queryClient.invalidateQueries({
//                                     queryKey: ['Activity'],
//                                   });
//                                   queryClient.invalidateQueries({
//                                     queryKey: ['blockList'],
//                                   });
//                                 }
//                               },
//                             },
//                           );
//                         }}>
//                         {unBlockedRequestMutation.isPending ? (
//                           <ActivityIndicator size="large" color="#fff" />
//                         ) : (
//                           <>
//                             <View style={{marginLeft: wp('4')}}>
//                               <Iconblock name="block" size={20} color="#fff" />
//                             </View>
//                             <Text style={[styles.textColor]}>Unblock</Text>
//                           </>
//                         )}
//                       </TouchableOpacity>
//                     ) : (
//                       <TouchableOpacity
//                         onPress={() => {
//                           declineMutation.mutate(
//                             {blocked_mem: Candidatedetails.userId},
//                             {
//                               onSuccess: data => {
//                                 if (data) {
//                                   queryClient.invalidateQueries({
//                                     queryKey: ['Activity'],
//                                   });
//                                   queryClient.invalidateQueries({
//                                     queryKey: ['blockList'],
//                                   });
//                                 }
//                               },
//                             },
//                           );
//                         }}>
//                         {declineMutation.isPending ? (
//                           <ActivityIndicator size="large" color="#fff" />
//                         ) : (
//                           <>
//                             <View style={{marginLeft: wp('3')}}>
//                               <Iconblock name="block" size={20} color="#fff" />
//                             </View>
//                             <Text style={[styles.textColor]}>Ignore</Text>
//                           </>
//                         )}
//                       </TouchableOpacity>
//                     )}
//                   </View>
//                 </View>
//               </LinearGradient>
//             </View>
//           )}
//         </>
//       )}
//     </BackgroundComponent>
//   );
// };

// const styles = StyleSheet.create({
//   customContent: {
//     flex: 1,
//   },
//   chatButton: {
//     // Default chat button styles
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   shortlistChatButton: {
//     // Additional styles for shortlist screen
//     // backgroundColor: '#yourPreferredColor', // Add if needed
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 4,
//   },
//   chatIcon: {
//     marginLeft: wp('2'),
//   },
//   shortlistChatIcon: {
//     marginRight: 4, // Adjust spacing between icon and text
//   },
//   personImage: {
//     height: hp('45%'),
//     marginBottom: hp('3'),
//     borderRadius: wp('5'),
//     borderTopLeftRadius: wp('5'),
//     overflow: 'hidden',
//     width: wp('90'),
//     marginHorizontal: wp('4'),
//   },
//   gradient: {
//     borderRadius: wp('1'),
//     paddingVertical: hp('0.6'),
//     paddingHorizontal: wp('4'),
//     width: wp('100%'),
//     marginTop: 0.8,
//   },
//   personInfoContainer: {
//     marginBottom: hp('2'),
//   },
//   iconRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginHorizontal: wp('5'),
//     marginTop: hp('1'),
//     marginBottom: hp('0.5'),
//   },
//   textColor: {
//     color: '#fff',
//     fontSize: wp('3.5'),
//     marginTop: hp('0.8'),
//   },
//   chatTextColor: {
//     color: '#fff',
//     fontSize: wp('3.5'),
//     marginTop: hp('0.8'),
//     marginLeft: wp('4'),
//   },
//   content: {
//     flexDirection: 'row',
//   },
//   deductText: {
//     color: '#000',
//     fontSize: wp('4%'),
//     textAlign: 'center',
//     marginTop: hp('3'),
//     marginBottom: hp('3'),
//   },
//   viewText: {
//     color: 'red',
//     fontSize: wp('5%'),
//     fontWeight: '700',
//     textDecorationLine: 'underline',
//     marginTop: hp('3%'),
//     textAlign: 'center',
//   },
//   infoContainer: {
//     marginBottom: hp('3%'),
//     marginLeft: wp('5'),
//   },
//   userNameStyle: {
//     color: '#000',
//     fontWeight: '500',
//   },
//   details: {
//     color: 'gray',
//   },
//   phoneContainer: {
//     flexDirection: 'row',
//     marginVertical: hp('1%'),
//   },
//   phoneNumber: {
//     marginLeft: wp('5%'),
//     color: '#000',
//     fontWeight: '500',
//   },
//   titleStyle: {
//     fontSize: hp('4%'),
//     fontWeight: '500',
//     color: '#000',
//     paddingBottom: hp('2%'),
//     borderBottomWidth: 2,
//     marginBottom: hp('3'),
//     borderBottomColor: '#808080',
//   },
//   tabContainer: {
//     borderRadius: 10,
//   },
//   tab: {
//     width: wp('28'),
//     height: hp('8'),
//     borderBottomWidth: 6,
//     borderRadius: 1,
//   },
//   selectedTab: {
//     width: wp('28'),
//     height: hp('8'),
//   },
//   tabText: {
//     fontSize: wp('4'),
//   },
//   tabBar: {
//     backgroundColor: '#e64272',
//   },
//   indicator: {
//     backgroundColor: '#ffeb3b',
//   },
//   tabLabel: {
//     fontSize: wp('4%'),
//     textTransform: 'none',
//   },
//   tabStyle: {
//     paddingHorizontal: wp('2%'),
//   },
//   tabContent: {
//     flexGrow: 1,
//   },
// });

// export default CandidatedetailsScreen;







































import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  useWindowDimensions,
  ToastAndroid,
  ImageBackground,
  Dimensions,
  BackHandler,
  Alert,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';
import MyIcon from '../../../components/MyIcon';
import {
  fetchUserImagesById,
  userGetImages,
} from '../../../request/ProfileUpload';
import {
  sendInterest,
  useAcceptCancel,
  useAcceptRequest,
  useActivityDrawer,
  useApiphotoHoroList,
  useCancelRequest,
  useDecline,
  useDeclineInterestRequest,
  useShortlist,
  useUnShortlist,
  useunBlockedRequest,
  useunDeclineRequest,
} from '../../../request/quickaction';
import Icon from 'react-native-vector-icons/AntDesign';
import IconFontisto from 'react-native-vector-icons/Fontisto';
import { useQueryClient } from '@tanstack/react-query';
import { useVisitViewProfile } from '../../../request/visitApi';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import moment from 'moment';
import { useUserDataFetch } from '../../../request/useRegister';
import { userequestphoto } from '../../../request/requestPhotoApi';
import {
  MANProfile_URL,
  Profile_URL,
  WOMANProfile_URL,
} from '../../../environment/apiConfig';
import Clipboard from '@react-native-clipboard/clipboard';
import { useCustomNavigation } from '../../../components/useCustomNavigation';
import Iconblock from 'react-native-vector-icons/Entypo';
import PersonInfoRow1 from '../../../components/PersonInfoRow1';
import BaseText from '../../../components/BaseText';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import CustomModal from '../../../components/CustomModal';
import ImageViewer from 'react-native-image-zoom-viewer';
import LoadingSpinner from '../../../components/LoadingSpinner';
import {
  sendFCMNotification,
  userOAuth20tokenFetch,
} from '../../../request/notificationApi';
import BottomModal from '../../../components/BottomModal';
import AcceptedActionButtons from './AcceptedActionButtons';
import {
  updateViewCount,
  usecontactViewIdProfile,
  useFetchUserSubscriptionStatus,
} from '../../../request/razorpayApi';
import { useFocusEffect } from '@react-navigation/native';
import CustomButton from '../../../components/CustomButton';
import DotIcon from 'react-native-vector-icons/Octicons';
import BlockedActionButtons from './BlockedActionButtons';
import SubscriptionAlert from '../../../components/Subscription';
import RequestPhotoButton from '../../../components/RequestBtn';

interface UserItem {
  userId: string;
  username?: string;
  profilePhoto?: string;
  age?: number;
  height?: string;
  maritalStatus?: string;
  incomeRange?: string;
  paidUser?: string;
}

interface RouteParams {
  bottombutton?: boolean;
  Candidatedetails?: UserItem;
  photoUserIdMatched?: boolean;
  PaidUserIdMatched?: boolean;
  RequestedCheck?: string;
  photoUserIdMatchedmessage?: string;
  navigateFrom?: string;
  searchCriteria?: any;
  Criteriadata?: any;
  userInformation?: { userId: string };
}

const CandidatedetailsScreen: React.FC<{ route: any }> = ({ route }) => {
  const {
    Candidatedetails,
    photoUserIdMatched,
    PaidUserIdMatched,
    photoUserIdMatchedmessage,
    navigateFrom,
    searchCriteria,
    Criteriadata,
    tappedProfilePhoto
  } = route.params || ({} as RouteParams);

  useEffect(() => {
    console.log('Candidatedetails:::::::::', Candidatedetails);
  }, [Candidatedetails]);

  const { data: subscriptionData } = useFetchUserSubscriptionStatus();
  const { getUserImagesRequest } = fetchUserImagesById();

  const { data: photoHoroLisdata } = useApiphotoHoroList();

  const requesthoroscopelist = photoHoroLisdata
    ?.filter((item: any) => item.content === 'horoscope')
    .map((item: any) => item.userId);

  const requestphotolist = photoHoroLisdata
    ?.filter((item: any) => item.content === 'photo')
    .map((item: any) => item.userId);

  const [getByImages, setgetByImages] = useState<any>();
  const [refresh, setRefresh] = useState(false);

  const [isAlertVisible, setIsAlertVisible] = useState(false);

  useEffect(() => {
    getUserImagesRequest.mutate(
      { userId: Candidatedetails?.userId },
      {
        onSuccess: data => {
          if (data.length > 0) {
            setgetByImages(data);
          } else {
            setgetByImages([data]);
          }
        },
      },
    );
  }, [Candidatedetails]);

  const { cancelRequestMutation } = useCancelRequest();
  const queryClient = useQueryClient();
  const { data: activityDrawerList } = useActivityDrawer();
  const { visitProfileMutation } = useVisitViewProfile();
  const { declineInterestRequestMutation } = useDeclineInterestRequest();
  const { AcceptCancelRequestMutation } = useAcceptCancel();

  let fixedshortlistedArray = activityDrawerList?.shortlisted_mem
    .split(',')
    .filter((item: string) => item !== ''); // Split the single string element into an array of strings

  const shortlistedCheck = (fixedshortlistedArray ?? []).includes(
    Candidatedetails?.userId,
  );
  let fixedsend_memArray = activityDrawerList?.send_mem
    .split(',')
    .filter((item: string) => item !== ''); // Split the single string element into an array of strings

  const send_memCheck = fixedsend_memArray.includes(Candidatedetails.userId);

  let fixedblockedArray = activityDrawerList?.blocked_mem
    .split(',')
    .filter((item: string) => item !== ''); // Split the single string element into an array of strings

  const blockedCheck = fixedblockedArray.includes(Candidatedetails.userId);

  const isUserAccepted = activityDrawerList?.accepted_mem?.includes(
    Candidatedetails?.userId,
  );

  const { sendInterestMutation } = sendInterest();
  const { shortlistMutation } = useShortlist();
  const { declineMutation } = useDecline();
  const { useunShortlistMutation } = useUnShortlist();
  const { unBlockedRequestMutation } = useunBlockedRequest();

  useEffect(() => {
    visitProfileMutation.mutate(
      { visitedProfileId: Candidatedetails.userId },
      {},
    );
  }, []);

  const renderItem1 = (item: {
    item: any;
    data: any;
    index: any;
    uri: any;
    id: any
    profilePhoto: any;
  }) => {
    const base64ProfileImage = item?.item?.profilePhoto;

    console.log('item?.item?.profilePhoto ===>>', item?.item?.profilePhoto);


    console.log('item =====>', item);
    console.log('base64ProfileImage =====>', base64ProfileImage);

    console.log('Candidatedetails.profilePhoto ===>>', Candidatedetails.profilePhoto);


    // console.log('photoUserIdMatched ===>>', photoUserIdMatched);


    return (
      <>
        {item?.item.profilePhoto ? (
          <TouchableOpacity
            style={{ flex: 1 }}
            onPress={() => {
              if (
                photoUserIdMatchedmessage == 'Only to Interest Sent/Accepted'
              ) {
                getUserImagesRequest.mutate(
                  { userId: item.item?.id },
                  {
                    onSuccess: data => {
                      if (data.length > 0) {
                        const data1 = data?.map(
                          (val: { profilePhoto: any }) => val.profilePhoto,
                        );
                        const formattedData = data1?.map((url: string) => ({
                          url: url,
                          width: wp('100'),
                          height: hp('50'),
                        }));


                        // const tappedImage = item?.item?.profilePhoto;
                        // const fetchedImages = data
                        //   .map((val: {profilePhoto: string}) => val.profilePhoto)
                        //   .filter(Boolean);

                        // // Reorder to show tapped image first (remove if already in fetchedImages)
                        // const reorderedImages = tappedImage
                        //   ? [tappedImage, ...fetchedImages.filter(url => url !== tappedImage)]
                        //   : fetchedImages;

                        // const formattedData = reorderedImages.map((url: string) => ({
                        //   url,
                        //   width: wp('100'),
                        //   height: hp('50'),
                        // }));


                        setListViewProfile(formattedData);
                        setImageModalVisible(true);
                      }
                    },
                  },
                );
              }

              if (photoUserIdMatched == PaidUserIdMatched) {
                if (!subscriptionData) {
                  // Alert.alert(
                  //   'Upgrade Required',
                  //   'Please upgrade your subscription to view this photo.',
                  //   [
                  //     {
                  //       text: 'Cancel',
                  //       style: 'cancel',
                  //     },
                  //     {
                  //       text: 'Upgrade Now',
                  //       onPress: () => navigation.navigate('SubscribeScreen'),
                  //     },
                  //   ],
                  // );

                  setIsAlertVisible(true);

                  return;
                }
                getUserImagesRequest.mutate(
                  { userId: item.item?.userId },
                  {
                    onSuccess: data => {
                      if (data.length > 0) {
                        const data1 = data?.map(
                          (val: { data: any }) => val.profilePhoto,
                        );
                        const formattedData = data1?.map((url: string) => ({
                          url: url,
                          width: wp('100'),
                          height: hp('80'),
                        }));



                        // const tappedImage = item?.item?.profilePhoto;
                        // const fetchedImages = data
                        //   .map((val: {profilePhoto: string}) => val.profilePhoto)
                        //   .filter(Boolean);

                        // // Reorder to show tapped image first (remove if already in fetchedImages)
                        // const reorderedImages = tappedImage
                        //   ? [tappedImage, ...fetchedImages.filter(url => url !== tappedImage)]
                        //   : fetchedImages;

                        // const formattedData = reorderedImages.map((url: string) => ({
                        //   url,
                        //   width: wp('100'),
                        //   height: hp('50'),
                        // }));


                        setSelectedProfile(formattedData);
                        setImageModalVisible(true);
                      }
                    },
                  },
                );


              }

            }}>
            <ImageBackground
              blurRadius={
                Candidatedetails.profilePhoto == null ||
                  photoUserIdMatched ||
                  PaidUserIdMatched
                  ? 10
                  : 0
              }
              source={{
                uri: item?.item
                  ? base64ProfileImage
                  : userInformation.gender == 'Male'
                    ? WOMANProfile_URL
                    : MANProfile_URL,
              }}
              style={{
                height: hp('50%'),
                width: wp('100%'),
              }}
              resizeMode="cover">
              {photoUserIdMatched || PaidUserIdMatched ? (
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    flex: 1,
                  }}>
                  <MyIcon
                    name={'eye-off-outline'}
                    size={wp('8')}
                    color={'#fff'}
                  />
                  <BaseText
                    text={photoUserIdMatchedmessage}
                    style={{ fontSize: wp('5'), top: hp('1') }}
                  />
                </View>
              ) : null}
            </ImageBackground>
          </TouchableOpacity>
        ) : (
          <ImageBackground
            resizeMode="cover"
            source={{
              uri:
                userInformation.gender == 'Male'
                  ? WOMANProfile_URL
                  : MANProfile_URL,
            }}
            style={{
              height: hp('40%'),
              width: wp('100%'),
            }}>

            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flex: 1,
              }}>
              <RequestPhotoButton
                isRequested={requestphotolist?.includes(Candidatedetails.userId)}
                isLoading={requestphotoMutation.isPending}
                onPress={() => {
                  requestphotoMutation.mutate(
                    {
                      notificationId: Candidatedetails.userId,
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
            </View>
          </ImageBackground>
        )}
      </>
    );
  };

  const { data: userInformation } = useUserDataFetch();
  const { requestphotoMutation } = userequestphoto();

  const dotformattedTime =
    Candidatedetails?.dot == null || userInformation?.dot == null
      ? ''
      : moment()
        .hours(userInformation?.dot[0] || 0)
        .minutes(userInformation?.dot[1] || 0)
        .format('hh:mm');

  const { width, height } = Dimensions.get('screen');

  const FirstRoute = () => (
    <LinearGradient
      colors={['#E08C3F', '#D82F8A']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.gradient]}>
      <View style={{ marginBottom: hp('10'), height: height * 0.55 }}>
        <View style={styles.personInfoContainer}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <BaseText
              text={'UserId'}
              style={{
                fontWeight: 'bold',
              }}
            />

            <View style={{ flexDirection: 'row', left: wp('4') }}>
              <BaseText
                text={Candidatedetails?.userId}
                style={{
                  marginRight: wp('2'),
                }}
              />
              <TouchableOpacity
                style={{ bottom: hp('0') }}
                onPress={() => {
                  Clipboard.setString(`${Candidatedetails?.userId}`);
                  ToastAndroid.showWithGravityAndOffset(
                    'Copied to Clipboard!',
                    ToastAndroid.LONG,
                    ToastAndroid.BOTTOM,
                    25,
                    50,
                  );
                }}>
                <MyIcon name="copy-outline" size={20} />
              </TouchableOpacity>
            </View>

            <Text></Text>
          </View>
          <PersonInfoRow1
            label="User Name"
            value={Candidatedetails?.username}
          />
          <PersonInfoRow1
            label="Birthday"
            value={`${moment(Candidatedetails?.dob).format('DD MMMM YYYY')}`}
          />

          <View style={{ flexDirection: 'row' }}>
            <BaseText
              style={{
                fontWeight: 'bold',
                marginRight: wp('2'),
                flex: 1,
                color: '#fff',
                fontSize: responsiveFontSize(1.5),
              }}
              text={'Horoscope'}
            />

            <BaseText
              style={{
                flex: 1,
                fontSize: responsiveFontSize(1.5),
              }}>
              {dotformattedTime == ''
                ? ''
                : `${dotformattedTime || ''}` +
                '  ' +
                `${Candidatedetails?.birthplace || ''}`}
            </BaseText>
          </View>
          <PersonInfoRow1 label="Gender" value={Candidatedetails?.gender} />
          <PersonInfoRow1
            label="Profile Handle By"
            value={Candidatedetails?.handledBy}
          />
          <PersonInfoRow1 label="Height" value={Candidatedetails?.height} />

          <PersonInfoRow1
            label="Age"
            value={`${Candidatedetails?.age ?? ''} ${Candidatedetails?.age ? 'years' : ''
              }`}
          />
          <PersonInfoRow1 label="Religion" value={Candidatedetails?.religion} />
          <PersonInfoRow1
            label="Mother Tongue"
            value={Candidatedetails?.motherTongue}
          />
          <PersonInfoRow1 label="Country" value={Candidatedetails?.country} />
          <PersonInfoRow1 label="State" value={Candidatedetails?.state} />
          <PersonInfoRow1 label="City" value={Candidatedetails?.city} />

          {Candidatedetails?.dot == null ||
            Candidatedetails?.dot == '' ||
            Candidatedetails?.birthplace == null ||
            Candidatedetails.birthplace == '' ? (
            <TouchableOpacity
              disabled={requesthoroscopelist.includes(Candidatedetails.userId)}
              onPress={() => {
                requestphotoMutation.mutate(
                  {
                    notificationId: Candidatedetails.userId,
                    userId: userInformation.userId,
                    content: 'horoscope',
                  },
                  {
                    onSuccess: (data: any) => {
                      if (data) {
                        queryClient.invalidateQueries({
                          queryKey: ['photoHoroList'],
                        });
                      }
                    },
                  },
                );
              }}
              activeOpacity={0.8}>
              <Text
                style={{
                  fontSize: wp('3'),
                  paddingRight: 3,
                  borderWidth: 1,
                  borderColor: '#fff',
                  paddingVertical: hp('0.7'),
                  paddingHorizontal: wp('2'),
                  borderRadius: wp('2'),
                  color: '#fff',
                  marginVertical: hp('1'),
                  width: '45%',
                }}>
                {requesthoroscopelist.includes(Candidatedetails.userId)
                  ? 'Requested Horoscope'
                  : 'Request Horoscope'}
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </LinearGradient>
  );

  const SecondRoute = () => (
    <LinearGradient
      colors={['#E08C3F', '#D82F8A']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}>
      <View style={{ marginBottom: hp('10'), height: height * 0.55 }}>
        <View style={styles.personInfoContainer}>
          <PersonInfoRow1
            label="Marital Status"
            value={Candidatedetails?.maritalStatus}
          />
          <PersonInfoRow1
            label="Manglik Status"
            value={Candidatedetails?.manglikStatus}
          />
          <PersonInfoRow1
            label="Family Based Out"
            value={Candidatedetails?.familyBasedOut}
          />
          <PersonInfoRow1
            label="Family Type"
            value={Candidatedetails?.familyType}
          />
          <PersonInfoRow1
            label="Family Size"
            value={Candidatedetails?.familySize}
          />
          <PersonInfoRow1
            label="Brothers"
            value={Candidatedetails?.brothersCount}
          />
          <PersonInfoRow1
            label="Sisters"
            value={Candidatedetails?.sistersCount}
          />
          <PersonInfoRow1
            label="Residential Status"
            value={userInformation?.residentStatus}
          />
          <PersonInfoRow1 label="Caste" value={Candidatedetails?.casteGroup} />
          <PersonInfoRow1 label="Subcaste" value={Candidatedetails?.subCaste} />
          <PersonInfoRow1
            label="Do you wants kids ?"
            value={Candidatedetails?.kids}
          />
        </View>
      </View>
    </LinearGradient>
  );

  const ThreeRoute = () => (
    <LinearGradient
      colors={['#E08C3F', '#D82F8A']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}>
      <View style={{ marginBottom: hp('10'), height: height * 0.55 }}>
        <View style={styles.personInfoContainer}>
          <View style={styles.personInfoContainer}>
            <PersonInfoRow1
              label="Education"
              value={Candidatedetails?.education}
            />
            <PersonInfoRow1 label="Degree" value={Candidatedetails?.degree} />
            <PersonInfoRow1
              label="Employed In"
              value={Candidatedetails?.employedIn}
            />
            <PersonInfoRow1
              label="Occupation"
              value={Candidatedetails?.occupation}
            />
            <PersonInfoRow1
              label="Salary"
              value={Candidatedetails?.incomeRange}
            />
            <PersonInfoRow1
              label="Preferred City"
              value={Candidatedetails?.preferredCity}
            />
            <PersonInfoRow1
              label="Possible Transfer Location"
              value={Candidatedetails?.transferLocation}
            />
            <PersonInfoRow1
              label="Interested Settling In Abroad"
              value={Candidatedetails?.isInterestedInSettlingAbroad}
            />
          </View>
        </View>
      </View>
    </LinearGradient>
  );

  const FourRoute = () => (
    <LinearGradient
      colors={['#E08C3F', '#D82F8A']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}>
      <View style={{ marginBottom: hp('10'), height: height * 0.55 }}>
        <View style={styles.personInfoContainer}>
          <PersonInfoRow1
            label="Hobbies & Activities"
            value={Candidatedetails?.hobbies}
          />
          <PersonInfoRow1 label="Smoke" value={Candidatedetails?.smoke} />
          <PersonInfoRow1 label="Drink" value={Candidatedetails?.drink} />
          <PersonInfoRow1 label="Diet" value={Candidatedetails?.diet} />
          <PersonInfoRow1
            label="Health Issues"
            value={Candidatedetails?.healthIssues}
          />
          <PersonInfoRow1
            label="Eye Sight Requirement"
            value={Candidatedetails?.eyesightRequirement}
          />
          <PersonInfoRow1
            label="Body Type"
            value={Candidatedetails?.bodyType}
          />
          <PersonInfoRow1 label="Face Cut" value={Candidatedetails?.faceCut} />
          <PersonInfoRow1
            label="Dressing Sense"
            value={Candidatedetails?.dressingSense}
          />
          <PersonInfoRow1
            label="Expected Period of Marriage"
            value={Candidatedetails?.periodofMarriage}
          />
        </View>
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

  const [index, setIndex] = useState<number>(0);
  const [routes] = useState<{ key: string; title: string }[]>([
    { key: 'first', title: 'About' },
    { key: 'second', title: 'Family' },
    { key: 'three', title: 'Career' },
    { key: 'four', title: 'Lifestyle' },
  ]);
  const navigation = useCustomNavigation();

  const [isImageModalVisible, setImageModalVisible] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState();

  const toggleImageModal = () => {
    setImageModalVisible(!isImageModalVisible);
  };

  const closeImageModal = () => {
    toggleImageModal();
  };

  const Zommimages = selectedProfile;

  const { data: oAuth20token } = userOAuth20tokenFetch();

  // Contact View

  const { data: subscriptionStatus } = useFetchUserSubscriptionStatus();
  const { usecontactViewIdProfileMutation } = usecontactViewIdProfile();
  const { updateViewCountMutation } = updateViewCount();

  const [ContactmodalVisible, setContactmodalVisible] = useState(false);
  const [ContactmodalVisible1, setContactmodalVisible1] = useState(false);
  const [contactViewPhonenumber, setcontactViewPhonenumber] = useState<any>();
  const [currentUserData, setCurrentUserData] = useState<any>(null);

  const [isModalVisible, setModalVisible] = useState(false);
  const [ListViewProfile, setListViewProfile] = useState();
  const { acceptRequestMutation } = useAcceptRequest();
  const { undeclineRequestRequestMutation } = useunDeclineRequest();
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleCancel = () => {
    toggleModal();
  };

  const [viewContacts, setViewContacts] = useState(false);

  // view profile api implementation
  useEffect(() => {
    if (viewContacts || contactViewPhonenumber?.phoneNumber) {
      usecontactViewIdProfileMutation.mutate(
        {
          userId: userInformation?.userId,
          contactViewId: currentUserData?.userId,
        },
        {
          onSuccess: (data: any) => {
            const data1 = JSON.parse(data);
            if (data1) {
              setContactmodalVisible(false);
              setcontactViewPhonenumber(data1);
            }
          },
        },
      );
    }
  }, [viewContacts, contactViewPhonenumber?.phoneNumber]);

  console.log('candidate details:', Candidatedetails);


  // contactViewPhonenumber?.message

  // Split the message at '#' while keeping '#' with the split parts
  const parts = contactViewPhonenumber?.message
    ?.split(/(?=#)/)
    ?.map((part: string) => part.replace(/^#/, '').trim()); // Remove leading '#' only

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

  // Contact View End

  // useFocusEffect(
  //   useCallback(() => {
  //     console.log('navigateFrom2====>', navigateFrom);

  //     const handleBackPress = () => {
  //       navigateFrom
  //         ? navigation.navigate(navigateFrom, {navigateFrom: null})
  //         : navigation.navigate('Home', {
  //             screen: 'HomeScreen',
  //             params: {
  //               searchCriteria,
  //               Criteriadata,
  //             },
  //           });
  //       return true;
  //     };

  //     BackHandler.addEventListener('hardwareBackPress', handleBackPress);

  //     return () => {
  //       BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
  //     };
  //   }, [navigation]),
  // );


  //original code for handling back press

  // useFocusEffect(
  //   useCallback(() => {
  //     console.log('navigateFrom2====>', navigateFrom);

  //     const handleBackPress = () => {
  //       if (
  //         navigateFrom === 'BlocklistScreen' ||
  //         navigateFrom === 'ShortlistScreen' ||
  //         navigateFrom === 'ReceivedScreen'  ||
  //         navigateFrom === 'AddDeclineScreen' 

  //       ) {
  //         navigation.goBack();
  //       } else {
  //         navigation.navigate('Home', {
  //           screen: 'HomeScreen',
  //           params: {
  //             searchCriteria,
  //             Criteriadata,
  //             navigateFrom,
  //           },
  //         });
  //       }
  //       return true;
  //     };

  //     BackHandler.addEventListener('hardwareBackPress', handleBackPress);

  //     return () => {
  //       BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
  //     };
  //   }, [navigation, navigateFrom, searchCriteria, Criteriadata]),
  // );

  useFocusEffect(
    useCallback(() => {
      console.log('navigateFrom2====>', navigateFrom);
      console.log('Pushing to navigateHistoryRef:', route.params?.navigateHistoryRef?.current)

      const handleBackPress = () => {
        if (
          navigateFrom === 'BlocklistScreen' ||
          navigateFrom === 'ShortlistScreen' ||
          navigateFrom === 'ReceivedScreen' ||
          navigateFrom === 'AddDeclineScreen' ||
          navigateFrom === 'JustJoinScreen' ||
          navigateFrom === 'VisitorsScreen' ||
          navigateFrom === 'AcceptedScreen'
        ) {
          navigation.goBack();
        } else {
          // Push to navigation history before navigating back
          if (route.params?.navigateHistoryRef) {
            route.params.navigateHistoryRef.current.push('CandidateDetailsScreen');
          }
          navigation.navigate('Home', {
            screen: 'HomeScreen',
            params: {
              searchCriteria,
              Criteriadata,
              navigateFrom,
              // navigateHistoryRef: route.params?.navigateHistoryRef, // Pass it back
              navigateFrom: navigateFrom || undefined, // Fallback to 'MatchScreen'
              navigateHistoryRef: route.params?.navigateHistoryRef,
            },
          });
        }
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', handleBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
      };
    }, [navigation, navigateFrom, searchCriteria, Criteriadata, route.params?.navigateHistoryRef]), // Add navigateHistoryRef to dependencies
  );



  return (
    <BackgroundComponent
      headerShow={false}
      GoBacktitle=""
      contentStyles={styles.customContent}>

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
                        <DotIcon name={'dot-fill'} size={18} color={'gray'} />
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
                        <DotIcon name={'dot-fill'} size={18} color={'gray'} />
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
                        <DotIcon name={'dot-fill'} size={18} color={'gray'} />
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
                        <DotIcon name={'dot-fill'} size={18} color={'gray'} />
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
              <View style={[styles.phoneContainer, { flexDirection: 'column' }]}>
                {contactViewPhonenumber?.phoneNumber ? (
                  <View style={[styles.phoneContainer, { alignItems: 'center' }]}>
                    <MyIcon name="call" size={30} color="#000" />
                    <Text style={styles.phoneNumber}>
                      {contactViewPhonenumber?.phoneNumber !==
                        'Phone number is hidden' && 'Phone no. \n'}
                      {contactViewPhonenumber?.phoneNumber}
                    </Text>
                  </View>
                ) : (
                  <View style={[styles.phoneContainer, { alignItems: 'center' }]}>
                    <MyIcon name="call" size={30} color="#000" />
                    <Text style={[styles.phoneNumber, { marginLeft: wp('3%') }]}>
                      Phone number is hidden by user.
                    </Text>
                  </View>
                )}
                {contactViewPhonenumber?.phoneNumber ==
                  'Phone number is hidden' ? (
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
          {usecontactViewIdProfileMutation.isPaused && viewContacts ? (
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
                      Instagram id. {'\n'}
                      {contactViewPhonenumber?.instagramId || '...'}
                    </Text>
                  </View>
                </>
              ) : null}
            </>
          ) : null}
        </View>
      </BottomModal>

      {getByImages === undefined ||
        getByImages === null ||
        getUserImagesRequest.isPending ? (
        <LoadingSpinner />
      ) : (
        <>

          <View style={{ flex: 1.2 }}>
            <FlatList
              data={getByImages}
              renderItem={renderItem1}
              keyExtractor={(item, index) => index.toString()}
              horizontal
              initialScrollIndex={0}
              scrollEnabled={!!subscriptionData} // Disable scrolling when subscriptionData is false
              onScrollBeginDrag={() => {
                if (!subscriptionData) {
                  // Alert.alert(
                  //   'Upgrade Required',
                  //   'Please upgrade your subscription to view this feature.',
                  //   [
                  //     {text: 'Cancel', style: 'cancel'},
                  //     {
                  //       text: 'Upgrade Now',
                  //       onPress: () => navigation.navigate('SubscribeScreen'),
                  //     },
                  //   ],
                  // );
                  setIsAlertVisible(true);
                }
              }}
            />
          </View>
          <View style={{ flex: 2 }}>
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
                      numberOfLines={1}
                      ellipsizeMode="tail"
                      style={{ color, ...styles.tabLabel }}>
                      {route.title}
                    </Text>
                  )}
                />
              )}
            />
          </View>

          {blockedCheck && (
            <BlockedActionButtons
              item={Candidatedetails}
              declineMutation={declineMutation}
              unBlockedRequestMutation={declineInterestRequestMutation}
              queryClient={queryClient}
              userInformation={userInformation}
              blockedCheck={blockedCheck}
              unBlockeonPress={() => {
                unBlockedRequestMutation.mutate(
                  { blocked_mem: Candidatedetails.userId },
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
              item={Candidatedetails}
              navigation={navigation}
              declineMutation={declineMutation}
              declineInterestRequestMutation={declineInterestRequestMutation}
              AcceptCancelRequestMutation={AcceptCancelRequestMutation}
              queryClient={queryClient}
              userInformation={userInformation}
              handleContactPress={() => handleContactPress(Candidatedetails)}
            />
          )}
          {!isUserAccepted && !blockedCheck && (
            <View style={{ flex: 0.4, justifyContent: 'flex-end' }}>
              <LinearGradient
                colors={['#E08C3F', '#D82F8A']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  height: hp('8.5%'),
                  borderRadius: wp(1),
                  marginTop: hp('1.5'),
                }}>
                <View style={styles.iconRow}>

                  {route.params?.navigateFrom === 'AddDeclineScreen' ? (

                    <TouchableOpacity
                      onPress={() => {
                        acceptRequestMutation.mutate(
                          { accepted_mem: Candidatedetails.userId },
                          {
                            onSuccess: (data: any) => {
                              console.log('data =======>>>>', data);

                              if (data) {
                                Toast.show({
                                  type: 'success',
                                  text1: `${data}`,
                                });
                                // queryClient.invalidateQueries({ queryKey: ['Activity'] });
                                // queryClient.invalidateQueries({ queryKey: ['receivdtListData'] });

                                Promise.all([
                                  queryClient.refetchQueries({ queryKey: ['Activity'] }),
                                  queryClient.refetchQueries({ queryKey: ['receivdtListData'] }),
                                ]).then(() => {
                                  // Optionally force a re-render by toggling a local state
                                  // Add this state at the top of your component: const [refresh, setRefresh] = useState(false);
                                  setRefresh(prev => !prev); // Uncomment if you add the state
                                  // Alternatively, rely on query re-fetch to update activityDrawerList
                                  console.log('Refetched data ======>>>', activityDrawerList)
                                });
                                undeclineRequestRequestMutation.mutate(
                                  { declined_mem: Candidatedetails.userId },
                                  {
                                    onSuccess: (data: any) => {
                                      if (data) {
                                        queryClient.invalidateQueries({
                                          queryKey: ['declineList'],
                                        });
                                        queryClient.invalidateQueries({
                                          queryKey: ['Activity'],
                                        });
                                      }
                                    },
                                  },
                                );
                                // queryClient.invalidateQueries({
                                //   queryKey: ['receivdtListData'],
                                // });
                                // queryClient.invalidateQueries({
                                //   queryKey: ['Activity'],
                                // });
                                sendFCMNotification(
                                  Candidatedetails?.userId,
                                  userInformation?.userId,
                                  'Congratulations! Your request has been accepted. Start a conversation now!',
                                  userInformation?.username,
                                  '',
                                  Candidatedetails?.fcmToken,
                                );
                              }
                            },
                          },
                        );
                      }}>
                      {acceptRequestMutation.isPaused ? (
                        <ActivityIndicator size="large" color="#fff" />
                      ) : (
                        <>
                          <View style={{ marginLeft: wp('40') }}>
                            <MyIcon
                              name="checkmark-sharp"
                              size={25}
                              color="#fff"
                            />
                          </View>
                          <Text style={[styles.textColor, { marginLeft: wp('33') }]}>Accept Interest</Text>
                        </>
                      )}
                    </TouchableOpacity>
                  ) : (
                    <>
                      {send_memCheck ? (
                        <TouchableOpacity
                          onPress={() => {
                            cancelRequestMutation.mutate(
                              { send_mem: Candidatedetails.userId },
                              {
                                onSuccess: (data: any) => {
                                  if (data) {
                                    queryClient.invalidateQueries({
                                      queryKey: ['Activity'],
                                    });
                                  }
                                },
                              },
                            );
                          }}>
                          {cancelRequestMutation.isPending ? (
                            <ActivityIndicator size="large" color="#fff" />
                          ) : (
                            <>
                              <View style={{ marginLeft: wp('8') }}>
                                <MyIcon
                                  name="chatbox-ellipses-outline"
                                  size={20}
                                  color="#fff"
                                />
                              </View>
                              <Text style={styles.textColor}>Cancel Interest</Text>
                            </>
                          )}
                        </TouchableOpacity>
                      ) : (
                        <TouchableOpacity
                          onPress={() => {
                            sendInterestMutation.mutate(
                              { send_mem: Candidatedetails.userId },
                              {
                                onSuccess: data => {
                                  if (data) {
                                    queryClient.invalidateQueries({
                                      queryKey: ['Activity'],
                                    });
                                    queryClient.invalidateQueries({
                                      queryKey: ['shortList'],
                                    });
                                    sendFCMNotification(
                                      userInformation?.userId,
                                      Candidatedetails?.userId,
                                      'Your request has been sent successfully!',
                                      userInformation?.username,
                                      '',
                                      Candidatedetails?.fcmToken,
                                    );
                                  }
                                },
                              },
                            );
                          }}>
                          {sendInterestMutation.isPending ? (
                            <ActivityIndicator size="large" color="#fff" />
                          ) : (
                            <>
                              <View style={{ marginLeft: wp('8') }}>
                                <IconFontisto name="email" size={20} color="#fff" />
                              </View>
                              <Text style={styles.textColor}>Send interest</Text>
                            </>
                          )}
                        </TouchableOpacity>
                      )}

                      {/* <View>
                    {shortlistedCheck ? (
                      <TouchableOpacity
                        onPress={() => {
                          useunShortlistMutation.mutate(
                            {shortlisted_mem: Candidatedetails.userId},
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
                        {useunShortlistMutation.isPending ? (
                          <ActivityIndicator size="large" color="#fff" />
                        ) : (
                          <>
                            <View style={{marginLeft: wp('6')}}>
                              <Icon name="star" size={20} color="#fff" />
                            </View>
                            <Text style={styles.textColor}>Shortlisted</Text>
                          </>
                        )}
                      </TouchableOpacity>
                    ) : (
                      <TouchableOpacity
                        onPress={() => {
                          shortlistMutation.mutate(
                            {shortlisted_mem: Candidatedetails.userId},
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
                          <ActivityIndicator size="large" color="#fff" />
                        ) : (
                          <>
                            <View style={{marginLeft: wp('5')}}>
                              <Icon name="staro" size={20} color="#fff" />
                            </View>
                            <Text style={styles.textColor}>Shortlist</Text>
                          </>
                        )}
                      </TouchableOpacity>
                    )}
                  </View>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                      navigation.navigate('Message', {
                        screen: 'MessageScreen',
                        params: {Chatuser: Candidatedetails},
                      });
                    }}>
                    <View style={{marginLeft: wp('2')}}>
                      <Icon name="message1" size={20} color="#fff" />
                    </View>
                    <Text style={styles.textColor}> Chat</Text>
                  </TouchableOpacity> */}

                      {route.params?.navigateFrom === 'ReceivedScreen' ? (
                        // Case: FROM RecievedScreen — Hide shortlist, move chat left
                        <TouchableOpacity
                          activeOpacity={0.8}
                          onPress={() => {
                            navigation.navigate('Message', {
                              screen: 'MessageScreen',
                              params: { Chatuser: Candidatedetails },
                            });
                          }}>
                          <View
                            style={{ marginLeft: wp('-5'), alignItems: 'center' }}>
                            <Icon name="message1" size={20} color="#fff" />
                            <Text style={styles.textColor}>Chat</Text>
                          </View>
                        </TouchableOpacity>
                      ) : (
                        <>
                          {/* Shortlist Section (only if NOT from RecievedScreen) */}
                          <View>
                            {shortlistedCheck ? (
                              <TouchableOpacity
                                onPress={() => {
                                  useunShortlistMutation.mutate(
                                    { shortlisted_mem: Candidatedetails.userId },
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
                                {useunShortlistMutation.isPending ? (
                                  <ActivityIndicator size="large" color="#fff" />
                                ) : (
                                  <>
                                    <View style={{ marginLeft: wp('6') }}>
                                      <Icon name="star" size={20} color="#fff" />
                                    </View>
                                    <Text style={styles.textColor}>
                                      Shortlisted
                                    </Text>
                                  </>
                                )}
                              </TouchableOpacity>
                            ) : (
                              <TouchableOpacity
                                onPress={() => {
                                  shortlistMutation.mutate(
                                    { shortlisted_mem: Candidatedetails.userId },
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
                                  <ActivityIndicator size="large" color="#fff" />
                                ) : (
                                  <>
                                    <View style={{ marginLeft: wp('5') }}>
                                      <Icon name="staro" size={20} color="#fff" />
                                    </View>
                                    <Text style={styles.textColor}>Shortlist</Text>
                                  </>
                                )}
                              </TouchableOpacity>
                            )}
                          </View>

                          {/* Chat Button (in original position) */}
                          <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => {
                              navigation.navigate('Message', {
                                screen: 'MessageScreen',
                                params: { Chatuser: Candidatedetails },
                              });
                            }}>
                            <View style={{ marginLeft: wp('5') }}>
                              <Icon name="message1" size={20} color="#fff" />
                            </View>
                            <Text style={styles.chatTextColor}> Chat</Text>
                          </TouchableOpacity>
                        </>
                      )}

                      {/* <View>
                    {blockedCheck ? (
                      <TouchableOpacity
                        onPress={() => {
                          unBlockedRequestMutation.mutate(
                            {blocked_mem: Candidatedetails.userId},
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
                        {unBlockedRequestMutation.isPending ? (
                          <ActivityIndicator size="large" color="#fff" />
                        ) : (
                          <>
                            <View style={{marginLeft: wp('4')}}>
                              <Iconblock name="block" size={20} color="#fff" />
                            </View>
                            <Text style={[styles.textColor]}>Unblock</Text>
                          </>
                        )}
                      </TouchableOpacity>
                    ) : (
                      <TouchableOpacity
                        onPress={() => {
                          declineMutation.mutate(
                            {blocked_mem: Candidatedetails.userId},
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
                        {/* {declineMutation.isPending ? (
                          <ActivityIndicator size="large" color="#fff" />
                        ) : (
                          <>
                            <View style={{marginLeft: wp('3')}}>
                              <Iconblock name="block" size={20} color="#fff" />
                            </View>
                            <Text style={[styles.textColor]}>Ignore</Text>
                          </>
                        )} */}

                      {/* {navigateFrom !== 'ShortlistScreen' &&
                          (declineMutation.isPending ? (
                            <ActivityIndicator size="large" color="#fff" />
                          ) : (
                            <>
                              <View style={{marginLeft: wp('3')}}>
                                <Iconblock
                                  name="block"
                                  size={20}
                                  color="#fff"
                                />
                              </View>
                              <Text style={[styles.textColor]}>Ignore</Text>
                            </>
                          ))} */}
                      {/* </TouchableOpacity>
                    )}
                  </View> */}

                      <View>
                        {/* ✅ CASE 1: RecievedScreen – show contact instead of ignore */}
                        {navigateFrom === 'ReceivedScreen' ? (
                          <TouchableOpacity>
                            {usecontactViewIdProfileMutation.isPending ? (
                              <ActivityIndicator size="large" color="#fff" />
                            ) : (
                              <TouchableOpacity
                                onPress={() => {
                                  if (subscriptionStatus) {
                                    setCurrentUserData(Candidatedetails); // or Candidatedetails if that's your data
                                    updateViewCountMutation.mutate(
                                      {
                                        userId: userInformation?.userId,
                                        contactViewId: Candidatedetails?.userId,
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
                                }}>
                                <View style={{ marginLeft: wp('4') }}>
                                  <MyIcon name="call" size={20} color="#fff" />
                                </View>
                                <Text style={styles.textColor}>Contact</Text>
                              </TouchableOpacity>
                            )}
                          </TouchableOpacity>
                        ) : navigateFrom ===
                          'ShortlistScreen' ? null : // ✅ CASE 3: All other screens – show ignore/unblock as usual // ❌ Skip if ShortlistScreen
                          blockedCheck ? (
                            <TouchableOpacity
                              onPress={() => {
                                unBlockedRequestMutation.mutate(
                                  { blocked_mem: Candidatedetails.userId },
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
                              {unBlockedRequestMutation.isPending ? (
                                <ActivityIndicator size="large" color="#fff" />
                              ) : (
                                <>
                                  <View style={{ marginLeft: wp('4') }}>
                                    <Iconblock name="block" size={20} color="#fff" />
                                  </View>
                                  <Text style={[styles.textColor]}>Unblock</Text>
                                </>
                              )}
                            </TouchableOpacity>
                          ) : (
                            <TouchableOpacity
                              onPress={() => {
                                declineMutation.mutate(
                                  { blocked_mem: Candidatedetails.userId },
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
                                <ActivityIndicator size="large" color="#fff" />
                              ) : (
                                <>
                                  <View style={{ marginLeft: wp('3') }}>
                                    <Iconblock name="block" size={20} color="#fff" />
                                  </View>
                                  <Text style={[styles.textColor]}>Ignore</Text>
                                </>
                              )}
                            </TouchableOpacity>
                          )}
                      </View>

                    </>

                  )}
                </View>
              </LinearGradient>
            </View>
          )}
        </>
      )}
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    flex: 1,
  },
  chatButton: {
    // Default chat button styles
    flexDirection: 'row',
    alignItems: 'center',
  },
  shortlistChatButton: {
    // Additional styles for shortlist screen
    // backgroundColor: '#yourPreferredColor', // Add if needed
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  chatIcon: {
    marginLeft: wp('2'),
  },
  shortlistChatIcon: {
    marginRight: 4, // Adjust spacing between icon and text
  },
  personImage: {
    height: hp('45%'),
    marginBottom: hp('3'),
    borderRadius: wp('5'),
    borderTopLeftRadius: wp('5'),
    overflow: 'hidden',
    width: wp('90'),
    marginHorizontal: wp('4'),
  },
  gradient: {
    borderRadius: wp('1'),
    paddingVertical: hp('0.6'),
    paddingHorizontal: wp('4'),
    width: wp('100%'),
    marginTop: 0.8,
  },
  personInfoContainer: {
    marginBottom: hp('2'),
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp('5'),
    marginTop: hp('1'),
    marginBottom: hp('0.5'),
  },
  textColor: {
    color: '#fff',
    fontSize: wp('3.5'),
    marginTop: hp('0.8'),
  },
  chatTextColor: {
    color: '#fff',
    fontSize: wp('3.5'),
    marginTop: hp('0.8'),
    marginLeft: wp('4'),
  },
  content: {
    flexDirection: 'row',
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
  tabContainer: {
    borderRadius: 10,
  },
  tab: {
    width: wp('28'),
    height: hp('8'),
    borderBottomWidth: 6,
    borderRadius: 1,
  },
  selectedTab: {
    width: wp('28'),
    height: hp('8'),
  },
  tabText: {
    fontSize: wp('4'),
  },
  tabBar: {
    backgroundColor: '#e64272',
  },
  indicator: {
    backgroundColor: '#ffeb3b',
  },
  tabLabel: {
    fontSize: wp('4%'),
    textTransform: 'none',
  },
  tabStyle: {
    paddingHorizontal: wp('2%'),
  },
  tabContent: {
    flexGrow: 1,
  },
});

export default CandidatedetailsScreen;
