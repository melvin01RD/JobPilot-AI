import js from '@eslint/js';
import globals from 'globals';
export default [
  { ignores: ['coverage/**', 'node_modules/**', 'QA-Job-Shortlist/**'] },
  js.configs.recommended,
  { languageOptions: { globals: globals.node } },
];
