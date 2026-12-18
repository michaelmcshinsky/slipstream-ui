# LineChart

Accessible SVG line chart for ordered series with multi-series support, gap handling for missing values, loading/empty states, and a keyboard-reachable data-table fallback.

> Component ID: `line-chart`
> Import: `import { LineChart } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/line-chart
> Registry: https://slipstreamui.com/registry/line-chart.json
<<<<<<< HEAD
<<<<<<< HEAD
> Tier: molecule · Package: @slipstream-ui/core@0.23.0
=======
> Tier: molecule · Package: @slipstream-ui/core@0.20.0
>>>>>>> release-0.20.0
=======
> Tier: molecule · Package: @slipstream-ui/core@0.20.1
>>>>>>> release-0.20.1
> Manifest schema: v1 · manifest: v1

## Design intent

LineChart renders trends over an ordered x-axis (typically time) without a charting dependency. Lines are painted with theme tokens so light/dark themes work automatically. Missing values break the path into separate subpaths rather than interpolating across gaps, so absent data is never visually fabricated. The SVG is decorative (role=img with a generated summary); the accessible path is a native <details> data table.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| data | `ChartDatum[]` | — | yes | Ordered rows; each datum carries a string label (see xKey) and one numeric field per series key. Null values break the line at that point. |
| series | `ChartSeries[]` | — | yes | Series to render; `key` matches a numeric datum field, `label` is used in legend/summary/table. Optional `color` overrides the palette. |
| xKey | `string` | — | no | Field used for the category axis. Default 'label'. |
| height | `number` | — | no | Plot height in px. Default 224. Width is measured responsively. |
| width | `number` | — | no | Fixed width in px; skips responsive measuring. |
| yDomain | `[number, number]` | — | no | Explicit y domain; defaults to the data range with padding. |
| showPoints | `boolean` | — | no | Render a dot at each data point. Default true. |
| valueFormatter | `(value: number) => string` | — | no | Value formatting for the data table. Default: locale-aware number. |
| title | `string` | — | no | Visible caption and accessible-name prefix. |
| description | `string` | — | no | Secondary caption line under the title. |
| xLabel | `string` | — | no | Category column label in the data table. Default 'Category'. |
| loading | `boolean` | — | no | Renders a skeleton instead of the chart. |
| empty | `React.ReactNode` | — | no | Custom empty state; defaults to a 'No data to display' panel. |
| className | `string` | — | no | Additional classes on the figure wrapper. |
| label | `string` | — | no | Accessible name for the chart; unlike title it renders no visible caption. |
| xFormatter | `(label: string) => string` | — | no | Format category-axis ticks only; the data table keeps the raw label. |

## Examples

### Weekly active users

Single-series trend over ordered weeks

```tsx
<LineChart
  title="Weekly active users"
  data={weeks}
  series={[{ key: 'users', label: 'WAU' }]}
  xKey="week"
/>
```

## Anti-patterns

- **Don't use for unordered categories** — Lines imply order and continuity. Nominal categories (product names, regions) read better as BarChart.
- **Don't hide missing data** — Passing null is correct — the line breaks at the gap. Filling gaps with interpolated or zero values fabricates data.

## Accessibility

- **Accessible summary**: role=img region with a generated aria-label covering categories, series and min/max/latest values
- **Data table fallback**: Native <details> disclosure renders the full dataset as a <table>
- **Point values**: Each point carries an SVG <title> with series, label and formatted value
- **Legend**: Multi-series charts render a real <ul> list

## Composition

- Compose with **AreaChart** — Sibling chart — AreaChart when cumulative volume matters, LineChart for pure trend comparison
  
  ```tsx
  <AreaChart ... /> for share-of-total, <LineChart ... /> for rate trends
  ```
- Compose with **BarChart** — Sibling chart — BarChart for discrete category comparison
  
  ```tsx
  Line for time, Bar for categories
  ```
- Compose with **Sparkline** — Sparkline is the inline, axis-free mini version of this chart for dense UIs
  
  ```tsx
  LineChart for the analytics page, Sparkline inside table rows
  ```
- Related: AreaChart, BarChart, Sparkline, MetricCard

