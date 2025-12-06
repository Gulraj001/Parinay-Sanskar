import React, { useEffect, useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    FlatList,
    TextInput,
    Alert,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { API_KEY, BASE_URL } from '../../../environment/apiConfig';
import axios from 'axios';
import CheckBox from 'react-native-check-box';
import { AsyncStorageServiceEdit } from '../../../utills/asyncstorage';
import CustomFlatList from '../../../components/CustomFlatList';

interface CitieswithcountryScreenProps {
    navigation: any;
}

interface City {
    label: string;
    value: string;
}

const CitieswithcountryScreen: React.FC<CitieswithcountryScreenProps> = ({ navigation, route }) => {
    const { headerTitle, currentstate, screenName } = route.params || {};

    const [cities, setCities] = useState<City[]>([]);
    const [filteredCities, setFilteredCities] = useState<City[]>([]);
    const [selectedCity, setSelectedCity] = useState<City | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>('');

    const fetchUserData = async () => {
        try {
            return await AsyncStorageServiceEdit.getUser();
        } catch (error) {
            console.error('Error fetching user data:', error);
            throw error;
        }
    };

    const fetchCities = async () => {
        try {
            const config = {
                method: 'get',
                url: `${BASE_URL}/countries/${currentstate[0].value || currentstate}/cities`,
                headers: {
                    'X-CSCAPI-KEY': API_KEY,
                },
            };
            const response = await axios(config);
            console.log('API Response:', response.data);  // Log response to check data

            const cityArray = response.data.map((city: any) => ({
                value: city.name,
                label: city.name,
            }));

            // Remove duplicates
            const uniqueCities = Array.from(new Set(cityArray.map((city: { value: any; }) => city.value)))
                .map(uniqueValue => cityArray.find((city: { value: unknown; }) => city.value === uniqueValue));

            console.log('Unique Cities:', uniqueCities);  // Log unique cities array
            return uniqueCities;
        } catch (error) {
            console.error('Error fetching cities:', error);
            throw error;
        }
    };

    useEffect(() => {
        const initialize = async () => {
            try {
                const userData = await fetchUserData();
                Alert.alert(userData.currentstate)
                console.log('User Data:q2324', userData.currentstate);  // Log user data
                if (true) {
                    const cities = await fetchCities();
                    console.log('Fetched Cities:', cities);  // Log cities to check state update
                    setCities(cities);
                    setFilteredCities(cities);
                }
            } catch (error) {
                console.error('Initialization failed:', error);
            }
        };
        initialize();
    }, []);

    useEffect(() => {
        if (searchQuery) {
            const filtered = cities.filter(city => city.value.toLowerCase().includes(searchQuery.toLowerCase()));
            console.log('Filtered Cities:', filtered);  // Log filtered cities based on search
            setFilteredCities(filtered);
        } else {
            setFilteredCities(cities);
        }
    }, [searchQuery, cities]);

    const handleCitySelect = useCallback((city: City) => {
        setSelectedCity(city);
        setTimeout(() => {
            if (headerTitle === "Family Based Out") {
                navigation.navigate(screenName, { familybasedoutCity: city.value });
            } else if (headerTitle === "Preferred City") {
                navigation.navigate(screenName, { preferredCity: city.value });
            } else {
                navigation.navigate(screenName, { transferLocationCity: city.value });
            }
        }, 2000);
    }, [headerTitle, navigation]);

    const OptimizedCheckBox = React.memo(({ isChecked, onClick }: { isChecked: boolean, onClick: () => void }) => (
        <CheckBox
            isChecked={isChecked}
            onClick={onClick}
            style={styles.checkbox}
            checkBoxColor="#ff0000"
            uncheckedCheckBoxColor="#000"
        />
    ));

    const RenderItem = React.memo(({ item }: { item: City }) => (
        <View style={styles.itemContainer}>
            <Text style={[styles.label, { marginBottom: hp('1') }]}>{item.value}</Text>
            <OptimizedCheckBox
                isChecked={selectedCity?.value === item.value}
                onClick={() => handleCitySelect(item)}
            />
        </View>
    ));

    const renderItem = useCallback(({ item }: { item: City }) => (
        <RenderItem item={item} />
    ), [selectedCity, handleCitySelect]);

    const keyExtractor = (item: City) => item.value;


    return (
        <BackgroundComponent
            GoBacktitle={headerTitle}
            headerShow={false}
            contentStyles={styles.customContent}
            onPressBack={() => {
                navigation.navigate(screenName, { familybasedoutCity: "", preferredCity: "", transferLocationCity: "" });
            }}>
            {filteredCities.length === 0 ? (
                <View style={styles.loader}>
                    <ActivityIndicator size="large" color="#000" />
                </View>
            ) : (
                <Container style={styles.container}>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search cities..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    <CustomFlatList
                        initialNumToRender={30}
                        maxToRenderPerBatch={10}
                        updateCellsBatchingPeriod={50}
                        windowSize={10}
                        showsVerticalScrollIndicator={false}
                        data={filteredCities}
                        keyExtractor={keyExtractor}
                        renderItem={renderItem}
                    />
                </Container>
            )}
        </BackgroundComponent>
    );
};

const styles = StyleSheet.create({
    customContent: {
        paddingTop: hp('3%'),
        flex: 1,
        backgroundColor: "#fff"
    },
    container: {
        flex: 1,
    },
    searchInput: {
        height: hp("6%"),
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: hp("2%"),
        fontSize: wp("4.5%"),
        color: "#000"
    },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkbox: {
        marginLeft: 10,
    },
    label: {
        fontSize: wp("4.5%"),
        width: '80%',
        color: "#000"
    },
});

export default CitieswithcountryScreen;
