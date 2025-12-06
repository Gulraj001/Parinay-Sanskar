import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  ListRenderItem,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import CheckBox from 'react-native-check-box';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import CustomFlatList from './CustomFlatList';

interface Option {
  label: string;
  value: string;
}

interface MultipleSelectCheckbox1Props {
  options: Option[];
  selectedItems: Option[];
  onSelectedItemsChange: (selectedItems: Option[]) => void;
  searchInput?: boolean;
  singleSelect?: boolean;
  defaultSelectedItems?: Option[];
}

const MultipleSelectCheckbox1: React.FC<MultipleSelectCheckbox1Props> = ({
  options,
  selectedItems = [],
  onSelectedItemsChange,
  searchInput,
  singleSelect,
  defaultSelectedItems = [],
}) => {
  const [searchText, setSearchText] = useState<string>('');
  const hasSetDefaultItems = useRef(false); // Flag to track if default items have been set

  useEffect(() => {
    if (!hasSetDefaultItems.current && defaultSelectedItems.length > 0) {
      onSelectedItemsChange(defaultSelectedItems);
      hasSetDefaultItems.current = true; // Set the flag to true after setting default items
    }
  }, [defaultSelectedItems, onSelectedItemsChange]);

  const filteredOptions = useMemo(() => {
    return options.filter(
      item =>
        item.label && item.label.toLowerCase().includes(searchText.toLowerCase()),
    );
  }, [options, searchText]);

  const handleCheckboxChange = useCallback(
    (item: Option) => {
      if (singleSelect) {
        onSelectedItemsChange([item]);
      } else {
        const newSelectedItems = selectedItems.some(
          selectedItem => selectedItem.value === item.value,
        )
          ? selectedItems.filter(selectedItem => selectedItem.value !== item.value)
          : [...selectedItems, item];
          
        onSelectedItemsChange(newSelectedItems);
      }
    },
    [selectedItems, onSelectedItemsChange, singleSelect],
  );

  const handleClearAll = () => {
    onSelectedItemsChange([]);
  };

  const renderItem: ListRenderItem<Option> = ({ item }) => (
    <TouchableOpacity
      style={styles.checkboxContainer}
      onPress={() => handleCheckboxChange(item)}
      activeOpacity={0.7}
    >
      <Text style={styles.label}>{item.label}</Text>
      <CheckBox
        style={styles.checkbox}
        isChecked={selectedItems.some(
          selectedItem => selectedItem?.value === item?.value,
        )}
        onClick={() => handleCheckboxChange(item)}
        checkBoxColor="#ff0000"
        uncheckedCheckBoxColor="#000"
      />
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {searchInput && (
        <View style={styles.searchContainer}>
          <Icon name="search" size={20} color="#000" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search..."
            value={searchText}
            onChangeText={setSearchText}
            underlineColorAndroid="transparent"
            keyboardType="default"
            returnKeyType="done"
            autoCapitalize="none"
            autoCorrect={false}
            blurOnSubmit={true}
          />
        </View>
      )}
      <View style={{ justifyContent: "flex-end", alignItems: "flex-end" }}>
        <TouchableOpacity activeOpacity={0.8} style={styles.clearButton} onPress={handleClearAll}>
          <Text style={styles.clearButtonText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <CustomFlatList
        data={filteredOptions}
        renderItem={renderItem}
        keyExtractor={(item) => item.value}
        showsVerticalScrollIndicator={false}
        initialNumToRender={10}
        keyboardShouldPersistTaps="handled"
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 10,
    padding: 10,
    zIndex: 1,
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
    color: '#000',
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

export default MultipleSelectCheckbox1;
