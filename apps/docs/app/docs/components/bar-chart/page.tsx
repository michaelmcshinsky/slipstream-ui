import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/bar-chart', {
  title: 'BarChart',
  description:
    'Accessible SVG bar chart for category comparisons — multi-series, token colors, loading/empty states and a data-table fallback.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('bar-chart')}
      id="bar-chart"
      title="BarChart"
      description="Category comparison chart in pure SVG: zero-based y domain, categorical series palette, responsive width and a keyboard-reachable data table."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'data', type: 'ChartDatum[]', description: 'Rows with a category label (see xKey) and one number per series key. Null values are skipped.' },
        { name: 'series', type: 'ChartSeries[]', description: 'Series to render: numeric key + human-readable label. Optional color override.' },
        { name: 'xKey', type: 'string', description: 'Field used for the category axis. Default \'label\'.' },
        { name: 'height', type: 'number', description: 'Plot height in px. Default 224. Width is measured responsively.' },
        { name: 'width', type: 'number', description: 'Fixed width in px; skips responsive measuring.' },
        { name: 'yDomain', type: '[number, number]', description: 'Explicit y domain; defaults to a zero-based domain covering the data.' },
        { name: 'valueFormatter', type: '(value: number) => string', description: 'Formatter for table values. Default: locale number.' },
        { name: 'title', type: 'string', description: 'Visible caption and accessible-name prefix.' },
        { name: 'description', type: 'string', description: 'Secondary caption line under the title.' },
        { name: 'xLabel', type: 'string', description: 'Category column label in the data table. Default \'Category\'.' },
        { name: 'loading', type: 'boolean', description: 'Renders a skeleton instead of the chart.' },
        { name: 'empty', type: 'ReactNode', description: 'Custom empty state.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'The chart region is role=img with a generated summary; provide a specific title.',
        'Every dataset is reachable through a native <details> data table — keyboard and screen-reader operable.',
        'Each bar carries an SVG <title> with series, category and formatted value.',
        'Multi-series charts render a real list legend.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
