import React, { useCallback } from 'react';
import {View, Text, StyleSheet, TouchableOpacity, BackHandler} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Container from '../../../components/Container';
import MyCarousel from '../../../components/MyCarousel';
import { useFocusEffect } from '@react-navigation/native';

interface StatusScreenProps {
  navigation: any;
}

const StatusScreen: React.FC<StatusScreenProps> = ({navigation}) => {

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
  return (
    <BackgroundComponent
      GoBacktitle="Success Stories"
      headerShow={false}
      onPressBack={() => {
        navigation.goBack();
        navigation.openDrawer();
      }}
      contentStyles={styles.customContent}>
      <Container>
        <MyCarousel />
      </Container>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('5%'),
  },
});

export default StatusScreen;
