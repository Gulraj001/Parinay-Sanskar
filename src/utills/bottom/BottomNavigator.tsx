import React, {useEffect, useState, useMemo, useRef} from 'react';
import {View, Text, Image, Keyboard, Dimensions, FlatList, TouchableOpacity} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  getFocusedRouteNameFromRoute,
  useIsFocused,
  useNavigation,
  useNavigationState,
} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {useFetchAllUnreads} from '../../request/allMessageApi';
import {ImageUtils} from '../ImageUtils';

// Screens Import
import MessageListScreen from '../../screens/BottomTop/MessageTab/MessageListScreen';
import MessageScreen from '../../screens/BottomTop/MessageTab/MessageScreen';
import MatchScreen from '../../screens/BottomTop/MatchTab/MatchScreen';
import SearchScreen from '../../screens/BottomTop/SearchTab/SearchScreen';
import SubscribeScreen from '../../screens/BottomTop/SubscribeTab/SubscribeScreen';
import CandidatedetailsScreen from '../../screens/BottomTop/HomeTab/CandidatedetailsScreen';
import FilterCandidateScreen from '../../screens/BottomTop/HomeTab/FilterCandidateScreen';
import NotificationsScreen from '../../screens/DrawerScreen/NotificationsTab/NotificationsScreen';
import AllFilterCandidateScreen from '../../screens/BottomTop/HomeTab/AllFilterCandidateScreen';
import SortByScreen from '../../screens/BottomTop/HomeTab/SortByScreen';
import AddDeclineScreen from '../../screens/BottomTop/HomeTab/AddDeclineScreen';
import ReceviedScreen from '../../screens/BottomTop/HomeTab/ReceviedScreen';
import VisitorsScreen from '../../screens/BottomTop/HomeTab/VisitorsScreen';
import AcceptedScreen from '../../screens/BottomTop/HomeTab/AcceptedScreen';
import JustJoinScreen from '../../screens/BottomTop/HomeTab/JustJoinScreen';
import HomeScreen from '../../screens/BottomTop/HomeTab/HomeScreen';

const {height} = Dimensions.get('window');
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const responsiveFontSize = (percent: number) => (percent * height) / 100;

const screenOptions = {headerShown: false};
const headerStyle = {backgroundColor: '#E08C3F'};

// 🏠 Home Stack
const screens = {
  FilterCandidateScreen,
  AllFilterCandidateScreen,
  AddDeclineScreen,
  ReceviedScreen,
  VisitorsScreen,
  AcceptedScreen,
  JustJoinScreen,
  SortByScreen,
  NotificationsScreen,
};

function HomeStackScreen() {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      {Object.entries(screens)
        .filter(([_, component]) => component) // Ensures no undefined components
        .map(([name, component]) => (
          <Stack.Screen
            key={name}
            name={name}
            component={component}
            options={{ title: '', headerStyle }}
          />
        ))}
    </Stack.Navigator>
  );
}

// 📩 Message Stack
function MessageStackScreen() {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="MessageListScreen" component={MessageListScreen} />
      <Stack.Screen name="MessageScreen" component={MessageScreen} />
      <Stack.Screen
        name="NotificationsScreen"
        component={NotificationsScreen}
        options={{title: '', headerStyle}}
      />
    </Stack.Navigator>
  );
}

// ❤️ Match Stack
function MatchStackScreen() {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="MatchScreen" component={MatchScreen} />
      <Stack.Screen
        name="NotificationsScreen"
        component={NotificationsScreen}
        options={{title: '', headerStyle}}
      />
    </Stack.Navigator>
  );
}

// 🔍 Search Stack
function SearchStackScreen() {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="SearchScreen" component={SearchScreen} />
      <Stack.Screen
        name="NotificationsScreen"
        component={NotificationsScreen}
        options={{title: '', headerStyle}}
      />
    </Stack.Navigator>
  );
}

// 🔔 Subscribe Stack
function SubscribeStackScreen() {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="SubscribeScreen" component={SubscribeScreen} />
      <Stack.Screen
        name="NotificationsScreen"
        component={NotificationsScreen}
        options={{title: '', headerStyle}}
      />
    </Stack.Navigator>
  );
}

