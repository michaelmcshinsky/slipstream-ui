# AreaChart

Accessible SVG area chart with filled series regions, gap handling for missing values, loading/empty states, and a keyboard-reachable data-table fallback.

> Component ID: `area-chart`
> Import: `import { AreaChart } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/area-chart
> Registry: https://slipstreamui.com/registry/area-chart.json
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

AreaChart renders magnitude-over-time or share-over-categories where the filled volume carries meaning. It shares the LineChart geometry pipeline (including null-gap subpaths) but fills each series region down to the zero baseline with a 15%-opacity token color. The SVG is decorative (role=img with a generated summary); the accessible path is a native <details> data table.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| data | `ChartDatum[]` | — | yes | Ordered rows; each datum carries a string label (see xKey) and one numeric field per series key. Null values break the area at that point. |
| series | `ChartSeries[]` | — | yes | Series to render; `key` matches a numeric datum field, `label` is used in legend/summary/table. Optional `color` overrides the palette. |
| xKey | `string` | — | no | Field used for the category axis. Default 'label'. |
| height | `number` | — | no | Plot height in px. Default 224. Width is measured responsively. |
| width | `number` | — | no | Fixed width in px; skips responsive measuring. |
| yDomain | `[number, number]` | — | no | Explicit y domain; defaults to a zero-based domain covering the data. |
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

### Monthly recurring revenue

Single filled series showing volume growth

```tsx
<AreaChart
  title="MRR"
  data={months}
  series={[{ key: 'mrr', label: 'MRR' }]}
  xKey="month"
  valueFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
/>
```

## Anti-patterns

- **Don't stack overlapping series** — Series are overlaid, not stacked — overlapping areas obscure each other. For composition, aggregate before charting or use one series per chart.
- **Don't use for precise point comparison** — Filled regions emphasize volume, not exact values. When readers need to compare points, LineChart or BarChart is clearer.

## Accessibility

- **Accessible summary**: role=img region with a generated aria-label covering categories, series and min/max/total
- **Data table fallback**: Native <details> disclosure renders the full dataset as a <table>
- **Legend**: Multi-series charts render a real <ul> list

## Composition

- Compose with **LineChart** — Sibling chart — LineChart when comparing trends across series, AreaChart when volume matters
  
  ```tsx
  Area for cumulative share, Line for rate comparison
  ```
- Compose with **BarChart** — Sibling chart — BarChart for discrete category comparison
  
  ```tsx
  Area for time volume, Bar for categories
  ```
- Compose with **Sparkline** — Sparkline is the inline mini version; AreaChart is the full analytical view
  
  ```tsx
  Sparkline in table rows, AreaChart on the detail page
  ```
- Related: LineChart, BarChart, Sparkline, MetricCard

