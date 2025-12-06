// TouchableIconWithTitle.tsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MyIcon from './MyIcon';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/MaterialIcons';
import BaseText from './BaseText';
import { useThemeContext } from '../context/ThemeContext';

interface TouchableIconWithTitleProps {
  iconName: string;
  iconSize: number;
  iconColor: string;
  title: string;
  onPress?: () => void; // Function to be called on press, optional
  customIcon: any
}

const TouchableIconWithTitle: React.FC<TouchableIconWithTitleProps> = ({
  iconName,
  iconSize,
  iconColor,
  title,
  onPress,
  customIcon,
}) => {
  const { theme,currentThemeApplied } = useThemeContext()

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.container}>
      <View style={{ marginRight: wp("8") }}>
        {customIcon ? <Icon name={iconName} size={iconSize} color={iconColor} /> : <MyIcon name={iconName} size={iconSize} color={iconColor} />}
      </View>
      <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} text={title} style={styles.title} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp("2"),
    marginHorizontal: wp("4")
  },
  title: {
    fontSize: 16, // Adjust font size as needed
  },
});

export default TouchableIconWithTitle;
