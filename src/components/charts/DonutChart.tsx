import { useState } from 'react';
import type { SeriesPoint } from '../../data/types';
import { compactNumber, formatNumber } from '../../lib/utils';
import { seriesColors } from './palette';

interface DonutChartProps {
  data: SeriesPoint[];
  size?: number;
  thickness?: number;
  centerLabel?: string;
}

/** Composition of enrolments by category. Six slices keeps it readable. */
export function DonutChart({
  data,
  size = 180,
  thickness = 26,
  centerLabel = 'Enrolments',
}: DonutChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;

  // Each arc starts where the previous one ended, so offsets accumulate.
  const arcs = data.reduce<
    { point: SeriesPoint; index: number; dash: number; offset: number; color: string; pct: number }[]
  >((acc, point, index) => {
    const fraction = point.value / total;
    const previous = acc[acc.length - 1];
    acc.push({
      point,
      index,
      dash: fraction * circumference,
      offset: previous ? previous.offset + previous.dash : 0,
      color: seriesColors[index % seriesColors.length],
      pct: fraction * 100,
    });
    return acc;
  }, []);

  const focus = active !== null ? arcs[active] : null;

  return (
    <div className="flex flex-col items-center gap-lg">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} role="img" aria-label={`${centerLabel} by category`}>
          <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
            {arcs.map((arc) => (
              <circle
                key={arc.point.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={arc.color}
                strokeWidth={active === arc.index ? thickness + 5 : thickness}
                strokeDasharray={`${arc.dash} ${circumference - arc.dash}`}
                strokeDashoffset={-arc.offset}
                className="cursor-pointer transition-all duration-200"
                opacity={active === null || active === arc.index ? 1 : 0.35}
                onMouseEnter={() => setActive(arc.index)}
                onMouseLeave={() => setActive(null)}
              />
            ))}
          </g>
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="tnum font-display-sm text-[26px] font-semibold leading-8 text-on-surface">
            {focus ? `${focus.pct.toFixed(0)}%` : compactNumber(total)}
          </span>
          <span className="max-w-24 text-[11px] leading-4 text-secondary">
            {focus ? focus.point.label : centerLabel}
          </span>
        </div>
      </div>

      <ul className="w-full space-y-1">
        {arcs.map((arc) => (
          <li
            key={arc.point.label}
            onMouseEnter={() => setActive(arc.index)}
            onMouseLeave={() => setActive(null)}
            className="flex items-center justify-between gap-md rounded px-1 py-0.5 transition-colors hover:bg-surface-container-low"
          >
            <span className="flex min-w-0 items-center gap-sm">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-sm"
                style={{ backgroundColor: arc.color }}
              />
              <span className="truncate text-body-sm text-on-surface">{arc.point.label}</span>
            </span>
            <span className="tnum shrink-0 text-body-sm text-secondary">
              {formatNumber(arc.point.value)}
              <span className="ml-sm font-medium text-on-surface">{arc.pct.toFixed(0)}%</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
