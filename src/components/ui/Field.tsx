import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { Search } from 'lucide-react';
import { cn } from '../../lib/utils';

const control =
  'w-full rounded-lg border border-hairline bg-surface-container-lowest px-md text-body-sm text-on-surface ' +
  'placeholder:text-secondary transition-colors outline-none ' +
  'hover:border-secondary-fixed-dim focus:border-primary-container focus:shadow-focus ' +
  'disabled:cursor-not-allowed disabled:bg-surface-container-low disabled:text-secondary';

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(control, 'h-10', className)} {...props} />;
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(control, 'py-sm min-h-24 resize-y', className)} {...props} />;
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(control, 'select-caret h-10 shrink-0 cursor-pointer appearance-none pr-9', className)} {...props}>
      {children}
    </select>
  );
}

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
  wrapperClassName?: string;
}

export function SearchInput({ className, wrapperClassName, ...props }: SearchInputProps) {
  return (
    <div className={cn('relative', wrapperClassName)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
      <Input className={cn('pl-9', className)} type="search" {...props} />
    </div>
  );
}

interface FieldProps {
  label: string;
  hint?: string;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
}

export function Field({ label, hint, htmlFor, children, className }: FieldProps) {
  return (
    <div className={cn('space-y-xs', className)}>
      <label htmlFor={htmlFor} className="block text-body-sm font-medium text-on-surface">
        {label}
      </label>
      {children}
      {hint ? <p className="text-[12px] leading-4 text-secondary">{hint}</p> : null}
    </div>
  );
}

interface ToggleProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}

export function Toggle({ checked, onChange, label, description, disabled }: ToggleProps) {
  return (
    <div className="flex items-start justify-between gap-lg py-md">
      <div className="min-w-0">
        <p className="text-body-sm font-medium text-on-surface">{label}</p>
        {description ? (
          <p className="mt-0.5 text-[13px] leading-5 text-secondary">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors duration-200',
          checked ? 'bg-primary-container' : 'bg-secondary-fixed-dim',
          disabled && 'cursor-not-allowed opacity-45',
        )}
      >
        {/* left-0 anchors the knob; only the translate animates. */}
        <span
          className={cn(
            'absolute left-0.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-white shadow-card transition-transform duration-200',
            checked ? 'translate-x-5' : 'translate-x-0',
          )}
        />
      </button>
    </div>
  );
}
