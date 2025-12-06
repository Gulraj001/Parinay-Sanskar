import React, {useEffect, useState} from 'react';
import {
  Alert,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import axios from 'axios';
import {API_KEY, BASE_URL} from '../environment/apiConfig';
import {Picker} from '@react-native-picker/picker';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const DependentDropdown = () => {
  const [countryData, setCountryData] = useState([]);
  const [stateData, setStateData] = useState([]);
  const [cityData, setCityData] = useState([]);
  const [country, setCountry] = useState(null);
  const [state, setState] = useState(null);
  const [city, setCity] = useState(null);
  const [countryName, setCountryName] = useState(null);
  const [stateName, setStateName] = useState(null);
  const [cityName, setCityName] = useState(null);
  const [isFocus, setIsFocus] = useState(false);

  useEffect(() => {
    var config = {
      method: 'get',
      url: `${BASE_URL}/countries`,
      headers: {
        'X-CSCAPI-KEY': API_KEY,
      },
    };

    axios(config)
      .then(response => {
        var count = Object.keys(response.data).length;
        let countryArray = [];
        for (var i = 0; i < count; i++) {
          countryArray.push({
            value: response.data[i].iso2,
            label: response.data[i].name,
          });
        }
        setCountryData(countryArray);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);

  const handleState = countryCode => {
    var config = {
      method: 'get',
      url: `${BASE_URL}/countries/${countryCode}/states`,
      headers: {
        'X-CSCAPI-KEY': API_KEY,
      },
    };

    axios(config)
      .then(function (response) {
        console.log(JSON.stringify(response.data));
        var count = Object.keys(response.data).length;
        let stateArray = [];
        for (var i = 0; i < count; i++) {
          stateArray.push({
            value: response.data[i].iso2,
            label: response.data[i].name,
          });
        }
        setStateData(stateArray);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  const handleCity = (countryCode, stateCode) => {
    var config = {
      method: 'get',
      url: `${BASE_URL}/countries/${countryCode}/states/${stateCode}/cities`,
      headers: {
        'X-CSCAPI-KEY': API_KEY,
      },
    };

    axios(config)
      .then(function (response) {
        console.log(JSON.stringify(response.data));
        var count = Object.keys(response.data).length;
        let cityArray = [];
        for (var i = 0; i < count; i++) {
          cityArray.push({
            value: response.data[i].id,
            label: response.data[i].name,
          });
        }
        setCityData(cityArray);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  return (
    <React.Fragment>
      <View style={[styles.customPickerContainer]}>
        <Text style={styles.customPickerLabel}>Countery</Text>
        <View style={styles.customPicker}>
          <Picker
            style={{
              height: 50,
              width: '100%',
              color: '#000',
            }}
            selectedValue={country}
            onValueChange={(itemValue, itemIndex) => {
              setCountry(itemValue);
              handleState(itemValue);
              setCountryName(countryData[itemIndex]?.label);
              setIsFocus(false);
            }}>
            <Picker.Item
              label={!isFocus ? 'Select country' : '...'}
              value={null}
            />
            {countryData.map((item, index) => (
              <Picker.Item label={item.label} value={item.value} key={index} />
            ))}
          </Picker>
        </View>
      </View>
      <View style={[styles.customPickerContainer]}>
        <Text style={styles.customPickerLabel}>Countery</Text>
        <View style={styles.customPicker}>
          <Picker
            style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
            selectedValue={state}
            onValueChange={(itemValue, itemIndex) => {
              setState(itemValue);
              handleCity(country, itemValue);
              setStateName(stateData[itemIndex]?.label);
              setIsFocus(false);
            }}>
            <Picker.Item
              label={!isFocus ? 'Select state' : '...'}
              value={null}
            />
            {stateData.map((item, index) => (
              <Picker.Item label={item.label} value={item.value} key={index} />
            ))}
          </Picker>
        </View>
      </View>
      <View style={[styles.customPickerContainer]}>
        <Text style={styles.customPickerLabel}>City</Text>
        <View style={styles.customPicker}>
          <Picker
            style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
            selectedValue={city}
            onValueChange={(itemValue, itemIndex) => {
              setCity(itemValue);
              setCityName(cityData[itemIndex]?.label);
              setIsFocus(false);
            }}>
            <Picker.Item
              label={!isFocus ? 'Select city' : '...'}
              value={null}
            />
            {cityData.map((item, index) => (
              <Picker.Item label={item.label} value={item.value} key={index} />
            ))}
          </Picker>
        </View>
      </View>
    </React.Fragment>
  );
};

export default DependentDropdown;

const styles = StyleSheet.create({
  container: {},
  dropdown: {
    height: 50,
    borderColor: 'gray',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    marginBottom: 10,
  },
  customPickerContainer: {
    marginBottom: hp('1'),
    marginTop: hp('3.5'),
    backgroundColor: '#fff',
    borderRadius: wp('2'),
    paddingVertical: hp('1'),
    paddingHorizontal: wp('4'),
  },
  customPickerLabel: {
    fontSize: 18,
    marginBottom: 5,
    color: '#000',
  },
  customPicker: {
    borderBottomWidth: 1,
    borderBottomColor: '#999',
    height: 50,
    width: '100%',
  },
  customPickerError: {
    color: 'red',
    fontSize: hp('2%'),
    marginVertical: hp('0.4%'),
    left: wp('1'),
  },
});
