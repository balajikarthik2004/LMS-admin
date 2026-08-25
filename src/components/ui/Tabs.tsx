import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface TabItem<T extends string = string> {
  id: T;
  label: string;
  count?: number;
  icon?: ReactNode;
}

interface TabsProps<T extends string> {
  items: TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  className?: string;
  variant?: 'underline' | 'pill';
}

export function Tabs<T extends string>({
  items,
  value,
  onChange,
  className,
  variant = 'underline',
}: TabsProps<T>) {
  if (variant === 'pill') {
    return (
      <div
        role="tablist"
        className={cn(
          'inline-flex items-center gap-xs rounded-lg border border-hairline bg-surface-container-low p-1',
          className,
        )}
      >
        {items.map((item) => {
          const active = item.id === value;
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={active}
              onClick={() => onChange(item.id)}
              className={cn(
                'inline-flex items-center gap-xs rounded px-md py-1.5 text-[13px] font-medium transition-all duration-150',
                active
                  ? 'bg-surface-container-lowest text-on-surface shadow-card'
                  : 'text-secondary hover:text-on-surface',
              )}
            >
              {item.icon}
              {item.label}
              {typeof item.count === 'number' ? (
                <span className={cn('tnum text-[11px]', active ? 'text-primary' : 'text-secondary')}>
                  {item.count}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div role="tablist" className={cn('flex items-center gap-xl overflow-x-auto scrollbar-none border-b border-hairline', className)}>
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={cn(
              'relative -mb-px flex items-center gap-sm whitespace-nowrap border-b-2 pb-md pt-sm text-body-sm font-medium transition-colors',
              active
                ? 'border-primary-container text-on-surface'
                : 'border-transparent text-secondary hover:border-secondary-fixed-dim hover:text-on-surface',
            )}
          >
            {item.icon}
            {item.label}
            {typeof item.count === 'number' ? (
              <span
                className={cn(
                  'tnum rounded-full px-1.5 py-0.5 text-[11px] font-semibold',
                  active ? 'bg-primary-fixed text-on-primary-fixed-variant' : 'bg-surface-container-high text-secondary',
                )}
              >
                {item.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
