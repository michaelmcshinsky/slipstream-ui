import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/json-ld', {
  title: 'JsonLd',
  description:
    'Escape-safe JSON-LD script renderer for schema.org structured data — pair with the seo utils builders for Organization, Article, FAQ and Breadcrumb markup.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('json-ld')}
      id="json-ld"
      title="JsonLd"
      description="Renders schema.org objects from the seo utils as an escaped application/ld+json script block. See the SEO guide for the builders and per-framework wiring."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        {
          name: 'data',
          type: 'JsonLdObject | JsonLdObject[]',
          description: 'Schema.org object or array, typically built by the utils/seo builders.',
        },
      ]}
      accessibility={[
        'Renders a non-executable script element; it adds no accessibility tree nodes.',
        'Structured data must describe content visible on the page — never mark up hidden content.',
        'Escapes `<` inside string values so data cannot close the script tag early.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
