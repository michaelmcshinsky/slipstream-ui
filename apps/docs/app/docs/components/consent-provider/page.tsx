import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/consent-provider', {
  title: 'ConsentProvider',
  description:
    'React context provider sharing one useConsent decision across the tree — versioned re-prompts and pluggable storage for ConsentBanner, ConsentPreferencesDialog and ConsentScript.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('consent-provider')}
      id="consent-provider"
      title="ConsentProvider"
      description="Shares a single useConsent decision via React context so every consent-aware component reads the same stored choice. Mount once near the app root; accepts every useConsent option including version and a pluggable storage adapter."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'children', type: 'ReactNode', description: 'Application tree that consumes the consent context.' },
        { name: 'storageKey', type: 'string', defaultValue: "'slipstream-consent'", description: 'Storage key for the persisted decision.' },
        { name: 'purposes', type: 'readonly string[]', defaultValue: "['analytics']", description: 'Consent purposes persisted as booleans.' },
        { name: 'maxAgeMs', type: 'number', description: 'How long a stored decision stays valid before re-prompting (default 180 days).' },
        { name: 'version', type: 'string', description: 'Policy version — a decision written under another version is treated as undecided.' },
        { name: 'storage', type: 'ConsentStorage', description: 'Pluggable persistence adapter; defaults to window.localStorage.' },
      ]}
      accessibility={[
        'Renders no UI of its own — accessibility lives in ConsentBanner and ConsentPreferencesDialog.',
        'useConsentContext throws a descriptive error outside the provider; standalone useConsent remains available.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
