import React, { useEffect, useRef, useState } from "react";
import { View, Text, Animated, Easing, StyleSheet, Dimensions } from "react-native";
import MaskedView from "@react-native-masked-view/masked-view";
import LinearGradient from "react-native-linear-gradient";

const { width } = Dimensions.get("window");

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

export default function AuroraText() {
  const originalText = "Parinay Sanskar";
  const [displayText, setDisplayText] = useState(originalText);

  const letterFallAnims = useRef(
    new Array(originalText.length).fill(null).map(() => new Animated.Value(0))
  ).current;
  const pMoveAnim = useRef(new Animated.Value(0)).current;
  const sMoveAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const gradientShift = useRef(new Animated.Value(0)).current;

  const startAnimation = () => {
    let fallAnimations = [];
    const textArray = originalText.split("");

    // Step 1: Drop "arinay" letters
    for (let i = 1; i <= 6; i++) {
      fallAnimations.push(
        Animated.timing(letterFallAnims[i], {
          toValue: 50,
          duration: 500,
          delay: i * 200,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        })
      );
    }

    // Step 2: Drop "anskar" letters
    for (let i = 9; i < textArray.length; i++) {
      fallAnimations.push(
        Animated.timing(letterFallAnims[i], {
          toValue: 50,
          duration: 500,
          delay: (i - 2) * 200,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        })
      );
    }

    Animated.sequence([
      Animated.stagger(150, fallAnimations),
      Animated.parallel([
        Animated.timing(pMoveAnim, {
          toValue: width * 0.22, // Move closer but avoid overlap
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(sMoveAnim, {
          toValue: -width * 0.01, // Move closer but avoid overlap
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(1200), // Pause at "PS"
      Animated.parallel([
        Animated.timing(pMoveAnim, {
          toValue: 0,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(sMoveAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      let riseAnimations = [];
      for (let i = 1; i <= 6; i++) {
        riseAnimations.push(
          Animated.timing(letterFallAnims[i], {
            toValue: 0,
            duration: 500,
            delay: i * 200,
            easing: Easing.in(Easing.quad),
            useNativeDriver: true,
          })
        );
      }

      for (let i = 9; i < textArray.length; i++) {
        riseAnimations.push(
          Animated.timing(letterFallAnims[i], {
            toValue: 0,
            duration: 500,
            delay: (i - 2) * 200,
            easing: Easing.in(Easing.quad),
            useNativeDriver: true,
          })
        );
      }

      Animated.stagger(150, riseAnimations).start(() => {
        setTimeout(startAnimation, 1200); // Restart loop
      });
    });
  };

  const startAuroraEffect = () => {
    Animated.loop(
      Animated.timing(gradientShift, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  };

  const startPulseEffect = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  useEffect(() => {
    startAnimation();
    startAuroraEffect();
    startPulseEffect();
  }, []);

  return (
    <View style={styles.container}>
      <MaskedView
        style={styles.maskedView}
        maskElement={
          <Animated.View style={[styles.textRow, { transform: [{ scale: pulseAnim }] }]}>
            {[...displayText].map((char, index) => (
              <Animated.Text
                key={index}
                style={[
                  styles.maskText,
                  {
                    transform: [
                      { translateY: letterFallAnims[index] },
                      {
                        translateX:
                          index === 0
                            ? pMoveAnim
                            : index === 8
                            ? sMoveAnim
                            : new Animated.Value(0),
                      },
                    ],
                  },
                ]}
              >
                {char}
              </Animated.Text>
            ))}
          </Animated.View>
        }
      >
        <AnimatedLinearGradient
          colors={["#FF8000", "#FF0060", "#FFB000", "#FF9000"]}
          start={{ x: gradientShift, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientFill}
        />
      </MaskedView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginVertical:15
  },
  maskedView: {
    width: 350,
    height: 50,
    backgroundColor: "transparent",
    alignSelf: "center",
  },
  textRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  maskText: {
    fontSize: 30,
    fontWeight: "bold",
    color: "black",
    textAlign: "center",
  },
  gradientFill: {
    width: "100%",
    height: "100%",
  },
});



















// import React, { useEffect, useRef, useState } from "react";
// import { View, Text, Animated, Easing, StyleSheet, Dimensions, Platform } from "react-native";
// import MaskedView from "@react-native-masked-view/masked-view";
// import LinearGradient from "react-native-linear-gradient";
// import { widthPercentageToDP as wp } from 'react-native-responsive-screen';


// const { width } = Dimensions.get("window");

// const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

// export default function AuroraText() {
//   const originalText = "Parinay Sanskar";
//   const [displayText, setDisplayText] = useState(originalText);

//   const letterFallAnims = useRef(
//     new Array(originalText.length).fill(null).map(() => new Animated.Value(0))
//   ).current;
//   const pMoveAnim = useRef(new Animated.Value(0)).current;
//   const sMoveAnim = useRef(new Animated.Value(0)).current;
//   const pulseAnim = useRef(new Animated.Value(1)).current;
//   const gradientShift = useRef(new Animated.Value(0)).current;

//   const startAnimation = () => {
//     let fallAnimations = [];
//     const textArray = originalText.split("");

//     // Step 1: Drop "arinay" letters
//     for (let i = 1; i <= 6; i++) {
//       fallAnimations.push(
//         Animated.timing(letterFallAnims[i], {
//           toValue: 50,
//           duration: 500,
//           delay: i * 200,
//           easing: Easing.out(Easing.quad),
//           useNativeDriver: true,
//         })
//       );
//     }

//     // Step 2: Drop "anskar" letters
//     for (let i = 9; i < textArray.length; i++) {
//       fallAnimations.push(
//         Animated.timing(letterFallAnims[i], {
//           toValue: 50,
//           duration: 500,
//           delay: (i - 2) * 200,
//           easing: Easing.out(Easing.quad),
//           useNativeDriver: true,
//         })
//       );
//     }

//     Animated.sequence([
//       Animated.stagger(150, fallAnimations),
//       Animated.parallel([
//         Animated.timing(pMoveAnim, {
//           toValue: width * 0.22, // Move closer but avoid overlap
//           duration: 600,
//           useNativeDriver: true,
//         }),
//         Animated.timing(sMoveAnim, {
//           toValue: -width * 0.01, // Move closer but avoid overlap
//           duration: 600,
//           useNativeDriver: true,
//         }),
//       ]),
//       Animated.delay(1200), // Pause at "PS"
//       Animated.parallel([
//         Animated.timing(pMoveAnim, {
//           toValue: 0,
//           duration: 700,
//           useNativeDriver: true,
//         }),
//         Animated.timing(sMoveAnim, {
//           toValue: 0,
//           duration: 600,
//           useNativeDriver: true,
//         }),
//       ]),
//     ]).start(() => {
//       let riseAnimations = [];
//       for (let i = 1; i <= 6; i++) {
//         riseAnimations.push(
//           Animated.timing(letterFallAnims[i], {
//             toValue: 0,
//             duration: 500,
//             delay: i * 200,
//             easing: Easing.in(Easing.quad),
//             useNativeDriver: true,
//           })
//         );
//       }

//       for (let i = 9; i < textArray.length; i++) {
//         riseAnimations.push(
//           Animated.timing(letterFallAnims[i], {
//             toValue: 0,
//             duration: 500,
//             delay: (i - 2) * 200,
//             easing: Easing.in(Easing.quad),
//             useNativeDriver: true,
//           })
//         );
//       }

//       Animated.stagger(150, riseAnimations).start(() => {
//         setTimeout(startAnimation, 1200); // Restart loop
//       });
//     });
//   };

//   const startAuroraEffect = () => {
//     Animated.loop(
//       Animated.timing(gradientShift, {
//         toValue: 1,
//         duration: 4000,
//         easing: Easing.linear,
//         useNativeDriver: true,
//       })
//     ).start();
//   };

//   const startPulseEffect = () => {
//     Animated.loop(
//       Animated.sequence([
//         Animated.timing(pulseAnim, {
//           toValue: 1.1,
//           duration: 800,
//           easing: Easing.inOut(Easing.ease),
//           useNativeDriver: true,
//         }),
//         Animated.timing(pulseAnim, {
//           toValue: 1,
//           duration: 800,
//           easing: Easing.inOut(Easing.ease),
//           useNativeDriver: true,
//         }),
//       ])
//     ).start();
//   };

//   useEffect(() => {
//     startAnimation();
//     startAuroraEffect();
//     startPulseEffect();
//   }, []);

//   return (
//     <View style={styles.container}>
//       <MaskedView
//         style={styles.maskedView}
//         maskElement={
//           <Animated.View style={[styles.textRow, { transform: [{ scale: pulseAnim }] }]}>
//             {[...displayText].map((char, index) => (
//               <Animated.Text
//                 key={index}
//                 style={[
//                   styles.maskText,
//                   {
//                     transform: [
//                       { translateY: letterFallAnims[index] },
//                       {
//                         translateX:
//                           index === 0
//                             ? pMoveAnim
//                             : index === 8
//                             ? sMoveAnim
//                             : new Animated.Value(0),
//                       },
//                     ],
//                   },
//                 ]}
//               >
//                 {char}
//               </Animated.Text>
//             ))}
//           </Animated.View>

//         }
//       >
//         <AnimatedLinearGradient
//           colors={["#FF8000", "#FF0060", "#FFB000", "#FF9000"]}
//           start={{ x: gradientShift, y: 0 }}
//           end={{ x: 1, y: 0 }}
//           style={styles.gradientFill}
//         />
//       </MaskedView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     marginVertical:15
//   },
//   maskedView: {
//     width: 350,
//     height: 50,
//     backgroundColor: "transparent",
//     alignSelf: "center",
//   },
//   textRow: {
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   maskText: {
//     fontSize: 30,
//     fontWeight: "bold",
//     fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
//     color: "black",
//     textAlign: "center",
//   },
//   gradientFill: {
//     width: "100%",
//     height: "100%",
//   },
// });



















