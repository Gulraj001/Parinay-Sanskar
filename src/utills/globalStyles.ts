import { Platform, StyleSheet } from 'react-native';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const globalStyles = StyleSheet.create({
    customPickerContainer: {
        marginBottom: hp('1'),
        marginTop: hp('0'),
        borderRadius: wp('2'),
        paddingVertical: hp('1'),
        paddingHorizontal: wp('4'),
        height: hp('12'),
        backgroundColor: '#fff',
    },
    customPickerLabel: {
        fontSize: wp("4.5%"),
        marginBottom: 5,
        color: '#000',
    },
    customPicker: {
        borderBottomWidth: 1,
        borderBottomColor: '#999',
        height: 50,
        width: '100%',
    },
    customPickerText: {
        color: '#999',
    },
    customInput: {
        fontSize: wp('4'),
        color: '#000',
        borderBottomWidth: wp('0.3%'),
        marginBottom: hp('2'),
        borderWidth: 0,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 3,
            },
            android: {
                elevation: 0,
            },
        }),
        
    },

    containerInput: {
        borderBottomWidth: 0.8,
        borderBottomColor: "#808080",
        paddingBottom: hp("3%"),
        marginBottom: hp("2%"),
        marginHorizontal: wp("4"),
        marginTop: hp("2")
    },
    titleInput: {
        fontSize: wp("4.5%"),
        color: "#000",
    },
    inputValue: {
        top: hp("2%"),
        fontSize: wp("4%"),
        color: "#000",
        marginLeft: wp("2")
    },

    multipleselectInput: {
        borderBottomWidth: 0.8,
        borderBottomColor: "#808080",
        paddingBottom: hp("3.5%"),
        marginBottom: hp("1.3%"),
        marginHorizontal: wp("4"),
        marginTop: hp("2")
    },
});

export default globalStyles;
