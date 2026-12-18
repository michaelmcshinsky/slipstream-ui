import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
<<<<<<< HEAD
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';
=======
import { join } from 'node:path';
>>>>>>> feat/storybook-catalog
import { BROWSER_SUPPORT } from './browser-support';
import { PLAYWRIGHT_VERSION, TESTED_BROWSER_VERSIONS } from './browser-support.generated';

type PlaywrightBrowser = { name: string; browserVersion?: string };

<<<<<<< HEAD
// Resolve through the docs package: pnpm does not guarantee a hoisted copy at
// the repo root, and CI runs a different pnpm version than local dev.
const requireFromDocs = createRequire(join(__dirname, '..', 'package.json'));
const playwrightRoot = dirname(requireFromDocs.resolve('playwright-core'));
=======
const playwrightRoot = join(__dirname, '..', '..', '..', 'node_modules', 'playwright-core');
>>>>>>> feat/storybook-catalog

describe('browser support matrix', () => {
  it('quotes the Playwright version actually installed', () => {
    const pkg = JSON.parse(readFileSync(join(playwrightRoot, 'package.json'), 'utf8')) as { version: string };
    expect(PLAYWRIGHT_VERSION).toBe(pkg.version);
    expect(BROWSER_SUPPORT.playwright).toBe(pkg.version);
  });

  it('quotes the engine builds Playwright pins', () => {
    const { browsers } = JSON.parse(readFileSync(join(playwrightRoot, 'browsers.json'), 'utf8')) as {
      browsers: PlaywrightBrowser[];
    };
    for (const engine of ['chromium', 'firefox', 'webkit'] as const) {
      const entry = browsers.find((browser) => browser.name === engine);
      expect(entry?.browserVersion).toBe(TESTED_BROWSER_VERSIONS[engine]);
    }
  });

  it('marks the three CI engines as tested with those exact versions', () => {
    const tested = BROWSER_SUPPORT.rows.filter((row) => row.status === 'tested');
    expect(tested.map((row) => row.browser)).toEqual([
      'Chrome (desktop)',
      'Firefox (desktop)',
      'Safari (desktop, macOS)',
    ]);
    expect(tested.map((row) => row.version)).toEqual([
      TESTED_BROWSER_VERSIONS.chromium,
      TESTED_BROWSER_VERSIONS.firefox,
      TESTED_BROWSER_VERSIONS.webkit,
    ]);
  });

  it('publishes a verification date, a test command and evidence for every row', () => {
    expect(BROWSER_SUPPORT.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(BROWSER_SUPPORT.testCommand).toContain('test:browsers');
    for (const row of BROWSER_SUPPORT.rows) {
      expect(['tested', 'expected', 'not-supported']).toContain(row.status);
      expect(row.evidence.length).toBeGreaterThan(5);
    }
  });
});
