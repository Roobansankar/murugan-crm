module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // Find source-map-loader rule
      const sourceMapRule = webpackConfig.module.rules
        .find((rule) => rule.oneOf)
        ?.oneOf?.find(
          (rule) =>
            rule.use &&
            rule.use.some(
              (u) => u.loader && u.loader.includes("source-map-loader")
            )
        );

      // If found, exclude node_modules
      if (sourceMapRule) {
        sourceMapRule.exclude = /node_modules/;
      }

      return webpackConfig;
    },
  },
};
