import type { Metadata } from 'next';
import Link from 'next/link';
import { CodeBlock } from '@slipstream-ui/ai';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/guides/localization', {
  title: 'Localization',
  description:
    'Localization and RTL support across eight locales for marketing, filter, marketplace and form surfaces: component label props, the @slipstream-ui/i18n catalog, locale formatting, Arabic RTL, and logical direction utilities.',
});

export default function LocalizationGuide() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold">Localization</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          Components ship English defaults with label props on the marketing, filter,
          marketplace and form surfaces. Pair those props with the
          <code className="mx-1">@slipstream-ui/i18n</code> catalog to ship any of the eight
          locales without a second runtime; Arabic switches the document to right-to-left.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Add a locale</h2>
        <p className="text-muted-foreground">
          Wrap the app in <code>I18nProvider</code>. All eight locales (English, French, Arabic,
          Spanish, Korean, Japanese, Russian and Chinese) ship a complete message catalog and
          marketing copy; Arabic selects RTL. Documentation bodies fall back to English behind the
          translation notice until they are translated.
        </p>
        <CodeBlock
          language="tsx"
          code={`import { I18nProvider } from '@slipstream-ui/i18n/react';

export function Root({ children }: { children: React.ReactNode }) {
  return <I18nProvider locale="fr">{children}</I18nProvider>;
}`}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Pass translated labels</h2>
        <p className="text-muted-foreground">
          Use the keys under <code>components.*</code> for the new surfaces. Missing keys fall back
          to English in any catalog with a development warning, so a partially reviewed translation
          never blocks a release.
        </p>
        <p className="text-muted-foreground">
          Every shipped catalog translates all 266 message keys today. A coverage test in
          <code className="mx-1">@slipstream-ui/i18n</code> fails when a locale misses a key, leaves
          an English string in place outside a proper-noun allowlist, or drops an interpolation
          placeholder.
        </p>
        <CodeBlock
          language="tsx"
          code={`import { useI18n } from '@slipstream-ui/i18n/react';
import { AnnouncementBar, FilterPanel, LoadMore, FormErrorSummary } from '@slipstream-ui/core';

export function Workspace() {
  const { t } = useI18n();

  return (
    <>
      <AnnouncementBar
        message="Nouvelle version disponible"
        label={t('components.marketing.announcementLabel')}
        dismissLabel={t('components.marketing.announcementDismiss')}
      />
      <FilterPanel
        sections={filters}
        title={t('components.filters.panelTitle')}
        resetLabel={t('components.filters.panelReset')}
        applyLabel={t('components.filters.panelApply')}
        onReset={reset}
        onApply={apply}
      />
      <LoadMore
        hasMore={hasMore}
        onLoadMore={loadMore}
        loadLabel={t('components.marketplace.loadMoreLoad')}
        loadingLabel={t('components.marketplace.loadMoreLoading')}
        endLabel={t('components.marketplace.loadMoreEnd')}
      />
      <FormErrorSummary
        errors={errors}
        title={t('components.forms.errorSummaryTitle')}
      />
    </>
  );
}`}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Catalog keys</h2>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted text-left">
              <tr>
                <th className="px-4 py-2 font-semibold">Surface</th>
                <th className="px-4 py-2 font-semibold">Key prefix</th>
                <th className="px-4 py-2 font-semibold">Components</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Marketing', 'components.marketing.*', 'AnnouncementBar, Newsletter, TeamGrid, PricingTable, TagFilter, ShareBar, RelatedPosts'],
                ['Filters', 'components.filters.*', 'MultiSelect, FilterPanel, DateRangePicker, AppliedFilters'],
                ['Marketplace', 'components.marketplace.*', 'DealCard, TombstoneCard, DocumentCard, LoadMore'],
                ['Forms', 'components.forms.*', 'FormWizard, PhoneInput, FormErrorSummary'],
              ].map(([surface, prefix, components]) => (
                <tr key={surface} className="border-t border-border">
                  <td className="px-4 py-2 font-medium">{surface}</td>
                  <td className="px-4 py-2 font-mono text-xs">{prefix}</td>
                  <td className="px-4 py-2 text-muted-foreground">{components}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Format values with the active locale</h2>
        <p className="text-muted-foreground">
          Data cards take display strings, so format them once with the same locale. French uses a
          comma decimal separator, a narrow no-break space for thousands and a trailing euro sign.
        </p>
        <CodeBlock
          language="ts"
          code={`import { formatCurrency, formatPercent, formatDate } from '@slipstream-ui/i18n';

const revenue = formatCurrency('fr', 1234.5, 'EUR'); // 1 234,50 €
const conversion = formatPercent('fr', 0.123, { maximumFractionDigits: 1 }); // 12,3 %
const updated = formatDate('fr', new Date());`}
        />
        <p className="text-sm text-muted-foreground">
          Pass those strings to <code>MetricCard</code>, <code>StatBand</code>, <code>DealCard</code>{' '}
          or <code>EntityCard</code>; the components never re-format or guess a locale.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">RTL</h2>
        <p className="text-muted-foreground">
          The new surfaces use logical spacing and alignment utilities (<code>ms-*</code>,{' '}
          <code>me-*</code>, <code>ps-*</code>, <code>pe-*</code>, <code>start-*</code>,{' '}
          <code>end-*</code>, <code>text-start</code>) so Arabic and other RTL locales mirror
          correctly. A source test in <code>@slipstream-ui/core</code> fails if a physical
          direction class is reintroduced.
        </p>
        <p className="text-muted-foreground">
          See <Link href="/docs/guides/accessibility-ai" className="text-primary underline underline-offset-2">Accessibility</Link>{' '}
          for keyboard and axe expectations, and the component pages for each label prop.
        </p>
      </section>
    </div>
  );
}
