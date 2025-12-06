import React, { useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, BackHandler } from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Container from '../../../components/Container';
import FAQSection from '../../../components/FAQSection';
import { useCustomNavigation } from '../../../components/useCustomNavigation';
import { useFocusEffect } from '@react-navigation/native';

interface HelpSupportProps {
  navigation: any;
}

const HelpSupport: React.FC<HelpSupportProps> = () => {
  const navigation = useCustomNavigation();

  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        navigation.navigate('SettingsScreen');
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
      GoBacktitle="Help & Support"
      headerShow={false}
      contentStyles={styles.customContent}
      onPressBack={() => {
        navigation.navigate('SettingsScreen');
      }}>
      <Container style={styles.container}>
        <FAQSection
          title="Frequently Asked Questions"
          onPress={() => {
            navigation.navigate('Faqscreen');
          }}
        />
        <FAQSection
          title="About us"
          onPress={() => {
            navigation.navigate('AboutusScreen');
          }}
        />
      </Container>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('5'),
    flex: 1,
  },
  container: {
    backgroundColor: '#fff',
    flex: 1,
    paddingHorizontal: wp('5'),
    borderRadius: wp('4'),
  },
});

export default HelpSupport;
