import React, { useCallback } from 'react';
import { View, ScrollView, Text, StyleSheet, BackHandler } from 'react-native';
import Container from '../../../components/Container';
import { useFocusEffect } from '@react-navigation/native';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import BackgroundComponent from '../../../components/BackgroundComponent';
const TermsConditionsScreen = ({ navigation }) => {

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
            GoBacktitle="Terms and Conditions"
            headerShow={false}
            onPressBack={() => {
                navigation.navigate('AboutusScreen');
            }}
            contentStyles={styles.customContent}>
            <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
                <Container style={styles.content}>
                    <Text style={styles.header}>Welcome to Parinay Sanskar!</Text>

                    <Text style={styles.subHeader}>PLEASE READ THESE TERMS AND CONDITIONS CAREFULLY.</Text>

                    <Text style={styles.sectionTitle}>Terms and Conditions</Text>
                    <Text style={styles.paragraph}>
                        These terms and conditions outline the rules and regulations for the use of Parinay Sanskar.
                    </Text>
                    <Text style={styles.paragraph}>
                        By using this app, we assume you accept these terms and conditions. Do not continue to use Parinay Sanskar if you do not agree to take all of the terms and conditions stated on this page.
                    </Text>

                    <Text style={styles.sectionTitle}>License</Text>
                    <Text style={styles.paragraph}>
                        Unless otherwise stated, Parinay Sanskar and/or its licensors own the intellectual property rights for all material on Parinay Sanskar. All intellectual property rights are reserved. You may access this from Parinay Sanskar for your own personal use subjected to restrictions set in these terms and conditions.
                    </Text>
                    <Text style={styles.paragraph}>You must not:</Text>
                    <Text style={styles.bulletPoint}>• Republish material from Parinay Sanskar</Text>
                    <Text style={styles.bulletPoint}>• Sell, rent or sub-license material from Parinay Sanskar</Text>
                    <Text style={styles.bulletPoint}>• Reproduce, duplicate or copy material from Parinay Sanskar</Text>
                    <Text style={styles.bulletPoint}>• Redistribute content from Parinay Sanskar</Text>
                    <Text style={styles.paragraph}>
                        This Agreement shall begin on the date hereof.
                    </Text>

                    <Text style={styles.sectionTitle}>Content Liability</Text>
                    <Text style={styles.paragraph}>
                        We shall not be held responsible for any content that appears on your App. You agree to protect and defend us against all claims that are arising on our App.
                    </Text>

                    <Text style={styles.sectionTitle}>Indemnity</Text>
                    <Text style={styles.paragraph}>
                        You agree to indemnify and hold Parinay Sanskar, its subsidiaries, directors, affiliates, officers, agents, and other partners and employees, harmless from any loss, liability, claim, or demand.
                    </Text>

                    <Text style={styles.sectionTitle}>Disclaimer</Text>
                    <Text style={styles.paragraph}>
                        To the maximum extent permitted by applicable law, we exclude all representations, warranties, and conditions relating to our App and the use of this website.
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
    scrollContainer: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    subHeader: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 20,
        textAlign: 'center',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 20,
        marginBottom: 10,
    },
    paragraph: {
        fontSize: 16,
        lineHeight: 24,
        marginBottom: 10,
    },
    bulletPoint: {
        fontSize: 16,
        lineHeight: 24,
        marginLeft: 10,
    },
});

export default TermsConditionsScreen;
