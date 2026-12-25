import { describe, expect, it } from 'vitest';
import sitemap from '../app/sitemap';

describe('docs sitemap', () => {
  const entries = sitemap();
  const urls = entries.map((entry) => entry.url);

  it('lists unique canonical URLs without query strings', () => {
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.length).toBeGreaterThan(200);
    expect(urls.every((url) => !url.includes('?'))).toBe(true);
  });

  it('excludes the Storybook catalog that redirects outside the content routes', () => {
    expect(urls).not.toContain('https://slipstreamui.com/storybook');
    expect(urls.some((url) => url.includes('/storybook'))).toBe(false);
  });

  it('keeps the docs and template content routes', () => {
    expect(urls).toContain('https://slipstreamui.com/docs/components/button');
    expect(urls).toContain('https://slipstreamui.com/docs/templates/pages/landing');
  });
});
