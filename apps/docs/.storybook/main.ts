import path from 'node:path';
import react from '@vitejs/plugin-react';
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../storybook/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (viteConfig) => {
    viteConfig.resolve = viteConfig.resolve ?? {};
    viteConfig.plugins = [...(viteConfig.plugins ?? []), react()];
    viteConfig.resolve.alias = {
      ...(viteConfig.resolve.alias ?? {}),
      '@': path.resolve(import.meta.dirname, '..'),
      'next/link': path.resolve(import.meta.dirname, '..', 'storybook', 'next-link.tsx'),
    };
    return viteConfig;
  },
};

export default config;
