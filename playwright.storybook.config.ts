import { defineConfig, devices } from '@playwright/test';

/**
 * Visual regression for the Storybook catalog. The static Storybook build is
 * served by scripts/serve-storybook.mjs; run `pnpm --filter slipstream-ui-docs
 * build:storybook` before updating snapshots.
 */
export default defineConfig({
  testDir: './tests/storybook',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [['github'], ['list']] : [['list']],
  use: {
    baseURL: process.env.STORYBOOK_BASE_URL ?? 'http://localhost:6007',
    trace: 'on-first-retry',
  },
  expect: {
    toHaveScreenshot: {
      animations: 'disabled',
      maxDiffPixelRatio: 0.1,
    },
  },
  webServer: {
    command: 'node scripts/serve-storybook.mjs',
    url: 'http://localhost:6007/index.json',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } },
    },
  ],
});
