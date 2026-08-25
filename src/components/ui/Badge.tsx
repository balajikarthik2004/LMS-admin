import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

export type BadgeTone =
  | 'neutral'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'muted';

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-surface-container-high text-on-secondary-fixed border-secondary-fixed-dim',
  primary: 'bg-primary-fixed text-on-primary-fixed-variant border-primary-fixed-dim',
  success: 'bg-tertiary-fixed text-on-tertiary-fixed-variant border-tertiary-fixed-dim',
  warning: 'bg-warning-container text-on-warning-container border-[#eccf9d]',
  danger: 'bg-error-container text-on-error-container border-[#f4bdb7]',
  info: 'bg-info-container text-on-info-container border-[#b9d3e3]',
  muted: 'bg-surface-container-low text-secondary border-hairline',
};

const dotTones: Record<BadgeTone, string> = {
  neutral: 'bg-secondary',
  primary: 'bg-primary-container',
  success: 'bg-tertiary',
  warning: 'bg-warning',
  danger: 'bg-error',
  info: 'bg-info',
  muted: 'bg-secondary-fixed-dim',
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  pulse?: boolean;
  className?: string;
}

export function Badge({ children, tone = 'neutral', dot, pulse, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-xs whitespace-nowrap rounded-full border px-sm py-0.5',
        'text-[12px] font-medium leading-5',
        tones[tone],
        className,
      )}
    >
      {dot ? (
        <span className="relative flex h-1.5 w-1.5">
          {pulse ? (
            <span
              className={cn(
                'absolute inline-flex h-full w-full animate-ping rounded-full opacity-70',
                dotTones[tone],
              )}
            />
          ) : null}
          <span className={cn('relative inline-flex h-1.5 w-1.5 rounded-full', dotTones[tone])} />
        </span>
      ) : null}
      {children}
    </span>
  );
}
