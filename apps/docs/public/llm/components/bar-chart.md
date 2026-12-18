# BarChart

Accessible SVG bar chart with categorical or multi-series data, token-driven colors, loading and empty states, and a keyboard-reachable data-table fallback.

> Component ID: `bar-chart`
> Import: `import { BarChart } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/bar-chart
> Registry: https://slipstreamui.com/registry/bar-chart.json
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

BarChart renders quantitative comparisons across categories without a charting dependency. All geometry is computed in pure functions and painted with theme tokens (primary/info/success/warning/destructive series palette) so it works in light and dark mode and inside any Tailwind theme. The visual SVG is decorative (role=img with a generated summary); the data itself is always reachable through a native <details> data table, which is the accessible path for screen readers and keyboard users.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| data | `ChartDatum[]` | — | yes | Category rows; each datum carries a string label (see xKey) and one numeric field per series key. Null/undefined/non-numeric values are skipped. |
| series | `ChartSeries[]` | — | yes | Series to render; each entry needs a numeric `key` matching a datum field and a human-readable `label` used in the legend, summary and table. |
| xKey | `string` | — | no | Field used for the category axis. Default 'label'. |
| height | `number` | — | no | Plot height in px. Default 224. Width is measured responsively via ResizeObserver. |
| width | `number` | — | no | Fixed width in px; skips responsive measuring (useful for SSR or static embeds). |
| yDomain | `[number, number]` | — | no | Explicit y domain; defaults to a zero-based domain covering the data (bars always pin to zero). |
| valueFormatter | `(value: number) => string` | — | no | Value formatting for tooltips/table cells. Default: locale-aware number with up to 2 fraction digits. |
| title | `string` | — | no | Visible caption and accessible-name prefix for the chart. |
| description | `string` | — | no | Secondary caption line under the title. |
| xLabel | `string` | — | no | Label for the category column in the data-table fallback. Default 'Category'. |
| loading | `boolean` | — | no | Renders a skeleton instead of the chart. |
| empty | `React.ReactNode` | — | no | Custom empty state; defaults to a 'No data to display' panel. |
| className | `string` | — | no | Additional classes on the figure wrapper. |
| label | `string` | — | no | Accessible name for the chart; unlike title it renders no visible caption. |
| xFormatter | `(label: string) => string` | — | no | Format category-axis ticks only; the data table keeps the raw label. |

## Examples

### Monthly revenue vs cost

Two series side-by-side per category with a currency formatter

```tsx
<BarChart
  title="Monthly revenue"
  data={[
    { month: 'Jan', revenue: 120, cost: 80 },
    { month: 'Feb', revenue: 200, cost: 140 },
    { month: 'Mar', revenue: 150, cost: 110 },
  ]}
  series={[
    { key: 'revenue', label: 'Revenue' },
    { key: 'cost', label: 'Cost' },
  ]}
  xKey="month"
  valueFormatter={(v) => `$${v}k`}
/>
```

## Anti-patterns

- **Don't use for time series** — Bars imply discrete categories. Ordered time data reads better as LineChart or AreaChart.
- **Don't pass raw pixels for width in responsive layouts** — Omit `width` so the chart measures its container; fixed widths overflow on narrow viewports.

## Accessibility

- **Accessible summary**: The chart region is role=img with a generated aria-label summarizing categories, series and ranges
- **Data table fallback**: A native <details>/<summary> disclosure exposes the same data as a real <table> — fully keyboard and screen-reader operable
- **Per-bar values**: Each bar carries an SVG <title> with series, category and formatted value
- **Legend**: Multi-series charts render a real <ul> list with color swatches

## Composition

- Compose with **LineChart** — Sibling chart — LineChart for ordered time series, BarChart for discrete category comparisons
  
  ```tsx
  Pick by x-axis semantics, not aesthetics
  ```
- Compose with **AreaChart** — Sibling chart — AreaChart when the filled volume matters (cumulative share, stacked feel)
  
  ```tsx
  <AreaChart ... /> for volume, <BarChart ... /> for comparison
  ```
- Compose with **MetricCard** — MetricCard summarizes a single number; BarChart shows the breakdown behind it
  
  ```tsx
  MetricCard for the headline KPI, BarChart for the category detail
  ```
- Related: LineChart, AreaChart, Sparkline, MetricCard

