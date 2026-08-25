import { useId, useState } from 'react';
import type { SeriesPoint } from '../../data/types';
import { compactNumber, formatNumber } from '../../lib/utils';
import { axisTextColor, gridColor } from './palette';

interface AreaChartProps {
  data: SeriesPoint[];
  height?: number;
  primaryLabel: string;
  secondaryLabel?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

const PAD = { top: 16, right: 12, bottom: 28, left: 44 };

/**
 * Two-series area/line chart with a hover crosshair. Rendered in a fixed
 * viewBox and scaled with CSS so it stays crisp at any container width.
 */
export function AreaChart({
  data,
  height = 280,
  primaryLabel,
  secondaryLabel,
  primaryColor = '#d97757',
  secondaryColor = '#446645',
}: AreaChartProps) {
  const gradientId = useId();
  const [hover, setHover] = useState<number | null>(null);

  const width = 720;
  const innerW = width - PAD.left - PAD.right;
  const innerH = height - PAD.top - PAD.bottom;

  const values = data.flatMap((d) => [d.value, d.secondary ?? 0]);
  const max = niceCeiling(Math.max(...values, 1));
  const step = data.length > 1 ? innerW / (data.length - 1) : innerW;

  const x = (i: number) => PAD.left + i * step;
  const y = (v: number) => PAD.top + innerH - (v / max) * innerH;

  const linePath = (key: 'value' | 'secondary') =>
    data
      .map((d, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(d[key] ?? 0).toFixed(1)}`)
      .join(' ');

  const areaPath = `${linePath('value')} L${x(data.length - 1)},${PAD.top + innerH} L${PAD.left},${PAD.top + innerH} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => max * f);
  const active = hover !== null ? data[hover] : null;

  return (
    <div className="relative">
      <div className="mb-lg flex flex-wrap items-center gap-lg">
        <LegendItem color={primaryColor} label={primaryLabel} />
        {secondaryLabel ? <LegendItem color={secondaryColor} label={secondaryLabel} dashed /> : null}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        style={{ height }}
        role="img"
        aria-label={`${primaryLabel} over ${data.length} periods`}
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={primaryColor} stopOpacity="0.28" />
            <stop offset="100%" stopColor={primaryColor} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {ticks.map((tick) => (
          <g key={tick}>
            <line
              x1={PAD.left}
              x2={width - PAD.right}
              y1={y(tick)}
              y2={y(tick)}
              stroke={gridColor}
              strokeWidth="1"
              strokeDasharray={tick === 0 ? undefined : '3 4'}
            />
            <text
              x={PAD.left - 10}
              y={y(tick) + 4}
              textAnchor="end"
              fontSize="11"
              fill={axisTextColor}
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {compactNumber(tick)}
            </text>
          </g>
        ))}

        <path d={areaPath} fill={`url(#${gradientId})`} />

        {secondaryLabel ? (
          <path
            d={linePath('secondary')}
            fill="none"
            stroke={secondaryColor}
            strokeWidth="2"
            strokeDasharray="5 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}

        <path
          d={linePath('value')}
          fill="none"
          stroke={primaryColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {hover !== null ? (
          <>
            <line
              x1={x(hover)}
              x2={x(hover)}
              y1={PAD.top}
              y2={PAD.top + innerH}
              stroke={primaryColor}
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.6"
            />
            {secondaryLabel ? (
              <circle cx={x(hover)} cy={y(data[hover].secondary ?? 0)} r="4" fill="#fff" stroke={secondaryColor} strokeWidth="2" />
            ) : null}
            <circle cx={x(hover)} cy={y(data[hover].value)} r="4.5" fill="#fff" stroke={primaryColor} strokeWidth="2.5" />
          </>
        ) : null}

        {data.map((d, i) => (
          <g key={d.label}>
            <rect
              x={x(i) - step / 2}
              y={PAD.top}
              width={step}
              height={innerH}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
            />
            <text
              x={x(i)}
              y={height - 8}
              textAnchor="middle"
              fontSize="11"
              fill={axisTextColor}
            >
              {d.label}
            </text>
          </g>
        ))}
      </svg>

      {active ? (
        <div
          className="pointer-events-none absolute top-10 z-10 min-w-40 -translate-x-1/2 rounded-lg border border-hairline bg-surface-container-lowest p-md shadow-raised"
          style={{ left: `${((x(hover!) ) / width) * 100}%` }}
        >
          <p className="font-label-caps text-label-caps uppercase text-secondary">{active.label}</p>
          <p className="tnum mt-xs text-body-sm font-semibold text-on-surface">
            {formatNumber(active.value)}{' '}
            <span className="font-normal text-secondary">{primaryLabel.toLowerCase()}</span>
          </p>
          {secondaryLabel ? (
            <p className="tnum text-[13px] text-secondary">
              {formatNumber(active.secondary ?? 0)} {secondaryLabel.toLowerCase()}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function LegendItem({ color, label, dashed }: { color: string; label: string; dashed?: boolean }) {
  return (
    <span className="inline-flex items-center gap-sm text-[13px] text-secondary">
      <span
        className="h-0.5 w-5 rounded-full"
        style={
          dashed
            ? { backgroundImage: `repeating-linear-gradient(90deg, ${color} 0 5px, transparent 5px 9px)` }
            : { backgroundColor: color }
        }
      />
      {label}
    </span>
  );
}

/**
 * Rounds an axis maximum up to the next readable step. The steps are close
 * together so the plotted series fills the plot area instead of hugging the
 * baseline under a much larger round number.
 */
const AXIS_STEPS = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];

function niceCeiling(value: number) {
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalised = value / magnitude;
  const step = AXIS_STEPS.find((candidate) => normalised <= candidate) ?? 10;
  return step * magnitude;
}
