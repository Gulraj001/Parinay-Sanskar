import React, { useState, useRef } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface OTPInputProps {
  length: number;
  onChangeText: (otp: string[]) => void;
}

export const OTPInput: React.FC<OTPInputProps> = ({ length,onChangeText }) => {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(''));
    
  const inputRefs = useRef<TextInput[]>([]);

  const handleChangeText = (text: string, index: number) => {    
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    onChangeText(newOtp);
    if (text !== '' && index < length - 1 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && index > 0 && inputRefs.current[index - 1]) {
      // If Backspace is pressed, focus the previous input field
      inputRefs.current[index - 1].focus();
      const newOtp = [...otp];
      newOtp[index - 1] = ''; // Clear the value of the previous input
      
      setOtp(newOtp);
    } else if (index < length - 1 && key !== 'Backspace' && inputRefs.current[index + 1]) {
      // If it's not Backspace and not the last input, focus the next input field
      inputRefs.current[index + 1].focus();
    }
  };

  return (
    <View style={styles.container}>
      {[...Array(length)].map((_, index) => (
        <TextInput
          key={index}
          style={styles.input}
          maxLength={1}
          keyboardType="numeric"
          ref={(ref) => (inputRefs.current[index] = ref as TextInput)}
          value={otp[index]}
          onChangeText={(text) => handleChangeText(text, index)}
          onKeyPress={({ nativeEvent: { key } }) => handleKeyPress(key, index)}
        />
      ))}
    </View>
  );
};



const styles = StyleSheet.create({
  container: {
    flexDirection:"row",
    marginTop:hp("3")
  },
  input: {
    width: wp("12"),
    height: hp('7%'),
    borderRadius: wp('3%'), // 14.76px
    borderWidth: 1,
    borderColor: '#000',
    margin: 7,
    textAlign: 'center',
    backgroundColor:"#fff",
    marginBottom:hp("1"),
    color:"#000"
  },
});

