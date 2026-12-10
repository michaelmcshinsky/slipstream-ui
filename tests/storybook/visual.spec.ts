import { expect, test } from '@playwright/test';

const STORIES = [
  { id: 'components-atom-button--default', name: 'button' },
  { id: 'components-organism-hero--default', name: 'hero' },
  { id: 'components-organism-featuregrid--default', name: 'feature-grid' },
  { id: 'components-organism-pricingtable--default', name: 'pricing-table' },
  { id: 'components-molecule-barchart--default', name: 'bar-chart' },
  { id: 'components-organism-siteheader--default', name: 'site-header' },
];

const SURFACES = ['light', 'dark', 'inverse'] as const;

for (const surface of SURFACES) {
  for (const story of STORIES) {
    test(`${story.name} on ${surface}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(`/iframe.html?id=${story.id}&viewMode=story&globals=surface:${surface}`);
      await page.waitForSelector('#storybook-root > *', { timeout: 15_000 });
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`${story.name}-${surface}.png`, {
        fullPage: true,
      });
    });
  }
}
