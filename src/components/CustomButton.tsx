import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  TextStyle,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

interface CustomButtonProps {
  onPress: () => void;
  title: any;
  title1?: any;
  colors: string[]; // New prop for gradient colors
  buttonTextStyle?: TextStyle; // Optional text style prop
  disabled: boolean;
  gradient?: any;
  buttonTextStyle1?: TextStyle; // Optional text style prop
}

const CustomButton: React.FC<CustomButtonProps> = ({
  onPress,
  title,
  colors,
  buttonTextStyle,
  disabled,
  gradient,
  buttonTextStyle1,
  title1,
}) => {
  return (
    <TouchableOpacity activeOpacity={0.4} disabled={disabled} onPress={onPress}>
      <LinearGradient
        colors={disabled ? ['#D3D3D3','#D3D3D3'] : colors} // Pass the colors prop to LinearGradient
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={[styles.gradient, gradient]}>
        <View style={styles.button}>
          <Text style={[styles.buttonText, buttonTextStyle]}>{title}</Text>
          {title1 ? (
            <Text style={[styles.buttonText, buttonTextStyle1]}>{title1}</Text>
          ) : null}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  gradient: {
    width: wp('90%'), // 60% of the screen width
    height: hp('6.5'), // 10% of the screen height
    borderRadius: 33,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp('3%'), // 15% of the screen height for top margin
  },
  button: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: hp('2.5%'), // 2.5% of the screen height for font size
    color: 'white',
  },
});

export default CustomButton;
