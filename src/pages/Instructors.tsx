import { useMemo, useState } from 'react';
import {
  BookOpen,
  Clock,
  Ellipsis,
  Mail,
  MessageSquare,
  SquareUser,
  Star,
  UserPlus,
  Users,
} from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Rating } from '../components/ui/Rating';
import { Progress } from '../components/ui/Progress';
import { SearchInput, Select } from '../components/ui/Field';
import { Tabs } from '../components/ui/Tabs';
import { EmptyState } from '../components/ui/EmptyState';
import { Menu, MenuDivider, MenuItem } from '../components/ui/Menu';
import { instructorStatusMeta, progressTone } from '../components/ui/statusMaps';
import { BarList } from '../components/charts/BarChart';
import { instructors } from '../data/instructors';
import { courses } from '../data/courses';
import { NOW } from '../data/analytics';
import type { Instructor, InstructorStatus } from '../data/types';
import { formatNumber, relativeTime } from '../lib/utils';

type StatusFilter = InstructorStatus | 'all';

const departments = Array.from(new Set(instructors.map((i) => i.department))).sort();

export function Instructors() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [department, setDepartment] = useState('all');
  const [sortBy, setSortBy] = useState<'learners' | 'rating' | 'courses' | 'completionRate'>(
    'learners',
  );

  const statusTabs = useMemo(() => {
    const count = (s: InstructorStatus) => instructors.filter((i) => i.status === s).length;
    return [
      { id: 'all' as StatusFilter, label: 'All', count: instructors.length },
      { id: 'active' as StatusFilter, label: 'Active', count: count('active') },
      { id: 'on-leave' as StatusFilter, label: 'On leave', count: count('on-leave') },
      { id: 'inactive' as StatusFilter, label: 'Inactive', count: count('inactive') },
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return instructors
      .filter((instructor) => {
        if (status !== 'all' && instructor.status !== status) return false;
        if (department !== 'all' && instructor.department !== department) return false;
        if (!q) return true;
        return (
          instructor.name.toLowerCase().includes(q) ||
          instructor.email.toLowerCase().includes(q) ||
          instructor.specialties.some((s) => s.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => b[sortBy] - a[sortBy]);
  }, [query, status, department, sortBy]);

  const workload = useMemo(
    () =>
      instructors
        .map((instructor) => ({
          label: instructor.name.replace('Dr. ', ''),
          value: instructor.contentHours,
        }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 6),
    [],
  );

  const summary = useMemo(() => {
    const active = instructors.filter((i) => i.status === 'active');
    const avgRating = active.reduce((s, i) => s + i.rating, 0) / Math.max(active.length, 1);
    const avgResponse = active.reduce((s, i) => s + i.responseHours, 0) / Math.max(active.length, 1);
    const learners = instructors.reduce((s, i) => s + i.learners, 0);
    return { active: active.length, avgRating, avgResponse, learners };
  }, []);

  return (
    <div className="space-y-xl">
      <PageHeader
        eyebrow="Catalogue"
        title="Instructors"
        description="Teaching staff, their workload and how their cohorts are actually doing — response times and completion rates sit next to the ratings."
        actions={
          <>
            <Button variant="outline">
              <Mail className="h-4 w-4" />
              Message all
            </Button>
            <Button>
              <UserPlus className="h-4 w-4" />
              Add instructor
            </Button>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-lg sm:grid-cols-2 xl:grid-cols-4">
        <Tile label="Active instructors" value={String(summary.active)} hint={`${instructors.length} on the roster`} />
        <Tile label="Learners taught" value={formatNumber(summary.learners)} hint="across all cohorts" />
        <Tile
          label="Average rating"
          value={summary.avgRating.toFixed(2)}
          hint="active instructors only"
        />
        <Tile
          label="Median response"
          value={`${summary.avgResponse.toFixed(0)}h`}
          hint="to learner questions"
        />
      </section>

      <section className="grid grid-cols-1 gap-xl lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Content workload"
            description="Published content hours per instructor"
          />
          <CardBody>
            <BarList data={workload} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Coverage gaps" description="Categories with the thinnest staffing" />
          <CardBody>
            <ul className="space-y-md">
              {coverageGaps().map((gap) => (
                <li
                  key={gap.category}
                  className="flex items-center justify-between gap-md rounded-lg border border-hairline p-md"
                >
                  <div className="min-w-0">
                    <p className="truncate text-body-sm font-medium text-on-surface">
                      {gap.category}
                    </p>
                    <p className="tnum text-[12px] text-secondary">
                      {gap.courses} course{gap.courses === 1 ? '' : 's'} ·{' '}
                      {formatNumber(gap.learners)} learners
                    </p>
                  </div>
                  <Badge tone={gap.instructors === 1 ? 'danger' : 'warning'}>
                    {gap.instructors} instructor{gap.instructors === 1 ? '' : 's'}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      </section>

      <Card>
        <div className="border-b border-hairline px-xl pt-lg">
          <Tabs items={statusTabs} value={status} onChange={setStatus} />
        </div>

        <div className="flex flex-col gap-md border-b border-hairline bg-surface-container-low px-xl py-lg sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-col gap-md sm:flex-row sm:items-center">
            <SearchInput
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search instructors…"
              wrapperClassName="w-full sm:min-w-56 sm:flex-1 sm:max-w-[20rem]"
            />
            <Select
              aria-label="Filter by department"
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className="w-full sm:w-48"
            >
              <option value="all">All departments</option>
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
          </div>
          <Select
            aria-label="Sort instructors"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as typeof sortBy)}
            className="w-full sm:w-52"
          >
            <option value="learners">Sort by learners taught</option>
            <option value="rating">Sort by rating</option>
            <option value="courses">Sort by courses</option>
            <option value="completionRate">Sort by completion rate</option>
          </Select>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<SquareUser className="h-6 w-6" />}
            title="No instructors match those filters"
            description="Try a different department, or clear the search to see the whole teaching roster."
          />
        ) : (
          <div className="grid grid-cols-1 gap-lg p-xl stagger md:grid-cols-2 2xl:grid-cols-3">
            {filtered.map((instructor) => (
              <InstructorCard key={instructor.id} instructor={instructor} />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

function InstructorCard({ instructor }: { instructor: Instructor }) {
  const meta = instructorStatusMeta[instructor.status];
  const slow = instructor.responseHours > 24;

  return (
    <article className="group flex flex-col rounded-xl border border-hairline bg-surface-container-lowest p-xl shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-secondary-fixed-dim hover:shadow-card-hover">
      <div className="flex items-start gap-md">
        <Avatar name={instructor.name} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-sm">
            <div className="min-w-0">
              <h3 className="truncate text-body-lg font-semibold text-on-surface">
                {instructor.name}
              </h3>
              <p className="truncate text-[13px] text-secondary">{instructor.title}</p>
            </div>
            <Menu
              trigger={({ toggle }) => (
                <button
                  type="button"
                  onClick={toggle}
                  aria-label={`Actions for ${instructor.name}`}
                  className="-mr-1 rounded-lg p-1 text-secondary transition-colors hover:bg-surface-container-high hover:text-on-surface"
                >
                  <Ellipsis className="h-4 w-4" />
                </button>
              )}
            >
              {(close) => (
                <>
                  <MenuItem icon={<Mail className="h-4 w-4" />} onClick={close}>
                    Send message
                  </MenuItem>
                  <MenuItem icon={<BookOpen className="h-4 w-4" />} onClick={close}>
                    Assign course
                  </MenuItem>
                  <MenuItem onClick={close}>View public profile</MenuItem>
                  <MenuDivider />
                  <MenuItem tone="danger" onClick={close}>
                    Revoke access
                  </MenuItem>
                </>
              )}
            </Menu>
          </div>
          <div className="mt-sm flex flex-wrap items-center gap-xs">
            <Badge tone={meta.tone} dot>
              {meta.label}
            </Badge>
            <Badge tone="muted">{instructor.department}</Badge>
          </div>
        </div>
      </div>

      <p className="mt-lg line-clamp-2 text-[13px] leading-5 text-secondary">{instructor.bio}</p>

      <dl className="mt-lg grid grid-cols-3 gap-sm border-y border-hairline py-md">
        <Metric icon={<BookOpen className="h-3.5 w-3.5" />} label="Courses" value={instructor.courses} />
        <Metric
          icon={<Users className="h-3.5 w-3.5" />}
          label="Learners"
          value={formatNumber(instructor.learners)}
        />
        <Metric
          icon={<Clock className="h-3.5 w-3.5" />}
          label="Response"
          value={`${instructor.responseHours}h`}
          tone={slow ? 'danger' : undefined}
        />
      </dl>

      <div className="mt-lg space-y-sm">
        <div className="flex items-baseline justify-between text-[12px]">
          <span className="text-secondary">Cohort completion</span>
          <span className="tnum font-medium text-on-surface">{instructor.completionRate}%</span>
        </div>
        <Progress
          value={instructor.completionRate}
          tone={progressTone(instructor.completionRate)}
        />
      </div>

      <div className="mt-lg flex flex-wrap gap-xs">
        {instructor.specialties.map((specialty) => (
          <span
            key={specialty}
            className="rounded-full bg-surface-container-low px-sm py-0.5 text-[11px] text-secondary ring-1 ring-hairline"
          >
            {specialty}
          </span>
        ))}
      </div>

      <div className="mt-lg flex items-center justify-between border-t border-hairline pt-md">
        <Rating value={instructor.rating} />
        <span className="flex items-center gap-xs text-[12px] text-secondary">
          <MessageSquare className="h-3.5 w-3.5" />
          Active {relativeTime(instructor.lastActive, NOW)}
        </span>
      </div>
    </article>
  );
}

function Metric({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  tone?: 'danger';
}) {
  return (
    <div>
      <dt className="flex items-center gap-xs text-[11px] text-secondary">
        {icon}
        {label}
      </dt>
      <dd
        className={
          tone === 'danger'
            ? 'tnum mt-0.5 text-body-sm font-semibold text-error'
            : 'tnum mt-0.5 text-body-sm font-semibold text-on-surface'
        }
      >
        {value}
      </dd>
    </div>
  );
}

function Tile({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-xl border border-hairline bg-surface-container-lowest px-xl py-lg shadow-card">
      <p className="font-label-caps text-label-caps uppercase text-secondary">{label}</p>
      <p className="tnum mt-sm flex items-center gap-sm font-headline-lg text-headline-lg font-semibold text-on-surface">
        {value}
        {label === 'Average rating' ? <Star className="h-4 w-4 fill-warning text-warning" /> : null}
      </p>
      <p className="mt-xs text-[12px] text-secondary">{hint}</p>
    </div>
  );
}

/** Categories carrying the most learners on the fewest instructors. */
function coverageGaps() {
  const byCategory = new Map<
    string,
    { category: string; courses: number; learners: number; instructors: number }
  >();

  for (const course of courses) {
    if (course.status === 'archived') continue;
    const entry = byCategory.get(course.category) ?? {
      category: course.category,
      courses: 0,
      learners: 0,
      instructors: 0,
    };
    entry.courses += 1;
    entry.learners += course.enrolled;
    byCategory.set(course.category, entry);
  }

  for (const entry of byCategory.values()) {
    entry.instructors = instructors.filter((i) => i.department === entry.category).length || 1;
  }

  return Array.from(byCategory.values())
    .sort((a, b) => b.learners / b.instructors - a.learners / a.instructors)
    .slice(0, 4);
}
