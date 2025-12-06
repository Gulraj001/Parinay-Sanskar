import React, { useCallback } from 'react';
import { StyleSheet, BackHandler } from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import NotificationManager from '../../../components/NotificationManager';
import { useFocusEffect } from '@react-navigation/native';
import { useSearchContext } from '../../../hooks/useSearchCriteria';


interface NotificationsScreenProps {
  navigation: any;
}

const NotificationsScreen: React.FC<NotificationsScreenProps> = ({ navigation }) => {

  const { setFilterdata } = useSearchContext();


  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        setFilterdata([])
        navigation.navigate('Home', {
          screen: 'HomeScreen',
        });
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', handleBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
      };
    }, [navigation]),
  );

  return (
    <BackgroundComponent
      GoBacktitle="Notifications"
      headerShow={false}
      onPressBack={() => {
        navigation.goBack();
        setFilterdata([])
      }}
      contentStyles={styles.customContent}>
      <Container style={{ flex: 1 }}>
        <NotificationManager />
      </Container>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    marginBottom: hp('5%'),
    paddingTop: hp('3%'),
  },
});

export default NotificationsScreen;
function setFilterdata(arg0: never[]) {
  throw new Error('Function not implemented.');
}

