import React, { useState } from 'react';
import {Text, TouchableOpacity, StyleSheet, View } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import MyIcon from './MyIcon';

interface Item {
  id: number;
  text: string;
  isChecked: boolean;
}

const CustomCheckbox: React.FC<{ isChecked: boolean; onPress: () => void }> = ({
  isChecked,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.checkboxContainer} onPress={onPress}>
      {isChecked ? <MyIcon name="radio-button-on-sharp" size={30} color="#000" /> : <MyIcon name="radio-button-off-sharp" size={30} color="#000" />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
    checkboxContainer: {
      marginVertical:hp("0.4"),
      marginRight:wp("3"),
    },
  });

export default CustomCheckbox