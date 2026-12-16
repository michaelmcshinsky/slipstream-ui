/**
 * Automated accessibility audit (axe-core) over the built docs site, run once
 * per color scheme.
 *
 * This is a regression net, not a substitute for a manual WCAG audit: axe
 * catches roughly a third of issues and cannot judge task flows, focus order
 * across pages, or the quality of alt text.
 *
 * Usage:
 *   pnpm --filter slipstream-ui-docs build
 *   pnpm --filter slipstream-ui-docs start -- -p 3111
 *   pnpm --filter slipstream-ui-docs audit:a11y -- http://localhost:3111
 *
 * Exits non-zero when any WCAG 2.2 A/AA violation is found.
 */
import { chromium, type Page } from 'playwright-core';
import { source as axeSource } from 'axe-core';

const BASE = process.argv[2] ?? 'http://localhost:3111';

const ROUTES = [
  '/',
  '/docs',
  '/docs/getting-started',
  '/docs/installation',
  '/docs/ai-first',
  '/docs/ai-manifests',
  '/docs/components/button',
  '/docs/components/conversation',
  '/docs/components/avatar-group',
  '/docs/components/hero',
  '/docs/components/stepper',
  '/docs/components/range-slider',
  '/docs/components/tag-filter',
  '/docs/components/share-bar',
  '/docs/components/table-of-contents',
  '/docs/components/tool-call',
  '/docs/components/confirmation',
  '/docs/components/topbar',
  '/docs/components/user-menu',
  '/docs/components/notification-menu',
  '/docs/components/saved-search-menu',
  '/docs/components/inbox-menu',
  '/docs/components',
  '/docs/theming',
  '/playground',
  '/demos/agent-run',
  '/articles',
  '/articles/validation-benchmark-100-cases',
  '/articles/component-contract-not-gallery',
  '/articles/seven-ways-ai-generated-ui-breaks',
  '/docs/mcp',
  '/docs/templates',
  '/docs/templates/landing',
  '/docs/templates/pages',
  '/docs/templates/pages/landing',
  '/docs/templates/pages/industry-hub',
  '/docs/templates/pages/resource-hub',
  '/docs/templates/pages/article',
  '/docs/templates/pages/directory',
  '/docs/templates/pages/profile',
  '/docs/templates/pages/pricing',
  '/docs/templates/pages/careers',
  '/docs/templates/pages/lead-form',
  '/docs/templates/pages/calculator',
  '/docs/templates/pages/trends',
  '/docs/guides/localization',
  '/changelog',
  '/docs/roadmap',
  '/about',
  '/accessibility',
  '/accessibility/scorecard',
  '/accessibility/conformance',
  '/accessibility/browser-support',
  '/contact',
  '/privacy',
  '/terms',
];

const SCHEMES = ['light', 'dark'] as const;

/** Representative pages audited again with the French locale cookie. */
const LOCALE_ROUTES = ['/', '/accessibility', '/accessibility/conformance', '/docs/versioning'];

type AxeNode = { target: string[]; html: string; failureSummary?: string };
type AxeViolation = { id: string; impact: string | null; help: string; nodes: AxeNode[] };

async function auditPage(page: Page, route: string): Promise<AxeViolation[]> {
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
  // axe must evaluate the hydrated app, not the SSR snapshot: CodeBlock adds
  // tabIndex to a <pre> only when it actually overflows, and it learns that in
  // a post-hydration effect. Auditing earlier reports scrollable-region-focusable
  // false positives on code blocks that are correctly wired once hydrated.
  await page
    .waitForFunction(
      () => {
        for (const el of Array.from(document.querySelectorAll('pre.overflow-x-auto'))) {
          if (el.scrollWidth > el.clientWidth + 1 && !el.hasAttribute('tabindex')) return false;
        }
        return true;
      },
      undefined,
      { timeout: 10_000 }
    )
    .catch(() => undefined);
  await page.addScriptTag({ content: axeSource });
  const results = (await page.evaluate(async () => {
    // @ts-expect-error injected by addScriptTag
    return window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] },
      resultTypes: ['violations'],
    });
  })) as { violations: AxeViolation[] };
  return results.violations;
}

async function main(): Promise<void> {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  let total = 0;
  let runs = 0;

  function report(label: string, violations: AxeViolation[]) {
    total += violations.length;
    runs += 1;
    if (violations.length === 0) {
      console.log(`PASS ${label}`);
      return;
    }
    console.log(`FAIL ${label}`);
    for (const violation of violations) {
      console.log(
        `  [${violation.impact ?? 'unknown'}] ${violation.id}: ${violation.help} (${violation.nodes.length})`
      );
      for (const node of violation.nodes.slice(0, 3)) {
        console.log(`    ${node.target.join(' ')}`);
        if (node.failureSummary) console.log(`    ${node.failureSummary.split('\n').join(' | ')}`);
      }
    }
  }

  for (const scheme of SCHEMES) {
    await page.emulateMedia({ colorScheme: scheme });
    for (const route of ROUTES) {
      report(`${route} (${scheme})`, await auditPage(page, route));
    }
  }

  // French is a first-class switcher locale: audit representative pages with
  // the locale cookie so translated labels and copy get the same rules.
  await page.context().addCookies([{ name: 'slipstream-locale', value: 'fr', url: BASE }]);
  for (const scheme of SCHEMES) {
    await page.emulateMedia({ colorScheme: scheme });
    for (const route of LOCALE_ROUTES) {
      report(`${route} (fr, ${scheme})`, await auditPage(page, route));
    }
  }

  await browser.close();
  console.log(`\n${runs} page runs, ${total} violation group(s).`);
  process.exit(total > 0 ? 1 : 0);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