// 🎨 Helper for Tab Icon
const getTabIcon = (source: any, focused: boolean, size: number) => (
  <Image
    source={source}
    style={{width: size, height: size, tintColor: focused ? '#000' : '#fff'}}
  />
);

// 🚀 Bottom Tabs
function MyTabs() {
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const isFocused = useIsFocused();
  const {data: unreadsList, refetch} = useFetchAllUnreads();

  useEffect(() => {
    const showListener = Keyboard.addListener('keyboardDidShow', () =>
      setKeyboardVisible(true),
    );
    const hideListener = Keyboard.addListener('keyboardDidHide', () =>
      setKeyboardVisible(false),
    );

    return () => {
      showListener.remove();
      hideListener.remove();
    };
  }, []);

  useEffect(() => {
    setTimeout(refetch, 100);
  }, [isFocused]);

  const hiddenScreens = useMemo(
    () => [
      'CandidatedetailsScreen',
      'FilterCandidateScreen',
      'AllFilterCandidateScreen',
      'AddDeclineScreen',
      'ReceviedScreen',
      'VisitorsScreen',
      'AcceptedScreen',
      'JustJoinScreen',
      'MessageScreen',
    ],
    [],
  );

  return (
    <Tab.Navigator
      screenOptions={({route}) => {
        const focusedRoute = getFocusedRouteNameFromRoute(route);
        const shouldHideTabBar =
          keyboardVisible || hiddenScreens.includes(focusedRoute ?? '');

        return {
          tabBarStyle: {
            display: shouldHideTabBar ? 'none' : 'flex',
            height: 65,
            paddingBottom: 6,
            backgroundColor: 'transparent',
            borderTopWidth: 0,
          },
          tabBarHideOnKeyboard: true,
          headerShown: false,
          tabBarLabelStyle: {fontSize: 12, fontWeight: '600'},
          tabBarBackground: () => (
            <LinearGradient
              colors={['#FF6347', '#D82F8A']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              style={{
                flex: 1,
                position: 'absolute',
                width: '100%',
                height: '100%',
              }}
            />
          ),
        };
      }}>
      <Tab.Screen
        name="Home"
        component={HomeStackScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({focused, size}) =>
            getTabIcon(ImageUtils.Img.HOMEICON, focused, size),
          tabBarLabel: ({focused}) => (
            <Text
              style={{
                color: focused ? '#000' : '#fff',
                fontSize: responsiveFontSize(1.5),
              }}>
              Home
            </Text>
          ),
        }}
      />

      <Tab.Screen
        name="Message"
        component={MessageStackScreen}
        options={{
          title: 'Message',
          tabBarIcon: ({focused, size}) => (
            <View>
              {unreadsList?.length ? (
                <View
                  style={{
                    position: 'absolute',
                    left: wp('3'),
                    bottom: hp('1'),
                    zIndex: 1,
                  }}>
                  <LinearGradient
                    colors={['#E08C3F', '#D82F8A']}
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 22,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Text style={{color: '#fff', fontSize: 16}}>
                      {unreadsList.length}
                    </Text>
                  </LinearGradient>
                </View>
              ) : null}
              {getTabIcon(ImageUtils.Img.SPEECHBUBBLEICON, focused, size)}
            </View>
          ),
           tabBarLabel: ({focused}) => (
            <Text
              style={{
                color: focused ? '#000' : '#fff',
                fontSize: responsiveFontSize(1.5),
              }}>
              Message
            </Text>
          ),
        }}
      />

      <Tab.Screen
        name="Search"
        component={SearchStackScreen}
        options={{
          tabBarIcon: ({focused, size}) =>
            getTabIcon(ImageUtils.Img.SEARCHICONDR, focused, size),
           tabBarLabel: ({focused}) => (
            <Text
              style={{
                color: focused ? '#000' : '#fff',
                fontSize: responsiveFontSize(1.5),
              }}>
              Search
            </Text>
          ),
        }}
      />
      <Tab.Screen
        name="Match"
        component={MatchStackScreen}
        options={{
          tabBarIcon: ({focused, size}) =>
            getTabIcon(ImageUtils.Img.MATCHICON, focused, size),
            tabBarLabel: ({focused}) => (
            <Text
              style={{
                color: focused ? '#000' : '#fff',
                fontSize: responsiveFontSize(1.5),
              }}>
              Match
            </Text>
          ),
        }}
        
      />
      <Tab.Screen
        name="Subscribe"
        component={SubscribeStackScreen}
        options={{
          tabBarIcon: ({focused, size}) =>
            getTabIcon(ImageUtils.Img.MEMBERSHIPICON1, focused, size),
           tabBarLabel: ({focused}) => (
            <Text
              style={{
                color: focused ? '#000' : '#fff',
                fontSize: responsiveFontSize(1.5),
              }}>
              Subscribe
            </Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function BottomNavigator() {
  return <MyTabs />;
}




























// const {height} = Dimensions.get('window');
// const Tab = createBottomTabNavigator();
// const Stack = createNativeStackNavigator();

// const responsiveFontSize = (percent: number) => (percent * height) / 100;

// const screenOptions = {headerShown: false};
// const headerStyle = {backgroundColor: '#E08C3F'};

// // 🏠 Home Stack
// const screens = {
//   FilterCandidateScreen,
//   AllFilterCandidateScreen,
//   AddDeclineScreen,
//   ReceviedScreen,
//   VisitorsScreen,
//   AcceptedScreen,
//   JustJoinScreen,
//   SortByScreen,
//   NotificationsScreen,
// };

// function HomeStackScreen() {
//   const flatListRef = useRef<FlatList>(null);
//   const navigationState = useNavigationState(state => state);

//    useEffect(() => {
//     // Check if we're on the HomeScreen (not any nested screens)
//     const isOnHomeScreen = navigationState.routes[navigationState.index]?.name === 'HomeScreen';
    
//     if (isOnHomeScreen && flatListRef.current) {
//       // Scroll to top when Home tab is focused
//       flatListRef.current.scrollToOffset({ offset: 0, animated: true });
//     }
//   }, [navigationState]);
//   return (
//     <Stack.Navigator screenOptions={screenOptions}>
//       {/* <Stack.Screen name="HomeScreen" component={HomeScreen} /> */}
//       <Stack.Screen name="HomeScreen">
//         {(props) => <HomeScreen {...props} flatListRef={flatListRef} />}
//       </Stack.Screen>
//       {Object.entries(screens)
//         .filter(([_, component]) => component) // Ensures no undefined components
//         .map(([name, component]) => (
//           <Stack.Screen
//             key={name}
//             name={name}
//             component={component}
//             options={{ title: '', headerStyle }}
//           />
//         ))}
//     </Stack.Navigator>
//   );
// }

// // 📩 Message Stack
// function MessageStackScreen() {
//   return (
//     <Stack.Navigator screenOptions={screenOptions}>
//       <Stack.Screen name="MessageListScreen" component={MessageListScreen} />
//       <Stack.Screen name="MessageScreen" component={MessageScreen} />
//       <Stack.Screen
//         name="NotificationsScreen"
//         component={NotificationsScreen}
//         options={{title: '', headerStyle}}
//       />
//     </Stack.Navigator>
//   );
// }

// // ❤️ Match Stack
// function MatchStackScreen() {
//   return (
//     <Stack.Navigator screenOptions={screenOptions}>
//       <Stack.Screen name="MatchScreen" component={MatchScreen} />
//       <Stack.Screen
//         name="NotificationsScreen"
//         component={NotificationsScreen}
//         options={{title: '', headerStyle}}
//       />
//     </Stack.Navigator>
//   );
// }

// // 🔍 Search Stack
// function SearchStackScreen() {
//   return (
//     <Stack.Navigator screenOptions={screenOptions}>
//       <Stack.Screen name="SearchScreen" component={SearchScreen} />
//       <Stack.Screen
//         name="NotificationsScreen"
//         component={NotificationsScreen}
//         options={{title: '', headerStyle}}
//       />
//     </Stack.Navigator>
//   );
// }

// // 🔔 Subscribe Stack
// function SubscribeStackScreen() {
//   return (
//     <Stack.Navigator screenOptions={screenOptions}>
//       <Stack.Screen name="SubscribeScreen" component={SubscribeScreen} />
//       <Stack.Screen
//         name="NotificationsScreen"
//         component={NotificationsScreen}
//         options={{title: '', headerStyle}}
//       />
//     </Stack.Navigator>
//   );
// }

// // 🎨 Helper for Tab Icon
// const getTabIcon = (source: any, focused: boolean, size: number) => (
//   <Image
//     source={source}
//     style={{width: size, height: size, tintColor: focused ? '#000' : '#fff'}}
//   />
// );

// // 🚀 Bottom Tabs
// function MyTabs() {
//   const [keyboardVisible, setKeyboardVisible] = useState(false);
//   const isFocused = useIsFocused();
//   const {data: unreadsList, refetch} = useFetchAllUnreads();
//   const homeTabFlatListRef = useRef<FlatList>(null); 
//   const navigation = useNavigation()  
//   const [isOnHomeScreen, setIsOnHomeScreen] = useState(false);

//   useEffect(() => {
//     const showListener = Keyboard.addListener('keyboardDidShow', () =>
//       setKeyboardVisible(true),
//     );
//     const hideListener = Keyboard.addListener('keyboardDidHide', () =>
//       setKeyboardVisible(false),
//     );  

//     return () => {
//       showListener.remove();
//       hideListener.remove();
//     };
//   }, []);

//   useEffect(() => {
//     setTimeout(refetch, 100);
//   }, [isFocused]);

//     useEffect(() => {
//     // Get the current route from the navigation state
//     const currentRoute = navigationState.routes[navigationState.index];
    
//     // Check if we're in the Home stack and on the HomeScreen
//     if (currentRoute.name === 'Home') {
//       // We're in the Home stack, now check the nested state
//       const homeStackState = currentRoute.state;
//       if (homeStackState) {
//         const homeScreenRoute = homeStackState.routes[homeStackState.index];
//         const isHomeScreen = homeScreenRoute.name === 'HomeScreen';
//         setIsOnHomeScreen(isHomeScreen);
//         console.log('Current screen:', homeScreenRoute.name, 'Is HomeScreen:', isHomeScreen);
//       } else {
//         // No nested state means we're on the initial screen (HomeScreen)
//         setIsOnHomeScreen(true);
//         console.log('On HomeScreen (initial screen)');
//       }
//     } else {
//       setIsOnHomeScreen(false);
//       console.log('Not on Home screen:', currentRoute.name);
//     }
//   }, [navigationState]);

//   const handleHomeTabPress = () => {
//     console.log('Home tab pressed, isOnHomeScreen:', isOnHomeScreen);
    
//     if (isOnHomeScreen && homeTabFlatListRef.current) {
//       // We're already on Home screen, so scroll to top
//       // Add a small delay to ensure the ref is ready
//       setTimeout(() => {
//         homeTabFlatListRef.current?.scrollToOffset({ offset: 0, animated: true });
//         console.log('Scrolling to top');
//       }, 100);
//     } else {
//       // Navigate to Home normally
//       navigation.navigate('Home');
//       console.log('Navigating to Home');
//     }
//   };


//   const hiddenScreens = useMemo(
//     () => [
//       'CandidatedetailsScreen',
//       'FilterCandidateScreen',
//       'AllFilterCandidateScreen',
//       'AddDeclineScreen',
//       'ReceviedScreen',
//       'VisitorsScreen',
//       'AcceptedScreen',
//       'JustJoinScreen',
//       'MessageScreen',
//     ],
//     [],
//   );

//   return (
//     <Tab.Navigator
//       screenOptions={({route}) => {
//         const focusedRoute = getFocusedRouteNameFromRoute(route);
//         const shouldHideTabBar =
//           keyboardVisible || hiddenScreens.includes(focusedRoute ?? '');

//         return {
//           tabBarStyle: {
//             display: shouldHideTabBar ? 'none' : 'flex',
//             height: 65,
//             paddingBottom: 6,
//             backgroundColor: 'transparent',
//             borderTopWidth: 0,
//           },
//           tabBarHideOnKeyboard: true,
//           headerShown: false,
//           tabBarLabelStyle: {fontSize: 12, fontWeight: '600'},
//           tabBarBackground: () => (
//             <LinearGradient
//               colors={['#FF6347', '#D82F8A']}
//               start={{x: 0, y: 0}}
//               end={{x: 1, y: 1}}
//               style={{
//                 flex: 1,
//                 position: 'absolute',
//                 width: '100%',
//                 height: '100%',
//               }}
//             />
//           ),
//         };
//       }}>
//       <Tab.Screen
//         name="Home"
//         // component={HomeStackScreen}
//         children={() => <HomeStackScreen flatListRef={homeTabFlatListRef} />}
//         // options={{
//         //   title: 'Home',
//         //   tabBarIcon: ({focused, size}) =>
//         //     getTabIcon(ImageUtils.Img.HOMEICON, focused, size),
//         //   tabBarLabel: ({focused}) => (
//         //     <Text
//         //       style={{
//         //         color: focused ? '#000' : '#fff',
//         //         fontSize: responsiveFontSize(1.5),
//         //       }}>
//         //       Home
//         //     </Text>
//         //   ),
//         // }}
//         options={{
//           title: 'Home',
//           tabBarButton: (props) => (
//             <TouchableOpacity
//               {...props}
//               onPress={handleHomeTabPress}
//               style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
//             >
//               <View style={{ alignItems: 'center' }}>
//                 {getTabIcon(ImageUtils.Img.HOMEICON, props.focused, 24)}
//                 <Text
//                   style={{
//                     color: props.focused ? '#000' : '#fff',
//                     fontSize: responsiveFontSize(1.5),
//                   }}>
//                   Home
//                 </Text>
//               </View>
//             </TouchableOpacity>
//           ),
//         }}
//       />

//       <Tab.Screen
//         name="Message"
//         component={MessageStackScreen}
//         options={{
//           title: 'Message',
//           tabBarIcon: ({focused, size}) => (
//             <View>
//               {unreadsList?.length ? (
//                 <View
//                   style={{
//                     position: 'absolute',
//                     left: wp('3'),
//                     bottom: hp('1'),
//                     zIndex: 1,
//                   }}>
//                   <LinearGradient
//                     colors={['#E08C3F', '#D82F8A']}
//                     style={{
//                       width: 20,
//                       height: 20,
//                       borderRadius: 22,
//                       justifyContent: 'center',
//                       alignItems: 'center',
//                     }}>
//                     <Text style={{color: '#fff', fontSize: 16}}>
//                       {unreadsList.length}
//                     </Text>
//                   </LinearGradient>
//                 </View>
//               ) : null}
//               {getTabIcon(ImageUtils.Img.SPEECHBUBBLEICON, focused, size)}
//             </View>
//           ),
//            tabBarLabel: ({focused}) => (
//             <Text
//               style={{
//                 color: focused ? '#000' : '#fff',
//                 fontSize: responsiveFontSize(1.5),
//               }}>
//               Message
//             </Text>
//           ),
//         }}
//       />

//       <Tab.Screen
//         name="Search"
//         component={SearchStackScreen}
//         options={{
//           tabBarIcon: ({focused, size}) =>
//             getTabIcon(ImageUtils.Img.SEARCHICONDR, focused, size),
//            tabBarLabel: ({focused}) => (
//             <Text
//               style={{
//                 color: focused ? '#000' : '#fff',
//                 fontSize: responsiveFontSize(1.5),
//               }}>
//               Search
//             </Text>
//           ),
//         }}
//       />
//       <Tab.Screen
//         name="Match"
//         component={MatchStackScreen}
//         options={{
//           tabBarIcon: ({focused, size}) =>
//             getTabIcon(ImageUtils.Img.MATCHICON, focused, size),
//             tabBarLabel: ({focused}) => (
//             <Text
//               style={{
//                 color: focused ? '#000' : '#fff',
//                 fontSize: responsiveFontSize(1.5),
//               }}>
//               Match
//             </Text>
//           ),
//         }}
        
//       />
//       <Tab.Screen
//         name="Subscribe"
//         component={SubscribeStackScreen}
//         options={{
//           tabBarIcon: ({focused, size}) =>
//             getTabIcon(ImageUtils.Img.MEMBERSHIPICON1, focused, size),
//            tabBarLabel: ({focused}) => (
//             <Text
//               style={{
//                 color: focused ? '#000' : '#fff',
//                 fontSize: responsiveFontSize(1.5),
//               }}>
//               Subscribe
//             </Text>
//           ),
//         }}
//       />
//     </Tab.Navigator>
//   );
// }

// export default function BottomNavigator() {
//   return <MyTabs />;
// }
