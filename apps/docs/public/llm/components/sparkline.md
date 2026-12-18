# Sparkline

Minimal inline SVG sparkline for dense UIs — axis-free trend at a glance, with optional fill, tone colors, and a data-table fallback.

> Component ID: `sparkline`
> Import: `import { Sparkline } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/sparkline
> Registry: https://slipstreamui.com/registry/sparkline.json
<<<<<<< HEAD
<<<<<<< HEAD
> Tier: atom · Package: @slipstream-ui/core@0.23.0
=======
> Tier: atom · Package: @slipstream-ui/core@0.20.0
>>>>>>> release-0.20.0
=======
> Tier: atom · Package: @slipstream-ui/core@0.20.1
>>>>>>> release-0.20.1
> Manifest schema: v1 · manifest: v1

## Design intent

Sparkline is the zero-chrome trend indicator for table cells, metric cards and dashboards where axes and legends would be noise. It renders a single series (or whatever values you pass) at small heights with no axes, ticks or labels — the shape is the message. An accessible summary and optional data table keep it honest for assistive tech. `null` values break the line rather than interpolating.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| values | `Array<number | null>` | — | yes | Ordered values; `null` breaks the line into segments. Typically one metric over time. |
| label | `string` | — | yes | Accessible name for the sparkline, e.g. 'Revenue, last 12 weeks'. Rendered in the summary and table. |
| color | `string` | — | no | Line/area color: any valid CSS color. Overrides `tone`. |
| tone | `'primary' | 'info' | 'success' | 'warning' | 'destructive'` | — | no | Use one of the categorical palette tones instead of primary. Default 'primary'. |
| filled | `boolean` | — | no | Render the filled area under the line. Default true. |
| height | `number` | — | no | Height in px. Default 40. Width is measured responsively. |
| width | `number` | — | no | Fixed width in px; skips responsive measuring. |
| valueFormatter | `(value: number) => string` | — | no | Value formatting for the data table. Default: locale-aware number. |
| showTable | `boolean` | — | no | Show the data-table fallback disclosure. Default true. |
| className | `string` | — | no | Additional classes on the figure wrapper. |

## Examples

### Trend in a metric card

Inline trend with a semantic tone color

```tsx
<Sparkline
  label="Revenue, last 12 weeks"
  values={[12, 18, 15, 22, 19, 28, 24, 30]}
  tone="success"
/>
```

## Anti-patterns

- **Don't use for precise reading** — Sparklines have no axes — readers can't extract exact values. Pair with a number or use LineChart/BarChart when precision matters.
- **Don't pass unordered categories** — Values are plotted by index — the x-axis is position, not labels. Order matters; shuffle the array and the shape lies.

## Accessibility

- **Accessible summary**: role=img region with a generated aria-label: point count, min, max, latest
- **Data table fallback**: Native <details> disclosure with the full point list as a <table>; disable with showTable={false} for purely decorative repeats
- **Decorative SVG**: The svg itself is aria-hidden; all meaning lives in the summary

## Composition

- Compose with **MetricCard** — Sparkline is the natural trend companion inside a MetricCard value block
  
  ```tsx
  <MetricCard value="$48.2k" sparkline={<Sparkline ... />} />
  ```
- Compose with **LineChart** — LineChart is the full analytical version; Sparkline is the at-a-glance inline version
  
  ```tsx
  Sparkline in dashboards, LineChart on detail pages
  ```
- Compose with **StatBand** — StatBand cells can each carry a Sparkline for compact KPI strips
  
  ```tsx
  One Sparkline per StatBand item
  ```
- Related: LineChart, AreaChart, MetricCard, StatBand

