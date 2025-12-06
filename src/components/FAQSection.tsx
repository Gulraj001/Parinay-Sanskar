import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import MyIcon from './MyIcon';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

interface FAQSectionProps {
  title: string;
  onPress?: () => void;
  style?: any;
}

const FAQSection: React.FC<FAQSectionProps> = ({title, onPress, style}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.container, style]}
      onPress={onPress}>
      <Text style={styles.title}>{title}</Text>
      <MyIcon name="chevron-forward" size={24} color="#000" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    paddingVertical: wp('5'),
    borderBottomColor: 'gray',
  },
  title: {
    color: '#000',
    fontWeight: '500',
  },
});

export default FAQSection;
