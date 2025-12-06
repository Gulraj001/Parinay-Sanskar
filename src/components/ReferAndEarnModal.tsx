import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomModal from './CustomModal';
import CustomButton from './CustomButton';
import { ImageUtils } from '../utills/ImageUtils';

interface ReferAndEarnModalProps {
    isVisible: boolean;
    onClose: () => void;
    onBackButtonPress: () => void
}

const ReferAndEarnModal: React.FC<ReferAndEarnModalProps> = ({ isVisible, onClose ,onBackButtonPress}) => {
    return (
        <CustomModal
            isVisible={isVisible}
            cancelokCheck={true}
            modalContainer={{ paddingTop: 0, margin: 0 }}
            modalStyle={styles.modalStyle}
            onCancelPress={onClose}
            onBackButtonPress={onBackButtonPress}
        >
            <LinearGradient colors={['#FF6347', '#D82F8A']} style={styles.modalContent}>
                <Image
                    source={ImageUtils.Img.REFERRAL_PROGRAM}
                    style={{ width: wp('25'), height: wp('25'), marginBottom: hp('3') }}
                    resizeMode="contain"
                />
                <Text style={styles.title}>Refer 5 Members With</Text>
                <Text style={styles.subtitle}>Your Referral Code And</Text>
                <Text style={styles.highlightText}>Get Basic Plan Free</Text>

                <TouchableOpacity activeOpacity={0.8} style={styles.button} onPress={onClose}>
                    <Text style={styles.buttonText}>Refer Now</Text>
                </TouchableOpacity>
            </LinearGradient>
        </CustomModal>
    );
};

const styles = StyleSheet.create({
    modalStyle: {
        padding: 22,
        borderRadius: 4,
        width: wp('95%'),
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "transparent"
    },
    modalContent: {
        width: wp('95%'),
        paddingVertical: hp('3%'),
        borderRadius: 20,
        alignItems: 'center',
        elevation: 10,
    },
    title: {
        fontSize: wp('6%'),
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 5
    },
    subtitle: {
        fontSize: wp('5%'),
        color: '#fff',
        marginBottom: 5
    },
    highlightText: {
        fontSize: wp('5%'),
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: hp('3%'),
    },
    button: {
        backgroundColor: '#FFD700',
        paddingVertical: hp('1%'),
        paddingHorizontal: wp('10%'),
        borderRadius: 30,
        elevation: 5,
        marginBottom: 10
    },
    buttonText: {
        fontSize: wp('5%'),
        fontWeight: 'bold',
        color: '#000',
    },
});

export default ReferAndEarnModal;
