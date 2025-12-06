import React, { useState } from 'react';
import {
  TextInput,
  StyleSheet,
  Platform,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MyIcon from './MyIcon';

interface CustomTextInputProps extends TextInputProps {
  style?: any;
  placeholderTextColor?: any
  // Define any additional props specific to CustomTextInput
}

const CustomTextInput: React.FC<CustomTextInputProps> = props => {
  const [secureTextEntry, setSecureTextEntry] = useState(false);

  const toggleSecureTextEntry = () => {
    setSecureTextEntry(!secureTextEntry);
  };

  return (
    <React.Fragment>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
        <TextInput
          {...props}
          style={[styles.input, props.style]}
          placeholderTextColor={'#000'}
          secureTextEntry={secureTextEntry}
        />
        {props.secureTextEntry ? (
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.toggleButton}
            onPress={toggleSecureTextEntry}>
            <MyIcon
              name={secureTextEntry ? 'eye-off-outline' : 'eye-outline'}
              size={25}
              color="#000"
            />
          </TouchableOpacity>
        ) : null}
      </View>
    </React.Fragment>
  );
};

const styles = StyleSheet.create({
  input: {
    width: wp('90%'), // Hug width (524.88px)
    height: hp('6.5%'), // Hug height (88.97px)
    paddingHorizontal: wp('4%'), // 16.23px
    borderRadius: wp('3%'), // 14.76px
    borderWidth: wp('0.1'), // 2.95px
    borderColor: '#00000091',
    backgroundColor: '#fff',
    // ...Platform.select({
    //   ios: {
    //     shadowColor: '#000',
    //     shadowOffset: { width: 0, height: 2 },
    //     shadowOpacity: 0.3,
    //     shadowRadius: 3,
    //   },
    //   android: {
    //     elevation: 5,
    //   },
    // }),
    color: '#000',
  },
  toggleButton: {
    position: 'absolute',
    top: hp('2%'), // Adjust position vertically
    right: wp('4%'), // Adjust position horizontally
  },
});

export default CustomTextInput;
