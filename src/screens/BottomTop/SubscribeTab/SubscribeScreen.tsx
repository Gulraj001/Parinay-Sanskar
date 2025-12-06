// import React, {useCallback, useEffect, useMemo, useState} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   Alert,
//   TouchableOpacity,
//   Platform,
//   ToastAndroid,
//   ActivityIndicator,
// } from 'react-native';
// import BackgroundComponent from '../../../components/BackgroundComponent';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import Container from '../../../components/Container';
// import MembershipCustomBox from '../../../components/MembershipCustomBox';
// import BottomModal from '../../../components/BottomModal';
// import CustomButton from '../../../components/CustomButton';
// import {useUserDataFetch} from '../../../request/useRegister';
// import {APIURL} from '../../../environment/apiConfig';
// import Toast from 'react-native-toast-message';
// import {AsyncStorageService} from '../../../utills/asyncstorage';
// import {useQueryClient} from '@tanstack/react-query';
// import MyIcon from '../../../components/MyIcon';
// import DotIcon from 'react-native-vector-icons/Octicons';
// import BaseText from '../../../components/BaseText';
// import Clipboard from '@react-native-clipboard/clipboard';
// import CustomTextInput from '../../../components/CustomTextInput';
// import {useIsFocused} from '@react-navigation/native';
// import {
//   usegetAllCuponCode,
//   usergetsubscriptionDetails,
// } from '../../../request/referearn';
// import RazorpayCheckout from 'react-native-razorpay';
// import {Buffer} from 'buffer'; // Import Buffer for Base64 encoding
// import {useThemeContext} from '../../../context/ThemeContext';
// import LoadingSpinner from '../../../components/LoadingSpinner';
// import LinearGradient from 'react-native-linear-gradient';
// import CustomFlatList from '../../../components/CustomFlatList';

// interface MembershipData {
//   contactView: string;
//   details: string;
//   extra: string;
//   month: string;
//   name: string;
//   price: string;
//   discription: string;
//   services1: string;
//   services2: string;
//   services3: string;
//   navigation: any;
// }

// const generateRazorpayOrderId = async (item: any) => {
//   try {
//     const credentials = `rzp_live_rwNG1cJwMzkuCO:suAvdqVzFp0ZkcGYf0qvDOP1`;
//     const authHeader = `Basic ${Buffer.from(credentials).toString('base64')}`;
//     const response = await fetch(`https://api.razorpay.com/v1/orders`, {
//       method: 'POST',
//       headers: {
//         Authorization: authHeader,
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         amount: Number(item.discountAmount || item.amount) * 100,
//         currency: 'INR',
//         receipt: 'receipt#1',
//         payment_capture: 1,
//       }),
//     });
//     const result = await response.json();
//     // console.log('result id ===>>>',result.id);
    
//     if (result.id) return result.id;
//     throw new Error('Failed to create order on Razorpay');
//   } catch (error) {
//     console.error('Order ID generation failed:', error);
//     throw error;
//   }
// };

// const SubscribeScreen: React.FC<MembershipData> = ({navigation}) => {
//   const {theme, currentThemeApplied} = useThemeContext();
//   const queryClient = useQueryClient();
//   const isFocused = useIsFocused();
//   const [deleteProfileModalVisible, setDeleteProfileModalVisible] =
//     useState(false);
//   const [membershipData, setMembershipData] = useState<any>(undefined);
//   const [couponCode, setCouponCode] = useState('');
//   const [couponCodeApplied, setCouponCodeApplied] = useState('');
//   const [membershipStatus, setMembershipStatus] = useState<any[]>([]);
//   const {data: userInformation} = useUserDataFetch();
//   const {
//     data: subscriptionData,
//     isLoading,
//     refetch: subscriptionRefetch,
//   } = usergetsubscriptionDetails();

//   useEffect(() => {
//     setCouponCodeApplied('');
//     queryClient.invalidateQueries({queryKey: ['subscription']});
//     subscriptionRefetch();
//   }, [isFocused]);

//   const makePayment = useCallback(
//     async (item: any) => {
//       // console.log('item',item);
      
//       const totalAmount = item.discountAmount || item.amount;
//       try {
//         const order_id = await generateRazorpayOrderId(item);
//         const options = {
//           description: 'Subscription payment',
//           image: 'https://your-image-url.png',
//           currency: 'INR',
//           key: 'rzp_live_rwNG1cJwMzkuCO',
//           amount: Number(totalAmount) * 100,
//           name: 'Parinay Sanskar',
//           prefill: {email: '', contact: '', name: userInformation?.username},
//           theme: {color: '#F37254'},
//           order_id,
//         };

