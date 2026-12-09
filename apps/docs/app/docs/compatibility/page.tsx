import type { Metadata } from 'next';
import Link from 'next/link';
import {
  RUNTIME_COMPATIBILITY,
  RUNTIME_COMPATIBILITY_COUNTS,
} from '@/lib/runtime-compatibility.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/compatibility', {
  title: 'Compatibility',
  description:
    'Tested and expected compatibility for Slipstream UI: React 19, Next.js, Vite, Tailwind CSS 3.4 and 4.x, Radix UI primitives and React Server Components.',
});

const ROWS = [
  ['React', '19.x', 'Tested', 'Docs, app, playground, tests and both Tailwind v4 fixtures run React 19.3.1'],
  ['React', '18.x', 'Expected', 'Peer range `^18.0.0 || ^19.0.0`; no dedicated React 18 fixture'],
  ['Next.js (App Router)', '16.x', 'Tested', 'Docs and app builds on Next 16.4.5; the v4 Next fixture statically renders marketing, chart and overlay pages'],
  ['Next.js', '14 / 15', 'Expected', 'App Router APIs used are stable; no fixture'],
  ['Vite', '8.x', 'Tested', 'Playground build and the v4 Vite fixture (`verify:tailwind-v4:apps`)'],
  ['Tailwind CSS', '3.4', 'Tested', 'All v3 apps plus `verify:tailwind3` and the packed consumer smoke build'],
  ['Tailwind CSS', '4.x', 'Tested', 'Theme compile plus real Next App Router and Vite builds in `verify:tailwind-v4:apps`'],
  ['Tailwind v4 utilities in apps', '4.x', 'Tested', 'Both fixtures assert bg-card, bg-inverse, dark, text-muted-foreground and border-border in emitted CSS'],
  ['React Server Components', 'Next 16', 'Tested', `${RUNTIME_COMPATIBILITY_COUNTS.rscSafe} components have no client directive; the Next fixture renders them in a static build`],
  ['Dark mode / inverse surfaces', 'Token contract', 'Tested', 'Both v4 fixtures render `.dark` and inverse sections; docs dark audit covers 190 routes'],
  ['Radix UI primitives', 'Current', 'Tested', 'Dialog, Select, Popover, Toast and other suites'],
  ['Node.js', '>= 20.9', 'Tested', 'CI runs Node 22'],
] as const;

export default function CompatibilityPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Compatibility</h1>
      <p className="text-lg text-muted-foreground mb-4">
        A cell is <strong className="text-foreground">tested</strong> only when CI or a committed
        test proves it. Everything else is <strong className="text-foreground">expected</strong>.
      </p>
      <p className="mb-8 leading-relaxed text-muted-foreground">
        We do not describe React 18 or Next 14/15 as tested until a fixture exists.
        React Server Components are covered by the Next 16 Tailwind v4 fixture and the
        generated runtime table below.
      </p>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted text-left">
            <tr>
              <th className="px-4 py-3 font-semibold">Surface</th>
              <th className="px-4 py-3 font-semibold">Version</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Evidence</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([surface, version, status, evidence]) => (
              <tr key={`${surface}-${version}`} className="border-t border-border">
                <td className="px-4 py-3">{surface}</td>
                <td className="px-4 py-3 font-mono text-xs">{version}</td>
                <td className="px-4 py-3">
                  <span
                    className={
                      status === 'Tested'
                        ? 'rounded-full bg-success/15 px-2 py-0.5 text-xs font-medium text-success'
                        : 'rounded-full bg-warning/15 px-2 py-0.5 text-xs font-medium text-warning-ink'
                    }
                  >
                    {status}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{evidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="runtime" className="text-2xl font-semibold mt-10 mb-4">Component runtime</h2>
      <p className="mb-4 leading-relaxed text-muted-foreground">
        Generated from component source by <code>pnpm generate:compatibility</code>. A component is
        client-only when any installable file in its manifest directory carries a{' '}
        <code>&apos;use client&apos;</code> directive; the remaining{' '}
        {RUNTIME_COMPATIBILITY_COUNTS.rscSafe} components render without a client boundary.
      </p>
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-2xl font-semibold">{RUNTIME_COMPATIBILITY_COUNTS.rscSafe}</p>
          <p className="text-sm text-muted-foreground">RSC-safe</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-2xl font-semibold">{RUNTIME_COMPATIBILITY_COUNTS.clientOnly}</p>
          <p className="text-sm text-muted-foreground">Client-only</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-2xl font-semibold">{RUNTIME_COMPATIBILITY_COUNTS.partial}</p>
          <p className="text-sm text-muted-foreground">Client-only with native markup</p>
        </div>
      </div>
      <details className="rounded-lg border border-border">
        <summary className="cursor-pointer px-4 py-3 text-sm font-medium">
          Client-only components ({RUNTIME_COMPATIBILITY_COUNTS.clientOnly})
        </summary>
        <div className="overflow-x-auto border-t border-border">
          <table className="w-full text-sm">
            <caption className="px-4 py-2 text-left text-xs text-muted-foreground">
              RSC column is generated from the source. No-JS fallback is classified as static,
              partial (native markup remains) or requires-js (portal/controlled only).
            </caption>
            <thead className="bg-muted text-left">
              <tr>
                <th className="px-4 py-2 font-semibold">Component</th>
                <th className="px-4 py-2 font-semibold">Package</th>
                <th className="px-4 py-2 font-semibold">RSC-safe</th>
                <th className="px-4 py-2 font-semibold">No-JS fallback</th>
              </tr>
            </thead>
            <tbody>
              {RUNTIME_COMPATIBILITY.filter((row) => row.clientOnly).map((row) => (
                <tr key={`${row.package}/${row.id}`} className="border-t border-border">
                  <td className="px-4 py-2">
                    <Link
                      href={`/docs/components/${row.id}`}
                      className="font-medium hover:text-primary-ink"
                    >
                      {row.name}
                    </Link>
                  </td>
                  <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{row.package}</td>
                  <td className="px-4 py-2">No</td>
                  <td className="px-4 py-2 text-muted-foreground">
                    {row.noJsFallback === 'partial'
                      ? 'Partial: markup remains'
                      : row.noJsFallback === 'requires-js'
                        ? 'Requires JS'
                        : 'Static'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <h2 id="tailwind-v4-setup" className="text-2xl font-semibold mt-10 mb-4">Tailwind v4 setup</h2>
      <p className="mb-3 leading-relaxed text-muted-foreground">
        See the <Link className="text-primary underline underline-offset-2" href="/docs/tailwind-v4">Tailwind v4 guide</Link>{' '}
        for the theme import, content sources and known motion caveats.
      </p>

      <h2 id="what-is-not-claimed" className="text-2xl font-semibold mt-10 mb-4">What is not claimed</h2>
      <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
        <li>Browser support follows your application&apos;s browserslist; the library ships no polyfills.</li>
        <li>Accessibility is verified by automated axe and keyboard tests, not a formal VPAT or screen-reader certification.</li>
        <li>React 18 and Next 14/15 are peer-compatible but not covered by dedicated fixtures. React Server Components are covered by the Next 16 Tailwind v4 fixture and the generated runtime table.</li>
      </ul>
    </div>
  );
}
