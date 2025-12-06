import React, { useEffect } from "react";
import { View, StyleSheet } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from "react-native-reanimated";
import BaseText from "./BaseText";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { MyColor } from "../utills/colors";
import LinearGradient from "react-native-linear-gradient";

interface LoveHeartProps {
  matchPercentage: number;
}

const LoveHeart: React.FC<LoveHeartProps> = ({ matchPercentage }) => {
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withRepeat(
      withTiming(1.2, { duration: 1000, easing: Easing.ease }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[animatedStyle, styles.circleContainer]}>
        <LinearGradient
          colors={['#E08C3F', '#D82F8A']} // Gradient for the border
          start={{ x: 0, y: 0 }} // Starting position of the gradient
          end={{ x: 1, y: 0 }} // Ending position of the gradient
          style={[styles.circle]} // Apply gradient to the border circle
        >
          <BaseText color={"#fff"} style={styles.matchText} text={`${matchPercentage?.toString()?.slice(0, 2)}%`} />
        </LinearGradient>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 10,
    marginVertical: 10,
  },
  circleContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  circle: {
    width: wp("10"),
    height: wp("10"),
    borderRadius: wp("10"),
    justifyContent: "center",
    alignItems: "center",
  },
  matchText: {
    fontSize: wp("3.5"),
    fontWeight: "bold",
    color: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 10, height: 12 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 3,
  },
});



export default LoveHeart;
