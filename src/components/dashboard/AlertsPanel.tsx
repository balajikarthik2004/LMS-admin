import { ArrowRight, CircleAlert, Info, TriangleAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { AlertItem } from '../../data/types';
import { cn } from '../../lib/utils';

const severityMeta = {
  critical: {
    icon: CircleAlert,
    wrap: 'border-error-container bg-error-container/40 hover:border-error/40',
    chip: 'bg-error-container text-on-error-container',
  },
  warning: {
    icon: TriangleAlert,
    wrap: 'border-hairline bg-warning-container/30 hover:border-warning/40',
    chip: 'bg-warning-container text-on-warning-container',
  },
  info: {
    icon: Info,
    wrap: 'border-hairline bg-surface-container-low hover:border-secondary-fixed-dim',
    chip: 'bg-surface-container-high text-secondary',
  },
} as const;

export function AlertsPanel({ alerts }: { alerts: AlertItem[] }) {
  return (
    <ul className="space-y-sm">
      {alerts.map((alert) => {
        const meta = severityMeta[alert.severity];
        return (
          <li key={alert.id}>
            <Link
              to={alert.href}
              className={cn(
                'group flex gap-md rounded-lg border p-md transition-colors',
                meta.wrap,
              )}
            >
              <span
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                  meta.chip,
                )}
              >
                <meta.icon className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-sm">
                  <span className="truncate text-body-sm font-medium text-on-surface">
                    {alert.title}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-secondary opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </span>
                <span className="mt-0.5 block text-[13px] leading-5 text-secondary">
                  {alert.detail}
                </span>
                <span className="mt-sm inline-block rounded-full bg-surface-container-lowest px-sm py-0.5 text-[11px] font-medium text-secondary ring-1 ring-hairline">
                  {alert.meta}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
