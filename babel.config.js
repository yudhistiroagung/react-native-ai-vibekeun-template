module.exports = function (api) {
  api.cache(true);
  const isTest = process.env.NODE_ENV === 'test' || process.env.BABEL_ENV === 'test';

  const presets = ['module:@react-native/babel-preset'];
  const plugins = [
    '@babel/plugin-transform-export-namespace-from',
  ];

  if (!isTest) {
    plugins.push([
      '@tamagui/babel-plugin',
      {
        components: ['tamagui'],
        config: './src/config/tamagui.config.ts',
        logTimings: true,
      },
    ]);
  }

  return {
    presets,
    plugins,
  };
};
