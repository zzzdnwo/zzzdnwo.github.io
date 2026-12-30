import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default [
  { ignores: ['build/', 'test-results/', 'playwright-report/', 'lighthouse-reports/'] },
  js.configs.recommended,
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      // 구조 분해로 일부 값을 빼는 코드는 허용한다.
      'no-unused-vars': ['error', { ignoreRestSiblings: true }],
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  { files: ['src/**/*.test.{js,jsx}'], languageOptions: { globals: globals.vitest } },
  { files: ['**/*.{cjs,mjs}', 'playwright.config.js'], languageOptions: { globals: globals.node } },
  // 브라우저에서 실행할 코드도 테스트 파일에 함께 적는다.
  { files: ['tests/e2e/**/*.js'], languageOptions: { globals: { ...globals.node, ...globals.browser } } },
  { files: ['**/*.cjs', 'playwright.config.js', 'tests/e2e/**/*.js'], languageOptions: { sourceType: 'commonjs' } },
];
