import React from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import Animated from "react-native-reanimated";
import BaseText from "./BaseText";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import MyIcon from "./MyIcon";

interface ImageCountDisplayProps {
  imageCount?: any;
  isPending: boolean;
}

const ImageCountDisplay: React.FC<ImageCountDisplayProps> = ({
  imageCount,
  isPending,
}) => {
  return (
    <View style={styles.container}>
      {isPending ? (
        <ActivityIndicator size="small" color="#fff" />
      ) : (
        <Animated.View style={styles.circleWrapper}>
          <View style={styles.circle}>
            <MyIcon name="images-outline" size={wp("5")} color="#fff" />
            <BaseText text={`${imageCount}`} style={styles.countText} />
          </View>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    // padding: wp("1.5"),
  },
  circleWrapper: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255)",
    borderRadius: wp("7"),
    padding: wp("2"),

  },
  circle: {
    width: wp("13"),
    height: wp("13"),
    borderRadius: wp("6.5"),
    backgroundColor: "rgba(255, 255, 255, 0.12)", // Transparent white background
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
   
  },
  countText: {
    position: "absolute",
    bottom: hp("0.7"),
    right: wp("1.2"),
    fontSize: wp("4"),
    fontFamily: "Arial", // Custom font
    color: "white",
    fontWeight: "bold",
    textShadowColor: "#000000",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3, // Gives a subtle glowing effect
  },
});

export default ImageCountDisplay;
