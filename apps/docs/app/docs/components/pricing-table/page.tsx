import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/pricing-table', {
  title: 'PricingTable',
  description:
    'Pricing tier cards with an automatic monthly/annual toggle, highlight badge, feature lists and routed CTAs — readable at 320px.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('pricing-table')}
      id="pricing-table"
      title="PricingTable"
      description="Conversion pricing cards: display-string prices, a SegmentedControl billing toggle that appears automatically, a highlighted recommended tier and feature lists with included/excluded states."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'tiers', type: 'PricingTier[]', description: 'name, description, monthlyPrice, annualPrice, priceSuffix, features, highlight, ctaHref, ctaLabel.' },
        { name: 'billing', type: "'auto' | 'monthly' | 'annual'", defaultValue: "'auto'", description: 'auto shows the toggle when any tier has both prices.' },
        { name: 'billingLabel', type: 'string', defaultValue: "'Billing period'", description: 'Accessible name for the billing toggle.' },
        { name: 'monthlyLabel', type: 'string', defaultValue: "'Monthly'", description: 'Visible monthly option label.' },
        { name: 'annualLabel', type: 'string', defaultValue: "'Annual'", description: 'Visible annual option label.' },
        { name: 'popularLabel', type: 'string', defaultValue: "'Most popular'", description: 'Default badge text for a highlighted tier.' },
        { name: 'linkComponent', type: 'ElementType', description: 'Router link element for tier CTAs.' },
        { name: 'linkHrefProp', type: "'href' | 'to'", defaultValue: "'href'", description: 'Prop carrying the destination on linkComponent.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'The billing toggle is a SegmentedControl radiogroup — arrow keys move between Monthly and Annual.',
        'Cards stack to a single column at 320px; keep priceSuffix short.',
        'Excluded features render muted with a distinct marker — use { label, included: false } rather than omitting them.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
