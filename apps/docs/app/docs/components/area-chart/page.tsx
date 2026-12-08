import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/area-chart', {
  title: 'AreaChart',
  description:
    'Accessible SVG area chart for volume-over-time — filled token-colored regions, gap handling, and a data-table fallback.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('area-chart')}
      id="area-chart"
      title="AreaChart"
      description="Volume chart in pure SVG: filled regions down to the zero baseline at 15% token opacity, gap handling, responsive width."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'data', type: 'ChartDatum[]', description: 'Ordered rows; null values break the area. See xKey and series.' },
        { name: 'series', type: 'ChartSeries[]', description: 'Series to render: numeric key + label. Optional color override.' },
        { name: 'xKey', type: 'string', description: 'Field used for the category axis. Default \'label\'.' },
        { name: 'height', type: 'number', description: 'Plot height in px. Default 224.' },
        { name: 'width', type: 'number', description: 'Fixed width in px; skips responsive measuring.' },
        { name: 'yDomain', type: '[number, number]', description: 'Explicit y domain; defaults to a zero-based domain covering the data.' },
        { name: 'valueFormatter', type: '(value: number) => string', description: 'Formatter for table values. Default: locale number.' },
        { name: 'title', type: 'string', description: 'Visible caption and accessible-name prefix.' },
        { name: 'description', type: 'string', description: 'Secondary caption line under the title.' },
        { name: 'xLabel', type: 'string', description: 'Category column label in the data table.' },
        { name: 'loading', type: 'boolean', description: 'Renders a skeleton instead of the chart.' },
        { name: 'empty', type: 'ReactNode', description: 'Custom empty state.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'The chart region is role=img with a generated summary including min/max/total per series.',
        'Every dataset is reachable through a native <details> data table.',
        'Multi-series charts render a real list legend.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
