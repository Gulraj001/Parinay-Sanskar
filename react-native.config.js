module.exports = {
  project: {
    ios: {},
    android: {},
  },
  dependencies: {
    'react-native-vector-icons': {
      platforms: {
        ios: null, // Disable for iOS if needed
      },
    },
  },
  assets: ['./src/assets/Fonts'], // Make sure the path to your fonts is correct
};
