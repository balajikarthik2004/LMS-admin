import { cn, hashIndex, initials } from '../../lib/utils';

/** Warm, palette-consistent tints so each person keeps a stable colour. */
const palette = [
  'bg-primary-fixed text-on-primary-fixed-variant',
  'bg-tertiary-fixed text-on-tertiary-fixed-variant',
  'bg-info-container text-on-info-container',
  'bg-warning-container text-on-warning-container',
  'bg-secondary-container text-on-secondary-fixed',
  'bg-error-container text-on-error-container',
];

const sizes = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-[11px]',
  md: 'h-10 w-10 text-[13px]',
  lg: 'h-12 w-12 text-body-sm',
  xl: 'h-16 w-16 text-headline-sm',
};

interface AvatarProps {
  name: string;
  size?: keyof typeof sizes;
  className?: string;
  ring?: boolean;
}

export function Avatar({ name, size = 'md', className, ring }: AvatarProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold tracking-wide',
        palette[hashIndex(name, palette.length)],
        sizes[size],
        ring && 'ring-2 ring-surface-container-lowest',
        className,
      )}
      title={name}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}

interface AvatarGroupProps {
  names: string[];
  max?: number;
  size?: keyof typeof sizes;
}

export function AvatarGroup({ names, max = 4, size = 'sm' }: AvatarGroupProps) {
  const shown = names.slice(0, max);
  const rest = names.length - shown.length;

  return (
    <div className="flex items-center -space-x-2">
      {shown.map((name) => (
        <Avatar key={name} name={name} size={size} ring />
      ))}
      {rest > 0 ? (
        <span
          className={cn(
            'inline-flex items-center justify-center rounded-full bg-surface-container-high font-semibold text-secondary ring-2 ring-surface-container-lowest',
            sizes[size],
          )}
        >
          +{rest}
        </span>
      ) : null}
    </div>
  );
}
