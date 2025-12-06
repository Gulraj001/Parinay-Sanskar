import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { ImageUtils } from '../utills/ImageUtils';
import { useCustomNavigation } from './useCustomNavigation';
import HomeScreen from '../screens/BottomTop/HomeTab/HomeScreen';
import BaseText from './BaseText';
import { useThemeContext } from '../context/ThemeContext';

interface Props {
  label1?: string;
  label2: string;
  showViewMatches?: boolean;
  goBackPress?: () => void;
  sourceImg?: any,
  label2check?: boolean
  containerStyle? : any
}

const NotFound = (props: Props) => {
  const { label1, label2, showViewMatches, goBackPress, sourceImg, label2check, containerStyle} = props;

  const { theme, currentThemeApplied } = useThemeContext();


  return (
    <View  style={[styles.container,containerStyle]}>

      <Image resizeMode="contain" style={styles.image} source={sourceImg} />
      {label1 && <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} text={label1} style={styles.noResultLabel} />}
      {label2check ? null
        : <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} text={label2} style={styles.resultSearchLabel} />}
      {showViewMatches ? (
        <TouchableOpacity onPress={goBackPress}
        >
          <BaseText text={"View matches"} style={{
            color: currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text,
            fontSize: wp('5.5'),
            fontWeight: '500',
            marginTop: hp("1")
          }} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: wp("3")
  },

  image: {
    width: wp("30"),
    height: hp("20"),
    marginBottom: hp("2"),
    borderRadius: wp("2")
  },

  noResultLabel: {
    fontSize: wp("5"),
    textAlign: 'center',
    marginBottom: hp("2"),
  },

  resultSearchLabel: {
    textAlign: 'center',
    fontSize: wp("4"),
    marginBottom: hp("2"),
  },
});

export default NotFound;