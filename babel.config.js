module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./src'],
          alias: {
            '@': './src',
            '@/components': './src/components',
            '@/constants': './src/constants',
            '@/hooks': './src/hooks',
            '@/features': './src/features',
            '@/core': './src/core',
          },
          extensions: ['.js', '.jsx', '.ts', '.tsx', '.json']
        },
      ],
    ],
  };
};