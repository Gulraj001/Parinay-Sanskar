import React, { useCallback } from 'react';
import { ScrollView, Text, StyleSheet, View, BackHandler } from 'react-native';
import Container from '../../../components/Container';
import { useFocusEffect } from '@react-navigation/native';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import BackgroundComponent from '../../../components/BackgroundComponent';

const PrivacyPolicyScreen = ({ navigation }) => {

    useFocusEffect(
        useCallback(() => {
            const handleBackPress = () => {
                navigation.navigate('AboutusScreen');
                return true;
            };
            BackHandler.addEventListener('hardwareBackPress', handleBackPress);
            return () => {
                BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
            };
        }, [navigation]),
    );
    
    return (
        <BackgroundComponent
            GoBacktitle="Privacy Policy"
            headerShow={false}
            onPressBack={() => {
                navigation.navigate('AboutusScreen');
            }}
            contentStyles={styles.customContent}>
            <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
                <Container style={styles.content}>
                    <Text style={styles.heading}>PLEASE READ THESE PRIVACY AND POLICY CAREFULLY.</Text>
                    <Text style={styles.paragraph}>
                        Parinay Sanskar is committed to protecting the privacy and confidentiality of its members. This Privacy Policy outlines the principles and practices we adhere to regarding the collection, use, and disclosure of personal information on our platform. By using Parinay Sanskar's services, you consent to the terms outlined in this policy.
                    </Text>
                    <Text style={styles.subheading}>Profile Activation and Verification</Text>
                    <Text style={styles.paragraph}>
                        Newly created profiles will be checked for correctness and immediately activated after quality declaration verification by Parinay Sanskar.
                    </Text>
                    <Text style={styles.subheading}>Profile Deactivation and Termination</Text>
                    <Text style={styles.paragraph}>
                        Parinay Sanskar reserves the right to discontinue, deactivate, or terminate profiles if they contain offensive language or inappropriate material.
                    </Text>
                    <Text style={styles.subheading}>Contact Information Visibility</Text>
                    <Text style={styles.paragraph}>
                        Contact information of member profiles will only be displayed to paid members. Free membership is provided for a limited time, and Parinay Sanskar reserves the right to discontinue it at any time.
                    </Text>
                    <Text style={styles.subheading}>Eligibility for Marriage</Text>
                    <Text style={styles.paragraph}>
                        Members agree that they are legally eligible to marry as per age requirements. Parinay Sanskar will not be held responsible for misuse of its services in violation of local government laws.
                    </Text>
                    <Text style={styles.subheading}>Submission of Complete and Truthful Information</Text>
                    <Text style={styles.paragraph}>
                        Members are required to provide all essential facts for establishing a marital relation. Concealing relevant information could result in loss or damage to individuals, for which Parinay Sanskar cannot be held responsible.
                    </Text>
                    <Text style={styles.subheading}>Guarantee of Information Genuineness</Text>
                    <Text style={styles.paragraph}>
                        Parinay Sanskar does not guarantee the genuineness of the information provided by its members.
                    </Text>
                    <Text style={styles.subheading}>Delay in Posting Information</Text>
                    <Text style={styles.paragraph}>
                        Parinay Sanskar is not liable for any time delay in posting members' information due to technical reasons.
                    </Text>
                    <Text style={styles.subheading}>Accuracy of Member-Provided Information</Text>
                    <Text style={styles.paragraph}>
                        Parinay Sanskar reserves the right to verify the authenticity of content posted by members. Failure to provide evidence may result in termination of membership without refund.
                    </Text>
                    <Text style={styles.subheading}>Liability for Discontinuation of Service</Text>
                    <Text style={styles.paragraph}>
                        Parinay Sanskar is not liable for any loss or damage resulting from the discontinuation of its service.
                    </Text>
                    <Text style={styles.subheading}>No Guarantee of Response</Text>
                    <Text style={styles.paragraph}>
                        Parinay Sanskar cannot guarantee responses from other members and will not be held responsible for lack of replies.
                    </Text>
                    <Text style={styles.subheading}>Non-Liability for Operational Delays</Text>
                    <Text style={styles.paragraph}>
                        Parinay Sanskar is not legally responsible for delays in operation due to technical reasons.
                    </Text>
                    <Text style={styles.subheading}>Disclaimer</Text>
                    <Text style={styles.paragraph}>
                        Parinay Sanskar reserves the right to amend this Privacy Policy at any time. Any changes made will be effective immediately upon posting on the website. It is recommended that members review this policy periodically to stay informed about how their personal information is being protected.
                    </Text>
                </Container>
            </ScrollView>
        </BackgroundComponent>
    );
};

const styles = StyleSheet.create({
    customContent: {
        flex: 1,
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: hp("2")
    },
    content: {
        paddingBottom: 30,
    },
    heading: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    subheading: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 16,
    },
    paragraph: {
        fontSize: 16,
        marginBottom: 12,
        lineHeight: 22,
    },
});

export default PrivacyPolicyScreen;
