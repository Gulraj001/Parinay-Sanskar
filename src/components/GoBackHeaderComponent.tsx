import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextStyle } from 'react-native';
import MyIcon from './MyIcon';
import LinearGradient from 'react-native-linear-gradient'; // Import LinearGradient
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useCustomNavigation } from './useCustomNavigation';
import { useNavigation } from '@react-navigation/native';

interface CustomButtonProps {
  GoBacktitle: any;
  IconName?: any;
  onPressBack?: () => void;
  iconStyle?: TextStyle,
  onlinetext?: any
}

const GoBackHeaderComponent: React.FC<CustomButtonProps> = ({
  GoBacktitle,
  IconName,
  onPressBack,
  iconStyle,
  onlinetext
}) => {
  const navigation = useCustomNavigation();

  return (
    <LinearGradient colors={['#FF6347', '#D82F8A']} style={styles.header}>
      <View style={styles.container}>
        {onlinetext ? <>
          <View style={{ flexDirection: 'row', }}>
            <TouchableOpacity style={iconStyle} activeOpacity={0.8} onPress={onPressBack}>
              <MyIcon name="chevron-back" size={30} color="#fff" />
            </TouchableOpacity>
            <View style={{marginLeft:30}}>
              <Text style={{ color: '#fff', fontSize: wp('5') }}>
                {GoBacktitle}
              </Text>
              <Text style={{ color: '#fff', fontSize: wp('3')}}>
                {onlinetext}
              </Text>

            </View>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('AstrologyScreen2');
              }}>
              <MyIcon name={IconName} size={25} color="#fff" />
            </TouchableOpacity>
          </View>
        </> : <>
          <View style={styles.leftContainer}>
            <TouchableOpacity style={iconStyle} activeOpacity={0.8} onPress={onPressBack}>
              <MyIcon name="chevron-back" size={30} color="#fff" />
            </TouchableOpacity>
            <View style={{ marginTop: hp('0.5') }}>
              <Text style={{ color: '#fff', fontSize: wp('5') }}>
                {GoBacktitle}
              </Text>
              {/* {onlinetext ? <Text style={{ color: '#fff', fontSize: wp('3'), textAlign: "center" }}>
              {onlinetext}
            </Text> : null} */}

            </View>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('AstrologyScreen2');
              }}>
              <MyIcon name={IconName} size={25} color="#fff" />
            </TouchableOpacity>
          </View>
        </>}

      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  header: {
    height: hp('8'),
  },
  container: {
    // flexDirection: "row",
    marginVertical: hp('1.5'),
    marginHorizontal: wp('5'),
  },
  leftContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default GoBackHeaderComponent;
