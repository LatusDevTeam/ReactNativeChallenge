const { IgnorePlugin } = require("webpack");

/** @type{import("@storybook/react-webpack5").StorybookConfig} */
module.exports = {
  stories: [
    "../components/**/*.stories.mdx",
    "../components/**/*.stories.@(js|jsx|ts|tsx)",
  ],

  addons: [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/addon-react-native-web",
    "@storybook/addon-webpack5-compiler-babel",
    "@chromatic-com/storybook"
  ],

  framework: {
    name: "@storybook/react-webpack5",
    options: {},
  },

  // Stories are found by scanning components/, which would also bundle the
  // Jest tests next to them. Keep test files out of the Storybook build.
  webpackFinal: async (config) => {
    config.plugins.push(new IgnorePlugin({ resourceRegExp: /\.test(\.[jt]sx?)?$/ }));
    return config;
  },

  docs: {},

  typescript: {
    reactDocgen: "react-docgen-typescript"
  }
};