//         RazorpayCheckout.open(options)
//           .then(async data => {
//             if (data.razorpay_payment_id) {
//               const val = await AsyncStorageService.getUser();
//               const response = await fetch(`${APIURL}/auth/user/subscribers`, {
//                 method: 'POST',
//                 headers: {
//                   'Content-Type': 'application/json',
//                   Authorization: `Bearer ${val.token}`,
//                 },
//                 body: JSON.stringify({
//                   eventType: 'HIDE_PROFILE',
//                   subscriptionId: data.razorpay_payment_id,
//                   userId: userInformation.userId,
//                   contactView: Number(item.contactView),
//                   type: item.duration,
//                   duration: Number(item.duration),
//                   cuponCode: couponCodeApplied,
//                   description: item.description,
//                 }),
//               });
//               const result = await response.text();
//               Toast.show({type: 'success', text1: result});
//               navigation.navigate('Home', {screen: 'AcceptedScreen'});
//               queryClient.invalidateQueries({queryKey: ['subscription']});
//               queryClient.invalidateQueries({queryKey: ['phonebook']});
//             }
//           })
//           .catch(err => console.error('Razorpay Error:', err));
//       } catch (err) {
//         console.error('Make Payment Error:', err);
//       }
//     },
//     [userInformation, couponCodeApplied, navigation, queryClient],
//   );

//   const handleApplyCoupon = useCallback(async () => {
//     if (!couponCode) return;
//     try {
//       const user = await AsyncStorageService.getUser();
//       const response = await fetch(
//         `${APIURL}/auth/user/subscriptionDiscount?cuponCode=${couponCode}`,
//         {method: 'POST', headers: {Authorization: `Bearer ${user.token}`}},
//       );
//       const data = await response.json();
//       if (data.message === 'Invalid referral code, no discount applied') {
//         Toast.show({type: 'success', text1: data.message});
//         setCouponCode('');
//       } else {
//         setCouponCodeApplied(couponCode);
//         setMembershipStatus(data.subscriptionDetails);
//         setCouponCode('');
//       }
//     } catch (err) {
//       console.log('Coupon Error:', err);
//     }
//   }, [couponCode]);

//   const membershipList = useMemo(
//     () =>
//       membershipStatus.length > 0 ? membershipStatus : subscriptionData || [],
//     [membershipStatus, subscriptionData],
//   );

//   const openMembershipModal = useCallback((item: any) => {
//     setMembershipData(item);
//     setDeleteProfileModalVisible(true);
//   }, []);
  

//   // ✅ Find the active plan amount (if any)
//   const activePlan = useMemo(() => membershipList.find(plan => plan.activePlaneName), [membershipList]);
//   console.log('activePlan ======>>>>>>', activePlan);
  
//   const activePlanAmount = activePlan ? activePlan.amount : 0;

//   const MemoizedMembershipItem = useCallback(
//     ({item}: {item: any}) => {
//       const isLowerThanActive = activePlanAmount > 0 && item.amount < activePlanAmount;
//       const isHigherThanActive = activePlanAmount > 0 && item.amount > activePlanAmount;
//       const isActivePlan = activePlanAmount > 0 && item.amount === activePlanAmount;

//       return (
//         <View style={{marginVertical: hp('1.5')}}>
//           <MembershipCustomBox
//             discountPrice={item.discountAmount}
//             title={item.type}
//             price={item.amount}
//             viewbtn="View Now"
//             showActiveBadge={isActivePlan}  
//             activePlaneName={item.activePlaneName && 'Active Plan'}
//             onPress={() => openMembershipModal(item)}
//             buybtn={(isActivePlan || isLowerThanActive) ? '' : 'Buy Now'}
//             onPressbuy={isActivePlan ? undefined : () => makePayment(item)}
//           />
//         </View>
//       );
//     },
//     [makePayment, openMembershipModal, activePlanAmount],
//   );

//   return (
//     <>
//       <BottomModal
//         onRequestClose={() => {
//           setDeleteProfileModalVisible(false);
//         }}
//         visible={deleteProfileModalVisible}
//         onClose={() => setDeleteProfileModalVisible(false)}>
//         <View>
//           <View style={{ alignItems: 'flex-end' }}>
//             <TouchableOpacity
//               activeOpacity={0.8}
//               onPress={() => {
//                 setDeleteProfileModalVisible(false);
//               }}>
//               <MyIcon name="close-circle" size={30} color="#000" />
//             </TouchableOpacity>
//           </View>
//           <Text style={styles.titleStyle}>{membershipData?.type}</Text>

//           <Text style={[styles.paragraphStyle, { fontWeight: '600' }]}>
//             Price
//           </Text>
//           <Text style={styles.paragraphStyle}><DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}{membershipData?.discountAmount ? membershipData?.discountAmount : membershipData?.amount}
//             Rs</Text>

//           <Text style={[styles.paragraphStyle, { fontWeight: '600' }]}>
//             Duration
//           </Text>
//           <Text style={styles.paragraphStyle}><DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}{`${membershipData?.duration} days`}</Text>

//           <>
//             <Text style={[styles.paragraphStyle, { fontWeight: '600' }]}>
//               Services
//             </Text>
//             <Text style={styles.paragraphStyle}>
//               <DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}
//               {/* {membershipData?.type} */}
//               {membershipData?.description}
//             </Text>
//             {membershipData?.services1 && <Text style={styles.paragraphStyle}>
//               <DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}
//               {membershipData?.services1}
//             </Text>}
//             {membershipData?.services2 && <Text style={styles.paragraphStyle}>
//               <DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}
//               {membershipData?.services2}
//             </Text>}
//             {membershipData?.services3 && <Text style={styles.paragraphStyle}>
//               <DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}
//               {membershipData?.services3}
//             </Text>}
//           </>

