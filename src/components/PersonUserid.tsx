import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity, ToastAndroid } from 'react-native';
import BaseText from './BaseText'; // Assuming BaseText is a custom text component
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import Clipboard from '@react-native-clipboard/clipboard';
import MyIcon from './MyIcon';

interface PersonUseridProps {
    userIDText?: string;
    userIDCopy?: string;
    personInfoRow?: ViewStyle
}

const PersonUserid: React.FC<PersonUseridProps> = ({ userIDText, userIDCopy, personInfoRow }) => {
    return (
        <View style={[personInfoRow, styles.personInfoRow]}>
            <BaseText text='UserId:' style={styles.label} />
            <BaseText text={userIDText} style={styles.value} />
            <TouchableOpacity style={{ bottom: hp("0"), paddingLeft: wp("1") }} onPress={() => {
                Clipboard.setString(`${userIDCopy}`);
                ToastAndroid.showWithGravityAndOffset(
                    'Copied to Clipboard!',
                    ToastAndroid.LONG,
                    ToastAndroid.BOTTOM,
                    25,
                    50,
                );
            }}>
                <MyIcon name="copy-outline" size={20} />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    personInfoRow: {
        flexDirection: 'row',
        width: wp('43'),
    },
    label: {
        fontWeight: 'bold',
        marginRight: 5,
        fontSize: responsiveFontSize(2),
    },
    value: {
        fontSize: responsiveFontSize(2),
        flexShrink: 1,
    },
});

export default PersonUserid;
