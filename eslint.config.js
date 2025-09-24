const globals = require('globals');

module.exports = [
  {
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest, 
      },
      parserOptions: {
        ecmaVersion: 12,  
        sourceType: 'module',  
      },
    },
    rules: {
      "semi": ["error", "always"], 
      "no-console": "warn",  
    },
  },
];