//           {/* <Text style={[styles.paragraphStyle, { fontWeight: '600' }]}>
//             Tittle
//           </Text>
//           <Text style={styles.paragraphStyle}>
//             {membershipData?.description}
//           </Text> */}
//           <CustomButton
//             colors={['#E08C3F', '#D82F8A']}
//             onPress={() => {
//               makePayment(membershipData);
//             }}
//             title={'Buy Now'}
//             disabled={false}
//           />
//         </View>
//       </BottomModal>
//       <BackgroundComponent headerShow contentStyles={styles.customContent}>
//         {!isLoading ? (
//           <Container style={{flex: 1}}>
//             <BaseText
//               color={
//                 currentThemeApplied === 'light'
//                   ? theme.colors.blackColor
//                   : theme.colors.text
//               }
//               style={{
//                 fontSize: wp('6'),
//                 textAlign: 'center',
//                 marginBottom: hp('2'),
//                 fontWeight: '700',
//                 letterSpacing: 0.5,
//               }}
//               text="Buy Membership"
//             />
//             <CustomFlatList
//               style={{marginBottom: hp('5')}}
//               showsVerticalScrollIndicator={false}
//               data={membershipList}
//               renderItem={MemoizedMembershipItem}
//               keyExtractor={(item, index) => index.toString()}
//               maxToRenderPerBatch={2}
//             />
//           </Container>
//         ) : (
//           <View
//             style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
//             <LoadingSpinner />
//           </View>
//         )}
//       </BackgroundComponent>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   customContent: {
//     paddingTop: hp('2%'),
//   },
//   titleStyle: {
//     fontSize: hp('3%'),
//     fontWeight: '500',
//     color: '#000',
//     paddingBottom: hp('3%'),
//     textAlign: 'center',
//   },
//   paragraphStyle: {
//     fontSize: hp('2.5%'),
//     color: '#000',
//     marginVertical: hp('0.5'),
//   },
//   modalGradient: {
//     borderRadius: 20,
//     overflow: 'hidden',
//     padding: 2,
//   },
//   modalContent: {
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     padding: wp('5%'),
//     borderRadius: 18,
//   },
//   closeIconContainer: {
//     alignItems: 'flex-end',
//     marginBottom: hp('1.5%'),
//   },
//   modalTitle: {
//     fontSize: hp('3%'),
//     fontWeight: '700',
//     color: '#fff',
//     textAlign: 'center',
//     marginBottom: hp('2%'),
//   },
//   sectionHeading: {
//     color: '#fff',
//     fontWeight: '600',
//     fontSize: hp('2.2%'),
//     marginTop: hp('1.5%'),
//   },
//   listText: {
//     color: '#fff',
//     fontSize: hp('2%'),
//     marginVertical: hp('0.5%'),
//   },
// });

// export default SubscribeScreen;





























//working well




// import React, {useCallback, useEffect, useMemo, useState} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   Alert,
//   TouchableOpacity,
//   Platform,
//   ToastAndroid,
//   ActivityIndicator,
// } from 'react-native';
// import BackgroundComponent from '../../../components/BackgroundComponent';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import Container from '../../../components/Container';
// import MembershipCustomBox from '../../../components/MembershipCustomBox';
// import BottomModal from '../../../components/BottomModal';
// import CustomButton from '../../../components/CustomButton';
// import {useUserDataFetch} from '../../../request/useRegister';
// import {APIURL} from '../../../environment/apiConfig';
// import Toast from 'react-native-toast-message';
// import {AsyncStorageService} from '../../../utills/asyncstorage';
// import {useQueryClient} from '@tanstack/react-query';
// import MyIcon from '../../../components/MyIcon';
// import DotIcon from 'react-native-vector-icons/Octicons';
// import BaseText from '../../../components/BaseText';
// import Clipboard from '@react-native-clipboard/clipboard';
// import CustomTextInput from '../../../components/CustomTextInput';
// import {useIsFocused} from '@react-navigation/native';
// import {
//   usegetAllCuponCode,
//   usergetsubscriptionDetails,
// } from '../../../request/referearn';
// import RazorpayCheckout from 'react-native-razorpay';
// import {Buffer} from 'buffer'; // Import Buffer for Base64 encoding
// import {useThemeContext} from '../../../context/ThemeContext';
// import LoadingSpinner from '../../../components/LoadingSpinner';
// import LinearGradient from 'react-native-linear-gradient';
// import CustomFlatList from '../../../components/CustomFlatList';

// interface MembershipData {
//   contactView: string;
//   details: string;
//   extra: string;
//   month: string;
//   name: string;
//   price: string;
//   discription: string;
//   services1: string;
//   services2: string;
//   services3: string;
//   navigation: any;
// }

