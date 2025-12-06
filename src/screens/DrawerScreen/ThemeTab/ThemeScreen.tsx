import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, BackHandler } from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import ToggleButton from '../../../components/ToggleButton';
import { useThemeContext } from '../../../context/ThemeContext';
import BaseText from '../../../components/BaseText';
import { useFocusEffect } from '@react-navigation/native';

interface ThemeScreenProps {
    navigation: any; // Adjust type according to navigation prop type
}

const ThemeScreen: React.FC<ThemeScreenProps> = ({ navigation }) => {

    const { theme, toggleTheme, currentThemeApplied, setTheme } = useThemeContext();
    const [selectedTheme, setSelectedTheme] = useState<'light' | 'dark' | 'bright'>(currentThemeApplied);

    const switchToTheme = (themeName: 'light' | 'dark' | 'bright') => {
        setSelectedTheme(themeName);
        setTheme(themeName);
    };

    useFocusEffect(
        useCallback(() => {
            const handleBackPress = () => {
                navigation.navigate('Home', {
                    screen: 'HomeScreen',
                });
                navigation.openDrawer();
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
            GoBacktitle="Theme"
            headerShow={false}
            onPressBack={() => {
                navigation.goBack();
                navigation.openDrawer();
            }}
            contentStyles={styles.customContent}>
            <Container style={{ marginHorizontal: 0 }}>
                <View style={[styles.itemContent, { backgroundColor: "#acacac" }]}>
                    <View>
                        <BaseText style={{ fontWeight: "600", color: "#000" }} text='Light' fontSize={20} />
                    </View>
                    <ToggleButton
                        onPress={() => {
                            switchToTheme('light');
                            navigation.navigate('Home', { screen: 'HomeScreen' });
                        }}
                        isEnabled={selectedTheme === 'light'} // Ensure it reflects the active theme
                    />
                </View>
                <View style={[styles.itemContent, { backgroundColor: "#acacac" }]}>
                    <View>
                        <BaseText style={{ fontWeight: "600", color: "#000" }} text='Dark' fontSize={20} />
                    </View>
                    <ToggleButton
                        onPress={() => {
                            switchToTheme('dark');
                            navigation.navigate('Home', { screen: 'HomeScreen' });
                        }}
                        isEnabled={selectedTheme === 'dark'} // Ensure it reflects the active theme
                    />
                </View>
            </Container>
        </BackgroundComponent>
    );
};

const styles = StyleSheet.create({
    customContent: {
        marginBottom: hp('10%'),
        paddingTop: hp('5%'),
    },
    itemContent: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: hp('3%'),
        justifyContent: "space-between",
        borderRadius: wp('5%'),
        paddingHorizontal: wp('5%'),
        marginHorizontal: wp('5%'),
        marginBottom: hp("3")
    },
});

export default ThemeScreen;
