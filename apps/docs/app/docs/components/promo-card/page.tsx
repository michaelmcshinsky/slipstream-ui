import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/promo-card', {
  title: 'PromoCard',
  description: 'Compact promotional card for a single call to action inside a content hub — a guide, webinar, report or signup band.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('promo-card')}
      id="promo-card"
      title="PromoCard"
      description="Compact promotional card for a single call to action inside a content hub — a guide, webinar, report or signup band."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'title', type: 'string', defaultValue: 'required', description: 'Promo headline.' },
        { name: 'description', type: 'string', description: 'Supporting copy under the headline.' },
        { name: 'eyebrow', type: 'string', description: 'Small label above the title.' },
        { name: 'actions', type: 'ReactNode', description: 'CTA buttons or links — typically Button asChild.' },
        { name: 'tone', type: "'default' | 'muted' | 'brand' | 'inverse'", defaultValue: "'default'", description: 'Surface tone.' },
      ]}
      accessibility={[
        'Renders an aside landmark so assistive tech can skip or jump to promos.',
        'Label every CTA with its destination — "Read the guide", not "Learn more".',
        'brand and inverse tones use pre-audited foreground pairs.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
