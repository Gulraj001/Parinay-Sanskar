import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, Image, StyleSheet, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useCustomNavigation } from './useCustomNavigation';
import { DrawerActions } from '@react-navigation/native';
import { ImageUtils } from '../utills/ImageUtils';
import { useUserDataFetch } from '../request/useRegister';
import { useThemeContext } from '../context/ThemeContext';
import MyIcon from './MyIcon';
import { useQueryClient } from '@tanstack/react-query';
import BaseText from './BaseText';
import { useNotificationVisit, useNotificationListDataFetch } from '../request/notificationApi';

type HeaderComponentProps = {
  matchestitle?: string;
};

const HeaderComponent: React.FC<HeaderComponentProps> = ({ matchestitle }) => {
  const navigation = useCustomNavigation();
  const { data: userInformation, refetch } = useUserDataFetch();
  const { theme, toggleTheme, currentThemeApplied, setTheme } = useThemeContext();
  const [selectedTheme, setSelectedTheme] = useState<'light' | 'dark' | 'bright'>(currentThemeApplied);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const themeStyles = {
    header: {
      backgroundColor: currentThemeApplied === 'dark' ? '#333' :
        currentThemeApplied === 'bright' ? '#FFF' : '#fff',
    },
    text: {
      color: currentThemeApplied === 'dark' ? '#FFF' : '#FFF',
    }
  };

  const queryClient = useQueryClient();
  const { data: notificationListData, isLoading } = useNotificationListDataFetch();
  const { mutate: markAsVisited } = useNotificationVisit();

  return (
    <LinearGradient colors={['#FF6347', '#D82F8A']} style={styles.header}>
      <View style={styles.container}>
        <View style={styles.leftContainer}>
          <Image
            style={{
              width: wp('10%'),
              height: hp('4.5%'),
              marginRight: wp('2'),
              borderRadius: wp('20'),
            }}
            source={
              userInformation?.profilePhoto
                ? { uri: `${userInformation?.profilePhoto}` }
                : userInformation?.gender == "Male" ? ImageUtils.Img.DEFAUT_PROFILE_BOY : ImageUtils.Img.DEFAUT_PROFILE_WOMAN
            }
          />
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              navigation.dispatch(DrawerActions.openDrawer());
            }}>
            <MyIcon name="reorder-three" size={30} color={themeStyles.text.color} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={{ flexDirection: 'row', alignItems: 'center' }}
        >
          <BaseText text={matchestitle} style={{}} />
        </TouchableOpacity>

        <TouchableOpacity
          style={{ flexDirection: 'row', alignItems: 'center' }}
          onPress={() => {
            // Mark notifications as visited using mutation
            markAsVisited(undefined, {
              onSuccess: (data) => {
                console.log('✅ Notifications marked as:', data.message);
                // Invalidate the notification list query to refetch and update the count
                queryClient.invalidateQueries({ queryKey: ['notifaction'] });
                // Navigate to notifications screen
                navigation.navigate('NotificationsScreen');
              },
              onError: (error) => {
                console.error('❌ Error marking notifications:', error);
                // Still navigate even if error occurs
                navigation.navigate('NotificationsScreen');
              },
            });
          }}
          activeOpacity={0.8}
        >
          <View>
            {notificationListData?.unreadNotificationTotalUser == 0 || notificationListData?.unreadNotificationTotalUser == undefined ? null : 
              <View style={{
                backgroundColor: "red",
                height: hp("2"), 
                width: wp("5"), 
                justifyContent: "center", 
                alignItems: "center", 
                borderRadius: wp("10"), 
                position: "absolute", 
                bottom: hp("2"), 
                left: wp("3"), 
                zIndex: 1
              }}>
                <BaseText text={notificationListData?.unreadNotificationTotalUser} style={{ fontSize: wp("3") }} />
              </View>
            }
            <MyIcon name="notifications-outline" size={25} color={themeStyles.text.color} />
          </View>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  header: {
    height: hp('7%'),
    paddingHorizontal: wp('5%'),
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '100%',
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  themeSelector: {
    width: wp('25%'),
    borderWidth: 1,
    borderRadius: 10,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  picker: {
    height: hp('4%'),
    width: '100%',
    paddingHorizontal: wp('1%'),
    color: '#000',
  },
});

export default HeaderComponent;