// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const eslintPluginPrettierRecommended = require("eslint-plugin-prettier/recommended");
const reactNativePlugin = require("eslint-plugin-react-native");

module.exports = defineConfig([
  expoConfig,
  eslintPluginPrettierRecommended,
  {
    plugins: {
      "react-native": reactNativePlugin,
    },
    rules: {
      // Manually enable recommended React Native rules (since configs.recommended isn’t exposed in flat config)
      "react-native/no-unused-styles": "error",
      "react-native/split-platform-components": "warn",
      "react-native/no-inline-styles": "warn",
      "react-native/no-color-literals": "off",
      "react-native/no-raw-text": "off",
      "react-native/no-single-element-style-arrays": "warn",
    },
    settings: {
      react: {
        version: "detect",
      },
    },
    ignores: ["dist/*"],
  },
]);