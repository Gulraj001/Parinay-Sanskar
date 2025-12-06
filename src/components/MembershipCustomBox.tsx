// import React, {ReactNode, useEffect, useRef} from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Platform,
//   StyleSheet,
//   Animated,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import CustomButton from './CustomButton'; // Make sure this import path is correct
// import { COLORS } from '../utills/colors';

// interface MembershipCustomBoxProps {
//   uri?: string;
//   title: string;
//   price: number;
//   discountPrice?: number;
//   onPress: () => void;
//   onPress2: () => void;
//   buybtn: string;
//   disabled?: boolean;
//   style?: any;
//   showActiveBadge?: boolean;
//   children?: ReactNode;
//   activePlaneName?: string;
//   viewbtn: string;
//   onPressbuy: () => void;
// }

// const MembershipCustomBox: React.FC<MembershipCustomBoxProps> = ({
//   discountPrice,
//   title,
//   price,
//   showActiveBadge,
//   viewbtn,
//   buybtn,
//   onPress,
//   onPressbuy,
//   activePlaneName,
//   children,
// }) => {
//   const pulseAnim = useRef(new Animated.Value(1)).current;

//   useEffect(() => {
//     const pulseAnimation = Animated.loop(
//       Animated.sequence([
//         Animated.timing(pulseAnim, {
//           toValue: 1.1,
//           duration: 800,
//           useNativeDriver: true,
//         }),
//         Animated.timing(pulseAnim, {
//           toValue: 1,
//           duration: 800,
//           useNativeDriver: true,
//         }),
//       ]),
//     );
//     pulseAnimation.start();
//     return () => {
//       pulseAnimation.stop();
//     };
//   }, [pulseAnim]);

//   return (
//     <>
//       {showActiveBadge && (
//         <Animated.View
//           style={[
//             styles.activeBadgeContainer,
//             {
//               transform: [{scale: pulseAnim}],
//             },
//           ]}>
//           <Text style={styles.activeBadgeText}>Active</Text>
//         </Animated.View>
//       )}
//       <View style={[styles.container, {borderWidth: showActiveBadge ? 3 : 0, borderColor: showActiveBadge ? '#E08C3F' : ''}]}>
//         <View style={styles.header}>
//           <Text style={styles.title}>{title}</Text>
//           <View style={styles.priceContainer}>
//             {discountPrice && price !== discountPrice ? (
//               <>
//                 <Text style={styles.priceStrikethrough}>₹{price}</Text>
//                 <Text style={styles.discountPrice}>₹{discountPrice}</Text>
//               </>
//             ) : (
//               <Text style={styles.price}>₹{price}</Text>
//             )}
//           </View>
//         </View>
//         {children}
//         <View style={styles.footer}>
//           <TouchableOpacity>
//             <Animated.Text
//               style={[
//                 styles.activePlanText,
//                 {transform: [{scale: pulseAnim}]},
//               ]}>
//               {activePlaneName}
//             </Animated.Text>
//           </TouchableOpacity>

//           <View style={styles.buttonContainer}>
//             <CustomButton
//               gradient={{
//                 width: wp('25'),
//                 height: hp('4.5%'),
//                 borderRadius: wp(2),
//                 marginTop: hp('0%'),
//                 marginRight: wp('3'),
//               }}
//               disabled={false}
//               colors={['#E08C3F', '#D82F8A']}
//               title={viewbtn.toUpperCase()}
//               onPress={onPress}
//               buttonTextStyle={{color: '#fff', fontSize: hp('1.4%')}}
//             />
//             {buybtn !== '' ? (
//               <CustomButton
//                 gradient={{
//                   width: wp('25'),
//                   height: hp('4.5%'),
//                   borderRadius: wp(2),
//                   marginTop: hp('0%'),
//                 }}
//                 disabled={false}
//                 colors={['#E08C3F', '#D82F8A']}
//                 title={buybtn.toUpperCase()}
//                 onPress={onPressbuy}
//                 buttonTextStyle={{color: '#fff', fontSize: hp('1.5%')}}
//               />
//             ) : (
//               <View style={[styles.notApplicableContainer, {backgroundColor : showActiveBadge ? 'black' : ''}]}>
//                 <Text style={styles.notApplicableText}>{showActiveBadge ? 'Applied' : 'Not Applicable'}</Text>
//               </View>
//             )}
//           </View>
//         </View>
//       </View>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   activeBadgeContainer: {
//     position: 'absolute',
//     top: -15,
//     right: 5,
//     backgroundColor: 'rgba(0, 200, 0, 0.9)', // glowing green
//     paddingVertical: 4,
//     paddingHorizontal: 10,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#fff',
//     zIndex: 10,
//     shadowColor: '#00FF7F',
//     shadowOffset: {width: 0, height: 0},
//     shadowOpacity: 0.8,
//     shadowRadius: 10,
//     elevation: 10,
//   },
//   activeBadgeText: {
//     color: 'white',
//     fontWeight: '700',
//     fontSize: hp('1.3%'),
//   },

//   container: {
//     backgroundColor: '#0d2219',
//     paddingHorizontal: wp(3),
//     borderRadius: 15,
//     paddingBottom: wp(5),
//     marginBottom: wp('3'),
//     ...Platform.select({
//       android: {
//         elevation: 2,
//       },
//     }),
//   },

