import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center px-xl py-huge text-center', className)}>
      <div className="mb-lg flex h-14 w-14 items-center justify-center rounded-full bg-surface-container-high text-secondary">
        {icon}
      </div>
      <h3 className="font-headline-sm text-headline-sm font-medium text-on-surface">{title}</h3>
      <p className="mt-xs max-w-[24rem] text-body-sm text-secondary">{description}</p>
      {action ? <div className="mt-lg">{action}</div> : null}
    </div>
  );
}
