import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';

interface ToggleButtonProps {
  onPress?: () => void;
  isEnabled?: boolean,
  containerInactive?: ViewStyle,
}
const ToggleButton: React.FC<ToggleButtonProps> = ({ onPress, isEnabled, containerInactive }) => {



  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.container, isEnabled ? styles.containerActive : styles.containerInactive, containerInactive]}>
        <View style={[styles.toggle, isEnabled ? styles.toggleActive : styles.toggleInactive]} />
        <Text style={[styles.text, isEnabled ? styles.textActive : styles.textInactive]}>
          {isEnabled ? '' : ''}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 60,
    height: 30,
    borderRadius: 15,
    paddingHorizontal: 5,
  },
  containerActive: {
    backgroundColor: '#4cd137',
  },
  containerInactive: {
    backgroundColor: '#e84118',
  },
  toggle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'white',
  },
  toggleActive: {
    transform: [{ translateX: 30 }],
  },
  toggleInactive: {
    transform: [{ translateX: 0 }],
  },
  text: {
    fontSize: 14,
    color: '#2f3640',
  },
  textActive: {
    marginLeft: 5,
  },
  textInactive: {
    marginRight: 5,
  },
});

export default ToggleButton;
