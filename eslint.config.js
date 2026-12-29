import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist/', '.cache/', 'node_modules/'] },
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: { globals: globals.browser },
    rules: { 'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }] },
  },
  {
    files: ['scripts/**/*.mjs', 'tools/**/*.mjs', '*.config.js', 'film/*.{js,mjs}'],
    languageOptions: { globals: globals.node },
  },
  {
    // Remotion-Clips; ohne React-Plugin erkennt ESLint in JSX benutzte Komponenten nicht als benutzt
    files: ['film/**/*.jsx'],
    languageOptions: {
      globals: { ...globals.browser, require: 'readonly' },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: { 'no-unused-vars': 'off' },
  },
];
