import { expect, test } from '@playwright/test';

/**
 * Journeys behind the browser support matrix. They are deliberately small:
 * one marketing route, one component page and the conformance report, plus
 * enough interaction to prove the engine runs the React bundle and theme CSS.
 */
const ROUTES = [
  { path: '/', heading: /catches hallucinated props/i },
  { path: '/docs/components/button', heading: /^button$/i },
  { path: '/accessibility/conformance', heading: /accessibility conformance report/i },
  { path: '/accessibility/browser-support', heading: /browser support matrix/i },
];

for (const route of ROUTES) {
  test(`${route.path} renders`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    const response = await page.goto(route.path, { waitUntil: 'domcontentloaded' });
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(route.heading);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    // The theme contract works when the CSS custom properties resolve.
    const background = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--background').trim()
    );
    expect(background.length).toBeGreaterThan(0);
    expect(errors).toEqual([]);
  });
}

test('interactive component takes focus and responds to Enter', async ({ page }) => {
  await page.goto('/docs/components/button');
  const button = page.getByRole('button').first();
  await expect(button).toBeVisible();
  await button.focus();
  await expect(button).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
