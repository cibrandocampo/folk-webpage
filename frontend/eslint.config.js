import js from '@eslint/js';
import astro from 'eslint-plugin-astro';

export default [
  { ignores: ['dist', '.astro', 'node_modules'] },
  js.configs.recommended,
  ...astro.configs.recommended,
  ...astro.configs['jsx-a11y-recommended'],
];
