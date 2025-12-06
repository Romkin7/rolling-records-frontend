export default {
  source: ['styleDictionary/tokens/layouts/*.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'rr',
      buildPath: 'public/css/',
      files: [
        {
          destination: 'layout-tokens.css',
          format: 'css/variables',
        },
      ],
    },
  },
}
