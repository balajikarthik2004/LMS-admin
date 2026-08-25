import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

interface RatingProps {
  value: number;
  reviews?: number;
  size?: 'sm' | 'md';
  className?: string;
}

export function Rating({ value, reviews, size = 'sm', className }: RatingProps) {
  const dimension = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <span className={cn('inline-flex items-center gap-xs', className)}>
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((step) => (
          <Star
            key={step}
            className={cn(
              dimension,
              step <= Math.round(value)
                ? 'fill-warning text-warning'
                : 'fill-surface-container-high text-secondary-fixed-dim',
            )}
          />
        ))}
      </span>
      <span className="tnum text-[13px] font-medium text-on-surface">
        {value > 0 ? value.toFixed(1) : '—'}
      </span>
      {typeof reviews === 'number' ? (
        <span className="tnum text-[12px] text-secondary">({reviews})</span>
      ) : null}
      <span className="sr-only">{value} out of 5</span>
    </span>
  );
}
