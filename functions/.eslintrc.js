module.exports = {
  env: {
    es6: true,
    node: true,
  },
  parserOptions: {
    "ecmaVersion": 2020, // <--- CAMBIO: De 2018 a 2020 para soportar optional chaining (?.)
  },
  extends: [
    "eslint:recommended",
    "google",
  ],
  rules: {
    "no-restricted-globals": ["error", "name", "length"],
    "prefer-arrow-callback": "error",
    "quotes": ["error", "double", { "allowTemplateLiterals": true }],

    // --- NUEVAS REGLAS PARA DESACTIVAR LOS ERRORES ---
    "linebreak-style": "off",
    "no-trailing-spaces": "off",
    "object-curly-spacing": "off",
    "eol-last": "off",
    "max-len": "off",
    "valid-jsdoc": "off",
    "indent": "off",
    "require-jsdoc": "off",
  },
  overrides: [
    {
      files: ["**/*.spec.*"],
      env: {
        mocha: true,
      },
      rules: {},
    },
  ],
  globals: {},
};