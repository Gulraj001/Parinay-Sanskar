import React from 'react';
import { View, StyleSheet, StatusBar, Dimensions } from 'react-native';
import FastImage from 'react-native-fast-image';

const { width, height } = Dimensions.get('window'); 

const SplashScreen: React.FC = () => {
    return (
        <View style={styles.container}>
            <StatusBar hidden={true} />
            <FastImage
                source={require('../assets/splash111.gif')}
                style={styles.gif}
                resizeMode={FastImage.resizeMode.cover} 
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gif: {
        width: width,
        height: height,
    },
});

export default SplashScreen;
