import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/related-posts', {
  title: 'RelatedPosts',
  description: 'Keep-reading rail for article and resource pages — a headed grid of ArticleCards sized to the item count, with an empty state.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('related-posts')}
      id="related-posts"
      title="RelatedPosts"
      description="Keep-reading rail for article and resource pages — a headed grid of ArticleCards sized to the item count, with an empty state."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'posts', type: 'RelatedPost[]', defaultValue: 'required', description: 'Related articles — { title, href, description?, media?, meta?, eyebrow?, id? }.' },
        { name: 'heading', type: 'string', defaultValue: "'Related posts'", description: 'Section heading.' },
        { name: 'level', type: '2 | 3', defaultValue: '2', description: 'Heading level for the section title.' },
        { name: 'description', type: 'string', description: 'Optional supporting copy under the heading.' },
        { name: 'emptyLabel', type: 'string', description: 'Copy shown when posts is empty; renders nothing without it.' },
      ]}
      accessibility={[
        'Renders a section element with a real heading (h2 by default).',
        'Returns null when posts is empty and no emptyLabel is provided.',
        'Each post is one named link via ArticleCard.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
