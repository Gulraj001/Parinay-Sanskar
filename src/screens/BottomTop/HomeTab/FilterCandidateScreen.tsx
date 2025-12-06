import React, {useCallback, useMemo, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AgeRangeInput from '../../../components/AgeRangeInput';
import MaritalStatusDropdown from '../../../components/MaritalStatusDropdown';
import ReligionDropdown from '../../../components/ReligionDropdown';
import CustomButton from '../../../components/CustomButton';
import CasteDropdown from '../../../components/CasteDropdown';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import HeightRangeInput from '../../../components/HeightRangeInput';
import CustomTextInput from '../../../components/CustomTextInput';
import CustomFlatList from '../../../components/CustomFlatList';

const data: string[] = ['Search BY Criteria', 'Search BY Profile ID'];

const SearchScreen: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<string>(data[0]);

  const handleTabPress = useCallback((tab: string) => {
    setSelectedTab(tab);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: string }) => {
      const isSelected = item === selectedTab;
      return (
        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.tab,
            isSelected && styles.selectedTab,
            { borderBlockColor: isSelected ? '#bc8e69' : '#fff' },
          ]}
          onPress={() => handleTabPress(item)}
        >
          <Text style={[styles.tabText, { color: '#000' }]}>{item}</Text>
        </TouchableOpacity>
      );
    },
    [selectedTab] // `handleTabPress` removed since it's stable due to `useCallback`
  );

  const renderContent = useMemo(() => {
    switch (selectedTab) {
      case 'Search BY Criteria':
        return (
          <View>
            <View style={styles.criteriaContainer}>
              <AgeRangeInput />
              <HeightRangeInput />
              <MaritalStatusDropdown />
              <ReligionDropdown />
              <CasteDropdown />
            </View>
            <View style={styles.searchButtonContainer}>
              <CustomButton
                colors={['#E08C3F', '#D82F8A']}
                onPress={() => {}}
                title="Search"
              />
            </View>
          </View>
        );
      case 'Search BY Profile ID':
        return (
          <View style={styles.innerContainer}>
            <View style={styles.profileSearchContainer}>
              <CustomTextInput style={styles.profileInput} placeholder="Profile Id" />
              <CustomButton
                gradient={{ width: wp('85%') }}
                colors={['#E08C3F', '#D82F8A']}
                onPress={() => {}}
                title="Search"
              />
            </View>
          </View>
        );
      default:
        return null;
    }
  }, [selectedTab]); // Re-renders only when `selectedTab` changes

  return (
    <BackgroundComponent headerShow={true} GoBacktitle="" contentStyles={styles.customContent}>
      <MyKeyboardAvoidingView>
        <Container>
          <CustomFlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item) => item}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tabContainer}
          />
          <ScrollView style={styles.content}>{renderContent}</ScrollView>
        </Container>
      </MyKeyboardAvoidingView>
    </BackgroundComponent>
  );
};


const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('5%'),
  },
  tabContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  tab: {
    justifyContent: 'center',
    alignItems: 'center',
    width: wp('45'),
    height: hp('8'),
    borderBottomWidth: 6,
    borderRadius: 1,
  },
  selectedTab: {
    width: wp('45'),
    height: hp('8'),
  },
  tabText: {
    fontSize: wp('3.5'),
    fontWeight: '500',
  },
  content: {
    borderRadius: 10,
  },
  innerContainer: {
    backgroundColor: '#fff',
    borderRadius: wp('2'),
    paddingHorizontal: wp('4'),
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: hp('15'),
  },
  criteriaContainer: {
    backgroundColor: '#fff',
    borderRadius: wp('2'),
    paddingVertical: hp('2'),
    paddingHorizontal: wp('4'),
  },
  searchButtonContainer: {
    marginBottom: hp('15'),
  },
  profileSearchContainer: {
    marginBottom: hp('15'),
  },
  profileInput: {
    borderBottomWidth: 1,
    borderWidth: 0,
    borderRadius: 0,
    backgroundColor: '#ffff',
    elevation: 0,
    marginBottom: hp('3'),
    width: wp('85%'),
  },
});

export default SearchScreen;
