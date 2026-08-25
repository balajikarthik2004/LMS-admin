import type { ReactNode } from 'react';
import { Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { Sparkline } from '../charts/Sparkline';
import { cn, formatDelta } from '../../lib/utils';

const accents = {
  primary: { bar: 'bg-primary-container', line: '#d97757', chip: 'bg-primary-fixed text-on-primary-fixed-variant' },
  tertiary: { bar: 'bg-tertiary', line: '#446645', chip: 'bg-tertiary-fixed text-on-tertiary-fixed-variant' },
  info: { bar: 'bg-info', line: '#3d5f77', chip: 'bg-info-container text-on-info-container' },
  warning: { bar: 'bg-warning', line: '#9a6413', chip: 'bg-warning-container text-on-warning-container' },
} as const;

export type StatAccent = keyof typeof accents;

interface StatCardProps {
  label: string;
  value: string;
  delta: number;
  caption: string;
  spark?: number[];
  accent?: StatAccent;
  icon?: ReactNode;
  /** Reverses trend colouring for metrics where lower is better. */
  invertDelta?: boolean;
}

export function StatCard({
  label,
  value,
  delta,
  caption,
  spark,
  accent = 'primary',
  icon,
  invertDelta,
}: StatCardProps) {
  const positive = invertDelta ? delta < 0 : delta > 0;
  const flat = delta === 0;
  const TrendIcon = flat ? Minus : delta > 0 ? TrendingUp : TrendingDown;
  const tone = accents[accent];

  return (
    <div className="group relative overflow-hidden rounded-xl border border-hairline bg-surface-container-lowest p-xl shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
      <span className={cn('absolute inset-y-0 left-0 w-1', tone.bar)} />

      <div className="flex items-start justify-between gap-md">
        <p className="font-label-caps text-label-caps uppercase text-secondary">{label}</p>
        {icon ? (
          <span className={cn('flex h-8 w-8 items-center justify-center rounded-lg', tone.chip)}>
            {icon}
          </span>
        ) : null}
      </div>

      <div className="mt-md flex items-baseline gap-sm">
        <p className="tnum font-display-sm text-display-sm text-on-surface">{value}</p>
        <span
          className={cn(
            'tnum inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[12px] font-semibold',
            flat && 'bg-surface-container-high text-secondary',
            !flat && positive && 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
            !flat && !positive && 'bg-error-container text-on-error-container',
          )}
        >
          <TrendIcon className="h-3 w-3" />
          {flat ? '0%' : formatDelta(delta)}
        </span>
      </div>

      <p className="mt-xs text-[13px] text-secondary">{caption}</p>

      {spark ? (
        <div className="-mx-1 mt-md">
          <Sparkline data={spark} color={tone.line} height={34} />
        </div>
      ) : null}
    </div>
  );
}
