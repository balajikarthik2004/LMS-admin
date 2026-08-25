import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useEscapeKey, useScrollLock } from '../../lib/hooks';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  width?: string;
}

/** Right-hand detail panel used for course, learner and instructor records. */
export function Drawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  width = 'max-w-[36rem]',
}: DrawerProps) {
  useEscapeKey(onClose, open);
  useScrollLock(open);

  if (!open) return null;

  // Portalled to <body>: overlays must escape the page container, whose
  // entrance animation would otherwise trap them in its stacking context.
  return createPortal(
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label="Close panel"
        onClick={onClose}
        className="absolute inset-0 animate-fade-in bg-inverse-surface/35 backdrop-blur-[2px]"
      />
      <div
        className={cn(
          'relative flex h-full w-full flex-col bg-surface-container-lowest shadow-overlay animate-slide-in-right',
          width,
        )}
      >
        <div className="flex items-start justify-between gap-lg border-b border-hairline px-xl py-lg">
          <div className="min-w-0">
            <h2 className="font-headline-lg text-headline-lg font-semibold text-on-surface">
              {title}
            </h2>
            {subtitle ? <div className="mt-xs text-body-sm text-secondary">{subtitle}</div> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-1 rounded-lg p-1.5 text-secondary transition-colors hover:bg-surface-container-high hover:text-on-surface"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-xl py-xl">{children}</div>
        {footer ? (
          <div className="flex items-center justify-end gap-sm border-t border-hairline bg-surface-container-low px-xl py-md">
            {footer}
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  width?: string;
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  width = 'max-w-[32rem]',
}: ModalProps) {
  useEscapeKey(onClose, open);
  useScrollLock(open);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-lg sm:p-xxl"
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 animate-fade-in bg-inverse-surface/35 backdrop-blur-[2px]"
      />
      <div
        className={cn(
          'relative my-auto w-full animate-pop rounded-xl border border-hairline bg-surface-container-lowest shadow-overlay',
          width,
        )}
      >
        <div className="flex items-start justify-between gap-lg border-b border-hairline px-xl py-lg">
          <div>
            <h2 className="font-headline-sm text-headline-sm font-semibold text-on-surface">
              {title}
            </h2>
            {description ? (
              <p className="mt-xs text-body-sm text-secondary">{description}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-1 rounded-lg p-1.5 text-secondary transition-colors hover:bg-surface-container-high hover:text-on-surface"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="px-xl py-xl">{children}</div>
        {footer ? (
          <div className="flex items-center justify-end gap-sm border-t border-hairline bg-surface-container-low px-xl py-md">
            {footer}
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
