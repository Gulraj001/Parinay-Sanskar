import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import NotificationManager from '../../../components/NotificationManager';

interface NotificationsScreenProps {
  navigation: any; // Adjust type according to navigation prop type
}

const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  navigation,
}) => {
  return (
    <BackgroundComponent
      GoBacktitle="Astro Service"
      headerShow={false}
      contentStyles={styles.customContent}
      onPressBack={() => {
        navigation.navigate('AstrologyScreen');
      }}>
      <Container>
        <Text style={[styles.titleStyle, {fontSize: hp('3%')}]}>
          Contact Us For Free {'\n'}Astro Service
        </Text>
        <Text style={[styles.titleStyle, {fontSize: hp('2%')}]}>
          Customer care number - 7976708564
        </Text>
      </Container>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    marginBottom: hp('10%'),
    paddingTop: hp('5%'),
  },
  titleStyle: {
    fontSize: hp('3%'),
    fontWeight: '500',
    color: '#ffff', // Example color
    paddingBottom: hp('3%'),
  },
  tabtitleStyle: {
    fontSize: hp('2.5%'),
    color: '#ffff', // Example color
  },
});

export default NotificationsScreen;
