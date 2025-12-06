import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import BaseText from './BaseText'; // Assuming BaseText is a custom text component
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

interface PersonInfoRowProps {
    label: string;
    value: string | null | undefined; // Allow null or undefined value
    personInfoRow?: ViewStyle
}

const PersonInfoRow: React.FC<PersonInfoRowProps> = ({ label, value, personInfoRow }) => {
    const maxLength = 15;

    // Check if the value is null, undefined, or NaN, and set a fallback string.
    const displayValue = (value: string) => {
        if (value === null || value === ' ' || value === '') {
            return 'N/A';
        }
        return value?.length > maxLength ? value?.slice(0, maxLength) + '...' : value;
    };
    
    return (
        <View style={[styles.personInfoRow, personInfoRow]}>
            <BaseText style={styles.label} text={label} />
            <BaseText numberOfLines={1} style={styles.value}
                text={displayValue(value)}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    personInfoRow: {
        flexDirection: 'row',
        marginBottom: 5,
        gap:wp(2),
        width: wp('43'),
    },
    label: {
        fontSize: responsiveFontSize(1.7),
        fontFamily: 'PT Sans Bold',
        fontWeight:"bold"
    },
    value: {
        fontSize: responsiveFontSize(1.7),
        flexShrink: 1,
        
    },
});

export default PersonInfoRow;
