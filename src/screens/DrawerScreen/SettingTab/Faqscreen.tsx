import React, { useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, BackHandler } from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import FAQComponents from '../../../components/FAQComponents';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

interface FaqscreenProps {
  navigation: any;
}

const Faqscreen: React.FC<FaqscreenProps> = ({ route }) => {
  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        navigation.navigate('HelpSupport');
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
      onPressBack={() => {
        navigation.navigate('HelpSupport');
      }}
      GoBacktitle="FAQ"
      headerShow={false}
      contentStyles={styles.customContent}>
      <FAQComponents />
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('0%'),
  },
});

export default Faqscreen;
