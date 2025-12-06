import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface DropdownProps {
  label: string;
  value: string | null;
  onSelect: (value: string) => void;
  options: string[];
}

const Dropdown: React.FC<DropdownProps> = ({ label, value, onSelect, options }) => {
  const [showOptions, setShowOptions] = useState(false);

  const toggleOptions = () => {
    setShowOptions(!showOptions);
  };

  const handleSelect = (selectedValue: string) => {
    onSelect(selectedValue);
    toggleOptions();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity style={styles.dropdownButton} onPress={toggleOptions}>
        <Text style={{color:"#000"}}>{value || '- Select -'}</Text>
      </TouchableOpacity>
      {showOptions && (
        <View style={styles.optionsContainer}>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.optionItem}
              onPress={() => handleSelect(option)}
            >
              <Text style={{color:"#000"}}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const CasteDropdown: React.FC = () => {
  const [caste, setCaste] = useState<string | null>(null);
  const casteOptions = [
    'Brahmin',
    'Kshatriya (Rajput)',
    'Vaishya (Baniya)',
    'Shudra',
    'Jat',
    'Yadav',
    'Gujjar',
    'Maratha',
    'Reddy',
    'Nair',
    'Lingayat',
    'Kayastha',
    'Chamar',
    'Scheduled Caste (SC)',
    'Scheduled Tribe (ST)',
  ];

  return (
    <View style={styles.container}>
      <Dropdown
        label="Caste"
        value={caste}
        onSelect={setCaste}
        options={casteOptions}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop:hp("1")
  },
  label: {
    color:"#000"
  },
  dropdownButton: {
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    padding: hp("2"),
  },
  optionsContainer: {
    borderBottomColor: '#000',
    marginTop: 5,
  },
  optionItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#000',
  },
});

export default CasteDropdown;
