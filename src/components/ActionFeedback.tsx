import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/AntDesign';
import Iconblock from 'react-native-vector-icons/Entypo';
import IconFontisto from 'react-native-vector-icons/Fontisto';
import BaseText from './BaseText';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

interface ActionFeedbackProps {
  type: 'interest' | 'shortlist' | 'ignore' | 'cancel-interest' | 'unshortlist' | 'unblock' | 'accept' | 'decline' | null;
  onComplete: () => void;
}

const ActionFeedback: React.FC<ActionFeedbackProps> = ({ type, onComplete }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (type) {
      animateSequence();
    }
  }, [type]);

  const animateSequence = async () => {
    // Animation 1: Fade in and scale up (entrance)
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();

    // Animation 2: Hold for visibility
    await new Promise(resolve => setTimeout(resolve, 1200));

    // Animation 3: Fade out and scale down (exit)
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0.85,
        duration: 250,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 250,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(() => {
      onComplete();
    });
  };

  if (!type) return null;

  const config = {
    interest: {
      icon: 'email',
      IconComponent: IconFontisto,
      text: 'Interest Sent! 💌',
      subtext: 'They will be notified',
      colors: ['#FF6B9D', '#FFA8C5', '#FF6B9D'],
    },
    shortlist: {
      icon: 'star',
      IconComponent: Icon,
      text: 'Shortlisted! ⭐',
      subtext: 'Added to your favorites',
      colors: ['#FFD54F', '#FFA726', '#FF6F00'],
    },
    ignore: {
      icon: 'block',
      IconComponent: Iconblock,
      text: 'Ignored 🚫',
      subtext: 'Profile hidden',
      colors: ['#90A4AE', '#78909C', '#546E7A'],
    },
    'cancel-interest': {
      icon: 'closecircle',
      IconComponent: Icon,
      text: 'Interest Cancelled ↩️',
      subtext: 'Request withdrawn',
      colors: ['#BA68C8', '#9C27B0', '#7B1FA2'],
    },
    unshortlist: {
      icon: 'staro',
      IconComponent: Icon,
      text: 'Removed from Shortlist 📋',
      subtext: 'No longer in favorites',
      colors: ['#78909C', '#607D8B', '#546E7A'],
    },
    unblock: {
      icon: 'checkcircle',
      IconComponent: Icon,
      text: 'Unblocked! ✅',
      subtext: 'Profile is now visible',
      colors: ['#66BB6A', '#4CAF50', '#388E3C'],
    },
    accept: {
      icon: 'heart',
      IconComponent: Icon,
      text: 'Accepted! 💖',
      subtext: 'Match confirmed',
      colors: ['#F06292', '#E91E63', '#C2185B'],
    },
    decline: {
      icon: 'close',
      IconComponent: Icon,
      text: 'Declined ❌',
      subtext: 'Request rejected',
      colors: ['#EF5350', '#F44336', '#D32F2F'],
    },
  };

  const currentConfig = config[type];
  const IconComp = currentConfig.IconComponent;

  return (
    <Animated.View
      style={[
        styles.overlay,
        { opacity: opacityAnim }
      ]}
    >
      <Animated.View
        style={[
          styles.container,
          {
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <LinearGradient
          colors={currentConfig.colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          {/* Icon */}
          <View style={styles.iconContainer}>
            <View style={styles.iconCircle}>
              <IconComp name={currentConfig.icon} size={wp('15')} color="#fff" />
            </View>
          </View>

          {/* Text */}
          <View>
            <BaseText
              text={currentConfig.text}
              style={styles.text}
            />
            <BaseText
              text={currentConfig.subtext}
              style={styles.subtext}
            />
          </View>
        </LinearGradient>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
    // backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  container: {
    width: wp('80'),
    borderRadius: 35,
    overflow: 'hidden',
    elevation: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
  },
  gradient: {
    paddingVertical: hp('5.5'),
    paddingHorizontal: wp('8'),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  iconContainer: {
    marginBottom: hp('2'),
    zIndex: 2,
  },
  iconCircle: {
    width: wp('26'),
    height: wp('26'),
    borderRadius: wp('13'),
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.7)',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
  },
  text: {
    fontSize: wp('6'),
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    marginBottom: hp('0.8'),
    letterSpacing: 0.5,
  },
  subtext: {
    fontSize: wp('3.5'),
    color: 'rgba(255, 255, 255, 0.95)',
    textAlign: 'center',
    fontWeight: '500',
    letterSpacing: 0.3,
  },
});

export default ActionFeedback;
