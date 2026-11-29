import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/audio-embed', {
  title: 'AudioEmbed',
  description:
    'Audio player card with native controls, title and transcript slot — podcast and episode embeds that never autoplay.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('audio-embed')}
      id="audio-embed"
      title="AudioEmbed"
      description="Consumer-hosted audio in a card: native <audio controls> (keyboard accessible, preload=none), title, description and transcript slot."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'src', type: 'string', description: 'Audio file URL (mp3/ogg/m4a).' },
        { name: 'title', type: 'string', description: 'Visible title and accessible name for the player.' },
        { name: 'description', type: 'string', description: 'Supporting line under the title.' },
        { name: 'transcript', type: 'ReactNode', description: 'Transcript link or inline text.' },
        { name: 'artwork', type: 'ReactNode', description: 'Cover art slot beside the player.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'Native <audio controls> is fully keyboard operable and never autoplays.',
        'The audio element carries aria-label={title}; keep the title specific.',
        'Provide a transcript for speech-heavy episodes.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
