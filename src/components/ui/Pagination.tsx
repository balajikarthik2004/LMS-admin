import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

interface PaginationProps {
  page: number;
  pageCount: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  noun?: string;
}

export function Pagination({
  page,
  pageCount,
  total,
  pageSize,
  onPageChange,
  noun = 'results',
}: PaginationProps) {
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const pages = pageNumbers(page, pageCount);

  return (
    <div className="flex flex-col items-center justify-between gap-md sm:flex-row">
      <p className="text-[13px] text-secondary">
        Showing <span className="tnum font-medium text-on-surface">{from}</span>&ndash;
        <span className="tnum font-medium text-on-surface">{to}</span> of{' '}
        <span className="tnum font-medium text-on-surface">{total}</span> {noun}
      </p>
      <div className="flex items-center gap-xs">
        <PagerButton
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </PagerButton>
        {pages.map((entry, index) =>
          entry === null ? (
            <span key={`gap-${index}`} className="px-1 text-secondary">
              &hellip;
            </span>
          ) : (
            <PagerButton
              key={entry}
              onClick={() => onPageChange(entry)}
              active={entry === page}
              aria-label={`Page ${entry}`}
              aria-current={entry === page ? 'page' : undefined}
            >
              {entry}
            </PagerButton>
          ),
        )}
        <PagerButton
          onClick={() => onPageChange(page + 1)}
          disabled={page >= pageCount}
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </PagerButton>
      </div>
    </div>
  );
}

function PagerButton({
  active,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      className={cn(
        'tnum inline-flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 text-[13px] font-medium transition-colors',
        active
          ? 'border-primary-container bg-primary-container text-white'
          : 'border-hairline bg-surface-container-lowest text-secondary hover:bg-surface-container-low hover:text-on-surface',
        'disabled:pointer-events-none disabled:opacity-40',
        className,
      )}
      {...props}
    />
  );
}

/** Windowed page list with ellipsis gaps, e.g. [1, null, 4, 5, 6, null, 12]. */
function pageNumbers(page: number, pageCount: number): (number | null)[] {
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }
  const out: (number | null)[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(pageCount - 1, page + 1);
  if (start > 2) out.push(null);
  for (let i = start; i <= end; i += 1) out.push(i);
  if (end < pageCount - 1) out.push(null);
  out.push(pageCount);
  return out;
}
