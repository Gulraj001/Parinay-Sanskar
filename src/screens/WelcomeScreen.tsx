import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image } from 'react-native';
import BackgroundComponent from '../components/BackgroundComponent';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ImageUtils } from '../utills/ImageUtils';
import CustomButton from '../components/CustomButton';
import Container from '../components/Container';
import { SCREENS } from '../components/screen-enums';
import { useCustomNavigation } from '../components/useCustomNavigation';
import { useThemeContext } from '../context/ThemeContext';
import BaseText from '../components/BaseText';

const WelcomeScreen: React.FC = () => {
  const navigation = useCustomNavigation();

  const { theme, toggleTheme, currentThemeApplied, setTheme } = useThemeContext();

  const [selectedTheme, setSelectedTheme] = useState<'light' | 'dark' | 'bright'>(currentThemeApplied);

  useEffect(() => {
    // setSelectedTheme("dark");
    setTheme("light");
  }, [])

  console.log(theme.colors.text,"theme.colors.text");
  

  return (
    <BackgroundComponent GoBacktitle='' headerShow={false} contentStyles={styles.customContent}>
      <Image resizeMode="contain"
        style={styles.handbanhanStyle}
        source={ImageUtils.Img.HANDBANDHAN}
      />
      <Container>
        <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.titleStyle} text='Parinay Sanskar'/>
        <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.paragraphStyle} text='Please choose how you want to proceed.'/>
        <CustomButton colors={['#E08C3F', '#D82F8A']} onPress={() => {
          navigation.navigate(SCREENS.Login);
        }} title={'Log In'} disabled={undefined} />
        <CustomButton disabled={false} colors={['#c8a7a7', '#c8a7a7']} title={'Sign Up'} onPress={() => {
          navigation.navigate(SCREENS.SignUp)
        }} buttonTextStyle={{ color: '#fff' }} />
      </Container>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    justifyContent: "flex-start",
    paddingTop: hp('5%')
  },
  handbanhanStyle: {
    width: wp("100%")
  },
  titleStyle: {
    fontSize: hp('4%'),
    fontWeight: '500',
    textAlign: "center"
  },
  paragraphStyle: {
    fontSize: hp('3.5%'),
    marginTop: hp("5%"),
    textAlign: "center",
    marginBottom: hp("4")
  },
});

export default WelcomeScreen;
