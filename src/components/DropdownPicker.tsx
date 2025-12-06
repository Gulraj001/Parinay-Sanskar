import React, {useState} from 'react';
import {Text, StyleSheet, View} from 'react-native';
import DropDownPicker, {ItemType} from 'react-native-dropdown-picker';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
interface DropdownPickerProps {
  label: string;
  items: any[];
  placeholder: string;
  multiple: true; // Here we type `multiple` as true explicitly
  min: number;
  max: number;
  mode: 'BADGE' | 'DEFAULT';
  value: string[];
  setValue: React.Dispatch<React.SetStateAction<string[]>>;
}

const DropdownPicker: React.FC<DropdownPickerProps> = ({
  label,
  items,
  placeholder,
  multiple,
  min,
  max,
  mode,
  value,
  setValue,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View style={{marginBottom: hp('1')}}>
      <Text style={styles.dropdownlabel}>{label}</Text>
      <DropDownPicker
        items={items}
        open={isOpen}
        value={value}
        setOpen={setIsOpen}
        setValue={setValue}
        placeholder={placeholder}
        placeholderStyle={{color: '#808080', fontSize: 16}}
        showTickIcon={true}
        multiple={multiple}
        min={min}
        max={max}
        mode={mode}
        style={{
          borderBottomWidth: 1,
          borderWidth: 0,
          zIndex: 1,
        }}
        maxHeight={300}
        listMode="SCROLLVIEW"
        scrollViewProps={{
          nestedScrollEnabled: true,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  dropdownlabel: {
    fontSize: wp('5'),
    color: '#000',
    fontWeight: '400',
    marginBottom: hp('0.1'),
  },
});

export default DropdownPicker;