// const generateRazorpayOrderId = async (item: any) => {
//   try {
//     const credentials = `rzp_live_rwNG1cJwMzkuCO:suAvdqVzFp0ZkcGYf0qvDOP1`;
//     const authHeader = `Basic ${Buffer.from(credentials).toString('base64')}`;
//     const response = await fetch(`https://api.razorpay.com/v1/orders`, {
//       method: 'POST',
//       headers: {
//         Authorization: authHeader,
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         amount: Number(item.discountAmount || item.amount) * 100,
//         currency: 'INR',
//         receipt: 'receipt#1',
//         payment_capture: 1,
//       }),
//     });
//     const result = await response.json();
//     // console.log('result id ===>>>',result.id);
    
//     if (result.id) return result.id;
//     throw new Error('Failed to create order on Razorpay');
//   } catch (error) {
//     console.error('Order ID generation failed:', error);
//     throw error;
//   }
// };

// const SubscribeScreen: React.FC<MembershipData> = ({navigation}) => {
//   const {theme, currentThemeApplied} = useThemeContext();
//   const queryClient = useQueryClient();
//   const isFocused = useIsFocused();
//   const [deleteProfileModalVisible, setDeleteProfileModalVisible] =
//     useState(false);
//   const [membershipData, setMembershipData] = useState<any>(undefined);
//   const [couponCode, setCouponCode] = useState('');
//   const [couponCodeApplied, setCouponCodeApplied] = useState('');
//   const [membershipStatus, setMembershipStatus] = useState<any[]>([]);
//   const {data: userInformation} = useUserDataFetch();
//   const {
//     data: subscriptionData,
//     isLoading,
//     refetch: subscriptionRefetch,
//   } = usergetsubscriptionDetails();

//   useEffect(() => {
//     setCouponCodeApplied('');
//     queryClient.invalidateQueries({queryKey: ['subscription']});
//     subscriptionRefetch();
//   }, [isFocused]);

//   const makePayment = useCallback(
//     async (item: any) => {
//       console.log('item ======>>',item);
      
//       const totalAmount = item.discountAmount || item.amount;
//       try {
//         const order_id = await generateRazorpayOrderId(item);
//         const options = {
//           description: 'Subscription payment',
//           image: 'https://your-image-url.png',
//           currency: 'INR',
//           key: 'rzp_live_rwNG1cJwMzkuCO',
//           amount: Number(totalAmount) * 100,
//           name: 'Parinay Sanskar',
//           prefill: {email: '', contact: '', name: userInformation?.username},
//           theme: {color: '#F37254'},
//           order_id,
//         };

//         RazorpayCheckout.open(options)
//           .then(async data => {
//             if (data.razorpay_payment_id) {
//               const val = await AsyncStorageService.getUser();
//               const response = await fetch(`${APIURL}/auth/user/subscribers`, {
//                 method: 'POST',
//                 headers: {
//                   'Content-Type': 'application/json',
//                   Authorization: `Bearer ${val.token}`,
//                 },
//                 body: JSON.stringify({
//                   eventType: 'HIDE_PROFILE',
//                   subscriptionId: data.razorpay_payment_id,
//                   userId: userInformation.userId,
//                   contactView: Number(item.contactView),
//                   type: item.duration,
//                   duration: Number(item.duration),
//                   cuponCode: couponCodeApplied,
//                   description: item.description,
//                 }),
//               });
//               const result = await response.text();
//               console.log('result ====>>>',result)
//               Toast.show({type: 'success', text1: result});
//               await subscriptionRefetch();
//               navigation.navigate('Home', {screen: 'AcceptedScreen'});
//               queryClient.invalidateQueries({queryKey: ['subscription']});
//               queryClient.invalidateQueries({queryKey: ['phonebook']});
//             }
//           })
//           .catch(err => console.error('Razorpay Error:', err));
//       } catch (err) {
//         console.error('Make Payment Error:', err);
//       }
//     },
//     [userInformation, couponCodeApplied, navigation, queryClient],
//   );

//   const handleApplyCoupon = useCallback(async () => {
//     if (!couponCode) return;
//     try {
//       const user = await AsyncStorageService.getUser();
//       const response = await fetch(
//         `${APIURL}/auth/user/subscriptionDiscount?cuponCode=${couponCode}`,
//         {method: 'POST', headers: {Authorization: `Bearer ${user.token}`}},
//       );
//       const data = await response.json();
//       if (data.message === 'Invalid referral code, no discount applied') {
//         Toast.show({type: 'success', text1: data.message});
//         setCouponCode('');
//       } else {
//         setCouponCodeApplied(couponCode);
//         setMembershipStatus(data.subscriptionDetails);
//         setCouponCode('');
//       }
//     } catch (err) {
//       console.log('Coupon Error:', err);
//     }
//   }, [couponCode]);

//   const membershipList = useMemo(
//     () =>
//       membershipStatus.length > 0 ? membershipStatus : subscriptionData || [],
//     [membershipStatus, subscriptionData],
//   );
//   console.log('membershipList ======>>>>', membershipList);


//   const activePlaneName = membershipList
//   .filter(item => item.activePlaneName !== null)
//   .map(item => item.type); // or use item.activePlaneName if needed

//   console.log('activePlaneNames =====>>>',activePlaneName );
  

  
//   const openMembershipModal = useCallback((item: any) => {
//     setMembershipData(item);
//     setDeleteProfileModalVisible(true);
//   }, []);
  

