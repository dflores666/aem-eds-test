module.exports = {
  root: true,
  extends: ["airbnb-base", "plugin:react/recommended"],
  env: {
    browser: true,
  },
  globals: {
    React: "readonly",
    ReactDOM: "readonly",
  },
  parser: "@babel/eslint-parser",
  parserOptions: {
    allowImportExportEverywhere: true,
    sourceType: "module",
    requireConfigFile: false,
    ecmaFeatures: {
      jsx: true,
    },
  },
  plugins: ["react"],
  settings: {
    react: {
      version: "detect",
    },
  },
  rules: {
    "import/extensions": ["error", { js: "always" }], // require js file extensions in imports
    "linebreak-style": ["error", "unix"], // enforce unix linebreaks
    "no-param-reassign": [2, { props: false }], // allow modifying properties of param
    quotes: "off", // disable quote style enforcement
    "quote-props": "off", // disable quote props enforcement
    "comma-dangle": "off", // disable trailing comma enforcement
  },
};
