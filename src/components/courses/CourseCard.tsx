import { Clock, Ellipsis, Layers, Users } from 'lucide-react';
import type { Course } from '../../data/types';
import { instructorName } from '../../data/instructors';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { Rating } from '../ui/Rating';
import { Progress } from '../ui/Progress';
import { Menu, MenuDivider, MenuItem } from '../ui/Menu';
import { courseStatusMeta, levelTone, progressTone } from '../ui/statusMaps';
import { formatDate, formatNumber } from '../../lib/utils';

interface CourseCardProps {
  course: Course;
  onOpen: (course: Course) => void;
}

export function CourseCard({ course, onOpen }: CourseCardProps) {
  const status = courseStatusMeta[course.status];
  const fill = Math.round((course.enrolled / course.capacity) * 100);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-hairline bg-surface-container-lowest shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-secondary-fixed-dim hover:shadow-card-hover">
      <span className="h-1 w-full" style={{ backgroundColor: course.accent }} />

      <div className="flex items-start justify-between gap-md px-xl pt-lg">
        <div className="flex flex-wrap items-center gap-xs">
          <span className="font-code text-[11px] text-secondary">{course.code}</span>
          <Badge tone={status.tone}>{status.label}</Badge>
          <Badge tone={levelTone[course.level] ?? 'neutral'}>{course.level}</Badge>
        </div>
        <Menu
          trigger={({ toggle }) => (
            <button
              type="button"
              onClick={toggle}
              aria-label={`Actions for ${course.title}`}
              className="-mr-1 rounded-lg p-1 text-secondary transition-colors hover:bg-surface-container-high hover:text-on-surface"
            >
              <Ellipsis className="h-4 w-4" />
            </button>
          )}
        >
          {(close) => (
            <>
              <MenuItem
                onClick={() => {
                  close();
                  onOpen(course);
                }}
              >
                View details
              </MenuItem>
              <MenuItem onClick={close}>Edit curriculum</MenuItem>
              <MenuItem onClick={close}>Duplicate</MenuItem>
              <MenuDivider />
              <MenuItem tone="danger" onClick={close}>
                Archive course
              </MenuItem>
            </>
          )}
        </Menu>
      </div>

      <button
        type="button"
        onClick={() => onOpen(course)}
        className="flex flex-1 flex-col px-xl pb-lg pt-md text-left"
      >
        <h3 className="font-headline-sm text-headline-sm font-semibold leading-6 text-on-surface transition-colors group-hover:text-primary">
          {course.title}
        </h3>
        <p className="mt-sm line-clamp-2 text-[13px] leading-5 text-secondary">{course.summary}</p>

        <div className="mt-lg flex items-center gap-sm">
          <Avatar name={instructorName(course.instructorId)} size="xs" />
          <span className="truncate text-[13px] text-secondary">
            {instructorName(course.instructorId)}
          </span>
        </div>

        <dl className="mt-lg grid grid-cols-3 gap-sm border-y border-hairline py-md">
          <Metric icon={<Layers className="h-3.5 w-3.5" />} label="Modules" value={course.modules} />
          <Metric icon={<Clock className="h-3.5 w-3.5" />} label="Hours" value={course.durationHours} />
          <Metric
            icon={<Users className="h-3.5 w-3.5" />}
            label="Enrolled"
            value={formatNumber(course.enrolled)}
          />
        </dl>

        <div className="mt-lg space-y-sm">
          <div className="flex items-baseline justify-between text-[12px]">
            <span className="text-secondary">Seats filled</span>
            <span className="tnum font-medium text-on-surface">{fill}%</span>
          </div>
          <Progress value={fill} tone={progressTone(fill)} />
        </div>
      </button>

      <div className="flex items-center justify-between gap-md border-t border-hairline bg-surface-container-low px-xl py-md">
        <Rating value={course.rating} reviews={course.reviews} />
        <span className="text-[12px] text-secondary">Updated {formatDate(course.updatedAt)}</span>
      </div>
    </article>
  );
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
  return (
    <div>
      <dt className="flex items-center gap-xs text-[11px] text-secondary">
        {icon}
        {label}
      </dt>
      <dd className="tnum mt-0.5 text-body-sm font-semibold text-on-surface">{value}</dd>
    </div>
  );
}
