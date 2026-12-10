import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingPage } from '@/components/site/marketing-page';
import { MarketingSections } from '@/components/site/marketing-sections';
import { JsonLd } from '@/components/site/json-ld';
import { webPageSchema } from '@/lib/structured-data';
import { withSeo } from '@/lib/seo';
import { getServerLocale, marketingVars } from '@/lib/i18n-server';
import { getMarketingCopy } from '@/lib/marketing';

export const metadata: Metadata = withSeo('/accessibility', {
  title: 'Accessibility',
  description:
    'Slipstream UI accessibility statement: target standard, how components and this site are tested, known limitations, and how to report a barrier.',
  alternates: { canonical: '/accessibility' },
});

export default async function AccessibilityPage() {
  const locale = await getServerLocale();
  const copy = getMarketingCopy(locale).accessibility;

  return (
    <>
      <JsonLd
        data={webPageSchema({
          type: 'WebPage',
          name: 'Accessibility statement',
          description:
            'Slipstream UI accessibility statement: target standard, how components and this site are tested, known limitations, and how to report a barrier.',
          path: '/accessibility',
        })}
      />
      <MarketingPage title={copy.title} description={copy.description} updated={copy.updated}>
        <MarketingSections sections={copy.sections} vars={marketingVars()} />
        <div className="mt-6 space-y-2 text-sm">
          <p>
            <Link href="/accessibility/conformance" className="font-medium text-primary hover:underline">
              Accessibility Conformance Report (ACR, WCAG 2.2 AA)
            </Link>{' '}
            — every success criterion with its conformance level and evidence.
          </p>
          <p>
            <Link href="/accessibility/browser-support" className="font-medium text-primary hover:underline">
              Browser support matrix
            </Link>{' '}
            — exact tested engine versions and test dates.
          </p>
          <p>
            <Link href="/accessibility/scorecard" className="font-medium text-primary hover:underline">
              Per-component accessibility scorecard →
            </Link>
          </p>
        </div>
      </MarketingPage>
    </>
  );
}
