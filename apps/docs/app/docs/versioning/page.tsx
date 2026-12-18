import type { Metadata } from 'next';
import Link from 'next/link';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/versioning', {
  title: 'Versioning and support policy',
  description:
    'Slipstream UI 1.0 API freeze, semantic-versioning rules, deprecation and codemod policy, support window and security response targets.',
});

const SEMVER = [
  {
    change: 'Major',
    breaks: 'Renamed or removed export, new required prop, changed DOM or class contract, renamed CSS variable, narrowed peer range, removed CLI command or MCP tool.',
    examples: 'Rename `Card.Header` to `CardHead`; drop React 19 support; change `--primary` to `--brand`.',
  },
  {
    change: 'Minor',
    breaks: 'Nothing documented as public. Adds components, props, variants, manifest fields, CLI flags and MCP tools; marks deprecations.',
    examples: 'New `PricingTable.annualLabel` prop; new `Timeline` component; new manifest `contentGuidelines` field.',
  },
  {
    change: 'Patch',
    breaks: 'Nothing. Fixes bugs, accessibility, contrast, types and docs; internal refactors.',
    examples: 'Contrast fix in a disabled state; corrected aria attribute; dependency bump within the peer range.',
  },
] as const;

export default function VersioningPage() {
  return (
    <div>
      <h1 className="mb-6 text-4xl font-bold">Versioning and support policy</h1>
      <p className="mb-4 text-lg text-muted-foreground">
        This is the 1.0 contract. It takes effect at 1.0.0; while the library is 0.x we still
        follow it where practical and call out any exception in the changeset and upgrade notes.
      </p>

      <section aria-labelledby="public-api" className="mt-8">
        <h2 id="public-api" className="mb-3 text-2xl font-semibold">What counts as public API</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Every export from a package entry point and its documented subpath exports.</li>
          <li>Documented props, variants and slots on a component, including the DOM contract the docs describe.</li>
          <li>CSS custom properties in the theme contract (<code className="rounded bg-muted px-1.5 py-0.5 text-xs">--background</code>, <code className="rounded bg-muted px-1.5 py-0.5 text-xs">--primary</code>, the surface ladder).</li>
          <li>The manifest schema (<code className="rounded bg-muted px-1.5 py-0.5 text-xs">manifestVersion</code>) and registry schema (<code className="rounded bg-muted px-1.5 py-0.5 text-xs">registrySchemaVersion</code>).</li>
          <li>CLI commands and flags, and MCP tool names and input schemas.</li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          Anything under <code className="rounded bg-muted px-1.5 py-0.5 text-xs">src/</code> internals, undocumented
          class names, or props marked <code className="rounded bg-muted px-1.5 py-0.5 text-xs">@internal</code> is not public.
        </p>
      </section>

      <section aria-labelledby="semver" className="mt-10">
        <h2 id="semver" className="mb-3 text-2xl font-semibold">What can break in a minor vs major</h2>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <caption className="sr-only">Semantic versioning rules</caption>
            <thead className="bg-muted text-left">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Release</th>
                <th scope="col" className="px-4 py-3 font-semibold">Can change</th>
                <th scope="col" className="px-4 py-3 font-semibold">Examples</th>
              </tr>
            </thead>
            <tbody>
              {SEMVER.map((row) => (
                <tr key={row.change} className="border-t border-border align-top">
                  <th scope="row" className="px-4 py-3 text-left font-medium">{row.change}</th>
                  <td className="px-4 py-3 text-muted-foreground">{row.breaks}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.examples}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Manifest and registry schema versions move independently: additive fields are a minor, and a
          field rename or removal bumps <code className="rounded bg-muted px-1.5 py-0.5 text-xs">manifestVersion</code> or{' '}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">registrySchemaVersion</code> even when the package
          version only moves a minor.
        </p>
      </section>

      <section aria-labelledby="deprecation" className="mt-10">
        <h2 id="deprecation" className="mb-3 text-2xl font-semibold">Deprecation and codemods</h2>
        <ol className="list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>A deprecation is announced in the changeset and the docs page, with the replacement and a removal release.</li>
<<<<<<< HEAD
<<<<<<< HEAD
          <li>Runtime deprecations warn once in development, never in production, and never change behavior in the release that introduces them.</li>
=======
          <li>Runtime deprecations warn once in development, never in production, and never change behaviour in the release that introduces them.</li>
>>>>>>> feat/accessibility-conformance
=======
          <li>Runtime deprecations warn once in development, never in production, and never change behaviour in the release that introduces them.</li>
>>>>>>> feat/storybook-catalog
          <li>The deprecated surface stays for at least one minor release and is removed only in the next major.</li>
          <li>When the change is mechanical, the release ships a codemod (for example an export rename) or an upgrade guide with exact find/replace pairs. Codemods are additive; they never rewrite code you did not opt into.</li>
        </ol>
      </section>

      <section aria-labelledby="support-window" className="mt-10">
        <h2 id="support-window" className="mb-3 text-2xl font-semibold">Support window</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>The latest minor of each package is fully supported and receives fixes.</li>
          <li>After a major release, the previous major receives security fixes for six months, then moves to unsupported.</li>
          <li>Docs and upgrade notes stay online for every major; only the latest is updated.</li>
          <li>Node.js 20.9 or newer is supported (CI runs Node 22). React 19 is the supported peer; React 18 stays in the peer range until a major removes it.</li>
          <li>Browser support is published on the <Link href="/accessibility/browser-support" className="font-medium text-primary hover:underline">browser support matrix</Link>.</li>
        </ul>
      </section>

      <section aria-labelledby="security" className="mt-10">
        <h2 id="security" className="mb-3 text-2xl font-semibold">Security response targets</h2>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <caption className="sr-only">Security response targets by severity</caption>
            <thead className="bg-muted text-left">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Severity</th>
                <th scope="col" className="px-4 py-3 font-semibold">Target</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border"><th scope="row" className="px-4 py-3 text-left font-medium">Acknowledgement</th><td className="px-4 py-3 text-muted-foreground">Within 72 hours of the private report</td></tr>
              <tr className="border-t border-border"><th scope="row" className="px-4 py-3 text-left font-medium">Initial assessment</th><td className="px-4 py-3 text-muted-foreground">Within 14 days</td></tr>
              <tr className="border-t border-border"><th scope="row" className="px-4 py-3 text-left font-medium">Critical</th><td className="px-4 py-3 text-muted-foreground">Fix released within 7 days of confirmation</td></tr>
              <tr className="border-t border-border"><th scope="row" className="px-4 py-3 text-left font-medium">High</th><td className="px-4 py-3 text-muted-foreground">Fix released within 30 days</td></tr>
              <tr className="border-t border-border"><th scope="row" className="px-4 py-3 text-left font-medium">Moderate / low</th><td className="px-4 py-3 text-muted-foreground">Next scheduled minor, or within 90 days</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Report privately through GitHub Security Advisories; see the repository{' '}
          <a href="https://github.com/michaelmcshinsky/slipstream-ui/blob/main/SECURITY.md" className="font-medium text-primary hover:underline" target="_blank" rel="noopener noreferrer">
            security policy
          </a>
          . Do not open a public issue for a vulnerability.
        </p>
      </section>

      <section aria-labelledby="review" className="mt-10">
        <h2 id="review" className="mb-3 text-2xl font-semibold">Review</h2>
        <p className="text-muted-foreground">
          This policy is reviewed with every major release and whenever a deprecation is announced. The
          accessibility conformance report is reviewed every six months; its current review date is on the{' '}
          <Link href="/accessibility/conformance" className="font-medium text-primary hover:underline">
            ACR page
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
