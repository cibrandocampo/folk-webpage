import js from '@eslint/js';
import tsParser from '@typescript-eslint/parser';
import astro from 'eslint-plugin-astro';

export default [
  { ignores: ['dist', '.astro', 'node_modules'] },
  js.configs.recommended,
  ...astro.configs.recommended,
  ...astro.configs['jsx-a11y-recommended'],
  { files: ['*.{js,mjs}'], languageOptions: { globals: { URL: 'readonly' } } },
  {
    files: ['**/*.ts'],
    languageOptions: { parser: tsParser },
    // The type checker covers these, and the core rules misread types.
    rules: { 'no-undef': 'off', 'no-unused-vars': 'off' },
  },
];
