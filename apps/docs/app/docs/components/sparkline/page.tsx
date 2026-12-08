import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/sparkline', {
  title: 'Sparkline',
  description:
    'Minimal inline SVG sparkline for dense UIs — axis-free trend at a glance with tone colors and a data-table fallback.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('sparkline')}
      id="sparkline"
      title="Sparkline"
      description="Zero-chrome trend indicator: no axes, measured width, palette tones, null gaps, and an accessible summary with an optional data table."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'values', type: 'Array<number | null>', description: 'Ordered values; null breaks the line. Typically one metric over time.' },
        { name: 'label', type: 'string', description: 'Accessible name, e.g. \'Revenue, last 12 weeks\'.' },
        { name: 'color', type: 'string', description: 'Any CSS color; overrides tone.' },
        { name: 'tone', type: "'primary' | 'info' | 'success' | 'warning' | 'destructive'", description: 'Palette tone. Default \'primary\'.' },
        { name: 'filled', type: 'boolean', description: 'Fill the area under the line. Default true.' },
        { name: 'height', type: 'number', description: 'Height in px. Default 40.' },
        { name: 'width', type: 'number', description: 'Fixed width in px; skips responsive measuring.' },
        { name: 'valueFormatter', type: '(value: number) => string', description: 'Formatter for table values.' },
        { name: 'showTable', type: 'boolean', description: 'Show the data-table disclosure. Default true.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'The svg is aria-hidden; an adjacent role=img region carries a generated summary (count, min, max, latest).',
        'A native <details> data table exposes every point; set showTable={false} only for decorative repeats.',
        'Write label as metric + period so the summary reads meaningfully.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
