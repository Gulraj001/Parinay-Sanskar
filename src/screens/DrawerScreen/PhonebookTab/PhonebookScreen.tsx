import React, { useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, BackHandler } from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import ContactInfo from '../../../components/ContactInfo';
import { useFocusEffect } from '@react-navigation/native';
import { useSearchContext } from '../../../hooks/useSearchCriteria';

interface PhonebookScreenProps {
  navigation: any; // Adjust type according to navigation prop type
}

const PhonebookScreen: React.FC<PhonebookScreenProps> = ({ navigation }) => {

  const { setFilterdata } = useSearchContext();

  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        navigation.navigate('Home', {
          screen: 'HomeScreen',
        });
        setFilterdata([])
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
      GoBacktitle="Phonebook"
      headerShow={false}
      onPressBack={() => {
        navigation.goBack();
        setFilterdata([])
        navigation.openDrawer();
      }}
      contentStyles={styles.customContent}>
      <ContactInfo />
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    marginBottom: hp('5%'),
    paddingTop: hp('3%'),
  },
  titleStyle: {
    fontSize: hp('3%'),
    fontWeight: '500',
    color: '#ffff', // Example color
    paddingBottom: hp('4%'),
  },
  tabtitleStyle: {
    fontSize: hp('2.5%'),
    color: '#ffff', // Example color
  },
});

export default PhonebookScreen;
