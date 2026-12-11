'use client';

import * as React from 'react';
import {
  ChartDataTable,
  ChartFrame,
  ChartLegend,
  contiguousRuns,
  formatCompact,
  formatFull,
  gappedAreaPath,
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

export type AreaChartProps = {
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
  /** Explicit y domain; defaults to a zero-based domain covering the data. */
  yDomain?: [number, number];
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

function AreaChart({
  data,
  series,
  xKey = 'label',
  height = 224,
  width: fixedWidth,
  yDomain,
  valueFormatter = formatFull,
  title,
  description,
  label,
  xFormatter,
  xLabel = 'Category',
  loading,
  empty,
  className,
}: AreaChartProps) {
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
  const domain = yDomain ?? valueDomain(allValues, true);
  const [d0, d1] = domain;

  const innerW = Math.max(width - MARGIN.left - MARGIN.right, 0);
  const innerH = Math.max(height - MARGIN.top - MARGIN.bottom, 0);
  const y = scaleLinear(domain, [innerH, 0]);
  const ticks = linearTicks(d0, d1, 4);
  const baselineY = Math.min(Math.max(y(0), 0), innerH);
  const xAt = scaleBand(rows.length, innerW);

  const seriesPaths = React.useMemo(
    () =>
      series.map((s, si) => {
        const points: Array<{ x: number; y: number; index: number }> = [];
        rows.forEach((row, ri) => {
          const v = row.values[si];
          if (v != null) points.push({ x: xAt(ri), y: y(v), index: ri });
        });
        const hasRun = contiguousRuns(points).some((run) => run.length > 1);
        return {
          series: s,
          si,
          d: gappedLinePath(points),
          area: hasRun ? gappedAreaPath(points, baselineY) : '',
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rows, series, innerW, innerH, d0, d1]
  );

  const summary = React.useMemo(() => {
    const parts = series.map((s, si) => {
      const vals = rows.map((r) => r.values[si]).filter((v): v is number => v != null);
      if (!vals.length) return `${s.label}: no data`;
      const min = Math.min(...vals);
      const max = Math.max(...vals);
      return `${s.label}: ${valueFormatter(min)}–${valueFormatter(max)}, total ${valueFormatter(
        vals.reduce((a, b) => a + b, 0)
      )}`;
    });
    return `${title ? `${title} — ` : ''}Area chart, ${rows.length} categories, ${series.length} series. ${parts.join('; ')}.`;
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
              {seriesPaths.map(({ series: s, si, d, area }) => {
                const style = seriesStyle(si);
                const strokeClass = s.color ? undefined : style.stroke;
                const strokeStyle = s.color ? { stroke: s.color } : undefined;
                const fillClass = s.color ? undefined : `${style.fill}/15`;
                const fillStyle = s.color ? { fill: s.color, fillOpacity: 0.15 } : undefined;
                return (
                  <g key={s.key}>
                    {area ? <path d={area} className={fillClass} style={fillStyle} /> : null}
                    {d ? (
                      <path
                        d={d}
                        fill="none"
                        strokeWidth={2}
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        className={strokeClass}
                        style={strokeStyle}
                      />
                    ) : null}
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
              <line x1={0} x2={innerW} y1={baselineY} y2={baselineY} className="stroke-border" strokeWidth={1} />
            </g>
          </svg>
        ) : null}
      </div>
    </ChartFrame>
  );
}

export { AreaChart };
