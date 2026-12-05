import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/consent-preferences-dialog', {
  title: 'ConsentPreferencesDialog',
  description:
    'Granular cookie-preferences dialog with one labelled switch per category, saved through ConsentProvider — required categories stay on and disabled.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('consent-preferences-dialog')}
      id="consent-preferences-dialog"
      title="ConsentPreferencesDialog"
      description="Granular consent preferences: one Switch per category, draft state re-seeded from the stored decision on open, saved via consent.set. Required categories render checked and disabled. Must be used inside ConsentProvider."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'open', type: 'boolean', defaultValue: 'required', description: 'Whether the dialog is visible.' },
        { name: 'onOpenChange', type: '(open: boolean) => void', defaultValue: 'required', description: 'Open/close requests from Escape, backdrop, Cancel or Save.' },
        { name: 'categories', type: 'readonly ConsentCategory[]', defaultValue: 'required', description: 'Toggle categories; ids must match the provider purposes.' },
        { name: 'title', type: 'string', defaultValue: "'Cookie preferences'", description: 'Dialog heading.' },
        { name: 'description', type: 'string', description: 'Helper text under the title.' },
        { name: 'saveLabel', type: 'ReactNode', defaultValue: "'Save preferences'", description: 'Save button label.' },
      ]}
      accessibility={[
        'Built on Dialog: role=dialog, labelled title/description, focus trap, Escape and backdrop close.',
        'Each Switch is aria-labelledby its category label; required categories are disabled.',
        'Changes are draft-only until Save — Cancel discards them.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
