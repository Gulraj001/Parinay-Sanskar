import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

interface ContainerProps {
  children: ReactNode;
  style?: ViewStyle; // Allow custom styles to be passed
}

const Container: React.FC<ContainerProps> = ({ children, style }) => {
  return <View style={[styles.container, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal:wp("5"),
  },
});

export default Container;
