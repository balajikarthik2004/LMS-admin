import {
  Award,
  CirclePlay,
  Clock,
  DollarSign,
  Layers,
  Pencil,
  Target,
  Users,
} from 'lucide-react';
import type { Course } from '../../data/types';
import { instructorById, instructorName } from '../../data/instructors';
import { Drawer } from '../ui/Overlay';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { Rating } from '../ui/Rating';
import { Progress } from '../ui/Progress';
import { courseStatusMeta, levelTone, progressTone } from '../ui/statusMaps';
import { formatCurrency, formatDate, formatNumber } from '../../lib/utils';

interface CourseDrawerProps {
  course: Course | null;
  onClose: () => void;
}

export function CourseDrawer({ course, onClose }: CourseDrawerProps) {
  if (!course) return null;

  const status = courseStatusMeta[course.status];
  const instructor = instructorById.get(course.instructorId);
  const fill = Math.round((course.enrolled / course.capacity) * 100);

  return (
    <Drawer
      open
      onClose={onClose}
      title={course.title}
      subtitle={
        <span className="flex flex-wrap items-center gap-sm">
          <span className="font-code text-[12px]">{course.code}</span>
          <Badge tone={status.tone}>{status.label}</Badge>
          <Badge tone={levelTone[course.level] ?? 'neutral'}>{course.level}</Badge>
          <Badge tone="muted">{course.category}</Badge>
        </span>
      }
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          <Button variant="outline">
            <Pencil className="h-4 w-4" />
            Edit curriculum
          </Button>
          <Button>
            <CirclePlay className="h-4 w-4" />
            Preview course
          </Button>
        </>
      }
    >
      <div className="space-y-xxl">
        <p className="text-body-lg leading-6 text-secondary">{course.summary}</p>

        <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-4">
          <Stat icon={<Layers className="h-4 w-4" />} label="Modules" value={String(course.modules)} />
          <Stat icon={<CirclePlay className="h-4 w-4" />} label="Lessons" value={String(course.lessons)} />
          <Stat icon={<Clock className="h-4 w-4" />} label="Hours" value={String(course.durationHours)} />
          <Stat
            icon={<Users className="h-4 w-4" />}
            label="Enrolled"
            value={formatNumber(course.enrolled)}
          />
        </section>

        <section>
          <h4 className="mb-md font-label-caps text-label-caps uppercase text-secondary">
            Performance
          </h4>
          <div className="space-y-lg rounded-xl border border-hairline p-lg">
            <Meter label="Completion rate" value={course.completionRate} suffix="%" />
            <Meter label="Seat utilisation" value={fill} suffix="%" />
            <Meter label="Average assessment score" value={course.avgScore} suffix=" pts" max={100} />
            <div className="flex items-center justify-between border-t border-hairline pt-lg">
              <span className="text-body-sm text-secondary">Learner rating</span>
              <Rating value={course.rating} reviews={course.reviews} size="md" />
            </div>
          </div>
        </section>

        <section>
          <h4 className="mb-md font-label-caps text-label-caps uppercase text-secondary">
            Lead instructor
          </h4>
          <div className="flex items-start gap-md rounded-xl border border-hairline p-lg">
            <Avatar name={instructorName(course.instructorId)} size="lg" />
            <div className="min-w-0">
              <p className="text-body-sm font-semibold text-on-surface">
                {instructorName(course.instructorId)}
              </p>
              <p className="text-[13px] text-secondary">{instructor?.title}</p>
              {instructor ? (
                <p className="mt-sm text-[13px] leading-5 text-secondary">{instructor.bio}</p>
              ) : null}
            </div>
          </div>
        </section>

        <section>
          <h4 className="mb-md font-label-caps text-label-caps uppercase text-secondary">
            Commercials and delivery
          </h4>
          <dl className="divide-y divide-hairline rounded-xl border border-hairline px-lg">
            <Row icon={<DollarSign className="h-4 w-4" />} label="List price">
              {course.price === 0 ? 'Included (mandatory)' : formatCurrency(course.price)}
            </Row>
            <Row icon={<Target className="h-4 w-4" />} label="Lifetime revenue">
              {formatCurrency(course.revenue)}
            </Row>
            <Row icon={<Award className="h-4 w-4" />} label="Certificate">
              {course.certificate ? 'Issued on completion' : 'Not issued'}
            </Row>
            <Row icon={<Clock className="h-4 w-4" />} label="Created">
              {formatDate(course.createdAt)}
            </Row>
            <Row icon={<Clock className="h-4 w-4" />} label="Last updated">
              {formatDate(course.updatedAt)}
            </Row>
          </dl>
        </section>

        <section>
          <h4 className="mb-md font-label-caps text-label-caps uppercase text-secondary">Tags</h4>
          <div className="flex flex-wrap gap-sm">
            {course.tags.map((tag) => (
              <Badge key={tag} tone="muted">
                {tag}
              </Badge>
            ))}
          </div>
        </section>
      </div>
    </Drawer>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-surface-container-lowest p-lg">
      <span className="flex items-center gap-xs text-[11px] uppercase tracking-wide text-secondary">
        {icon}
        {label}
      </span>
      <p className="tnum mt-sm font-headline-sm text-headline-sm font-semibold text-on-surface">
        {value}
      </p>
    </div>
  );
}

function Meter({
  label,
  value,
  suffix,
  max = 100,
}: {
  label: string;
  value: number;
  suffix: string;
  max?: number;
}) {
  return (
    <div className="space-y-sm">
      <div className="flex items-baseline justify-between">
        <span className="text-body-sm text-secondary">{label}</span>
        <span className="tnum text-body-sm font-semibold text-on-surface">
          {value}
          {suffix}
        </span>
      </div>
      <Progress value={(value / max) * 100} tone={progressTone((value / max) * 100)} size="md" />
    </div>
  );
}

function Row({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-md py-md">
      <dt className="flex items-center gap-sm text-body-sm text-secondary">
        {icon}
        {label}
      </dt>
      <dd className="tnum text-body-sm font-medium text-on-surface">{children}</dd>
    </div>
  );
}
