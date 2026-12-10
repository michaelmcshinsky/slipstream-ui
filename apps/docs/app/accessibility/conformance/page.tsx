import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/site/navbar';
import { MobileNav } from '@/components/site/mobile-nav';
import { Footer } from '@/components/site/footer';
import { JsonLd } from '@/components/site/json-ld';
import { webPageSchema } from '@/lib/structured-data';
import { withSeo } from '@/lib/seo';
import { RELEASE } from '@/lib/release';
import { ACR_CRITERIA, ACR_META, ACR_SUMMARY, CONFORMANCE_LABEL, type Conformance } from '@/lib/acr';

const description =
  'Accessibility Conformance Report for Slipstream UI against WCAG 2.2 Level AA, with a conformance level and evidence link for every Level A and AA success criterion.';

export const metadata: Metadata = withSeo('/accessibility/conformance', {
  title: 'Accessibility Conformance Report (ACR)',
  description,
});

const PRINCIPLES = [
  { prefix: '1', title: 'Perceivable', summary: 'Information and interface components are presentable in ways users can perceive.' },
  { prefix: '2', title: 'Operable', summary: 'Interface components and navigation are operable.' },
  { prefix: '3', title: 'Understandable', summary: 'Information and operation are understandable.' },
  { prefix: '4', title: 'Robust', summary: 'Content works with assistive technologies and user agents.' },
] as const;

const CONFORMANCE_CLASS: Record<Conformance, string> = {
  supports: 'border border-success/40 text-success',
  'partially-supports': 'border border-warning/40 text-warning-ink',
  'does-not-support': 'border border-destructive/40 text-destructive',
  'not-applicable': 'border border-border text-muted-foreground',
};

export default function ConformancePage() {
  const stats = [
    { label: 'Criteria covered', value: ACR_SUMMARY.total },
    { label: 'Level A / AA', value: `${ACR_SUMMARY.levelA} / ${ACR_SUMMARY.levelAA}` },
    { label: 'Supports', value: ACR_SUMMARY.supports },
    { label: 'Partially supports', value: ACR_SUMMARY.partiallySupports },
  ];

  return (
    <div className="min-h-screen bg-background">
      <JsonLd
        data={webPageSchema({
          type: 'WebPage',
          name: 'Accessibility Conformance Report (ACR)',
          description,
          path: '/accessibility/conformance',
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
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Accessibility Conformance Report
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-muted-foreground">
            VPAT 2.5 (WCAG edition) for Slipstream UI, covering WCAG 2.2 Level A and AA. Every
            criterion lists a conformance level and the evidence behind it.
          </p>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
            Read this with the{' '}
            <Link href="/accessibility/scorecard" className="font-medium text-primary hover:underline">
              per-component scorecard
            </Link>{' '}
            and the{' '}
            <Link href="/accessibility" className="font-medium text-primary hover:underline">
              accessibility statement
            </Link>
            . Automated results are evidence, not a certification.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col rounded-xl border border-border bg-card p-4">
                <dt className="order-2 mt-1 text-xs text-muted-foreground">{stat.label}</dt>
                <dd className="order-1 text-2xl font-bold text-primary">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <section aria-labelledby="report-details" className="mt-10">
            <h2 id="report-details" className="text-xl font-semibold">
              Report details
            </h2>
            <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-[12rem_1fr]">
              <dt className="font-medium">Product</dt>
              <dd>
                {RELEASE.product} {RELEASE.version} (docs site and component library)
              </dd>
              <dt className="font-medium">Standard</dt>
              <dd>{ACR_META.standard}</dd>
              <dt className="font-medium">Report date</dt>
              <dd>{ACR_META.reportDate}</dd>
              <dt className="font-medium">Last reviewed</dt>
              <dd>{ACR_META.lastReviewed}</dd>
              <dt className="font-medium">Next review</dt>
              <dd>{ACR_META.nextReview}</dd>
              <dt className="font-medium">Owner</dt>
              <dd>{ACR_META.owner}</dd>
              <dt className="font-medium">Feedback</dt>
              <dd>
                <a className="font-medium text-primary hover:underline" href={ACR_META.feedback} target="_blank" rel="noopener noreferrer">
                  Open an accessibility issue
                </a>{' '}
                or use the{' '}
                <Link className="font-medium text-primary hover:underline" href={ACR_META.contact}>
                  contact form
                </Link>
                .
              </dd>
            </dl>
          </section>

          <section aria-labelledby="evaluation" className="mt-10">
            <h2 id="evaluation" className="text-xl font-semibold">
              Evaluation methods
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {ACR_META.methods.map((method) => (
                <li key={method}>{method}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="limitations" className="mt-10">
            <h2 id="limitations" className="text-xl font-semibold">
              Known limitations
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {ACR_META.limitations.map((limitation) => (
                <li key={limitation}>{limitation}</li>
              ))}
            </ul>
          </section>

          {PRINCIPLES.map((principle) => {
            const criteria = ACR_CRITERIA.filter((criterion) => criterion.id.startsWith(`${principle.prefix}.`));
            if (criteria.length === 0) return null;
            return (
              <section key={principle.prefix} aria-labelledby={`principle-${principle.prefix}`} className="mt-12">
                <h2 id={`principle-${principle.prefix}`} className="text-xl font-semibold">
                  {principle.prefix}. {principle.title}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">{principle.summary}</p>
                <div className="mt-4 overflow-x-auto rounded-xl border border-border">
                  <table className="w-full text-sm">
                    <caption className="sr-only">
                      WCAG 2.2 success criteria for the {principle.title} principle
                    </caption>
                    <thead className="bg-muted">
                      <tr>
                        <th scope="col" className="p-3 text-left font-medium">Criterion</th>
                        <th scope="col" className="p-3 text-left font-medium">Level</th>
                        <th scope="col" className="p-3 text-left font-medium">Conformance</th>
                        <th scope="col" className="p-3 text-left font-medium">Remarks and evidence</th>
                      </tr>
                    </thead>
                    <tbody>
                      {criteria.map((criterion) => (
                        <tr key={criterion.id} className="border-t border-border align-top">
                          <th scope="row" className="p-3 text-left font-normal">
                            <span className="font-mono text-xs text-muted-foreground">{criterion.id}</span>
                            <span className="mt-0.5 block font-medium">{criterion.title}</span>
                          </th>
                          <td className="p-3">{criterion.level}</td>
                          <td className="p-3">
                            <span
                              className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${CONFORMANCE_CLASS[criterion.conformance]}`}
                            >
                              {CONFORMANCE_LABEL[criterion.conformance]}
                            </span>
                          </td>
                          <td className="p-3 text-muted-foreground">
                            <p>{criterion.remarks}</p>
                            <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                              {criterion.evidence.map((item) => (
                                <a
                                  key={item.href}
                                  href={item.href}
                                  className="font-medium text-primary hover:underline"
                                  {...(item.href.startsWith('http')
                                    ? { target: '_blank', rel: 'noopener noreferrer' }
                                    : {})}
                                >
                                  {item.label}
                                </a>
                              ))}
                            </p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            );
          })}

          <p className="mt-10 text-sm text-muted-foreground">
            Found a barrier?{' '}
            <a className="font-medium text-primary hover:underline" href={ACR_META.feedback} target="_blank" rel="noopener noreferrer">
              File an accessibility issue
            </a>{' '}
            and include the page, the assistive technology and what happened.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
