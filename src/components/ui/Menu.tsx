import { useCallback, useState, type ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { useClickOutside, useEscapeKey } from '../../lib/hooks';

interface MenuProps {
  trigger: (props: { open: boolean; toggle: () => void }) => ReactNode;
  children: (close: () => void) => ReactNode;
  align?: 'left' | 'right';
  width?: string;
  className?: string;
}

/** Lightweight popover menu — the app has no headless-UI dependency. */
export function Menu({ trigger, children, align = 'right', width = 'w-56', className }: MenuProps) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useClickOutside<HTMLDivElement>(close, open);
  useEscapeKey(close, open);

  return (
    <div ref={ref} className={cn('relative', className)}>
      {trigger({ open, toggle: () => setOpen((v) => !v) })}
      {open ? (
        <div
          className={cn(
            'absolute z-40 mt-sm animate-pop overflow-hidden rounded-xl border border-hairline bg-surface-container-lowest p-1 shadow-overlay',
            align === 'right' ? 'right-0' : 'left-0',
            width,
          )}
        >
          {children(close)}
        </div>
      ) : null}
    </div>
  );
}

interface MenuItemProps {
  icon?: ReactNode;
  children: ReactNode;
  onClick?: () => void;
  tone?: 'default' | 'danger';
  shortcut?: string;
}

export function MenuItem({ icon, children, onClick, tone = 'default', shortcut }: MenuItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-md rounded-lg px-md py-2 text-left text-body-sm transition-colors',
        tone === 'danger'
          ? 'text-error hover:bg-error-container'
          : 'text-on-surface hover:bg-surface-container-high',
      )}
    >
      {icon ? <span className="shrink-0 text-secondary">{icon}</span> : null}
      <span className="flex-1 truncate">{children}</span>
      {shortcut ? (
        <kbd className="rounded border border-hairline bg-surface-container-low px-1 font-code text-[11px] text-secondary">
          {shortcut}
        </kbd>
      ) : null}
    </button>
  );
}

export function MenuLabel({ children }: { children: ReactNode }) {
  return (
    <p className="px-md pb-1 pt-2 font-label-caps text-label-caps uppercase text-secondary">
      {children}
    </p>
  );
}

export function MenuDivider() {
  return <div className="my-1 h-px bg-hairline" />;
}
