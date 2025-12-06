import LinearGradient from 'react-native-linear-gradient';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { MyColor } from '../utills/colors';

interface SubscriptionBadgeProps {
    labelText: string;
    backgroundColor?: string;
    textColor?: string;
    fontSize?: number;
    width?: string;
    marginHorizontal?: number;
    marginBottom?: number;
}

const SubscriptionBadge: React.FC<SubscriptionBadgeProps> = ({
    labelText,
}) => {
    // Determine the gradient colors based on the labelText
    let gradientColors: string[];


    switch (labelText) {
        case 'Bronze':
            gradientColors = ['#673208', '#db6c2b']; // Gold to Orange gradient
            break;
        case 'Silver':
            gradientColors = ['#b3b3b8', '#b3b3b8']; // Silver gradient
            break;
        case 'Gold':
            gradientColors = ['#c8a751', '#c8a751']; // Diamond light blue gradient
            break;
        case 'Diamond':
            gradientColors = ["#a18624", "#a18624"]; // Bronze gradient
            break;
        default:
            gradientColors = ['#E08C3F', '#D82F8A']; // Default gradient (your original one)
    }

    // console.log(labelText);

    // Determine the text color based on the labelText
    let textColor: string;

    switch (labelText) {
        case 'Bronze':
            textColor = '#fff'; // Gold text color
            break;
        case 'Silver':
            textColor = '#fff'; // Silver text color
            break;
        case 'Gold':
            textColor = '#fff'; // Diamond text color
            break;
        case 'Diamond':
            textColor = '#fff'; // Bronze text color
            break;
        default:
            textColor = MyColor.white; // Default text color (white)
    }

    return (
        <LinearGradient
            colors={gradientColors} // Dynamic gradient colors
            style={[styles.badgeContainer,{width : labelText?.length > 7 ? wp('30') : wp('25')}]}
        >
            <Text style={[styles.text, { color: textColor }]}>
                {labelText}
            </Text>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    badgeContainer: {
        paddingVertical: 6,
        marginHorizontal: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 30,
        marginBottom: 5,
    },
    text: {
        fontWeight: '500',
        fontSize: wp('3.5'),
        letterSpacing:1,
    },
});

export default SubscriptionBadge;
