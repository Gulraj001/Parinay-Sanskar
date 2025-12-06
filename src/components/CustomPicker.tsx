import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

interface CustomPickerProps {
  label: string;
  selectedValue: any;
  onValueChange: (itemValue: string) => void;
  options: string[];
  error: string | undefined;
  customPickerContainer?: ViewStyle; // Allow custom styles to be passed
  enabled?: boolean;
  placeholder?: string; // Add placeholder prop
  defaultSelectedValue?: string; // Default selected value
}

const CustomPicker: React.FC<CustomPickerProps> = ({
  label,
  selectedValue,
  onValueChange,
  options,
  error,
  customPickerContainer,
  enabled,
  placeholder = '-- Select --', // Default placeholder value
  defaultSelectedValue = '', // Default selected value
}) => {
  const [hasUserSelected, setHasUserSelected] = useState(false);

  useEffect(() => {
    if (selectedValue && selectedValue !== defaultSelectedValue) {
      setHasUserSelected(true);
    } else {
      setHasUserSelected(false);
    }
  }, [selectedValue, defaultSelectedValue]);

  return (
    <View style={[styles.customPickerContainer, customPickerContainer]}>
      <Text style={styles.customPickerLabel}>{label}</Text>
      <View style={styles.customPicker}>
        <Picker
          enabled={enabled}
          selectedValue={selectedValue}
          onValueChange={itemValue => {
            onValueChange(itemValue);
            setHasUserSelected(
              itemValue !== '' && itemValue !== defaultSelectedValue,
            );
          }}
          style={{
            height: hp('3'),
            width: '100%',
            color: hasUserSelected ? '#000' : '#000',
            fontWeight: '500',
            letterSpacing: wp("2")
          }}>
          {placeholder && (
            <Picker.Item
              label={placeholder}
              value={defaultSelectedValue}
              enabled
              style={{
                color:
                  selectedValue === defaultSelectedValue ? '#000' : '#000',
              }}
            />
          )}
          {options?.map(option => (
            <Picker.Item
              key={option}
              label={option}
              value={option}
              color="#000"
            />
          ))}
        </Picker>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  customPickerContainer: {
    marginBottom: hp('1'),
    marginTop: hp('0'),
    borderRadius: wp('2'),
    paddingVertical: hp('1'),
    paddingHorizontal: wp('4'),
    height: hp('12'),
    backgroundColor: '#fff',
  },
  customPickerLabel: {
    fontSize: wp("4.5%"),
    marginBottom: 5,
    color: '#000',
  },
  customPicker: {
    borderBottomWidth: 1,
    borderBottomColor: '#999',
    height: 50,
    width: '100%',
  },
});

export default CustomPicker;