import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger' | 'subtle';
type Size = 'sm' | 'md' | 'lg' | 'icon';

const variants: Record<Variant, string> = {
  primary:
    'bg-primary-container text-white shadow-card hover:bg-primary-hover hover:shadow-card-hover active:translate-y-px',
  secondary:
    'bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed-dim active:translate-y-px',
  outline:
    'border border-hairline bg-surface-container-lowest text-on-surface hover:bg-surface-container-low hover:border-secondary-fixed-dim active:translate-y-px',
  ghost: 'text-secondary hover:bg-surface-container-high hover:text-on-surface',
  subtle: 'bg-primary-fixed text-on-primary-fixed-variant hover:bg-primary-fixed-dim',
  danger: 'bg-error text-on-error hover:bg-[#9f1717] active:translate-y-px',
};

const sizes: Record<Size, string> = {
  sm: 'h-8 px-md gap-xs text-[13px]',
  md: 'h-10 px-lg gap-sm text-body-sm',
  lg: 'h-11 px-xl gap-sm text-body-lg',
  icon: 'h-9 w-9 justify-center',
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children?: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center rounded-lg font-medium whitespace-nowrap',
        'transition-all duration-150 ease-out',
        'disabled:pointer-events-none disabled:opacity-45',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
