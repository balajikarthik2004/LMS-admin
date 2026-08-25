import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({ eyebrow, title, description, actions, className }: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-lg lg:flex-row lg:items-end lg:justify-between', className)}>
      <div className="min-w-0">
        {eyebrow ? (
          <p className="mb-xs font-label-caps text-label-caps uppercase text-primary">{eyebrow}</p>
        ) : null}
        <h2 className="font-display-sm text-display-sm font-semibold text-on-surface">{title}</h2>
        <p className="mt-sm max-w-[42rem] text-body-lg text-secondary text-balance">{description}</p>
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-sm">{actions}</div> : null}
    </div>
  );
}
