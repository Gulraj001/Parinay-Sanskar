// OnlineStatus.tsx

import React from 'react';
import { View, StyleSheet } from 'react-native'; 
import BaseText from './BaseText';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

const OnlineStatus: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.statusDot} />
      <BaseText style={styles.statusText} text="Online" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
    paddingVertical: 2,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#23ff1e',
    borderWidth: 1,
    borderColor: '#23ff1e',
    marginRight: 6,
  },
  statusText: {
    fontSize: responsiveFontSize(1.9),
  },
});

export default OnlineStatus;
