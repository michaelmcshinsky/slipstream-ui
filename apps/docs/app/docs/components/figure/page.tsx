import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/figure', {
  title: 'Figure',
  description:
    'Semantic figure wrapper with caption and credit line — associates captions with media for assistive tech and SEO.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('figure')}
      id="figure"
      title="Figure"
      description="Semantic figure/figcaption wrapper for any media or illustration. Caption and credit render below the content; Media composes Figure for aspect-ratio frames."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'caption', type: 'ReactNode', description: 'Caption content rendered in <figcaption>.' },
        { name: 'credit', type: 'ReactNode', description: 'Optional source/attribution line under the caption.' },
        { name: 'align', type: "'left' | 'center'", defaultValue: "'left'", description: 'Caption text alignment.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'Renders <figure> with <figcaption>, so captions are programmatically associated with the content.',
        'Ensure the media itself has alt text or an accessible name.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
