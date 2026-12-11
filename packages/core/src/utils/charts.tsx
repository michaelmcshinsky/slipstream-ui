import * as React from 'react';
import { cn } from './cn';
import { EmptyState } from '../components/empty-state/EmptyState';
import { Skeleton } from '../components/skeleton/Skeleton';

/**
 * Shared internals for the chart components (BarChart, LineChart, AreaChart,
 * Sparkline). Not part of the public API — components re-export only their
 * own prop types.
 */

export type ChartDatum = Record<string, string | number | null | undefined>;

export type ChartSeries = {
  /** Key of the numeric field on each datum. */
  key: string;
  /** Human-readable series name used in legend, summary and table. */
  label: string;
  /** Optional CSS color override (any valid CSS color). Defaults to the categorical palette. */
  color?: string;
};

export type ChartValueFormatter = (value: number) => string;

/** Categorical palette cycled across series. Literal classes keep Tailwind purge-safe. */
export const CHART_SERIES_STYLES = [
  { stroke: 'stroke-primary', fill: 'fill-primary', swatch: 'bg-primary', text: 'text-primary' },
  { stroke: 'stroke-info', fill: 'fill-info', swatch: 'bg-info', text: 'text-info' },
  { stroke: 'stroke-success', fill: 'fill-success', swatch: 'bg-success', text: 'text-success' },
  { stroke: 'stroke-warning', fill: 'fill-warning', swatch: 'bg-warning', text: 'text-warning' },
  { stroke: 'stroke-destructive', fill: 'fill-destructive', swatch: 'bg-destructive', text: 'text-destructive' },
] as const;

export function seriesStyle(index: number): (typeof CHART_SERIES_STYLES)[number] {
  return CHART_SERIES_STYLES[index % CHART_SERIES_STYLES.length];
}

/** Default number formatting: compact on axes, full precision in tables via callers. */
export function formatCompact(value: number): string {
  return new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 }).format(value);
}

export function formatFull(value: number): string {
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(value);
}

/** Nice-number axis ticks: `count` evenly spaced values inside [min, max]. */
export function linearTicks(min: number, max: number, count = 4): number[] {
  if (!Number.isFinite(min) || !Number.isFinite(max) || min === max) return [min];
  const span = max - min;
  const rawStep = span / Math.max(count - 1, 1);
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const step = Math.max(magnitude / 2, rawStep / magnitude >= 5 ? magnitude * 2 : magnitude);
  const start = Math.ceil(min / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= max + step * 1e-9; v += step) {
    ticks.push(Number(v.toFixed(10)));
  }
  return ticks.length ? ticks : [min, max];
}

/** Domain covering all values; bars/areas pin the baseline at 0. */
export function valueDomain(values: number[], includeZero: boolean): [number, number] {
  const finite = values.filter((v) => Number.isFinite(v));
  if (!finite.length) return [0, 1];
  let min = Math.min(...finite);
  let max = Math.max(...finite);
  if (includeZero) {
    min = Math.min(min, 0);
    max = Math.max(max, 0);
  }
  if (min === max) {
    const pad = Math.abs(min) * 0.1 || 1;
    min -= pad;
    max += pad;
  }
  // Pad the top slightly so peaks don't touch the frame.
  const pad = (max - min) * 0.05;
  return [min - (includeZero ? 0 : pad), max + pad];
}

export function scaleLinear(domain: [number, number], range: [number, number]) {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  const span = d1 - d0 || 1;
  return (v: number) => r0 + ((v - d0) / span) * (r1 - r0);
}

/** Evenly spaced category positions across `width`, inset by half a step. */
export function scaleBand(count: number, width: number): (index: number) => number {
  if (count <= 0) return () => 0;
  const step = width / count;
  return (i) => step * i + step / 2;
}

/** Downsample category labels so at most `max` render without overlap. */
export function labelIndexes(count: number, max = 8): number[] {
  if (count <= max) return Array.from({ length: count }, (_, i) => i);
  const stride = Math.ceil(count / max);
  const indexes: number[] = [];
  for (let i = 0; i < count; i += stride) indexes.push(i);
  return indexes;
}

export function linePath(points: Array<[number, number]>, move = true): string {
  if (!points.length) return '';
  return points
    .map(([x, y], i) => `${i === 0 && move ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`)
    .join(' ');
}

/** Path for an area: line through points, closed down to `baselineY`. */
export function areaPath(points: Array<[number, number]>, baselineY: number): string {
  if (!points.length) return '';
  const line = linePath(points);
  const [lastX] = points[points.length - 1];
  const [firstX] = points[0];
  return `${line} L${lastX.toFixed(2)},${baselineY.toFixed(2)} L${firstX.toFixed(2)},${baselineY.toFixed(2)} Z`;
}

export type IndexedPoint = { x: number; y: number; index: number };

/**
 * Splits points into contiguous runs. `index` is the source-row position;
 * a jump greater than 1 means missing data and starts a new subpath so the
 * line breaks instead of interpolating across the gap.
 */
export function contiguousRuns(points: IndexedPoint[]): IndexedPoint[][] {
  const runs: IndexedPoint[][] = [];
  let current: IndexedPoint[] = [];
  for (const p of points) {
    if (current.length && p.index !== current[current.length - 1].index + 1) {
      runs.push(current);
      current = [];
    }
    current.push(p);
  }
  if (current.length) runs.push(current);
  return runs;
}

