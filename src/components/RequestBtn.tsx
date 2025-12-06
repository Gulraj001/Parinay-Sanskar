import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MyIcon from './MyIcon';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

interface RequestPhotoButtonProps {
  isRequested?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  onPress: () => void;
  requestedText?: string;
  defaultText?: string;
  activeColors?: string[];
  disabledColors?: string[];
  iconSize?: number;
  buttonStyle?: ViewStyle;
  textStyle?: TextStyle;
  showIcon?: boolean;
  variant?: 'default' | 'glassmorphic'; // New prop for style variant
}

const RequestPhotoButton: React.FC<RequestPhotoButtonProps> = ({
  isRequested = false,
  isLoading = false,
  disabled = false,
  onPress,
  requestedText = 'Photo Requested',
  defaultText = 'Request Photo',
  activeColors = ['#E08C3F', '#D82F8A'],
  disabledColors = ['rgba(128, 128, 128, 0.8)', 'rgba(96, 96, 96, 0.8)'],
  iconSize = 22,
  buttonStyle,
  textStyle,
  showIcon = true,
  variant = 'glassmorphic',
}) => {
  const buttonColors = isRequested || disabled ? disabledColors : activeColors;
  const displayText = isRequested ? requestedText : defaultText;
  const iconName = isRequested ? 'checkmark-circle' : 'camera';

  if (variant === 'glassmorphic') {
    return (
      <TouchableOpacity
        disabled={isRequested || disabled || isLoading}
        activeOpacity={0.8}
        onPress={onPress}>
        <View
          style={[
            styles.glassmorphicButton,
            isRequested || disabled ? styles.glassmorphicDisabled : null,
            buttonStyle,
          ]}>
          {isLoading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <View style={styles.glassmorphicContent}>
              {showIcon && (
                <MyIcon name={iconName} size={iconSize} color="#fff" />
              )}
              <Text style={[styles.glassmorphicText, textStyle]}>
                {displayText}
              </Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  }

  // Default gradient variant (original style)
  return (
    <TouchableOpacity
      disabled={isRequested || disabled || isLoading}
      activeOpacity={0.8}
      onPress={onPress}>
      <LinearGradient
        colors={buttonColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.requestPhotoButton, buttonStyle]}>
        {isLoading ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <View style={styles.requestPhotoContent}>
            {showIcon && (
              <MyIcon name={iconName} size={iconSize} color="#fff" />
            )}
            <Text style={[styles.requestPhotoText, textStyle]}>
              {displayText}
            </Text>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  requestPhotoButton: {
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    minWidth: wp('45'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  requestPhotoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'center',
  },
  requestPhotoText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: 0.5,
    marginLeft: wp('2'),
  },
  
  glassmorphicButton: {
    backgroundColor: 'rgba(51, 51, 50, 0.2)',
    borderRadius: 25,
    paddingVertical: hp('2'),
    borderWidth: 1.5,
    borderColor: '#fff',
    shadowColor: 'rgba(0, 0, 0, 0.1)',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
    minWidth: wp('40'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  glassmorphicDisabled: {
    backgroundColor: 'rgba(128, 128, 128, 0.3)',
    borderColor: 'rgba(128, 128, 128, 0.4)',
  },
  glassmorphicContent: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: hp('0.8'),
  },
  glassmorphicText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.3,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});

export default RequestPhotoButton;