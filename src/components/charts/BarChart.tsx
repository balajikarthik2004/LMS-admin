import type { SeriesPoint } from '../../data/types';
import { cn, compactNumber, formatNumber } from '../../lib/utils';
import { funnelRamp, seriesColors } from './palette';

interface BarListProps {
  data: SeriesPoint[];
  /** Renders values as "82%" rather than a formatted count. */
  asPercent?: boolean;
  colorBy?: 'series' | 'single';
  className?: string;
  max?: number;
}

/**
 * Horizontal bars — the right form when category labels are words rather
 * than dates, because the labels stay horizontal and readable.
 */
export function BarList({ data, asPercent, colorBy = 'single', className, max }: BarListProps) {
  const ceiling = max ?? Math.max(...data.map((d) => d.value), 1);

  return (
    <ul className={cn('space-y-md', className)}>
      {data.map((point, index) => {
        const pct = (point.value / ceiling) * 100;
        const color = colorBy === 'series' ? seriesColors[index % seriesColors.length] : '#d97757';
        return (
          <li key={point.label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-md">
              <span className="truncate text-body-sm text-on-surface">{point.label}</span>
              <span className="tnum shrink-0 text-body-sm font-semibold text-on-surface">
                {asPercent ? `${point.value}%` : formatNumber(point.value)}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-high">
              <div
                className="h-full rounded-full transition-[width] duration-700 ease-out"
                style={{ width: `${pct}%`, backgroundColor: color }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

interface ColumnChartProps {
  data: SeriesPoint[];
  height?: number;
  color?: string;
  valueFormatter?: (value: number) => string;
}

/** Vertical columns for ordered, time-like categories such as weekdays. */
export function ColumnChart({
  data,
  height = 220,
  color = '#d97757',
  valueFormatter = compactNumber,
}: ColumnChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex items-end gap-sm" style={{ height }}>
      {data.map((point) => {
        const pct = (point.value / max) * 100;
        return (
          <div key={point.label} className="group flex h-full flex-1 flex-col justify-end gap-sm">
            <span className="tnum text-center text-[11px] font-medium text-secondary opacity-0 transition-opacity group-hover:opacity-100">
              {valueFormatter(point.value)}
            </span>
            <div
              className="w-full rounded-t transition-all duration-500 ease-out group-hover:brightness-95"
              style={{ height: `${pct}%`, backgroundColor: color, minHeight: 4 }}
              title={`${point.label}: ${formatNumber(point.value)}`}
            />
            <span className="text-center text-[11px] text-secondary">{point.label}</span>
          </div>
        );
      })}
    </div>
  );
}

/** Stage-to-stage conversion, each row annotated with retention from the top. */
export function FunnelChart({ data }: { data: SeriesPoint[] }) {
  const top = data[0]?.value ?? 1;

  return (
    <ol className="space-y-sm">
      {data.map((stage, index) => {
        const retention = (stage.value / top) * 100;
        const previous = index === 0 ? null : data[index - 1].value;
        const dropOff = previous ? ((previous - stage.value) / previous) * 100 : 0;

        return (
          <li key={stage.label}>
            <div
              className="flex items-center justify-between gap-md rounded-lg px-lg py-md text-white"
              style={{
                width: `${Math.max(retention, 34)}%`,
                backgroundColor: funnelRamp[Math.min(index, funnelRamp.length - 1)],
              }}
            >
              <span className="truncate text-body-sm font-medium">{stage.label}</span>
              <span className="tnum shrink-0 text-body-sm font-semibold">
                {formatNumber(stage.value)}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-md pl-1 text-[12px] text-secondary">
              <span className="tnum">{retention.toFixed(1)}% of invited</span>
              {index > 0 ? (
                <span className="tnum text-error">&minus;{dropOff.toFixed(1)}% from previous</span>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
