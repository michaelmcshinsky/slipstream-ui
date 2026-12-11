'use client';

import * as React from 'react';
import {
  ChartDataTable,
  ChartFrame,
  ChartLegend,
  formatCompact,
  formatFull,
  gappedLinePath,
  labelIndexes,
  linearTicks,
  scaleBand,
  scaleLinear,
  seriesStyle,
  useElementWidth,
  valueDomain,
  type ChartDatum,
  type ChartSeries,
  type ChartValueFormatter,
} from '../../utils/charts';

export type LineChartProps = {
  /** Category rows; each datum carries a string label (see `xKey`) and one number per series key. */
  data: ChartDatum[];
  /** Series to render; `key` must match a numeric field on each datum. */
  series: ChartSeries[];
  /** Field used for the category axis. Default 'label'. */
  xKey?: string;
  /** Plot height in px. Default 224. Width is measured responsively. */
  height?: number;
  /** Fixed width in px; skips responsive measuring. */
  width?: number;
  /** Explicit y domain; defaults to the data range with padding. */
  yDomain?: [number, number];
  /** Render a dot at each data point. Default true. */
  showPoints?: boolean;
  /** Value formatting for the data table. Default: locale number. */
  valueFormatter?: ChartValueFormatter;
  title?: string;
  description?: string;
  /** Accessible name for the chart; unlike `title` it renders no visible caption. */
  label?: string;
  /** Format category-axis ticks only; the data table keeps the raw label. */
  xFormatter?: (label: string) => string;
  /** Label for the category column in the data table. Default 'Category'. */
  xLabel?: string;
  loading?: boolean;
  empty?: React.ReactNode;
  className?: string;
};

const MARGIN = { top: 12, right: 12, bottom: 30, left: 48 } as const;
const POINT_RADIUS = 3;

function LineChart({
  data,
  series,
  xKey = 'label',
  height = 224,
  width: fixedWidth,
  yDomain,
  showPoints = true,
  valueFormatter = formatFull,
  title,
  description,
  label,
  xFormatter,
  xLabel = 'Category',
  loading,
  empty,
  className,
}: LineChartProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const measured = useElementWidth(containerRef);
  const width = fixedWidth ?? measured;

  const rows = React.useMemo(
    () =>
      data.map((datum) => ({
        label: String(datum[xKey] ?? ''),
        values: series.map((s) => {
          const v = datum[s.key];
          return typeof v === 'number' && Number.isFinite(v) ? v : null;
        }),
      })),
    [data, series, xKey]
  );

  const isEmpty = !loading && rows.length === 0;
  const allValues = rows.flatMap((r) => r.values.filter((v): v is number => v != null));
  const domain = yDomain ?? valueDomain(allValues, false);
  const [d0, d1] = domain;

  const innerW = Math.max(width - MARGIN.left - MARGIN.right, 0);
  const innerH = Math.max(height - MARGIN.top - MARGIN.bottom, 0);
  const y = scaleLinear(domain, [innerH, 0]);
  const ticks = linearTicks(d0, d1, 4);
  const xAt = scaleBand(rows.length, innerW);

  const seriesPaths = React.useMemo(
    () =>
      series.map((s, si) => {
        const points: Array<{ x: number; y: number; index: number; label: string; value: number }> = [];
        rows.forEach((row, ri) => {
          const v = row.values[si];
          if (v != null) points.push({ x: xAt(ri), y: y(v), index: ri, label: row.label, value: v });
        });
        return { series: s, si, points, d: gappedLinePath(points) };
      }),
    // xAt/y are stable per render inputs; recompute when geometry or data changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rows, series, innerW, innerH, d0, d1]
  );

  const summary = React.useMemo(() => {
    const parts = series.map((s, si) => {
      const vals = rows.map((r) => r.values[si]).filter((v): v is number => v != null);
      if (!vals.length) return `${s.label}: no data`;
      const min = Math.min(...vals);
      const max = Math.max(...vals);
      return `${s.label}: ${valueFormatter(min)}–${valueFormatter(max)}, latest ${valueFormatter(vals[vals.length - 1])}`;
    });
    return `${title ? `${title} — ` : ''}Line chart, ${rows.length} categories, ${series.length} series. ${parts.join('; ')}.`;
  }, [title, rows, series, valueFormatter]);

  const table = (
    <ChartDataTable
      xLabel={xLabel}
      series={series}
      rows={rows}
      formatValue={valueFormatter}
      caption={title ? `${title} data` : undefined}
    />
  );

  return (
    <ChartFrame
      title={title}
      description={description}
      label={label}
      loading={loading}
      empty={empty}
      isEmpty={isEmpty}
      summary={summary}
      table={table}
      className={className}
    >
      <ChartLegend series={series} />
      <div ref={containerRef} style={fixedWidth ? { width: fixedWidth } : undefined}>
        {width > 0 ? (
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            className="block max-w-full"
            role="presentation"
          >
            <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
              {ticks.map((t) => (
                <g key={t}>
                  <line x1={0} x2={innerW} y1={y(t)} y2={y(t)} className="stroke-border" strokeWidth={1} />
                  <text x={-6} y={y(t) + 3} textAnchor="end" className="fill-muted-foreground text-[10px]">
                    {formatCompact(t)}
                  </text>
                </g>
              ))}
              {seriesPaths.map(({ series: s, si, points, d }) => {
                if (!d) return null;
                const style = seriesStyle(si);
                const strokeClass = s.color ? undefined : style.stroke;
                const strokeStyle = s.color ? { stroke: s.color } : undefined;
                return (
                  <g key={s.key}>
                    <path
                      d={d}
                      fill="none"
                      strokeWidth={2}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      className={strokeClass}
                      style={strokeStyle}
                    />
                    {showPoints
                      ? points.map(({ x: px, y: py, label: pointLabel, value }, pi) => (
                          <circle
                            key={pi}
                            cx={px}
                            cy={py}
                            r={POINT_RADIUS}
                            className={s.color ? undefined : style.fill}
                            style={s.color ? { fill: s.color } : undefined}
                          >
                            <title>{`${s.label} — ${pointLabel}: ${valueFormatter(value)}`}</title>
                          </circle>
                        ))
                      : null}
                  </g>
                );
              })}
              {labelIndexes(rows.length).map((ri) => (
                <text
                  key={ri}
                  x={xAt(ri)}
                  y={innerH + 16}
                  textAnchor="middle"
                  className="fill-muted-foreground text-[10px]"
                >
                  {xFormatter ? xFormatter(String(rows[ri].label)) : String(rows[ri].label)}
                </text>
              ))}
            </g>
          </svg>
        ) : null}
      </div>
    </ChartFrame>
  );
}

export { LineChart };
