import nextVitals from 'eslint-config-next/core-web-vitals';

export default [
  {
    ignores: ['.next/**', 'storybook-static/**', 'public/storybook/**', 'storybook/generated/**', 'eslint.config.mjs'],
  },
  ...nextVitals,
  {
    rules: {
      // Pages are prose-heavy; escaping every apostrophe harms readability.
      'react/no-unescaped-entities': 'off',
      'react/prop-types': 'off',
      // Existing hydration/data-loading effects intentionally set state after
      // mount (localStorage, matchMedia, fetch); covered by behavior tests.
      'react-hooks/set-state-in-effect': 'off',
      // Server components read Date.now() during render by design.
      'react-hooks/purity': 'off',
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
];
