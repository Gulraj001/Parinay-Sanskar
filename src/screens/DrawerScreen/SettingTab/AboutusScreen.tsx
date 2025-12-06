import React, { useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, BackHandler } from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Container from '../../../components/Container';
import FAQSection from '../../../components/FAQSection';
import { useFocusEffect } from '@react-navigation/native';

interface AboutusScreenProps {
  navigation: any;
}

const AboutusScreen: React.FC<AboutusScreenProps> = ({ navigation }) => {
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
      GoBacktitle="About Us"
      headerShow={false}
      onPressBack={() => {
        navigation.navigate('HelpSupport');
      }}
      contentStyles={styles.customContent}>
      <Container style={styles.container}>
        <FAQSection title="Terms and conditions" onPress={() => {
          navigation.navigate('TermsConditionsScreen');
        }} />
        <FAQSection title="Privacy policy" onPress={() => {
          navigation.navigate('PrivacyPolicyScreen');
        }} />
      </Container>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('5%'),
    flex: 1,
  },
  container: {
    backgroundColor: '#fff',
    flex: 1,
    paddingHorizontal: wp('5'),
    borderRadius: wp('4'),
  },
  titleStyle: {
    fontSize: hp('5%'),
    color: '#000',
    marginTop: hp('5%'),
    marginBottom: hp('3'),
  },
});

export default AboutusScreen;
