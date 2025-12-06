import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import BaseText from './BaseText'; // Assuming BaseText is a custom text component
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

interface PersonInfoRow1Props {
  label: string;
  value: string | string[];
}

const PersonInfoRow1: React.FC<PersonInfoRow1Props> = ({ label, value }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const displayValue =
    Array.isArray(value) && value.length > 2
      ? isExpanded
        ? value.join(", ")
        : `${value.slice(0, 2).join(", ")}`
      : value;

  return (
    <View style={styles.personInfoRow}>
      <BaseText style={styles.label} text={label} />
      <View style={styles.valueContainer}>
        <BaseText style={styles.value} text={`${displayValue == null ? "" : displayValue}` || ""} />
        {Array.isArray(value) && value.length > 2 && !isExpanded && (
          <TouchableOpacity onPress={() => setIsExpanded(true)}>
            <BaseText style={styles.moreButton}>+ More</BaseText>
          </TouchableOpacity>
        )}
        {isExpanded && (
          <TouchableOpacity onPress={() => setIsExpanded(false)}>
            <BaseText style={styles.moreButton}>- Less</BaseText>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  personInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: hp('0.3'),
  },
  label: {
    fontWeight: 'bold',
    marginRight: wp('2'),
    flex: 1,
    fontSize: responsiveFontSize(1.5),
  },
  valueContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  value: {
    flex: 1,
    fontSize: responsiveFontSize(1.5),
  },
  moreButton: {
    fontSize: responsiveFontSize(1.5),
    color: '#fff',
    marginLeft: wp('2'),
  },
});

export default PersonInfoRow1;
