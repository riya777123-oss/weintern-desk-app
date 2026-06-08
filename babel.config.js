module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Look here! If you see a plugins: [] array containing 'react-native-reanimated/plugin', remove it.
  };
};