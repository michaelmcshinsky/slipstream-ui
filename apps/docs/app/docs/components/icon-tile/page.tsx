import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/icon-tile', {
  title: 'IconTile',
  description:
    'Tinted square surface for icons — semantic tone pairs, spacing-scale sizes, optional corner badge.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('icon-tile')}
      id="icon-tile"
      title="IconTile"
      description="Tinted square container for icons: feature bullets, status markers and accent surfaces. Tones follow the Alert convention (ink text on a tint) so contrast is pre-audited."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'tone', type: "'default' | 'primary' | 'success' | 'warning' | 'info' | 'destructive'", defaultValue: "'default'", description: 'Tint and ink pairing.' },
        { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Tile edge: sm h-8, md h-10, lg h-12.' },
        { name: 'badge', type: 'ReactNode', description: 'Count or status marker pinned to the top-right corner.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'Presentational span — label the Icon inside when the tile conveys status.',
        'Tone pairs reuse the audited Alert tint/ink tokens.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
