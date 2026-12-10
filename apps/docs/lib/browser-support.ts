/**
 * Browser support matrix.
 *
 * "Tested" rows are the exact engine builds CI runs on every pull request via
 * `tests/browser-support` (Playwright projects). "Expected" rows share the
 * tested engine but that exact build is not installed, so we do not claim it.
 */
import { PLAYWRIGHT_VERSION, TESTED_BROWSER_VERSIONS } from './browser-support.generated';

export type SupportStatus = 'tested' | 'expected' | 'not-supported';

export type BrowserRow = {
  browser: string;
  engine: string;
  version: string;
  status: SupportStatus;
  evidence: string;
};

export const BROWSER_SUPPORT = {
  lastVerified: '2026-12-09',
  playwright: PLAYWRIGHT_VERSION,
  testCommand: 'pnpm test:browsers',
  testPath: 'tests/browser-support/browser-support.spec.ts',
  policy:
    'Supported browsers are the engine builds CI runs plus the two most recent stable releases of the same engines. "Tested" means the exact build runs in CI on every pull request; "Expected" means the same engine without a dedicated build.',
  rows: [
    {
      browser: 'Chrome (desktop)',
      engine: 'Chromium',
      version: TESTED_BROWSER_VERSIONS.chromium,
      status: 'tested',
      evidence: 'Playwright chromium project',
    },
    {
      browser: 'Microsoft Edge (desktop)',
      engine: 'Chromium',
      version: 'Same engine as the tested Chromium build',
      status: 'expected',
      evidence: 'Edge ships Chromium; no separate Edge build in CI',
    },
    {
      browser: 'Firefox (desktop)',
      engine: 'Gecko',
      version: TESTED_BROWSER_VERSIONS.firefox,
      status: 'tested',
      evidence: 'Playwright firefox project',
    },
    {
      browser: 'Firefox ESR',
      engine: 'Gecko',
      version: 'Same engine family as the tested Firefox build',
      status: 'expected',
      evidence: 'ESR build not installed in CI',
    },
    {
      browser: 'Safari (desktop, macOS)',
      engine: 'WebKit',
      version: TESTED_BROWSER_VERSIONS.webkit,
      status: 'tested',
      evidence: 'Playwright webkit project (WebKit build; manual Safari pass pending)',
    },
    {
      browser: 'Chrome for Android',
      engine: 'Chromium',
      version: 'Same engine as the tested Chromium build',
      status: 'expected',
      evidence: 'Mobile layout is covered by responsive tests; no device farm',
    },
    {
      browser: 'Safari on iOS',
      engine: 'WebKit',
      version: 'Same engine as the tested WebKit build',
      status: 'expected',
      evidence: 'No iOS simulator in CI; mobile layout covered by responsive tests',
    },
    {
      browser: 'Samsung Internet',
      engine: 'Chromium',
      version: 'Same engine as the tested Chromium build',
      status: 'expected',
      evidence: 'No dedicated build in CI',
    },
    {
      browser: 'Internet Explorer 11',
      engine: 'Trident',
      version: 'All versions',
      status: 'not-supported',
      evidence: 'No polyfills or transpilation targets for IE; React 19 does not support it',
    },
  ] satisfies BrowserRow[],
} as const;

export const SUPPORT_STATUS_LABEL: Record<SupportStatus, string> = {
  tested: 'Tested',
  expected: 'Expected',
  'not-supported': 'Not supported',
};
