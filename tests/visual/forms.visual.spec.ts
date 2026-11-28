import { expect, test, type Page } from '@playwright/test';

const FIXTURE = 'http://127.0.0.1:4180';

async function gotoFixture(page: Page, query: string) {
  await page.goto(`${FIXTURE}/?${query}`);
  await page.waitForLoadState('networkidle');
  // Font swaps after first paint are the main source of cross-run pixel
  // diffs in CI; wait for the font set to settle before screenshotting.
  await page.evaluate(() => document.fonts.ready);
}

test.describe('Forms fixture', () => {
  test('renders the full control set (light)', async ({ page }) => {
    await gotoFixture(page, 'fixture=forms&theme=light');

    await expect(page.getByRole('heading', { name: 'Workshop registration' })).toBeVisible();
    await expect(page.getByLabel('Full name')).toHaveValue('Ada Lovelace');
    await expect(page.getByLabel('Arrival time')).toContainText('6:30 PM');
    await expect(page.getByRole('switch', { name: 'Email me updates' })).toHaveAttribute(
      'aria-checked',
      'true'
    );

    await expect(page).toHaveScreenshot('forms-desktop-light.png');
  });

  test('renders in dark mode', async ({ page }) => {
    await gotoFixture(page, 'fixture=forms&theme=dark');
    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(page.getByRole('heading', { name: 'Workshop registration' })).toBeVisible();
    await expect(page).toHaveScreenshot('forms-desktop-dark.png');
  });

  test('mirrors layout under dir=rtl', async ({ page }) => {
    await gotoFixture(page, 'fixture=forms&theme=light&dir=rtl&lang=ar');

    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.getByRole('heading', { name: 'Workshop registration' })).toBeVisible();

    // The first grid cell must sit on the right edge in RTL.
    const name = page.getByLabel('Full name');
    const box = await name.boundingBox();
    const viewport = page.viewportSize();
    expect(box).not.toBeNull();
    expect(viewport).not.toBeNull();
    expect(box!.x).toBeGreaterThan(viewport!.width / 2);

    await expect(page).toHaveScreenshot('forms-desktop-rtl.png');
  });
});
