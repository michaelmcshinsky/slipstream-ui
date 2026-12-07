import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/phone-input', {
  title: 'PhoneInput',
  description:
    'Phone number input with a dial-code picker and an E.164 value contract — value/onValueChange are always canonical phone strings.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('phone-input')}
      id="phone-input"
      title="PhoneInput"
      description="Phone number input with a dial-code picker and an E.164 value contract: value/onValueChange are always '+14155552671'-style strings ('' when empty). National digits are stored raw; per-country formatting stays with the consumer."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'value', type: 'string', description: "E.164 value ('+14155552671'); '' when empty." },
        { name: 'defaultValue', type: 'string', description: 'Initial E.164 value when uncontrolled.' },
        { name: 'onValueChange', type: '(value: string) => void', description: 'Called with the E.164 string or empty string.' },
        { name: 'countries', type: 'readonly PhoneCountry[]', defaultValue: 'DEFAULT_PHONE_COUNTRIES', description: 'Countries offered in the dial-code picker.' },
        { name: 'defaultCountry', type: 'string', description: 'ISO code preselected when the value has no recognizable dial code.' },
        { name: 'countryLabel', type: 'string', defaultValue: "'Country code'", description: 'Accessible label for the dial-code picker.' },
        { name: 'name', type: 'string', description: 'Renders a hidden input posting the E.164 value for native form submits.' },
      ]}
      accessibility={[
        'Dial picker is a labelled native Select; the national input takes aria-label or FormField wiring.',
        'autoComplete=tel-national on the national part.',
        'National digits are stored raw — E.164 is the canonical contract.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
