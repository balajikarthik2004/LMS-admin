import { cn } from '../../lib/utils';
import logoUrl from '../../assets/logo.png';

interface LogoProps {
  /** Crops to the monogram only — for the collapsed sidebar rail. */
  markOnly?: boolean;
  className?: string;
}

/**
 * The TeqCertify wordmark. Collapsed, the same artwork is cropped to its
 * leading monogram with a background-position window rather than shipping a
 * second asset: at `auto 100%` the mark occupies the left ~23% of the image.
 */
export function Logo({ markOnly, className }: LogoProps) {
  if (markOnly) {
    return (
      <span
        role="img"
        aria-label="TeqCertify"
        title="TeqCertify"
        className={cn('block h-9 w-10 shrink-0', className)}
        style={{
          backgroundImage: `url(${logoUrl})`,
          backgroundSize: 'auto 100%',
          backgroundPosition: 'left center',
          backgroundRepeat: 'no-repeat',
        }}
      />
    );
  }

  return (
    <span className={cn('flex min-w-0 flex-col gap-0.5', className)}>
      <img
        src={logoUrl}
        alt="TeqCertify"
        width={10000}
        height={2076}
        className="h-7 w-auto max-w-full object-contain object-left"
      />
      <span className="truncate font-label-caps text-[10px] uppercase tracking-[0.14em] text-secondary">
        Admin Console
      </span>
    </span>
  );
}
