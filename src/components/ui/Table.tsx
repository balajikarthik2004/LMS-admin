import type { ReactNode } from 'react';
import { ArrowUpDown, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { SortState } from '../../lib/hooks';

interface TableProps {
  children: ReactNode;
  className?: string;
  /** Minimum width before the wrapper starts scrolling horizontally. */
  minWidth?: string;
}

export function Table({ children, className, minWidth = 'min-w-[880px]' }: TableProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={cn('w-full border-collapse text-left', minWidth, className)}>{children}</table>
    </div>
  );
}

export function Th({
  children,
  className,
  align = 'left',
}: {
  children?: ReactNode;
  className?: string;
  align?: 'left' | 'right' | 'center';
}) {
  return (
    <th
      scope="col"
      className={cn(
        'sticky top-0 z-10 whitespace-nowrap border-b border-hairline bg-surface-container-low px-lg py-md font-label-caps text-label-caps uppercase text-secondary',
        align === 'right' && 'text-right',
        align === 'center' && 'text-center',
        className,
      )}
    >
      {children}
    </th>
  );
}

interface SortableThProps<K extends string> {
  children: ReactNode;
  sortKey: K;
  sort: SortState<K>;
  onSort: (key: K) => void;
  align?: 'left' | 'right' | 'center';
  className?: string;
}

export function SortableTh<K extends string>({
  children,
  sortKey,
  sort,
  onSort,
  align = 'left',
  className,
}: SortableThProps<K>) {
  const active = sort.key === sortKey;
  const Icon = !active ? ArrowUpDown : sort.direction === 'asc' ? ChevronUp : ChevronDown;

  return (
    <Th align={align} className={cn('p-0', className)}>
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        aria-sort={active ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}
        className={cn(
          'flex w-full items-center gap-xs whitespace-nowrap px-lg py-md font-label-caps text-label-caps uppercase transition-colors hover:text-on-surface',
          active ? 'text-on-surface' : 'text-secondary',
          align === 'right' && 'justify-end',
          align === 'center' && 'justify-center',
        )}
      >
        {children}
        <Icon className={cn('h-3.5 w-3.5', active ? 'text-primary-container' : 'opacity-50')} />
      </button>
    </Th>
  );
}

export function Tr({
  children,
  className,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <tr
      onClick={onClick}
      className={cn(
        'border-b border-hairline last:border-b-0 transition-colors',
        onClick && 'cursor-pointer hover:bg-surface-container-low',
        className,
      )}
    >
      {children}
    </tr>
  );
}

export function Td({
  children,
  className,
  align = 'left',
  colSpan,
}: {
  children?: ReactNode;
  className?: string;
  align?: 'left' | 'right' | 'center';
  colSpan?: number;
}) {
  return (
    <td
      colSpan={colSpan}
      className={cn(
        'px-lg py-md align-middle text-body-sm text-on-surface',
        align === 'right' && 'text-right',
        align === 'center' && 'text-center',
        className,
      )}
    >
      {children}
    </td>
  );
}
