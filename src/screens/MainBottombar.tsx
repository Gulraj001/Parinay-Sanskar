import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import DrawerNavigator from '../utills/drawer/DrawerNavigator';

const MainBottombar: React.FC = () => {
  return (
    <View style={styles.container}>
     <DrawerNavigator />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default MainBottombar;
