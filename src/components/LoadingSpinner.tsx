import React from 'react';
import { View, Text } from 'react-native';
import { useThemeContext } from '../context/ThemeContext';
import LottieView from 'lottie-react-native';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

// Define the component's props
interface LoadingSpinnerProps {
    subMessage?: string;
}

// Define the default props directly in function parameters
const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
    subMessage = 'Almost there, great things take a moment...',
}) => {
    const { theme } = useThemeContext();

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <LottieView
                source={require('../utills/loading.json')}
                autoPlay
                loop
                style={{ width: 70, height: 70 }}
            />
            <Text style={{
                marginTop: 20,
                color: theme.colors.primary,
                fontSize: wp("4.5"),
                fontWeight: "600"
            }}>
                Loading...
            </Text>
            <Text style={{
                marginTop: 10,
                color: theme.colors.primary,
                fontSize: wp("4"),
                fontWeight: "500"
            }}>
                {subMessage}
            </Text>
        </View>
    );
};

// Alternative way: Using defaultProps (optional)
LoadingSpinner.defaultProps = {
    subMessage: 'Almost there, great things take a moment...',
};

export default LoadingSpinner;
