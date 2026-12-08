import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/share-bar', {
  title: 'ShareBar',
  description: 'Share row for article and resource pages — copy-link with confirmation, native share sheet and labelled social intent links.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('share-bar')}
      id="share-bar"
      title="ShareBar"
      description="Share row for article and resource pages — copy-link with confirmation, native share sheet and labelled social intent links."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'url', type: 'string', description: 'URL to share; defaults to the current page URL.' },
        { name: 'title', type: 'string', description: 'Title passed to the share sheet and intent URLs.' },
        { name: 'text', type: 'string', description: 'Extra text passed to the share sheet and intent URLs.' },
        { name: 'networks', type: 'ShareNetwork[]', defaultValue: "['x', 'linkedin', 'email']", description: "Social intent links ('x' | 'linkedin' | 'facebook' | 'email')." },
        { name: 'copyLink', type: 'boolean', defaultValue: 'true', description: 'Renders the copy-link button.' },
        { name: 'copyLabel', type: 'string', defaultValue: "'Copy link'", description: 'Label on the copy button before copying.' },
        { name: 'copiedLabel', type: 'string', defaultValue: "'Copied'", description: 'Label shown after a successful copy.' },
        { name: 'copiedResetMs', type: 'number', defaultValue: '2000', description: 'Milliseconds the copied confirmation stays visible.' },
        { name: 'nativeShare', type: 'boolean', defaultValue: 'true', description: 'Offers the platform share sheet when navigator.share exists.' },
        { name: 'label', type: 'string', defaultValue: "'Share this page'", description: 'Accessible name for the group.' },
      ]}
      accessibility={[
        'Every network link has an aria-label ("Share on X") and the group is labelled.',
        'The copy button text swaps to the copied label — the visible change announces success.',
        'Network intents open in a new tab with rel="noopener noreferrer".',
        'No tracking is performed — intent URLs are plain links.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
