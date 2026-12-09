import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  AnnouncementBar,
  DealCard,
  FilterPanel,
  FormErrorSummary,
  LoadMore,
  MetricCard,
  StatBand,
} from '@slipstream-ui/core';
import { getMessages } from './messages';
import { translate } from './translate';
import { formatCurrency, formatPercent } from './format';

const fr = getMessages('fr');
const t = (key: Parameters<typeof translate>[1]) => translate(fr, key);

function render(node: ReactElement): string {
  return renderToStaticMarkup(node);
}

describe('French component labels', () => {
  it('localizes a marketing block', () => {
    const html = render(
      <AnnouncementBar
        message="Nouvelle version disponible"
        label={t('components.marketing.announcementLabel')}
        dismissLabel={t('components.marketing.announcementDismiss')}
      />
    );
    expect(html).toContain('Annonce');
    expect(html).toContain("Fermer l&#x27;annonce");
  });

  it('localizes the filter panel', () => {
    const html = render(
      <FilterPanel
        sections={[]}
        title={t('components.filters.panelTitle')}
        resetLabel={t('components.filters.panelReset')}
        applyLabel={t('components.filters.panelApply')}
        onReset={() => undefined}
        onApply={() => undefined}
      />
    );
    expect(html).toContain('Filtres');
    expect(html).toContain('Réinitialiser');
    expect(html).toContain('Appliquer');
  });

  it('localizes a marketplace control', () => {
    const html = render(
      <LoadMore
        hasMore
        onLoadMore={() => undefined}
        loadLabel={t('components.marketplace.loadMoreLoad')}
      />
    );
    expect(html).toContain('Charger plus');
  });

  it('localizes a form summary', () => {
    const html = render(
      <FormErrorSummary
        errors={[{ fieldId: 'email', label: 'E-mail', message: 'Adresse e-mail invalide' }]}
        title={t('components.forms.errorSummaryTitle')}
      />
    );
    expect(html).toContain('Un problème est survenu');
  });

  it('formats currency and percent with the French locale for data cards', () => {
    const revenue = formatCurrency('fr', 1234.5, 'EUR');
    const conversion = formatPercent('fr', 0.123, { maximumFractionDigits: 1 });
    const html = render(
      <div>
        <MetricCard label="Revenu" value={revenue} delta={conversion} trend="up" />
        <StatBand items={[{ label: 'Revenu', value: revenue }]} />
        <DealCard
          title="Mandat"
          sector="Industrie"
          metrics={[{ label: 'Revenu', value: revenue }]}
          status="available"
        />
      </div>
    );
    expect(html).toContain('€');
    expect(html).toContain('12,3');
    expect(html).not.toContain('$1,234.50');
  });
});
