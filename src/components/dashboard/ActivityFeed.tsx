import {
  Award,
  BookOpen,
  CircleCheckBig,
  CloudUpload,
  Receipt,
  SquareUser,
  TriangleAlert,
  UserPlus,
} from 'lucide-react';
import type { ActivityEvent } from '../../data/types';
import { NOW } from '../../data/analytics';
import { cn, relativeTime } from '../../lib/utils';

const kindMeta: Record<
  ActivityEvent['kind'],
  { icon: typeof BookOpen; className: string }
> = {
  enrollment: { icon: UserPlus, className: 'bg-primary-fixed text-on-primary-fixed-variant' },
  completion: { icon: CircleCheckBig, className: 'bg-tertiary-fixed text-on-tertiary-fixed-variant' },
  publish: { icon: CloudUpload, className: 'bg-info-container text-on-info-container' },
  submission: { icon: BookOpen, className: 'bg-surface-container-high text-secondary' },
  certificate: { icon: Award, className: 'bg-warning-container text-on-warning-container' },
  flag: { icon: TriangleAlert, className: 'bg-error-container text-on-error-container' },
  instructor: { icon: SquareUser, className: 'bg-secondary-container text-on-secondary-fixed' },
  payment: { icon: Receipt, className: 'bg-tertiary-fixed text-on-tertiary-fixed-variant' },
};

export function ActivityFeed({ events }: { events: ActivityEvent[] }) {
  return (
    <ol className="relative">
      {events.map((event, index) => {
        const meta = kindMeta[event.kind];
        const last = index === events.length - 1;
        return (
          <li key={event.id} className="relative flex gap-md pb-lg last:pb-0">
            {last ? null : (
              <span className="absolute left-[15px] top-8 h-full w-px bg-hairline" aria-hidden="true" />
            )}
            <span
              className={cn(
                'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                meta.className,
              )}
            >
              <meta.icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1 pt-1">
              <p className="text-body-sm leading-5 text-on-surface">
                <span className="font-medium">{event.actor}</span>{' '}
                <span className="text-secondary">{event.action}</span>{' '}
                <span className="font-medium">{event.target}</span>
              </p>
              <p className="mt-0.5 text-[12px] text-secondary">{relativeTime(event.at, NOW)}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