//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingVertical: hp(1.5),
//     borderBottomWidth: 1,
//     borderBottomColor: '#e9e9e9',
//   },
//   title: {
//     color: 'rgba(255, 255, 255, 0.92)',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//     letterSpacing: 0.5,
//   },
//   priceContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   priceStrikethrough: {
//     color: 'rgba(255, 255, 255, 0.6)',
//     fontSize: hp('1.8%'),
//     textDecorationLine: 'line-through',
//     marginRight: wp('2'),
//   },
//   price: {
//     color: '#fff',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//   },
//   discountPrice: {
//     color: '#FFD700',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: hp('1.5%'),
//   },
//   activePlanText: {
//     color: '#fff',
//     fontWeight: '500',
//     fontSize: hp('1.7%'),
//     width: wp('30'),
//   },
//   buttonContainer: {
//     marginTop: wp(5),
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   notApplicableContainer: {
//     width: wp('26'),
//     height: hp('4.5%'),
//     borderRadius: wp(2),
//     borderWidth: 1,
//     borderColor: '#FFD700',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255, 215, 0, 0.1)',
//   },
//   notApplicableText: {
//     color: '#FFD700',
//     fontSize: hp('1.2%'),
//     fontWeight: '600',
//   },

// });

// export default MembershipCustomBox;

// correctly working

// import React, {ReactNode, useEffect, useRef} from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Platform,
//   StyleSheet,
//   Animated,
//   Alert,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import CustomButton from './CustomButton'; // Make sure this import path is correct
// import {COLORS} from '../utills/colors';

// interface MembershipCustomBoxProps {
//   uri?: string;
//   title: string;
//   price: number;
//   discountPrice?: number;
//   onPress: () => void;
//   onPress2: () => void;
//   buybtn: string;
//   disabled?: boolean;
//   style?: any;
//   showActiveBadge?: boolean;
//   children?: ReactNode;
//   activePlaneName?: string;
//   viewbtn: string;
//   onPressbuy: () => void;
// }

// const MembershipCustomBox: React.FC<MembershipCustomBoxProps> = ({
//   discountPrice,
//   title,
//   price,
//   showActiveBadge,
//   viewbtn,
//   buybtn,
//   onPress,
//   onPressbuy,
//   activePlaneName,
//   children,
// }) => {
//   console.log('activePlaneName ======>>>>>>',activePlaneName,)
//   const pulseAnim = useRef(new Animated.Value(1)).current;

//   useEffect(() => {
//     const pulseAnimation = Animated.loop(
//       Animated.sequence([
//         Animated.timing(pulseAnim, {
//           toValue: 1.1,
//           duration: 800,
//           useNativeDriver: true,
//         }),
//         Animated.timing(pulseAnim, {
//           toValue: 1,
//           duration: 800,
//           useNativeDriver: true,
//         }),
//       ]),
//     );
//     pulseAnimation.start();
//     return () => {
//       pulseAnimation.stop();
//     };
//   }, [pulseAnim]);

//   return (
//     <>
//       {showActiveBadge && (
//         <Animated.View
//           style={[
//             styles.activeBadgeContainer,
//             {
//               transform: [{scale: pulseAnim}],
//             },
//           ]}>
//           <Text style={styles.activeBadgeText}>Active</Text>
//         </Animated.View>
//       )}
//       <View
//         style={[
//           styles.container,
//           {
//             borderWidth: showActiveBadge ? 3 : 0,
//             borderColor: showActiveBadge ? '#E08C3F' : '',
//           },
//         ]}>
//         <View style={styles.header}>
//           <Text style={styles.title}>{title}</Text>
//           <View style={styles.priceContainer}>
//             {discountPrice && price !== discountPrice ? (
//               <>
//                 <Text style={styles.priceStrikethrough}>₹{price}</Text>
//                 <Text style={styles.discountPrice}>₹{discountPrice}</Text>
//               </>
//             ) : (
//               <Text style={styles.price}>₹{price}</Text>
//             )}
//           </View>
//         </View>
//         {children}
//         <View style={styles.footer}>
//           <TouchableOpacity>
//             {/* <Animated.Text
//               style={[
//                 styles.activePlanText,
//                 {transform: [{scale: pulseAnim}]},
//               ]}>
//               {activePlaneName}
//             </Animated.Text> */}
//           </TouchableOpacity>

//           <View style={styles.buttonContainer}>
//             <CustomButton
//               gradient={{
//                 width: wp('25'),
//                 height: hp('4.5%'),
//                 borderRadius: wp(2),
//                 marginTop: hp('0%'),
//                 marginRight: wp('3'),
//               }}
//               disabled={false}
//               colors={['#E08C3F', '#D82F8A']}
//               title={viewbtn.toUpperCase()}
//               onPress={onPress}
//               buttonTextStyle={{color: '#fff', fontSize: hp('1.4%')}}
//             />
//             {buybtn !== '' ? (
//               <CustomButton
//                 gradient={{
//                   width: wp('25'),
//                   height: hp('4.5%'),
//                   borderRadius: wp(2),
//                   marginTop: hp('0%'),
//                 }}
//                 disabled={false}
//                 colors={['#E08C3F', '#D82F8A']}
//                 title={buybtn.toUpperCase()}
//                 onPress={onPressbuy}
//                 buttonTextStyle={{color: '#fff', fontSize: hp('1.5%')}}
//               />
//             ) : showActiveBadge ? (
//               <View
//                 style={[
//                   styles.notApplicableContainer,
//                   {backgroundColor: 'black'},
//                 ]}>
//                 <Text style={styles.notApplicableText}>Applied</Text>
//               </View>
//             ) : (
//               <TouchableOpacity
//                 onPress={() =>
//                   Alert.alert(
//                     'Notice',
//                     'You have already purchased a higher plan.',
//                   )
//                 }
//                 style={styles.notApplicableContainer}>
//                 <Text style={styles.notApplicableText}>Not Applicable</Text>
//               </TouchableOpacity>
//             )}
//           </View>
//         </View>
//       </View>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   activeBadgeContainer: {
//     position: 'absolute',
//     top: -15,
//     right: 5,
//     backgroundColor: 'rgba(0, 200, 0, 0.9)', // glowing green
//     paddingVertical: 4,
//     paddingHorizontal: 10,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#fff',
//     zIndex: 10,
//     shadowColor: '#00FF7F',
//     shadowOffset: {width: 0, height: 0},
//     shadowOpacity: 0.8,
//     shadowRadius: 10,
//     elevation: 10,
//   },
//   activeBadgeText: {
//     color: 'white',
//     fontWeight: '700',
//     fontSize: hp('1.3%'),
//   },
//   container: {
//     backgroundColor: '#0d2219',
//     paddingHorizontal: wp(3),
//     borderRadius: 15,
//     paddingBottom: wp(5),
//     marginBottom: wp('3'),
//     ...Platform.select({
//       android: {
//         elevation: 2,
//       },
//     }),
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingVertical: hp(1.5),
//     borderBottomWidth: 1,
//     borderBottomColor: '#e9e9e9',
//   },
//   title: {
//     color: 'rgba(255, 255, 255, 0.92)',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//     letterSpacing: 0.5,
//   },
//   priceContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   priceStrikethrough: {
//     color: 'rgba(255, 255, 255, 0.6)',
//     fontSize: hp('1.8%'),
//     textDecorationLine: 'line-through',
//     marginRight: wp('2'),
//   },
//   price: {
//     color: '#fff',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//   },
//   discountPrice: {
//     color: '#FFD700',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: hp('1.5%'),
//   },
//   activePlanText: {
//     color: '#fff',
//     fontWeight: '500',
//     fontSize: hp('1.7%'),
//     width: wp('30'),
//   },
//   buttonContainer: {
//     marginTop: wp(5),
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   notApplicableContainer: {
//     width: wp('26'),
//     height: hp('4.5%'),
//     borderRadius: wp(2),
//     borderWidth: 1,
//     borderColor: '#FFD700',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255, 215, 0, 0.1)',
//   },
//   notApplicableText: {
//     color: '#FFD700',
//     fontSize: hp('1.2%'),
//     fontWeight: '600',
//   },
// });

// export default MembershipCustomBox;

// perfectly working then above

// import React, {ReactNode, useEffect, useRef} from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Platform,
//   StyleSheet,
//   Animated,
//   Alert,
// } from 'react-native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import CustomButton from './CustomButton';
// import {COLORS} from '../utills/colors';

// interface MembershipCustomBoxProps {
//   uri?: string;
//   title: string;
//   price: number;
//   discountPrice?: number;
//   onPress: () => void;
//   onPress2: () => void;
//   buybtn: string;
//   disabled?: boolean;
//   style?: any;
//   showActiveBadge?: boolean;
//   children?: ReactNode;
//   activePlaneName?: string;
//   viewbtn: string;
//   onPressbuy: () => void;
// }

// const MembershipCustomBox: React.FC<MembershipCustomBoxProps> = ({
//   discountPrice,
//   title,
//   price,
//   showActiveBadge,
//   viewbtn,
//   buybtn,
//   onPress,
//   onPressbuy,
//   activePlaneName,
//   children,
// }) => {
//   const pulseAnim = useRef(new Animated.Value(1)).current;
//   console.log('activePlaneName ======>>>>>>',activePlaneName)
//   useEffect(() => {
//     const pulseAnimation = Animated.loop(
//       Animated.sequence([
//         Animated.timing(pulseAnim, {
//           toValue: 1.1,
//           duration: 800,
//           useNativeDriver: true,
//         }),
//         Animated.timing(pulseAnim, {
//           toValue: 1,
//           duration: 800,
//           useNativeDriver: true,
//         }),
//       ])
//     );
//     pulseAnimation.start();
//     return () => {
//       pulseAnimation.stop();
//     };
//   }, [pulseAnim]);

//   // 👇 New logic for last 2 plans (Astro or Relationship Counsellor)
//   const isSpecialPlan = title === 'Astro' || title === 'Relationship Counsellor';
//   const isSpecialPlanApplied = activePlaneName === title;

//   return (
//     <>
//       {showActiveBadge && (
//         <Animated.View
//           style={[
//             styles.activeBadgeContainer,
//             {
//               transform: [{scale: pulseAnim}],
//             },
//           ]}>
//           <Text style={styles.activeBadgeText}>Active</Text>
//         </Animated.View>
//       )}
//       <View
//         style={[
//           styles.container,
//           {
//             borderWidth: showActiveBadge ? 3 : 0,
//             borderColor: showActiveBadge ? '#E08C3F' : '',
//           },
//         ]}>
//         <View style={styles.header}>
//           <Text style={styles.title}>{title}</Text>
//           <View style={styles.priceContainer}>
//             {discountPrice && price !== discountPrice ? (
//               <>
//                 <Text style={styles.priceStrikethrough}>₹{price}</Text>
//                 <Text style={styles.discountPrice}>₹{discountPrice}</Text>
//               </>
//             ) : (
//               <Text style={styles.price}>₹{price}</Text>
//             )}
//           </View>
//         </View>
//         {children}
//         <View style={styles.footer}>
//           <TouchableOpacity />
//           <View style={styles.buttonContainer}>
//             <CustomButton
//               gradient={{
//                 width: wp('25'),
//                 height: hp('4.5%'),
//                 borderRadius: wp(2),
//                 marginTop: hp('0%'),
//                 marginRight: wp('3'),
//               }}
//               disabled={false}
//               colors={['#E08C3F', '#D82F8A']}
//               title={viewbtn.toUpperCase()}
//               onPress={onPress}
//               buttonTextStyle={{color: '#fff', fontSize: hp('1.4%')}}
//             />

//             {buybtn !== '' ? (
//               <CustomButton
//                 gradient={{
//                   width: wp('25'),
//                   height: hp('4.5%'),
//                   borderRadius: wp(2),
//                   marginTop: hp('0%'),
//                 }}
//                 disabled={false}
//                 colors={['#E08C3F', '#D82F8A']}
//                 title={buybtn.toUpperCase()}
//                 onPress={onPressbuy}
//                 buttonTextStyle={{color: '#fff', fontSize: hp('1.5%')}}
//               />
//             ) : isSpecialPlan && isSpecialPlanApplied ? (
//               <View
//                 style={[
//                   styles.notApplicableContainer,
//                   {backgroundColor: 'black'},
//                 ]}>
//                 <Text style={styles.notApplicableText}>Applied</Text>
//               </View>
//             ) : isSpecialPlan ? (
//               <CustomButton
//                 gradient={{
//                   width: wp('25'),
//                   height: hp('4.5%'),
//                   borderRadius: wp(2),
//                   marginTop: hp('0%'),
//                 }}
//                 disabled={false}
//                 colors={['#E08C3F', '#D82F8A']}
//                 title={'BUY NOW'}
//                 onPress={onPressbuy}
//                 buttonTextStyle={{color: '#fff', fontSize: hp('1.5%')}}
//               />
//             ) : showActiveBadge ? (
//               <View
//                 style={[
//                   styles.notApplicableContainer,
//                   {backgroundColor: 'black'},
//                 ]}>
//                 <Text style={styles.notApplicableText}>Applied</Text>
//               </View>
//             ) : (
//               <TouchableOpacity
//                 onPress={() =>
//                   Alert.alert(
//                     'Notice',
//                     'You have already purchased a higher plan.'
//                   )
//                 }
//                 style={styles.notApplicableContainer}>
//                 <Text style={styles.notApplicableText}>Not Applicable</Text>
//               </TouchableOpacity>
//             )}
//           </View>
//         </View>
//       </View>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   activeBadgeContainer: {
//     position: 'absolute',
//     top: -15,
//     right: 5,
//     backgroundColor: 'rgba(0, 200, 0, 0.9)',
//     paddingVertical: 4,
//     paddingHorizontal: 10,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#fff',
//     zIndex: 10,
//     shadowColor: '#00FF7F',
//     shadowOffset: {width: 0, height: 0},
//     shadowOpacity: 0.8,
//     shadowRadius: 10,
//     elevation: 10,
//   },
//   activeBadgeText: {
//     color: 'white',
//     fontWeight: '700',
//     fontSize: hp('1.3%'),
//   },
//   container: {
//     backgroundColor: '#0d2219',
//     paddingHorizontal: wp(3),
//     borderRadius: 15,
//     paddingBottom: wp(5),
//     marginBottom: wp('3'),
//     ...Platform.select({
//       android: {
//         elevation: 2,
//       },
//     }),
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingVertical: hp(1.5),
//     borderBottomWidth: 1,
//     borderBottomColor: '#e9e9e9',
//   },
//   title: {
//     color: 'rgba(255, 255, 255, 0.92)',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//     letterSpacing: 0.5,
//   },
//   priceContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   priceStrikethrough: {
//     color: 'rgba(255, 255, 255, 0.6)',
//     fontSize: hp('1.8%'),
//     textDecorationLine: 'line-through',
//     marginRight: wp('2'),
//   },
//   price: {
//     color: '#fff',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//   },
//   discountPrice: {
//     color: '#FFD700',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: hp('1.5%'),
//   },
//   buttonContainer: {
//     marginTop: wp(5),
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   notApplicableContainer: {
//     width: wp('26'),
//     height: hp('4.5%'),
//     borderRadius: wp(2),
//     borderWidth: 1,
//     borderColor: '#FFD700',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255, 215, 0, 0.1)',
//   },
//   notApplicableText: {
//     color: '#FFD700',
//     fontSize: hp('1.2%'),
//     fontWeight: '600',
//   },
// });

// export default MembershipCustomBox;






















// Perfectly working then above

// import React, {ReactNode, useEffect, useRef} from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Platform,
//   StyleSheet,
//   Animated,
//   Alert,
// } from 'react-native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import CustomButton from './CustomButton';
// import {COLORS} from '../utills/colors';

// interface MembershipCustomBoxProps {
//   uri?: string;
//   title: string;
//   price: number;
//   discountPrice?: number;
//   onPress: () => void;
//   onPress2: () => void;
//   buybtn: string;
//   disabled?: boolean;
//   style?: any;
//   showActiveBadge?: boolean;
//   children?: ReactNode;
//   activePlaneName?: string;
//   viewbtn: string;
//   onPressbuy: () => void;
// }

// const MembershipCustomBox: React.FC<MembershipCustomBoxProps> = ({
//   discountPrice,
//   title,
//   price,
//   showActiveBadge,
//   viewbtn,
//   buybtn,
//   onPress,
//   onPressbuy,
//   activePlaneName,
//   children,
// }) => {
//   const pulseAnim = useRef(new Animated.Value(1)).current;
//   console.log('activePlaneName ======>>>>>>',activePlaneName)
//   // console.log('------------------------------------------------------------------------');
  
//   useEffect(() => {
//     const pulseAnimation = Animated.loop(
//       Animated.sequence([
//         Animated.timing(pulseAnim, {
//           toValue: 1.1,
//           duration: 800,
//           useNativeDriver: true,
//         }),
//         Animated.timing(pulseAnim, {
//           toValue: 1,
//           duration: 800,
//           useNativeDriver: true,
//         }),
//       ])
//     );
//     pulseAnimation.start();
//     return () => {
//       pulseAnimation.stop();
//     };
//   }, [pulseAnim]);

//   const isSpecialPlan = title === 'Astro' || title === 'Relationship Counsellor';
//   const isSpecialPlanApplied = activePlaneName === title;

//   console.log('title ===>', title);
  
//   console.log('isSpecialPlan ===>', isSpecialPlan);
//   console.log('isSpecialPlanApplied ===>', isSpecialPlanApplied);
  

//   // ✅ Add this logic to cover special plans for border + badge
//   const isActive = showActiveBadge || activePlaneName === title;

//   return (
//     <>
//       {isActive && (
//         <Animated.View
//           style={[
//             styles.activeBadgeContainer,
//             {
//               transform: [{scale: pulseAnim}],
//             },
//           ]}>
//           <Text style={styles.activeBadgeText}>Active</Text>
//         </Animated.View>
//       )}
//       <View
//         style={[
//           styles.container,
//           {
//             borderWidth: isActive ? 3 : 0,
//             borderColor: isActive ? '#E08C3F' : '',
//           },
//         ]}>
//         <View style={styles.header}>
//           <Text style={styles.title}>{title}</Text>
//           <View style={styles.priceContainer}>
//             {discountPrice && price !== discountPrice ? (
//               <>
//                 <Text style={styles.priceStrikethrough}>₹{price}</Text>
//                 <Text style={styles.discountPrice}>₹{discountPrice}</Text>
//               </>
//             ) : (
//               <Text style={styles.price}>₹{price}</Text>
//             )}
//           </View>
//         </View>
//         {children}
//         <View style={styles.footer}>
//           <TouchableOpacity />
//           <View style={styles.buttonContainer}>
//             <CustomButton
//               gradient={{
//                 width: wp('25'),
//                 height: hp('4.5%'),
//                 borderRadius: wp(2),
//                 marginTop: hp('0%'),
//                 marginRight: wp('3'),
//               }}
//               disabled={false}
//               colors={['#E08C3F', '#D82F8A']}
//               title={viewbtn.toUpperCase()}
//               onPress={onPress}
//               buttonTextStyle={{color: '#fff', fontSize: hp('1.4%')}}
//             />

//             {buybtn !== '' ? (
//               <CustomButton
//                 gradient={{
//                   width: wp('25'),
//                   height: hp('4.5%'),
//                   borderRadius: wp(2),
//                   marginTop: hp('0%'),
//                 }}
//                 disabled={false}
//                 colors={['#E08C3F', '#D82F8A']}
//                 title={buybtn.toUpperCase()}
//                 onPress={onPressbuy}
//                 buttonTextStyle={{color: '#fff', fontSize: hp('1.5%')}}
//               />
//             ) : isSpecialPlan && isSpecialPlanApplied ? (
//               <View
//                 style={[
//                   styles.notApplicableContainer,
//                   {backgroundColor: 'black'},
//                 ]}>
//                 <Text style={styles.notApplicableText}>Applied</Text>
//               </View>
//             ) : isSpecialPlan ? (
//               <CustomButton
//                 gradient={{
//                   width: wp('25'),
//                   height: hp('4.5%'),
//                   borderRadius: wp(2),
//                   marginTop: hp('0%'),
//                 }}
//                 disabled={false}
//                 colors={['#E08C3F', '#D82F8A']}
//                 title={'BUY NOW'}
//                 onPress={onPressbuy}
//                 buttonTextStyle={{color: '#fff', fontSize: hp('1.5%')}}
//               />
//             ) : isActive ? (
//               <View
//                 style={[
//                   styles.notApplicableContainer,
//                   {backgroundColor: 'black'},
//                 ]}>
//                 <Text style={styles.notApplicableText}>Applied</Text>
//               </View>
//             ) : (
//               <TouchableOpacity
//                 onPress={() =>
//                   Alert.alert(
//                     'Notice',
//                     'You have already purchased a higher plan.'
//                   )
//                 }
//                 style={styles.notApplicableContainer}>
//                 <Text style={styles.notApplicableText}>Not Applicable</Text>
//               </TouchableOpacity>
//             )}
//           </View>
//         </View>
//       </View>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   activeBadgeContainer: {
//     position: 'absolute',
//     top: -15,
//     right: 5,
//     backgroundColor: 'rgba(0, 200, 0, 0.9)',
//     paddingVertical: 4,
//     paddingHorizontal: 10,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#fff',
//     zIndex: 10,
//     shadowColor: '#00FF7F',
//     shadowOffset: {width: 0, height: 0},
//     shadowOpacity: 0.8,
//     shadowRadius: 10,
//     elevation: 10,
//   },
//   activeBadgeText: {
//     color: 'white',
//     fontWeight: '700',
//     fontSize: hp('1.3%'),
//   },
//   container: {
//     backgroundColor: '#0d2219',
//     paddingHorizontal: wp(3),
//     borderRadius: 15,
//     paddingBottom: wp(5),
//     marginBottom: wp('3'),
//     ...Platform.select({
//       android: {
//         elevation: 2,
//       },
//     }),
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingVertical: hp(1.5),
//     borderBottomWidth: 1,
//     borderBottomColor: '#e9e9e9',
//   },
//   title: {
//     color: 'rgba(255, 255, 255, 0.92)',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//     letterSpacing: 0.5,
//   },
//   priceContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   priceStrikethrough: {
//     color: 'rgba(255, 255, 255, 0.6)',
//     fontSize: hp('1.8%'),
//     textDecorationLine: 'line-through',
//     marginRight: wp('2'),
//   },
//   price: {
//     color: '#fff',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//   },
//   discountPrice: {
//     color: '#FFD700',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: hp('1.5%'),
//   },
//   buttonContainer: {
//     marginTop: wp(5),
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   notApplicableContainer: {
//     width: wp('26'),
//     height: hp('4.5%'),
//     borderRadius: wp(2),
//     borderWidth: 1,
//     borderColor: '#FFD700',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255, 215, 0, 0.1)',
//   },
//   notApplicableText: {
//     color: '#FFD700',
//     fontSize: hp('1.2%'),
//     fontWeight: '600',
//   },
// });

// export default MembershipCustomBox;






























// import React, {ReactNode, useEffect, useRef} from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Platform,
//   StyleSheet,
//   Animated,
//   Alert,
// } from 'react-native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import CustomButton from './CustomButton';

// interface MembershipCustomBoxProps {
//   uri?: string;
//   title: string;
//   price: number;
//   discountPrice?: number;
//   onPress: () => void;
//   onPress2?: () => void;
//   buybtn: string;
//   disabled?: boolean;
//   style?: any;
//   showActiveBadge?: boolean;
//   children?: ReactNode;
//   activePlaneName?: string;
//   viewbtn: string;
//   onPressbuy: () => void;
// }

// const MembershipCustomBox: React.FC<MembershipCustomBoxProps> = ({
//   discountPrice,
//   title,
//   price,
//   showActiveBadge,
//   viewbtn,
//   buybtn,
//   onPress,
//   onPressbuy,
//   activePlaneName,
//   children,
// }) => {
//   const pulseAnim = useRef(new Animated.Value(1)).current;

  
//   useEffect(() => {
//     const pulseAnimation = Animated.loop(
//       Animated.sequence([
//         Animated.timing(pulseAnim, {
//           toValue: 1.1,
//           duration: 800,
//           useNativeDriver: true,
//         }),
//         Animated.timing(pulseAnim, {
//           toValue: 1,
//           duration: 800,
//           useNativeDriver: true,
//         }),
//       ])
//     );
//     pulseAnimation.start();
//     return () => {
//       pulseAnimation.stop();
//     };
//   }, [pulseAnim]);

//   const isSpecialPlan =
//     title === 'Astro' || title === 'Relationship Counsellor';
//   const isSpecialPlanApplied = activePlaneName === title;

//   const planOrder = ['Basic', 'Bronze', 'Silver', 'Gold', 'Diamond'];
//   const currentPlanIndex = planOrder.indexOf(title);
//   const activePlanIndex = planOrder.indexOf(activePlaneName ?? '');

//   const isActive = showActiveBadge || activePlaneName === title;

//   const shouldShowNotApplicable =
//     !isSpecialPlan &&
//     !isActive &&
//     activePlanIndex !== -1 &&
//     currentPlanIndex !== -1 &&
//     currentPlanIndex < activePlanIndex;

//   return (
//     <>
//       {isActive && (
//         <Animated.View
//           style={[
//             styles.activeBadgeContainer,
//             {
//               transform: [{scale: pulseAnim}],
//             },
//           ]}>
//           <Text style={styles.activeBadgeText}>Active</Text>
//         </Animated.View>
//       )}
//       <View
//         style={[
//           styles.container,
//           {
//             borderWidth: isActive ? 3 : 0,
//             borderColor: isActive ? '#E08C3F' : '',
//           },
//         ]}>
//         <View style={styles.header}>
//           <Text style={styles.title}>{title}</Text>
//           <View style={styles.priceContainer}>
//             {discountPrice && price !== discountPrice ? (
//               <>
//                 <Text style={styles.priceStrikethrough}>₹{price}</Text>
//                 <Text style={styles.discountPrice}>₹{discountPrice}</Text>
//               </>
//             ) : (
//               <Text style={styles.price}>₹{price}</Text>
//             )}
//           </View>
//         </View>

//         {children}

//         <View style={styles.footer}>
//           <TouchableOpacity />
//           <View style={styles.buttonContainer}>
//             {/* View Now */}
//             <CustomButton
//               gradient={{
//                 width: wp('25'),
//                 height: hp('4.5%'),
//                 borderRadius: wp(2),
//                 marginTop: hp('0%'),
//                 marginRight: wp('3'),
//               }}
//               disabled={false}
//               colors={['#E08C3F', '#D82F8A']}
//               title={viewbtn.toUpperCase()}
//               onPress={onPress}
//               buttonTextStyle={{color: '#fff', fontSize: hp('1.4%')}}
//             />

//             {/* Buy / Applied / Not Applicable */}
//             {buybtn !== '' ? (
//               <CustomButton
//                 gradient={{
//                   width: wp('25'),
//                   height: hp('4.5%'),
//                   borderRadius: wp(2),
//                   marginTop: hp('0%'),
//                 }}
//                 disabled={false}
//                 colors={['#E08C3F', '#D82F8A']}
//                 title={buybtn.toUpperCase()}
//                 onPress={onPressbuy}
//                 buttonTextStyle={{color: '#fff', fontSize: hp('1.5%')}}
//               />
//             ) : isSpecialPlan && isSpecialPlanApplied ? (
//               <View
//                 style={[
//                   styles.notApplicableContainer,
//                   {backgroundColor: 'black'},
//                 ]}>
//                 <Text style={styles.notApplicableText}>Applied</Text>
//               </View>
//             ) : isSpecialPlan ? (
//               <CustomButton
//                 gradient={{
//                   width: wp('25'),
//                   height: hp('4.5%'),
//                   borderRadius: wp(2),
//                   marginTop: hp('0%'),
//                 }}
//                 disabled={false}
//                 colors={['#E08C3F', '#D82F8A']}
//                 title={'BUY NOW'}
//                 onPress={onPressbuy}
//                 buttonTextStyle={{color: '#fff', fontSize: hp('1.5%')}}
//               />
//             ) : isActive ? (
//               <View
//                 style={[
//                   styles.notApplicableContainer,
//                   {backgroundColor: 'black'},
//                 ]}>
//                 <Text style={styles.notApplicableText}>Applied</Text>
//               </View>
//             ) : shouldShowNotApplicable ? (
//               <TouchableOpacity
//                 onPress={() =>
//                   Alert.alert(
//                     'Notice',
//                     'You have already purchased a higher plan.'
//                   )
//                 }
//                 style={styles.notApplicableContainer}>
//                 <Text style={styles.notApplicableText}>Not Applicable</Text>
//               </TouchableOpacity>
//             ) : (
//               <CustomButton
//                 gradient={{
//                   width: wp('25'),
//                   height: hp('4.5%'),
//                   borderRadius: wp(2),
//                   marginTop: hp('0%'),
//                 }}
//                 disabled={false}
//                 colors={['#E08C3F', '#D82F8A']}
//                 title={'BUY NOW'}
//                 onPress={onPressbuy}
//                 buttonTextStyle={{color: '#fff', fontSize: hp('1.5%')}}
//               />
//             )}
//           </View>
//         </View>
//       </View>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   activeBadgeContainer: {
//     position: 'absolute',
//     top: -15,
//     right: 5,
//     backgroundColor: 'rgba(0, 200, 0, 0.9)',
//     paddingVertical: 4,
//     paddingHorizontal: 10,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#fff',
//     zIndex: 10,
//     shadowColor: '#00FF7F',
//     shadowOffset: {width: 0, height: 0},
//     shadowOpacity: 0.8,
//     shadowRadius: 10,
//     elevation: 10,
//   },
//   activeBadgeText: {
//     color: 'white',
//     fontWeight: '700',
//     fontSize: hp('1.3%'),
//   },
//   container: {
//     backgroundColor: '#0d2219',
//     paddingHorizontal: wp(3),
//     borderRadius: 15,
//     paddingBottom: wp(5),
//     marginBottom: wp('3'),
//     ...Platform.select({
//       android: {
//         elevation: 2,
//       },
//     }),
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingVertical: hp(1.5),
//     borderBottomWidth: 1,
//     borderBottomColor: '#e9e9e9',
//   },
//   title: {
//     color: 'rgba(255, 255, 255, 0.92)',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//     letterSpacing: 0.5,
//   },
//   priceContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   priceStrikethrough: {
//     color: 'rgba(255, 255, 255, 0.6)',
//     fontSize: hp('1.8%'),
//     textDecorationLine: 'line-through',
//     marginRight: wp('2'),
//   },
//   price: {
//     color: '#fff',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//   },
//   discountPrice: {
//     color: '#FFD700',
//     fontSize: hp('2%'),
//     fontWeight: '700',
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: hp('1.5%'),
//   },
//   buttonContainer: {
//     marginTop: wp(5),
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   notApplicableContainer: {
//     width: wp('26'),
//     height: hp('4.5%'),
//     borderRadius: wp(2),
//     borderWidth: 1,
//     borderColor: '#FFD700',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255, 215, 0, 0.1)',
//   },
//   notApplicableText: {
//     color: '#FFD700',
//     fontSize: hp('1.2%'),
//     fontWeight: '600',
//   },
// });

// export default MembershipCustomBox;




















import React, { ReactNode, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Platform,
  StyleSheet,
  Animated,
  Alert,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomButton from './CustomButton';

interface MembershipCustomBoxProps {
  uri?: string;
  title: string;
  price: number;
  discountPrice?: number;
  onPress: () => void;
  onPress2?: () => void;
  buybtn: string;
  disabled?: boolean;
  style?: any;
  showActiveBadge?: boolean;
  children?: ReactNode;
  activePlaneName?: string[]; // The full array of active plans
  viewbtn: string;
  onPressbuy: () => void;
}

const MembershipCustomBox: React.FC<MembershipCustomBoxProps> = ({
  discountPrice,
  title,
  price,
  showActiveBadge,
  viewbtn,
  buybtn,
  onPress,
  onPressbuy,
  activePlaneName = [],
  children,
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    pulseAnimation.start();
    return () => {
      pulseAnimation.stop();
    };
  }, [pulseAnim]);

  const isSpecialPlan =
    title === 'Astro' || title === 'Relationship Counsellor';
  const isSpecialPlanApplied = activePlaneName.includes(title);

  const planOrder = ['Basic', 'Bronze', 'Silver', 'Gold', 'Diamond'];
  const currentPlanIndex = planOrder.indexOf(title);

  const activePlanIndexes = activePlaneName
    .map(p => planOrder.indexOf(p))
    .filter(i => i !== -1);

  const highestActivePlanIndex =
    activePlanIndexes.length > 0 ? Math.max(...activePlanIndexes) : -1;

  const isStandardPlanActive = activePlanIndexes.length > 0;

  const isActive =
    showActiveBadge || activePlaneName.includes(title);

  const shouldShowNotApplicable =
    !isSpecialPlan &&
    !isActive &&
    currentPlanIndex !== -1 &&
    highestActivePlanIndex !== -1 &&
    currentPlanIndex < highestActivePlanIndex;

  const shouldShowBuyNow =
    !isSpecialPlan &&
    !isActive &&
    currentPlanIndex !== -1 &&
    (highestActivePlanIndex === -1 || currentPlanIndex > highestActivePlanIndex);

  return (
    <>
      {isActive && (
        <Animated.View
          style={[
            styles.activeBadgeContainer,
            {
              transform: [{ scale: pulseAnim }],
            },
          ]}>
          <Text style={styles.activeBadgeText}>Active</Text>
        </Animated.View>
      )}

      <View
        style={[
          styles.container,
          {
            borderWidth: isActive ? 3 : 0,
            borderColor: isActive ? '#E08C3F' : '',
          },
        ]}>
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.priceContainer}>
            {discountPrice && price !== discountPrice ? (
              <>
                <Text style={styles.priceStrikethrough}>₹{price}</Text>
                <Text style={styles.discountPrice}>₹{discountPrice}</Text>
              </>
            ) : (
              <Text style={styles.price}>₹{price}</Text>
            )}
          </View>
        </View>

        {children}

        <View style={styles.footer}>
          <TouchableOpacity />
          <View style={styles.buttonContainer}>
            {/* View Now */}
            <CustomButton
              gradient={{
                width: wp('25'),
                height: hp('4.5%'),
                borderRadius: wp(2),
                marginTop: hp('0%'),
                marginRight: wp('3'),
              }}
              disabled={false}
              colors={['#E08C3F', '#D82F8A']}
              title={viewbtn.toUpperCase()}
              onPress={onPress}
              buttonTextStyle={{ color: '#fff', fontSize: hp('1.4%') }}
            />

            {/* Special Plans */}
            {isSpecialPlan ? (
              isSpecialPlanApplied ? (
                <View style={[styles.notApplicableContainer, { backgroundColor: 'black' }]}>
                  <Text style={styles.notApplicableText}>Applied</Text>
                </View>
              ) : (
                <CustomButton
                  gradient={{
                    width: wp('25'),
                    height: hp('4.5%'),
                    borderRadius: wp(2),
                    marginTop: hp('0%'),
                  }}
                  disabled={false}
                  colors={['#E08C3F', '#D82F8A']}
                  title={'BUY NOW'}
                  onPress={onPressbuy}
                  buttonTextStyle={{ color: '#fff', fontSize: hp('1.5%') }}
                />
              )
            ) : isActive ? (
              <View style={[styles.notApplicableContainer, { backgroundColor: 'black' }]}>
                <Text style={styles.notApplicableText}>Applied</Text>
              </View>
            ) : shouldShowNotApplicable ? (
              <TouchableOpacity
                onPress={() =>
                  Alert.alert(
                    'Notice',
                    'You have already purchased a higher plan.'
                  )
                }
                style={styles.notApplicableContainer}>
                <Text style={styles.notApplicableText}>Not Applicable</Text>
              </TouchableOpacity>
            ) : shouldShowBuyNow ? (
              <CustomButton
                gradient={{
                  width: wp('25'),
                  height: hp('4.5%'),
                  borderRadius: wp(2),
                  marginTop: hp('0%'),
                }}
                disabled={false}
                colors={['#E08C3F', '#D82F8A']}
                title={'BUY NOW'}
                onPress={onPressbuy}
                buttonTextStyle={{ color: '#fff', fontSize: hp('1.5%') }}
              />
            ) : null}
          </View>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  activeBadgeContainer: {
    position: 'absolute',
    top: -15,
    right: 5,
    backgroundColor: 'rgba(0, 200, 0, 0.9)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#fff',
    zIndex: 10,
    shadowColor: '#00FF7F',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  activeBadgeText: {
    color: 'white',
    fontWeight: '700',
    fontSize: hp('1.3%'),
  },
  container: {
    backgroundColor: '#0d2219',
    paddingHorizontal: wp(3),
    borderRadius: 15,
    paddingBottom: wp(5),
    marginBottom: wp('3'),
    ...Platform.select({
      android: {
        elevation: 2,
      },
    }),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: hp(1.5),
    borderBottomWidth: 1,
    borderBottomColor: '#e9e9e9',
  },
  title: {
    color: 'rgba(255, 255, 255, 0.92)',
    fontSize: hp('2%'),
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceStrikethrough: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: hp('1.8%'),
    textDecorationLine: 'line-through',
    marginRight: wp('2'),
  },
  price: {
    color: '#fff',
    fontSize: hp('2%'),
    fontWeight: '700',
  },
  discountPrice: {
    color: '#FFD700',
    fontSize: hp('2%'),
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp('1.5%'),
  },
  buttonContainer: {
    marginTop: wp(5),
    flexDirection: 'row',
    alignItems: 'center',
  },
  notApplicableContainer: {
    width: wp('26'),
    height: hp('4.5%'),
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: '#FFD700',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
  },
  notApplicableText: {
    color: '#FFD700',
    fontSize: hp('1.2%'),
    fontWeight: '600',
  },
});

export default MembershipCustomBox;
