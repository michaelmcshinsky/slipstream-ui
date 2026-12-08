import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/featured-post', {
  title: 'FeaturedPost',
  description: 'Large editorial card for the top story of a content hub, with media, eyebrow, title, excerpt and metadata inside a single link.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('featured-post')}
      id="featured-post"
      title="FeaturedPost"
      description="Large editorial card for the top story of a content hub, with media, eyebrow, title, excerpt and metadata inside a single link."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'title', type: 'string', defaultValue: 'required', description: 'Post title.' },
        { name: 'href', type: 'string', defaultValue: 'required', description: 'Destination URL for the whole card.' },
        { name: 'eyebrow', type: 'string', description: 'Category, series or content type shown above the title.' },
        { name: 'description', type: 'string', description: 'Excerpt or summary copy, clamped to three lines.' },
        { name: 'media', type: 'ReactNode', description: 'Cover image, illustration or video poster.' },
        { name: 'meta', type: 'ReactNode', description: 'Date, read time, author or other metadata.' },
        { name: 'level', type: '2 | 3', defaultValue: '2', description: 'Heading level for the title.' },
        { name: 'linkComponent', type: 'React.ElementType', description: 'Custom link element for routers.' },
        { name: 'linkHrefProp', type: "'href' | 'to'", defaultValue: "'href'", description: 'Prop name used to pass the destination to linkComponent.' },
      ]}
      accessibility={[
        'The whole card is one link; do not nest buttons or links inside it.',
        'Renders h2 by default — pass level={3} when nested under another section heading.',
        'Use alt="" for decorative covers or a meaningful alt for informative images.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