//   // ✅ Find the active plan amount (if any)
//   const activePlan = useMemo(() => membershipList.find(plan => plan.activePlaneName), [membershipList]);
//   // console.log('activePlan ======>>>>>>', activePlan);
  
//   const activePlanAmount = activePlan ? activePlan.amount : 0;

//   const MemoizedMembershipItem = useCallback(
//     ({item}: {item: any}) => {

//       console.log('activePlanAmount ===>', activePlanAmount);
//       console.log('item ===>',item);
//       console.log('item ===>',item.type);
      
//       console.log('item.amount ===>', item.amount);
      
      
//       const isLowerThanActive = activePlanAmount > 0 && item.amount < activePlanAmount;
//       // console.log('isLowerThanActive ===>',isLowerThanActive);
      
//       const isHigherThanActive = activePlanAmount > 0 && item.amount > activePlanAmount;

//       // console.log('isHigherThanActive ===>',isHigherThanActive);
      
//       const isActivePlan = activePlanAmount > 0 && item.amount === activePlanAmount;

//       // console.log('isActivePlan ===>', isActivePlan);
      
//       return (
//         <View style={{marginVertical: hp('1.5')}}>
//           {/* <MembershipCustomBox
//             discountPrice={item.discountAmount}
//             title={item.type}
//             price={item.amount}
//             viewbtn="View Now"
//             showActiveBadge={isActivePlan}  
//             activePlaneName={activePlan?.type}
//             onPress={() => openMembershipModal(item)}
//             buybtn={(isActivePlan || isLowerThanActive) ? '' : 'Buy Now'}
//             onPressbuy={isActivePlan ? undefined : () => makePayment(item)}
//           /> */}
//           <MembershipCustomBox
//             discountPrice={item.discountAmount}
//             title={item.type}
//             price={item.amount}
//             viewbtn="View Now"
//             showActiveBadge={isActivePlan}  
//             activePlaneName={activePlaneName}
//             onPress={() => openMembershipModal(item)}
//             buybtn={(isActivePlan || isLowerThanActive) ? '' : 'Buy Now'}
//             onPressbuy={isActivePlan ? undefined : () => makePayment(item)}
//           />

//         </View>
//       );
//     },
//     [makePayment, openMembershipModal, activePlanAmount],
//   );
//   console.log('MemoizedMembershipItem ======>>>>>', MemoizedMembershipItem);
  
//   return (
//     <>
//       <BottomModal
//         onRequestClose={() => {
//           setDeleteProfileModalVisible(false);
//         }}
//         visible={deleteProfileModalVisible}
//         onClose={() => setDeleteProfileModalVisible(false)}>
//         <View>
//           <View style={{ alignItems: 'flex-end' }}>
//             <TouchableOpacity
//               activeOpacity={0.8}
//               onPress={() => {
//                 setDeleteProfileModalVisible(false);
//               }}>
//               <MyIcon name="close-circle" size={30} color="#000" />
//             </TouchableOpacity>
//           </View>
//           <Text style={styles.titleStyle}>{membershipData?.type}</Text>

//           <Text style={[styles.paragraphStyle, { fontWeight: '600' }]}>
//             Price
//           </Text>
//           <Text style={styles.paragraphStyle}><DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}{membershipData?.discountAmount ? membershipData?.discountAmount : membershipData?.amount}
//             Rs</Text>

//           <Text style={[styles.paragraphStyle, { fontWeight: '600' }]}>
//             Duration
//           </Text>
//           <Text style={styles.paragraphStyle}><DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}{`${membershipData?.duration} days`}</Text>

//           <>
//             <Text style={[styles.paragraphStyle, { fontWeight: '600' }]}>
//               Services
//             </Text>
//             <Text style={styles.paragraphStyle}>
//               <DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}
//               {/* {membershipData?.type} */}
//               {membershipData?.description}
//             </Text>
//             {membershipData?.services1 && <Text style={styles.paragraphStyle}>
//               <DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}
//               {membershipData?.services1}
//             </Text>}
//             {membershipData?.services2 && <Text style={styles.paragraphStyle}>
//               <DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}
//               {membershipData?.services2}
//             </Text>}
//             {membershipData?.services3 && <Text style={styles.paragraphStyle}>
//               <DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}
//               {membershipData?.services3}
//             </Text>}
//           </>

