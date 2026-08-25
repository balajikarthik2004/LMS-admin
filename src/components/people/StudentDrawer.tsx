import { Award, BookOpen, Clock, Flame, Mail, MapPin, Send, Target } from 'lucide-react';
import type { Student } from '../../data/types';
import { courses } from '../../data/courses';
import { NOW } from '../../data/analytics';
import { Drawer } from '../ui/Overlay';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { Progress } from '../ui/Progress';
import { enrollmentStatusMeta, progressTone } from '../ui/statusMaps';
import { formatDate, hashIndex, relativeTime } from '../../lib/utils';

interface StudentDrawerProps {
  student: Student | null;
  onClose: () => void;
}

export function StudentDrawer({ student, onClose }: StudentDrawerProps) {
  if (!student) return null;

  const status = enrollmentStatusMeta[student.status];
  // Deterministic slice of the catalogue so the panel shows a stable roster.
  const start = hashIndex(student.id, Math.max(courses.length - student.coursesEnrolled, 1));
  const enrolled = courses.slice(start, start + student.coursesEnrolled);

  return (
    <Drawer
      open
      onClose={onClose}
      title={student.name}
      subtitle={
        <span className="flex flex-wrap items-center gap-sm">
          <Badge tone={status.tone} dot>
            {status.label}
          </Badge>
          <Badge tone="muted">{student.cohort}</Badge>
          <span className="text-[13px]">{student.department}</span>
        </span>
      }
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          <Button variant="outline">
            <Mail className="h-4 w-4" />
            Email learner
          </Button>
          <Button>
            <Send className="h-4 w-4" />
            Send nudge
          </Button>
        </>
      }
    >
      <div className="space-y-xxl">
        <section className="flex items-center gap-lg rounded-xl border border-hairline bg-surface-container-low p-lg">
          <Avatar name={student.name} size="xl" />
          <div className="min-w-0 space-y-xs">
            <p className="flex items-center gap-sm truncate text-body-sm text-secondary">
              <Mail className="h-4 w-4 shrink-0" />
              {student.email}
            </p>
            <p className="flex items-center gap-sm text-body-sm text-secondary">
              <MapPin className="h-4 w-4 shrink-0" />
              {student.country}
            </p>
            <p className="flex items-center gap-sm text-body-sm text-secondary">
              <Clock className="h-4 w-4 shrink-0" />
              Joined {formatDate(student.joinedAt)} · last active{' '}
              {relativeTime(student.lastActive, NOW)}
            </p>
          </div>
        </section>

        <section>
          <div className="mb-md flex items-baseline justify-between">
            <h4 className="font-label-caps text-label-caps uppercase text-secondary">
              Overall progress
            </h4>
            <span className="tnum text-body-sm font-semibold text-on-surface">
              {student.progress}%
            </span>
          </div>
          <Progress value={student.progress} tone={progressTone(student.progress)} size="md" />
        </section>

        <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-4">
          <Stat icon={<BookOpen className="h-4 w-4" />} label="Enrolled" value={student.coursesEnrolled} />
          <Stat icon={<Award className="h-4 w-4" />} label="Certificates" value={student.certificates} />
          <Stat icon={<Clock className="h-4 w-4" />} label="Hours" value={student.hoursLearned} />
          <Stat icon={<Flame className="h-4 w-4" />} label="Streak" value={`${student.streakDays}d`} />
        </section>

        <section>
          <h4 className="mb-md font-label-caps text-label-caps uppercase text-secondary">
            Assessment performance
          </h4>
          <div className="rounded-xl border border-hairline p-lg">
            <div className="flex items-baseline justify-between">
              <span className="text-body-sm text-secondary">Average score</span>
              <span className="tnum font-headline-sm text-headline-sm font-semibold text-on-surface">
                {student.avgScore > 0 ? student.avgScore.toFixed(1) : '—'}
              </span>
            </div>
            <Progress
              className="mt-md"
              value={student.avgScore}
              tone={progressTone(student.avgScore)}
              size="md"
            />
            <p className="mt-md flex items-center gap-sm text-[13px] text-secondary">
              <Target className="h-4 w-4" />
              {student.avgScore >= 84
                ? 'Above the platform average of 84.2.'
                : student.avgScore > 0
                  ? 'Below the platform average of 84.2 — worth a check-in.'
                  : 'No assessments submitted yet.'}
            </p>
          </div>
        </section>

        <section>
          <h4 className="mb-md font-label-caps text-label-caps uppercase text-secondary">
            Enrolled courses
          </h4>
          <ul className="divide-y divide-hairline rounded-xl border border-hairline">
            {enrolled.map((course, index) => {
              const courseProgress = Math.max(
                8,
                Math.min(100, student.progress + ((index % 3) - 1) * 14),
              );
              return (
                <li key={course.id} className="flex items-center gap-md p-lg">
                  <span
                    className="h-8 w-1 shrink-0 rounded-full"
                    style={{ backgroundColor: course.accent }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-body-sm font-medium text-on-surface">
                      {course.title}
                    </p>
                    <div className="mt-sm flex items-center gap-md">
                      <Progress
                        value={courseProgress}
                        tone={progressTone(courseProgress)}
                        className="max-w-40"
                      />
                      <span className="tnum text-[12px] text-secondary">{courseProgress}%</span>
                    </div>
                  </div>
                  <span className="hidden shrink-0 font-code text-[11px] text-secondary sm:block">
                    {course.code}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </Drawer>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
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
