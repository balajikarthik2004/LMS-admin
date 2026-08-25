import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Lifts the card slightly on hover — use for cards that navigate somewhere. */
  interactive?: boolean;
}

export function Card({ className, interactive, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'bg-surface-container-lowest border border-hairline rounded-xl shadow-card',
        interactive &&
          'transition-all duration-200 hover:shadow-card-hover hover:border-secondary-fixed-dim hover:-translate-y-0.5',
        className,
      )}
      {...props}
    />
  );
}

interface CardHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
  /** Removes the bottom rule when the header sits over open content. */
  bare?: boolean;
}

export function CardHeader({
  title,
  description,
  icon,
  action,
  className,
  bare,
}: CardHeaderProps) {
  return (
    <div
      className={cn(
        // Stacks on narrow cards so a wide action never forces the card to
        // overflow horizontally.
        'flex flex-col gap-md px-xl py-lg sm:flex-row sm:items-start sm:justify-between sm:gap-lg',
        !bare && 'border-b border-hairline',
        className,
      )}
    >
      <div className="flex items-start gap-md min-w-0">
        {icon ? (
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-fixed text-on-primary-fixed-variant">
            {icon}
          </span>
        ) : null}
        <div className="min-w-0">
          <h3 className="font-headline-sm text-headline-sm font-semibold text-on-surface truncate">
            {title}
          </h3>
          {description ? (
            <p className="mt-xs text-body-sm text-secondary">{description}</p>
          ) : null}
        </div>
      </div>
      {action ? <div className="shrink-0 max-w-full overflow-x-auto scrollbar-none">{action}</div> : null}
    </div>
  );
}

export function CardBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-xl', className)} {...props} />;
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-md border-t border-hairline bg-surface-container-low px-xl py-md',
        className,
      )}
      {...props}
    />
  );
}
