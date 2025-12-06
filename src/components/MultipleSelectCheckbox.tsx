import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import CheckBox from 'react-native-check-box';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import CheckBoxAll from 'react-native-check-box';

interface Option {
  label: string;
  value: string;
}

interface MultipleSelectCheckboxProps {
  options: Option[];
  selectedItems: string[];
  onSelectedItemsChange: (selectedItems: string[]) => void;
  allNeed?: boolean;
  searchInput?: boolean;
  headings?: string[];  // Custom headings for different sections
  lengths?: number[];   // Number of items per section
  singleSelect?: boolean; // Add this prop for single select functionality
  defaultSelectedItems?: string[]; // Prop to pass default selected items
}

const MultipleSelectCheckbox: React.FC<MultipleSelectCheckboxProps> = ({
  options,
  selectedItems = [],
  onSelectedItemsChange,
  allNeed,
  searchInput,
  headings = [],
  lengths = [],
  singleSelect,
  defaultSelectedItems = [],
}) => {
  const [isChecked, setIsChecked] = useState(false);
  const [searchText, setSearchText] = useState<string>('');

  useEffect(() => {
    // Initialize with default selected items if provided
    if (defaultSelectedItems?.length > 0 && selectedItems?.length === 0) {
      onSelectedItemsChange(defaultSelectedItems);
    }
  }, [defaultSelectedItems]);

  useEffect(() => {
    setIsChecked(selectedItems?.length === options?.length);
  }, [selectedItems, options]);

  const handleCheckboxChange = (item: string) => {
    let newSelectedItems;

    if (singleSelect) {
      newSelectedItems = selectedItems.includes(item) ? [] : [item];
    } else {
      newSelectedItems = selectedItems.includes(item)
        ? selectedItems.filter(selectedItem => selectedItem !== item)
        : [...selectedItems, item];
    }

    onSelectedItemsChange(newSelectedItems);
  };

  const handleSelectAllChange = () => {
    if (isChecked) {
      onSelectedItemsChange([]);
    } else {
      onSelectedItemsChange(options.map(option => option.value));
    }
    setIsChecked(!isChecked);
  };

  const handleClearAll = () => {
    onSelectedItemsChange([]);
    setIsChecked(false);
  };

  const filteredOptions = options.filter(
    item => item.label.toLowerCase().includes(searchText.toLowerCase())
  );

  const splitOptionsWithHeadings = (options: Option[]) => {
    const groups = [];
    let index = 0;

    for (let i = 0; i < lengths.length; i++) {
      if (index >= options.length) break;

      const groupSize = lengths[i];
      const heading = headings[i] || '';
      groups.push({
        heading,
        options: options.slice(index, index + groupSize),
      });

      index += groupSize;
    }

    if (index < options.length) {
      groups.push({
        heading: headings[lengths.length] || '',
        options: options.slice(index),
      });
    }

    return groups;
  };

  const optionGroups = splitOptionsWithHeadings(filteredOptions);

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      <View style={{ justifyContent: "flex-end", alignItems: "flex-end" }}>
        <TouchableOpacity activeOpacity={0.8} style={styles.clearButton} onPress={handleClearAll}>
          <Text style={styles.clearButtonText}>Clear All</Text>
        </TouchableOpacity>
      </View>
      {searchInput && (
        <View style={styles.searchContainer}>
          <Icon name="search" size={20} color="#000" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search..."
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      )}

      {allNeed && (
        <View style={styles.checkboxContainer}>
          <Text style={[styles.label, { marginBottom: hp('1') }]}>All</Text>
          <CheckBoxAll
            isChecked={isChecked}
            onClick={handleSelectAllChange}
            style={styles.checkbox}
            checkBoxColor="#ff0000"
            uncheckedCheckBoxColor="#000"
          />
        </View>
      )}

      {optionGroups.map((group, groupIndex) => (
        <View key={groupIndex}>
          {group.heading && <Text style={styles.heading}>{group.heading}</Text>}
          {group.options.map(item => (
            <TouchableOpacity
              key={item.value}
              style={styles.checkboxContainer}
              onPress={() => handleCheckboxChange(item.value)}
              activeOpacity={0.8}
            >
              <Text style={styles.label}>{item.label}</Text>
              <CheckBox
                style={styles.checkbox}
                isChecked={selectedItems.includes(item.value)}
                onClick={() => handleCheckboxChange(item.value)}
                checkBoxColor="#e64272"
                uncheckedCheckBoxColor="#000"
              />
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: wp('5'),
    padding: 10,
  },
  heading: {
    fontSize: wp("4.3"),
    fontWeight: "900",
    marginVertical: hp("1"),
    color: "#000",
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 4,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 40,
  },
  checkboxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  checkbox: {
    marginLeft: 10,
  },
  label: {
    fontSize: 16,
    color: '#44464c',
    width: '80%',
  },
  clearButton: {
    paddingVertical: 10,
    borderRadius: 4,
  },
  clearButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
    bottom: hp("1")
  },
});

export default MultipleSelectCheckbox;