/** Line path honoring gaps: one M-prefixed subpath per contiguous run. */
export function gappedLinePath(points: IndexedPoint[]): string {
  return contiguousRuns(points)
    .map((run) => linePath(run.map((p) => [p.x, p.y] as [number, number])))
    .join(' ');
}

/** Area path honoring gaps: one closed subpath per contiguous run. */
export function gappedAreaPath(points: IndexedPoint[], baselineY: number): string {
  return contiguousRuns(points)
    .map((run) => areaPath(run.map((p) => [p.x, p.y] as [number, number]), baselineY))
    .join(' ');
}

/** Points for a sparkline: `null` values break the line into segments. */
export function sparklineSegments(
  values: Array<number | null>,
  width: number,
  height: number,
  pad = 2
): Array<Array<[number, number]>> {
  const finite = values.filter((v): v is number => v != null && Number.isFinite(v));
  if (!finite.length) return [];
  const min = Math.min(...finite);
  const max = Math.max(...finite);
  const span = max - min || 1;
  const innerH = height - pad * 2;
  const step = values.length > 1 ? width / (values.length - 1) : 0;
  const segments: Array<Array<[number, number]>> = [];
  let current: Array<[number, number]> = [];
  values.forEach((v, i) => {
    if (v == null || !Number.isFinite(v)) {
      if (current.length) segments.push(current);
      current = [];
      return;
    }
    current.push([i * step, pad + innerH - ((v - min) / span) * innerH]);
  });
  if (current.length) segments.push(current);
  return segments;
}

/**
 * Measures an element's content width with ResizeObserver. Returns 0 until
 * the first measurement (and forever in environments without layout, e.g.
 * jsdom). Charts should render their frame with a min-height so the swap-in
 * does not shift layout.
 */
export function useElementWidth<T extends HTMLElement>(ref: React.RefObject<T | null>): number {
  const [width, setWidth] = React.useState(0);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setWidth(el.clientWidth);
    update();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return width;
}

export type ChartFrameProps = {
  title?: string;
  description?: string;
  /** Accessible name for the chart when a visible caption would duplicate the page heading. */
  label?: string;
  loading?: boolean;
  /** Rendered instead of the chart when there is no data. */
  empty?: React.ReactNode;
  isEmpty: boolean;
  /** Accessible summary announced for the SVG (role="img"). */
  summary: string;
  /** Table fallback contents; rendered inside a native details disclosure. Omit to hide. */
  table?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

/**
 * Shared chrome for every chart: optional caption, loading skeleton, empty
 * state, the SVG itself (given an accessible summary), and a keyboard-
 * reachable data-table fallback behind a native <details> disclosure.
 */
export function ChartFrame({
  title,
  description,
  label,
  loading,
  empty,
  isEmpty,
  summary,
  table,
  children,
  className,
}: ChartFrameProps) {
  return (
    <figure className={cn('min-w-0', className)}>
      {title || description ? (
        <figcaption className="mb-2">
          {title ? <span className="block text-sm font-medium text-foreground">{title}</span> : null}
          {description ? <span className="mt-0.5 block text-xs text-muted-foreground">{description}</span> : null}
        </figcaption>
      ) : null}
      {loading ? (
        <div
          className="space-y-2"
          role="status"
          aria-label={title || label ? `${title ?? label} loading` : 'Chart loading'}
        >
          <Skeleton height="h-40" width="w-full" />
        </div>
      ) : isEmpty ? (
        empty ?? (
          <EmptyState size="sm" align="start" tone="panel" title="No data to display" />
        )
      ) : (
        <>
          <div
            className="min-w-0"
            role="img"
            aria-label={label ? `${label}: ${summary}` : summary}
          >
            {children}
          </div>
          {table ? (
            <details className="mt-2">
              <summary className="cursor-pointer select-none text-xs font-medium text-muted-foreground underline-offset-2 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">
                View data table
              </summary>
              <div className="mt-2 overflow-x-auto">{table}</div>
            </details>
          ) : null}
        </>
      )}
    </figure>
  );
}

/** Renders the accessible data-table fallback shared by all charts. */
export function ChartDataTable({
  xLabel,
  series,
  rows,
  formatValue,
  caption,
}: {
  xLabel: string;
  series: ChartSeries[];
  rows: Array<{ label: string; values: Array<number | null> }>;
  formatValue: ChartValueFormatter;
  caption?: string;
}) {
  return (
    <table className="w-full border-collapse text-xs">
      {caption ? <caption className="mb-1 text-left text-muted-foreground">{caption}</caption> : null}
      <thead>
        <tr className="border-b border-border text-left text-muted-foreground">
          <th scope="col" className="py-1 pr-3 font-medium">{xLabel}</th>
          {series.map((s) => (
            <th key={s.key} scope="col" className="py-1 pr-3 text-right font-medium">{s.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label} className="border-b border-border/60 last:border-0">
            <th scope="row" className="py-1 pr-3 text-left font-normal text-foreground">{row.label}</th>
            {row.values.map((v, i) => (
              <td key={series[i]?.key ?? i} className="py-1 pr-3 text-right tabular-nums text-muted-foreground">
                {v == null ? '—' : formatValue(v)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Legend row shown when more than one series is present. */
export function ChartLegend({ series }: { series: ChartSeries[] }) {
  if (series.length < 2) return null;
  return (
    <ul className="mb-2 flex flex-wrap gap-x-4 gap-y-1">
      {series.map((s, i) => (
        <li key={s.key} className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className={cn('inline-block h-2.5 w-2.5 rounded-sm', seriesStyle(i).swatch)} />
          {s.label}
        </li>
      ))}
    </ul>
  );
}
