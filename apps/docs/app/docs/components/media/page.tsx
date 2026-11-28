import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/media', {
  title: 'Media',
  description:
    'Aspect-ratio media frame with image fallback chain and caption/credit — reserves layout space and pairs with Figure semantics.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('media')}
      id="media"
      title="Media"
      description="Figure-level media frame: fixed aspect ratio reserves space, src renders through Image's fallback chain, children accept arbitrary media, and caption/credit come from Figure."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'aspect', type: "'video' | 'square' | 'wide' | string", defaultValue: "'video'", description: 'Aspect ratio preset or any CSS aspect-ratio value.' },
        { name: 'src', type: 'string', description: 'Image URL rendered through Image\'s fallback chain.' },
        { name: 'alt', type: 'string', defaultValue: "''", description: 'Alt text for src media.' },
        { name: 'sizes', type: 'string', description: 'Responsive sizes hint forwarded to the image.' },
        { name: 'priority', type: 'boolean', defaultValue: 'false', description: 'Load eagerly for the LCP image.' },
        { name: 'fallback', type: 'ReactNode', description: 'Content when src is absent or fails; also used with no children.' },
        { name: 'caption', type: 'ReactNode', description: 'Caption in figcaption below the frame.' },
        { name: 'credit', type: 'ReactNode', description: 'Source/attribution line under the caption.' },
        { name: 'align', type: "'left' | 'center'", defaultValue: "'left'", description: 'Caption alignment.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'figure/figcaption associates the caption with the media programmatically.',
        'The aspect-ratio box prevents layout shift while media loads.',
        'Provide alt for src images; embedded media needs its own title or label.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