//           {/* <Text style={[styles.paragraphStyle, { fontWeight: '600' }]}>
//             Tittle
//           </Text>
//           <Text style={styles.paragraphStyle}>
//             {membershipData?.description}
//           </Text> */}
//           <CustomButton
//             colors={['#E08C3F', '#D82F8A']}
//             onPress={() => {
//               makePayment(membershipData);
//             }}
//             title={'Buy Now'}
//             disabled={false}
//           />
//         </View>
//       </BottomModal>
//       <BackgroundComponent headerShow contentStyles={styles.customContent}>
//         {!isLoading ? (
//           <Container style={{flex: 1}}>
//             <BaseText
//               color={
//                 currentThemeApplied === 'light'
//                   ? theme.colors.blackColor
//                   : theme.colors.text
//               }
//               style={{
//                 fontSize: wp('6'),
//                 textAlign: 'center',
//                 marginBottom: hp('2'),
//                 fontWeight: '700',
//                 letterSpacing: 0.5,
//               }}
//               text="Buy Membership"
//             />
//             <CustomFlatList
//               style={{marginBottom: hp('5')}}
//               showsVerticalScrollIndicator={false}
//               data={membershipList}
//               renderItem={MemoizedMembershipItem}
//               keyExtractor={(item, index) => index.toString()}
//               maxToRenderPerBatch={2}
//             />
//           </Container>
//         ) : (
//           <View
//             style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
//             <LoadingSpinner />
//           </View>
//         )}
//       </BackgroundComponent>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   customContent: {
//     paddingTop: hp('2%'),
//   },
//   titleStyle: {
//     fontSize: hp('3%'),
//     fontWeight: '500',
//     color: '#000',
//     paddingBottom: hp('3%'),
//     textAlign: 'center',
//   },
//   paragraphStyle: {
//     fontSize: hp('2.5%'),
//     color: '#000',
//     marginVertical: hp('0.5'),
//   },
//   modalGradient: {
//     borderRadius: 20,
//     overflow: 'hidden',
//     padding: 2,
//   },
//   modalContent: {
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     padding: wp('5%'),
//     borderRadius: 18,
//   },
//   closeIconContainer: {
//     alignItems: 'flex-end',
//     marginBottom: hp('1.5%'),
//   },
//   modalTitle: {
//     fontSize: hp('3%'),
//     fontWeight: '700',
//     color: '#fff',
//     textAlign: 'center',
//     marginBottom: hp('2%'),
//   },
//   sectionHeading: {
//     color: '#fff',
//     fontWeight: '600',
//     fontSize: hp('2.2%'),
//     marginTop: hp('1.5%'),
//   },
//   listText: {
//     color: '#fff',
//     fontSize: hp('2%'),
//     marginVertical: hp('0.5%'),
//   },
// });

// export default SubscribeScreen;



























import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Alert,
  TouchableOpacity,
  Platform,
  ToastAndroid,
  ActivityIndicator,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Container from '../../../components/Container';
import MembershipCustomBox from '../../../components/MembershipCustomBox';
import BottomModal from '../../../components/BottomModal';
import CustomButton from '../../../components/CustomButton';
import {useUserDataFetch} from '../../../request/useRegister';
import {APIURL} from '../../../environment/apiConfig';
import Toast from 'react-native-toast-message';
import {AsyncStorageService} from '../../../utills/asyncstorage';
import {useQueryClient} from '@tanstack/react-query';
import MyIcon from '../../../components/MyIcon';
import DotIcon from 'react-native-vector-icons/Octicons';
import BaseText from '../../../components/BaseText';
import Clipboard from '@react-native-clipboard/clipboard';
import CustomTextInput from '../../../components/CustomTextInput';
import {useIsFocused} from '@react-navigation/native';
import {
  usegetAllCuponCode,
  usergetsubscriptionDetails,
  useSubscriptionServiceQuery,
} from '../../../request/referearn';
import RazorpayCheckout from 'react-native-razorpay';
import {Buffer} from 'buffer'; // Import Buffer for Base64 encoding
import {useThemeContext} from '../../../context/ThemeContext';
import LoadingSpinner from '../../../components/LoadingSpinner';
import LinearGradient from 'react-native-linear-gradient';
import CustomFlatList from '../../../components/CustomFlatList';

interface MembershipData {
  contactView: string;
  details: string;
  extra: string;
  month: string;
  name: string;
  price: string;
  discription: string;
  services1: string;
  services2: string;
  services3: string;
  navigation: any;
}

const generateRazorpayOrderId = async (item: any) => {
  try {
    const credentials = `rzp_live_rwNG1cJwMzkuCO:suAvdqVzFp0ZkcGYf0qvDOP1`;
    const authHeader = `Basic ${Buffer.from(credentials).toString('base64')}`;
    const response = await fetch(`https://api.razorpay.com/v1/orders`, {
      method: 'POST',
      headers: {
        Authorization: authHeader,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: Number(item.discountAmount || item.amount) * 100,
        currency: 'INR',
        receipt: 'receipt#1',
        payment_capture: 1,
      }),
    });
    const result = await response.json();
    // console.log('result id ===>>>',result.id);
    
    if (result.id) return result.id;
    throw new Error('Failed to create order on Razorpay');
  } catch (error) {
    console.error('Order ID generation failed:', error);
    throw error;
  }
};

