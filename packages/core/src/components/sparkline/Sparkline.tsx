'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import {
  areaPath,
  ChartFrame,
  formatFull,
  linePath,
  seriesStyle,
  sparklineSegments,
  useElementWidth,
  type ChartValueFormatter,
} from '../../utils/charts';

export type SparklineProps = {
  /** Ordered values; `null` breaks the line. Typically a single metric over time. */
  values: Array<number | null>;
  /** Accessible name for the sparkline, e.g. "Revenue, last 12 weeks". */
  label: string;
  /** Line/area color: any valid CSS color. */
  color?: string;
  /** Use one of the categorical palette tones instead of primary. */
  tone?: 'primary' | 'info' | 'success' | 'warning' | 'destructive';
  /** Render the filled area under the line. Default true. */
  filled?: boolean;
  /** Height in px. Default 40. Width is measured responsively. */
  height?: number;
  /** Fixed width in px; skips responsive measuring. */
  width?: number;
  /** Value formatting for the data table. Default: locale number. */
  valueFormatter?: ChartValueFormatter;
  /** Show the data-table fallback. Default true. */
  showTable?: boolean;
  className?: string;
};

const TONE_INDEX = { primary: 0, info: 1, success: 2, warning: 3, destructive: 4 } as const;

function Sparkline({
  values,
  label,
  color,
  tone = 'primary',
  filled = true,
  height = 40,
  width: fixedWidth,
  valueFormatter = formatFull,
  showTable = true,
  className,
}: SparklineProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const measured = useElementWidth(containerRef);
  const width = fixedWidth ?? measured;

  const segments = React.useMemo(
    () => sparklineSegments(values, Math.max(width - 4, 0), height),
    [values, width, height]
  );
  const isEmpty = values.every((v) => v == null || !Number.isFinite(v));

  const finite = values.filter((v): v is number => v != null && Number.isFinite(v));
  const summary = React.useMemo(() => {
    if (!finite.length) return `${label}: no data.`;
    const min = Math.min(...finite);
    const max = Math.max(...finite);
    const latest = finite[finite.length - 1];
    return `${label}: ${values.length} points, min ${valueFormatter(min)}, max ${valueFormatter(
      max
    )}, latest ${valueFormatter(latest)}.`;
  }, [label, finite, values.length, valueFormatter]);

  const palette = seriesStyle(TONE_INDEX[tone]);
  const strokeClass = color ? undefined : palette.stroke;
  const strokeStyle = color ? { stroke: color } : undefined;
  const fillClass = color ? undefined : `${palette.fill}/15`;
  const fillStyle = color ? { fill: color, fillOpacity: 0.15 } : undefined;

  const table = showTable ? (
    <table className="w-full border-collapse text-xs">
      <thead>
        <tr className="border-b border-border text-left text-muted-foreground">
          <th scope="col" className="py-1 pr-3 font-medium">Point</th>
          <th scope="col" className="py-1 text-right font-medium">{label}</th>
        </tr>
      </thead>
      <tbody>
        {values.map((v, i) => (
          <tr key={i} className="border-b border-border/60 last:border-0">
            <th scope="row" className="py-1 pr-3 text-left font-normal text-foreground">{i + 1}</th>
            <td className="py-1 text-right tabular-nums text-muted-foreground">
              {v == null ? '—' : valueFormatter(v)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ) : null;

  return (
    <ChartFrame
      isEmpty={isEmpty}
      summary={summary}
      table={showTable ? table : undefined}
      className={cn('inline-block', className)}
    >
      <div ref={containerRef} style={fixedWidth ? { width: fixedWidth } : undefined}>
        {width > 0 && segments.length ? (
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            className="block"
            role="presentation"
            aria-hidden="true"
          >
            {segments.map((points, si) => {
              const d = linePath(points);
              const area = filled && points.length > 1 ? areaPath(points, height - 1) : '';
              return (
                <g key={si}>
                  {area ? <path d={area} className={fillClass} style={fillStyle} /> : null}
                  <path
                    d={d}
                    fill="none"
                    strokeWidth={1.5}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    className={strokeClass}
                    style={strokeStyle}
                  />
                </g>
              );
            })}
          </svg>
        ) : null}
      </div>
    </ChartFrame>
  );
}

export { Sparkline };
