import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/line-chart', {
  title: 'LineChart',
  description:
    'Accessible SVG line chart for ordered series — multi-series, gap handling for missing values, and a data-table fallback.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('line-chart')}
      id="line-chart"
      title="LineChart"
      description="Trend chart in pure SVG: point markers, null values break the line instead of interpolating, responsive width, token colors."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'data', type: 'ChartDatum[]', description: 'Ordered rows; null values break the line. See xKey and series.' },
        { name: 'series', type: 'ChartSeries[]', description: 'Series to render: numeric key + label. Optional color override.' },
        { name: 'xKey', type: 'string', description: 'Field used for the category axis. Default \'label\'.' },
        { name: 'height', type: 'number', description: 'Plot height in px. Default 224.' },
        { name: 'width', type: 'number', description: 'Fixed width in px; skips responsive measuring.' },
        { name: 'yDomain', type: '[number, number]', description: 'Explicit y domain; defaults to the data range with padding.' },
        { name: 'showPoints', type: 'boolean', description: 'Render a dot at each data point. Default true.' },
        { name: 'valueFormatter', type: '(value: number) => string', description: 'Formatter for table values. Default: locale number.' },
        { name: 'title', type: 'string', description: 'Visible caption and accessible-name prefix.' },
        { name: 'description', type: 'string', description: 'Secondary caption line under the title.' },
        { name: 'xLabel', type: 'string', description: 'Category column label in the data table.' },
        { name: 'loading', type: 'boolean', description: 'Renders a skeleton instead of the chart.' },
        { name: 'empty', type: 'ReactNode', description: 'Custom empty state.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'The chart region is role=img with a generated summary including min/max/latest per series.',
        'Every dataset is reachable through a native <details> data table.',
        'Missing values break the line — gaps are never interpolated into fabricated data.',
        'Each point carries an SVG <title> with series, label and value.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}
