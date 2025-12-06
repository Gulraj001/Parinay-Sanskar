import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as Animatable from 'react-native-animatable';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MyIcon from './MyIcon';
import Icon from 'react-native-vector-icons/AntDesign';
import Iconblock from 'react-native-vector-icons/Entypo';
import IconFontisto from 'react-native-vector-icons/Fontisto';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

interface LoadingIndicatorProps {
  type: 'interest' | 'shortlist' | 'ignore' | 'cancel-interest' | 'unshortlist' | 'unblock' | 'accept' | 'decline';
  size?: 'small' | 'medium' | 'large';
}

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ type, size = 'medium' }) => {
  const sizeMap = {
    small: { iconSize: 16, containerSize: 40, animatedSize: 20 },
    medium: { iconSize: 20, containerSize: 50, animatedSize: 26 },
    large: { iconSize: 24, containerSize: 60, animatedSize: 32 },
  };

  const currentSize = sizeMap[size];

  const renderLoadingIndicator = () => {
    switch (type) {
      case 'interest':
        return (
          <View style={{ position: 'relative' }}>
            <Animatable.View
              animation="pulse"
              duration={1200}
              easing="ease-in-out"
              iterationCount="infinite"
            >
              <LinearGradient
                colors={['#FF1744', '#D82F8A', '#C2185B']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.centeredContainer, { borderRadius: 25, padding: 8 }]}
              >
                <MaterialIcon name="heart" size={currentSize.animatedSize} color="#FFF" />
              </LinearGradient>
            </Animatable.View>
          </View>
        );

      case 'cancel-interest':
        return (
          <Animatable.View
            animation="swing"
            duration={1400}
            easing="ease-in-out"
            iterationCount="infinite"
          >
            <LinearGradient
              colors={['#FF6F00', '#E08C3F', '#FF9100']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.centeredContainer, { borderRadius: 25, padding: 8 }]}
            >
              <MaterialIcon name="undo-variant" size={currentSize.animatedSize} color="#FFF" />
            </LinearGradient>
          </Animatable.View>
        );

      case 'shortlist':
        return (
          <Animatable.View
            animation="fadeIn"
            duration={1500}
            easing="ease-in-out"
            iterationCount="infinite"
          >
            <LinearGradient
              colors={['#FFD600', '#FFC107', '#FFAB00']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.centeredContainer, { borderRadius: 25, padding: 8 }]}
            >
              <MaterialIcon name="star-outline" size={currentSize.animatedSize} color="#FFF" />
            </LinearGradient>
          </Animatable.View>
        );

      case 'unshortlist':
        return (
          <Animatable.View
            animation="bounceIn"
            duration={1300}
            easing="ease-in-out"
            iterationCount="infinite"
          >
            <LinearGradient
              colors={['#00E676', '#4CAF50', '#00C853']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.centeredContainer, { borderRadius: 25, padding: 8 }]}
            >
              <MaterialIcon name="star" size={currentSize.animatedSize} color="#FFF" />
            </LinearGradient>
          </Animatable.View>
        );

      case 'ignore':
        return (
          <Animatable.View
            animation="rotate"
            duration={2000}
            easing="linear"
            iterationCount="infinite"
          >
            <LinearGradient
              colors={['#FF5252', '#F44336', '#D32F2F']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.centeredContainer, { borderRadius: 25, padding: 8 }]}
            >
              <MaterialIcon name="block-helper" size={currentSize.animatedSize} color="#FFF" />
            </LinearGradient>
          </Animatable.View>
        );

      case 'unblock':
        return (
          <Animatable.View
            animation="swing"
            duration={1400}
            easing="ease-in-out"
            iterationCount="infinite"
          >
            <LinearGradient
              colors={['#2979F0', '#2196F3', '#1976D2']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.centeredContainer, { borderRadius: 25, padding: 8 }]}
            >
              <MaterialIcon name="lock-open" size={currentSize.animatedSize} color="#FFF" />
            </LinearGradient>
          </Animatable.View>
        );

      case 'accept':
        return (
          <Animatable.View
            animation="bounceIn"
            duration={1100}
            easing="ease-in-out"
            iterationCount="infinite"
          >
            <LinearGradient
              colors={['#00E676', '#4CAF50', '#00C853']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.centeredContainer, { borderRadius: 25, padding: 8 }]}
            >
              <MaterialIcon name="check-circle" size={currentSize.animatedSize} color="#FFF" />
            </LinearGradient>
          </Animatable.View>
        );

      case 'decline':
        return (
          <Animatable.View
            animation="rotate"
            duration={1600}
            easing="ease-in-out"
            iterationCount="infinite"
          >
            <LinearGradient
              colors={['#FF5252', '#F44336', '#D32F2F']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.centeredContainer, { borderRadius: 25, padding: 8 }]}
            >
              <MaterialIcon name="close-circle" size={currentSize.animatedSize} color="#FFF" />
            </LinearGradient>
          </Animatable.View>
        );

      default:
        return (
          <Animatable.View
            animation="pulse"
            duration={1500}
            easing="ease-in-out"
            iterationCount="infinite"
          >
            <LinearGradient
              colors={['#7E57C2', '#9C27B0', '#6A1B9A']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.centeredContainer, { borderRadius: 25, padding: 8 }]}
            >
              <MaterialIcon name="loading" size={currentSize.animatedSize} color="#FFF" />
            </LinearGradient>
          </Animatable.View>
        );
    }
  };

  return (
    <View style={[styles.container, { width: currentSize.containerSize, height: currentSize.containerSize }]}>
      {renderLoadingIndicator()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  centeredContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LoadingIndicator;
