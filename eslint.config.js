import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';
 
export default defineConfig([
  { ignores: ['dist/', 'coverage/', 'tests/', 'e2e/'] },
  {
    files: ['**/*.js'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: { 'no-var': 'error', 'prefer-const': 'error', eqeqeq: 'error' },
  },
  {
    files: ['tests/**/*.js'],
    languageOptions: { globals: globals.jest },  // describe, test, expect
  },
]);
