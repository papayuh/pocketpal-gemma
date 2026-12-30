module.exports = {
  project: {
    ios: {},
    android: {},
  },
  dependencies: {
    // This edition has no Firebase project; the native module crashes without one.
    '@react-native-firebase/app': {platforms: {android: null}},
    '@react-native-firebase/app-check': {platforms: {android: null}},
    '@invertase/react-native-apple-authentication': {
      platforms: {android: null},
    },
  },
  assets: ['./src/assets/fonts'],
};
