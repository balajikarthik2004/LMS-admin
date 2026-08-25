import { cn } from '../../lib/utils';

export type ProgressTone = 'primary' | 'success' | 'warning' | 'danger' | 'info';

const tones: Record<ProgressTone, string> = {
  primary: 'bg-primary-container',
  success: 'bg-tertiary',
  warning: 'bg-warning',
  danger: 'bg-error',
  info: 'bg-info',
};

interface ProgressProps {
  value: number;
  tone?: ProgressTone;
  className?: string;
  size?: 'sm' | 'md';
  label?: string;
}

export function Progress({ value, tone = 'primary', className, size = 'sm', label }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div
      className={cn('w-full overflow-hidden rounded-full bg-surface-container-high', size === 'sm' ? 'h-1.5' : 'h-2.5', className)}
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-700 ease-out', tones[tone])}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