const SubscribeScreen: React.FC<MembershipData> = ({navigation}) => {
  const {theme, currentThemeApplied} = useThemeContext();
  const queryClient = useQueryClient();
  const isFocused = useIsFocused();
  const [deleteProfileModalVisible, setDeleteProfileModalVisible] =
    useState(false);
  const [membershipData, setMembershipData] = useState<any>(undefined);
  const [couponCode, setCouponCode] = useState('');
  const [couponCodeApplied, setCouponCodeApplied] = useState('');
  const [membershipStatus, setMembershipStatus] = useState<any[]>([]);
  const {data: userInformation} = useUserDataFetch();
  const {
    data: subscriptionData,
    isLoading,
    refetch: subscriptionRefetch,
  } = usergetsubscriptionDetails();

  const {
  data: subscriptionServiceData,
  refetch: subscriptionServiceRefetch,
} = useSubscriptionServiceQuery();


  useEffect(() => {
    setCouponCodeApplied('');
    queryClient.invalidateQueries({queryKey: ['subscription']});
    subscriptionRefetch();
  }, [isFocused]);

  const makePayment = useCallback(
    async (item: any) => {
      console.log('item ======>>',item);
      
      const totalAmount = item.discountAmount || item.amount;
      try {
        const order_id = await generateRazorpayOrderId(item);
        const options = {
          description: 'Subscription payment',
          image: 'https://your-image-url.png',
          currency: 'INR',
          key: 'rzp_live_rwNG1cJwMzkuCO',
          amount: Number(totalAmount) * 100,
          name: 'Parinay Sanskar',
          prefill: {email: '', contact: '', name: userInformation?.username},
          theme: {color: '#F37254'},
          order_id,
        };

        RazorpayCheckout.open(options)
          .then(async data => {
            if (data.razorpay_payment_id) {
              const val = await AsyncStorageService.getUser();
              const response = await fetch(`${APIURL}/auth/user/subscribers`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: `Bearer ${val.token}`,
                },
                body: JSON.stringify({
                  eventType: 'HIDE_PROFILE',
                  subscriptionId: data.razorpay_payment_id,
                  userId: userInformation.userId,
                  contactView: Number(item.contactView),
                  type: item.type,
                  duration: Number(item.duration),
                  cuponCode: couponCodeApplied,
                  description: item.description,
                }),
              });
              const result = await response.text();
              console.log('result ====>>>',result)
              Toast.show({type: 'success', text1: result});
              navigation.navigate('Home', {screen: 'AcceptedScreen'});
              queryClient.invalidateQueries({queryKey: ['subscription']});
              queryClient.invalidateQueries({queryKey: ['phonebook']});
            }
          })
          .catch(err => console.error('Razorpay Error:', err));
      } catch (err) {
        console.error('Make Payment Error:', err);
      }
    },
    [userInformation, couponCodeApplied, navigation, queryClient],
  );

  const handleApplyCoupon = useCallback(async () => {
    if (!couponCode) return;
    try {
      const user = await AsyncStorageService.getUser();
      const response = await fetch(
        `${APIURL}/auth/user/subscriptionDiscount?cuponCode=${couponCode}`,
        {method: 'POST', headers: {Authorization: `Bearer ${user.token}`}},
      );
      const data = await response.json();
      if (data.message === 'Invalid referral code, no discount applied') {
        Toast.show({type: 'success', text1: data.message});
        setCouponCode('');
      } else {
        setCouponCodeApplied(couponCode);
        setMembershipStatus(data.subscriptionDetails);
        setCouponCode('');
      }
    } catch (err) {
      console.log('Coupon Error:', err);
    }
  }, [couponCode]);

  const membershipList = useMemo(
    () =>
      membershipStatus.length > 0 ? membershipStatus : subscriptionData || [],
    [membershipStatus, subscriptionData],
  );
  console.log('membershipList ======>>>>', membershipList);


  const activePlaneName = membershipList
  .filter(item => item.activePlaneName !== null)
  .map(item => item.type); // or use item.activePlaneName if needed

  console.log('activePlaneNames =====>>>',activePlaneName );
  

  
  const openMembershipModal = useCallback((item: any) => {
    setMembershipData(item);
    setDeleteProfileModalVisible(true);
  }, []);
  

  // ✅ Find the active plan amount (if any)
  const activePlan = useMemo(() => membershipList.find(plan => plan.activePlaneName), [membershipList]);
  // console.log('activePlan ======>>>>>>', activePlan);
  
  const activePlanAmount = activePlan ? activePlan.amount : 0;

  const MemoizedMembershipItem = useCallback(
    ({item}: {item: any}) => {

      console.log('activePlanAmount ===>', activePlanAmount);
      console.log('item ===>',item);
      console.log('item ===>',item.type);
      
      console.log('item.amount ===>', item.amount);
      
      
      const isLowerThanActive = activePlanAmount > 0 && item.amount < activePlanAmount;
      // console.log('isLowerThanActive ===>',isLowerThanActive);
      
      const isHigherThanActive = activePlanAmount > 0 && item.amount > activePlanAmount;

      // console.log('isHigherThanActive ===>',isHigherThanActive);
      
      const isActivePlan = activePlanAmount > 0 && item.amount === activePlanAmount;

      // console.log('isActivePlan ===>', isActivePlan);
      
      return (
        <View style={{marginVertical: hp('1.5')}}>
          {/* <MembershipCustomBox
            discountPrice={item.discountAmount}
            title={item.type}
            price={item.amount}
            viewbtn="View Now"
            showActiveBadge={isActivePlan}  
            activePlaneName={activePlan?.type}
            onPress={() => openMembershipModal(item)}
            buybtn={(isActivePlan || isLowerThanActive) ? '' : 'Buy Now'}
            onPressbuy={isActivePlan ? undefined : () => makePayment(item)}
          /> */}
          <MembershipCustomBox
            discountPrice={item.discountAmount}
            title={item.type}
            price={item.amount}
            viewbtn="View Now"
            showActiveBadge={isActivePlan}  
            activePlaneName={activePlaneName}
            onPress={() => openMembershipModal(item)}
            buybtn={(isActivePlan || isLowerThanActive) ? '' : 'Buy Now'}
            onPressbuy={isActivePlan ? undefined : () => makePayment(item)}
          />

        </View>
      );
    },
    [makePayment, openMembershipModal, activePlanAmount],
  );
  console.log('MemoizedMembershipItem ======>>>>>', MemoizedMembershipItem);
  
  return (
    <>
      <BottomModal
        onRequestClose={() => {
          setDeleteProfileModalVisible(false);
        }}
        visible={deleteProfileModalVisible}
        onClose={() => setDeleteProfileModalVisible(false)}>
        <View>
          <View style={{ alignItems: 'flex-end' }}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => {
                setDeleteProfileModalVisible(false);
              }}>
              <MyIcon name="close-circle" size={30} color="#000" />
            </TouchableOpacity>
          </View>
          <Text style={styles.titleStyle}>{membershipData?.type}</Text>

          <Text style={[styles.paragraphStyle, { fontWeight: '600' }]}>
            Price
          </Text>
          <Text style={styles.paragraphStyle}><DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}{membershipData?.discountAmount ? membershipData?.discountAmount : membershipData?.amount}
            Rs</Text>

          <Text style={[styles.paragraphStyle, { fontWeight: '600' }]}>
            Duration
          </Text>
          <Text style={styles.paragraphStyle}><DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}{`${membershipData?.duration} days`}</Text>

          <>
            <Text style={[styles.paragraphStyle, { fontWeight: '600' }]}>
              Services
            </Text>
            <Text style={styles.paragraphStyle}>
              <DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}
              {/* {membershipData?.type} */}
              {membershipData?.description}
            </Text>
            {membershipData?.services1 && <Text style={styles.paragraphStyle}>
              <DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}
              {membershipData?.services1}
            </Text>}
            {membershipData?.services2 && <Text style={styles.paragraphStyle}>
              <DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}
              {membershipData?.services2}
            </Text>}
            {membershipData?.services3 && <Text style={styles.paragraphStyle}>
              <DotIcon name={"dot-fill"} size={18} color={"#000"} /> {''}
              {membershipData?.services3}
            </Text>}
          </>

          {/* <Text style={[styles.paragraphStyle, { fontWeight: '600' }]}>
            Tittle
          </Text>
          <Text style={styles.paragraphStyle}>
            {membershipData?.description}
          </Text> */}
          <CustomButton
            colors={['#E08C3F', '#D82F8A']}
            onPress={() => {
              makePayment(membershipData);
            }}
            title={'Buy Now'}
            disabled={false}
          />
        </View>
      </BottomModal>
      <BackgroundComponent headerShow contentStyles={styles.customContent}>
        {!isLoading ? (
          <Container style={{flex: 1}}>
            <BaseText
              color={
                currentThemeApplied === 'light'
                  ? theme.colors.blackColor
                  : theme.colors.text
              }
              style={{
                fontSize: wp('6'),
                textAlign: 'center',
                marginBottom: hp('2'),
                fontWeight: '700',
                letterSpacing: 0.5,
              }}
              text="Buy Membership"
            />
            <CustomFlatList
              style={{marginBottom: hp('5')}}
              showsVerticalScrollIndicator={false}
              data={membershipList}
              renderItem={MemoizedMembershipItem}
              keyExtractor={(item, index) => index.toString()}
              maxToRenderPerBatch={2}
            />
          </Container>
        ) : (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <LoadingSpinner />
          </View>
        )}
      </BackgroundComponent>
    </>
  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('2%'),
  },
  titleStyle: {
    fontSize: hp('3%'),
    fontWeight: '500',
    color: '#000',
    paddingBottom: hp('3%'),
    textAlign: 'center',
  },
  paragraphStyle: {
    fontSize: hp('2.5%'),
    color: '#000',
    marginVertical: hp('0.5'),
  },
  modalGradient: {
    borderRadius: 20,
    overflow: 'hidden',
    padding: 2,
  },
  modalContent: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: wp('5%'),
    borderRadius: 18,
  },
  closeIconContainer: {
    alignItems: 'flex-end',
    marginBottom: hp('1.5%'),
  },
  modalTitle: {
    fontSize: hp('3%'),
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    marginBottom: hp('2%'),
  },
  sectionHeading: {
    color: '#fff',
    fontWeight: '600',
    fontSize: hp('2.2%'),
    marginTop: hp('1.5%'),
  },
  listText: {
    color: '#fff',
    fontSize: hp('2%'),
    marginVertical: hp('0.5%'),
  },
});

export default SubscribeScreen;
