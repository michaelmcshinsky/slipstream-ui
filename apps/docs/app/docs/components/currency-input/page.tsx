import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/currency-input', {
  title: 'CurrencyInput',
  description:
    'Currency amount input with a minor-unit value contract — value/onValueChange are integer minor units; display formats via Intl.NumberFormat.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('currency-input')}
      id="currency-input"
      title="CurrencyInput"
      description="Currency amount input with a minor-unit value contract: value/onValueChange are always integer minor units (1299 = $12.99). Display formats through Intl.NumberFormat on blur; name posts the minor-unit integer for native forms."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'value', type: 'number | null', description: 'Amount in minor units; null when empty.' },
        { name: 'defaultValue', type: 'number | null', description: 'Initial minor-unit amount when uncontrolled.' },
        { name: 'onValueChange', type: '(minorUnits: number | null) => void', description: 'Called with minor units or null on every valid edit.' },
        { name: 'currency', type: 'string', defaultValue: "'USD'", description: 'ISO 4217 currency code for display formatting.' },
        { name: 'locale', type: 'string', description: 'BCP 47 locale for display formatting.' },
        { name: 'decimals', type: 'number', description: "Fraction-digit override; defaults to the currency's ISO minor unit." },
        { name: 'name', type: 'string', description: 'Renders a hidden input posting the minor-unit integer.' },
      ]}
      accessibility={[
        'Standard text input — label via aria-label or FormField; inputMode=decimal hints numeric keyboards.',
        'Display formats on blur via Intl.NumberFormat; raw digits while focused.',
        'The value contract is minor units — never floats or formatted strings.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
