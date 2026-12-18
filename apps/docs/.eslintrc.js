module.exports = {
  extends: ['@slipstream-ui/eslint-config', 'next/core-web-vitals'],
  // Generated bundles: the Storybook build and its copy inside public/.
  ignorePatterns: ['storybook-static/', 'public/storybook/', 'storybook/generated/'],
  rules: {
    // Docs pages are prose-heavy; escaping every apostrophe harms readability.
    'react/no-unescaped-entities': 'off',
  },
};
