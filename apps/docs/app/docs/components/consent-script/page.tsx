import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/consent-script', {
  title: 'ConsentScript',
  description:
    'Consent-gated script loader — injects an external or inline script only while the matching category is granted via ConsentProvider, and removes it on withdrawal.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('consent-script')}
      id="consent-script"
      title="ConsentScript"
      description="Injects <script src> or inline code into document.head only while the given consent category is granted, and removes it if consent is withdrawn. Renders nothing. Must be used inside ConsentProvider."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'category', type: 'string', defaultValue: 'required', description: 'Purpose id that must be granted; matches a provider purposes entry.' },
        { name: 'src', type: 'string', description: 'External script URL; mutually exclusive with code.' },
        { name: 'code', type: 'string', description: 'Inline script source; mutually exclusive with src.' },
        { name: 'id', type: 'string', description: 'id attribute on the injected element; also dedupes existing scripts.' },
        { name: 'async', type: 'boolean', defaultValue: 'true', description: 'async attribute for external scripts.' },
        { name: 'onError', type: '() => void', description: 'Called when an external script fails to load.' },
      ]}
      accessibility={[
        'Renders null — no perceivable UI; accessibility obligations live in the consent banner/dialog.',
        'Guarantees no tracker loads before consent and unloads on withdrawal.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
