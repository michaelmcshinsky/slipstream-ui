import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/site/navbar';
import { MobileNav } from '@/components/site/mobile-nav';
import { Footer } from '@/components/site/footer';
import { JsonLd } from '@/components/site/json-ld';
import { webPageSchema } from '@/lib/structured-data';
import { withSeo } from '@/lib/seo';
import { BROWSER_SUPPORT, SUPPORT_STATUS_LABEL, type SupportStatus } from '@/lib/browser-support';

const description =
  'Browser support matrix for Slipstream UI: exact engine builds tested in CI, expected engines, unsupported browsers, and the test command behind each claim.';

export const metadata: Metadata = withSeo('/accessibility/browser-support', {
  title: 'Browser support matrix',
  description,
});

const STATUS_CLASS: Record<SupportStatus, string> = {
  tested: 'border border-success/40 text-success',
  expected: 'border border-border text-muted-foreground',
  'not-supported': 'border border-destructive/40 text-destructive',
};

export default function BrowserSupportPage() {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd
        data={webPageSchema({
          type: 'WebPage',
          name: 'Browser support matrix',
          description,
          path: '/accessibility/browser-support',
        })}
      />
      <Navbar />
      <div className="px-4">
        <MobileNav />
      </div>
      <main id="main" className="container mx-auto px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <Link href="/accessibility" className="text-sm text-muted-foreground hover:text-foreground">
            ← Accessibility statement
          </Link>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Browser support matrix</h1>
          <p className="mt-3 max-w-3xl text-lg text-muted-foreground">
            {BROWSER_SUPPORT.policy}
          </p>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
            Engine versions are pinned by Playwright {BROWSER_SUPPORT.playwright} and re-verified by{' '}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{BROWSER_SUPPORT.testCommand}</code> on every
            pull request. Last verified {BROWSER_SUPPORT.lastVerified}.
          </p>

          <div className="mt-8 overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <caption className="sr-only">Tested and expected browser versions</caption>
              <thead className="bg-muted">
                <tr>
                  <th scope="col" className="p-3 text-left font-medium">Browser</th>
                  <th scope="col" className="p-3 text-left font-medium">Engine</th>
                  <th scope="col" className="p-3 text-left font-medium">Version</th>
                  <th scope="col" className="p-3 text-left font-medium">Status</th>
                  <th scope="col" className="p-3 text-left font-medium">Evidence</th>
                </tr>
              </thead>
              <tbody>
                {BROWSER_SUPPORT.rows.map((row) => (
                  <tr key={row.browser} className="border-t border-border align-top">
                    <th scope="row" className="p-3 text-left font-medium">{row.browser}</th>
                    <td className="p-3 text-muted-foreground">{row.engine}</td>
                    <td className="p-3 font-mono text-xs">{row.version}</td>
                    <td className="p-3">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_CLASS[row.status]}`}>
                        {SUPPORT_STATUS_LABEL[row.status]}
                      </span>
                    </td>
                    <td className="p-3 text-muted-foreground">{row.evidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <section aria-labelledby="how-tested" className="mt-10">
            <h2 id="how-tested" className="text-xl font-semibold">How this is tested</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              <li>
                <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{BROWSER_SUPPORT.testPath}</code> runs the
                same journeys in Chromium, Firefox and WebKit: the home page, a component page and this report.
              </li>
              <li>
                The run is part of CI on every pull request; a browser that fails the journeys is a release blocker.
              </li>
              <li>
                Engine builds are not guessed: <code className="rounded bg-muted px-1.5 py-0.5 text-xs">scripts/generate-browser-support.ts</code>{' '}
                reads Playwright&apos;s manifest, and CI fails if this page drifts from it.
              </li>
              <li>
                Visual regression and the axe catalog run in Chromium only, so a cross-browser rendering difference
                is caught by the journeys, not by pixel snapshots.
              </li>
            </ul>
          </section>

          <p className="mt-10 text-sm text-muted-foreground">
            Runtime and framework support (React, Next.js, Vite, Tailwind) lives on the{' '}
            <Link href="/docs/compatibility" className="font-medium text-primary hover:underline">
              compatibility page
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
