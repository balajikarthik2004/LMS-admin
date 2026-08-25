import { useMemo, useState } from 'react';
import { Download, Mail, SlidersHorizontal, UserPlus, Users, X } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Progress } from '../components/ui/Progress';
import { SearchInput, Select } from '../components/ui/Field';
import { Tabs } from '../components/ui/Tabs';
import { EmptyState } from '../components/ui/EmptyState';
import { Pagination } from '../components/ui/Pagination';
import { SortableTh, Table, Td, Th, Tr } from '../components/ui/Table';
import { enrollmentStatusMeta, progressTone } from '../components/ui/statusMaps';
import { StudentDrawer } from '../components/people/StudentDrawer';
import { cohorts, students } from '../data/students';
import { NOW } from '../data/analytics';
import type { EnrollmentStatus, Student } from '../data/types';
import { usePagination, useSort } from '../lib/hooks';
import { cn, formatNumber, relativeTime } from '../lib/utils';

type StatusFilter = EnrollmentStatus | 'all';
type SortKey = 'name' | 'progress' | 'avgScore' | 'hoursLearned' | 'lastActive' | 'coursesEnrolled';

const PAGE_SIZE = 10;

const departments = Array.from(new Set(students.map((s) => s.department))).sort();

export function Students() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [cohort, setCohort] = useState('all');
  const [department, setDepartment] = useState('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [detail, setDetail] = useState<Student | null>(null);
  const { sort, toggle } = useSort<SortKey>({ key: 'progress', direction: 'desc' });

  const statusTabs = useMemo(() => {
    const count = (s: EnrollmentStatus) => students.filter((x) => x.status === s).length;
    return [
      { id: 'all' as StatusFilter, label: 'All learners', count: students.length },
      { id: 'active' as StatusFilter, label: 'Active', count: count('active') },
      { id: 'at-risk' as StatusFilter, label: 'At risk', count: count('at-risk') },
      { id: 'completed' as StatusFilter, label: 'Completed', count: count('completed') },
      { id: 'inactive' as StatusFilter, label: 'Inactive', count: count('inactive') },
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = students.filter((student) => {
      if (status !== 'all' && student.status !== status) return false;
      if (cohort !== 'all' && student.cohort !== cohort) return false;
      if (department !== 'all' && student.department !== department) return false;
      if (!q) return true;
      return (
        student.name.toLowerCase().includes(q) ||
        student.email.toLowerCase().includes(q) ||
        student.country.toLowerCase().includes(q)
      );
    });

    const direction = sort.direction === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const left = a[sort.key];
      const right = b[sort.key];
      if (typeof left === 'string' && typeof right === 'string') {
        return left.localeCompare(right) * direction;
      }
      return ((left as number) - (right as number)) * direction;
    });
  }, [query, status, cohort, department, sort]);

  const { page, pageCount, slice, setPage, total } = usePagination(filtered, PAGE_SIZE);

  const summary = useMemo(() => {
    const active = students.filter((s) => s.status === 'active').length;
    const atRisk = students.filter((s) => s.status === 'at-risk').length;
    const avgProgress =
      students.reduce((sum, s) => sum + s.progress, 0) / Math.max(students.length, 1);
    const hours = students.reduce((sum, s) => sum + s.hoursLearned, 0);
    return { active, atRisk, avgProgress, hours };
  }, []);

  const allOnPageSelected = slice.length > 0 && slice.every((s) => selectedIds.includes(s.id));

  function toggleAll() {
    setSelectedIds((current) =>
      allOnPageSelected
        ? current.filter((id) => !slice.some((s) => s.id === id))
        : Array.from(new Set([...current, ...slice.map((s) => s.id)])),
    );
  }

  function toggleOne(id: string) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );
  }

  const resetFilters = () => {
    setQuery('');
    setStatus('all');
    setCohort('all');
    setDepartment('all');
  };

  return (
    <div className="space-y-xl">
      <PageHeader
        eyebrow="People"
        title="Learners directory"
        description="Every learner on the platform, with the progress, scores and inactivity signals you need to spot who is drifting before a cohort closes."
        actions={
          <>
            <Button variant="outline">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
            <Button>
              <UserPlus className="h-4 w-4" />
              Invite learners
            </Button>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-lg sm:grid-cols-2 xl:grid-cols-4">
        <Tile label="Total learners" value={formatNumber(students.length)} hint="in this workspace" />
        <Tile label="Active" value={String(summary.active)} hint="opened a lesson this week" tone="success" />
        <Tile label="At risk" value={String(summary.atRisk)} hint="no activity in 21 days" tone="danger" />
        <Tile
          label="Average progress"
          value={`${summary.avgProgress.toFixed(0)}%`}
          hint={`${formatNumber(summary.hours)} learning hours logged`}
        />
      </section>

      <Card>
        <div className="border-b border-hairline px-xl pt-lg">
          <Tabs items={statusTabs} value={status} onChange={setStatus} />
        </div>

        <div className="flex flex-col gap-md border-b border-hairline bg-surface-container-low px-xl py-lg lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-col gap-md sm:flex-row sm:items-center">
            <SearchInput
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search learners…"
              wrapperClassName="w-full sm:min-w-56 sm:flex-1 sm:max-w-[20rem]"
            />
            <Select
              aria-label="Filter by cohort"
              value={cohort}
              onChange={(event) => setCohort(event.target.value)}
              className="w-full sm:w-44"
            >
              <option value="all">All cohorts</option>
              {cohorts.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
            <Select
              aria-label="Filter by department"
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className="w-full sm:w-44"
            >
              <option value="all">All departments</option>
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
          </div>
          <Button variant="ghost" size="sm" onClick={resetFilters}>
            <SlidersHorizontal className="h-4 w-4" />
            Reset filters
          </Button>
        </div>

        {selectedIds.length > 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-md border-b border-hairline bg-primary-fixed px-xl py-md">
            <p className="tnum text-body-sm font-medium text-on-primary-fixed">
              {selectedIds.length} learner{selectedIds.length === 1 ? '' : 's'} selected
            </p>
            <div className="flex items-center gap-sm">
              <Button size="sm" variant="outline">
                <Mail className="h-4 w-4" />
                Email selected
              </Button>
              <Button size="sm" variant="outline">
                Assign course
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setSelectedIds([])}>
                <X className="h-4 w-4" />
                Clear
              </Button>
            </div>
          </div>
        ) : null}

        {total === 0 ? (
          <EmptyState
            icon={<Users className="h-6 w-6" />}
            title="No learners match those filters"
            description="Adjust the cohort or status filters, or clear the search to see the full directory."
            action={
              <Button variant="outline" onClick={resetFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <Table minWidth="min-w-[1040px]">
            <thead>
              <tr>
                <Th className="w-10">
                  <input
                    type="checkbox"
                    checked={allOnPageSelected}
                    onChange={toggleAll}
                    aria-label="Select all learners on this page"
                    className="h-4 w-4 cursor-pointer rounded border-secondary-fixed-dim"
                  />
                </Th>
                <SortableTh sortKey="name" sort={sort} onSort={toggle}>
                  Learner
                </SortableTh>
                <Th>Cohort</Th>
                <Th>Status</Th>
                <SortableTh sortKey="progress" sort={sort} onSort={toggle}>
                  Progress
                </SortableTh>
                <SortableTh sortKey="avgScore" sort={sort} onSort={toggle} align="right">
                  Avg. score
                </SortableTh>
                <SortableTh sortKey="coursesEnrolled" sort={sort} onSort={toggle} align="right">
                  Courses
                </SortableTh>
                <SortableTh sortKey="lastActive" sort={sort} onSort={toggle} align="right">
                  Last active
                </SortableTh>
              </tr>
            </thead>
            <tbody>
              {slice.map((student) => {
                const meta = enrollmentStatusMeta[student.status];
                const checked = selectedIds.includes(student.id);
                return (
                  <Tr
                    key={student.id}
                    onClick={() => setDetail(student)}
                    className={cn(checked && 'bg-primary-fixed/40')}
                  >
                    <Td>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleOne(student.id)}
                        onClick={(event) => event.stopPropagation()}
                        aria-label={`Select ${student.name}`}
                        className="h-4 w-4 cursor-pointer rounded border-secondary-fixed-dim"
                      />
                    </Td>
                    <Td>
                      <div className="flex items-center gap-md">
                        <Avatar name={student.name} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-on-surface">{student.name}</p>
                          <p className="truncate text-[12px] text-secondary">{student.email}</p>
                        </div>
                      </div>
                    </Td>
                    <Td>
                      <div className="min-w-0">
                        <p className="truncate text-[13px] text-on-surface">{student.cohort}</p>
                        <p className="truncate text-[12px] text-secondary">{student.department}</p>
                      </div>
                    </Td>
                    <Td>
                      <Badge tone={meta.tone} dot>
                        {meta.label}
                      </Badge>
                    </Td>
                    <Td>
                      <div className="flex items-center gap-sm">
                        <Progress
                          value={student.progress}
                          tone={progressTone(student.progress)}
                          className="w-24"
                        />
                        <span className="tnum text-[13px] text-secondary">{student.progress}%</span>
                      </div>
                    </Td>
                    <Td align="right" className="tnum font-medium">
                      {student.avgScore > 0 ? student.avgScore.toFixed(1) : '—'}
                    </Td>
                    <Td align="right" className="tnum text-secondary">
                      {student.coursesCompleted}/{student.coursesEnrolled}
                    </Td>
                    <Td align="right" className="whitespace-nowrap text-[13px] text-secondary">
                      {relativeTime(student.lastActive, NOW)}
                    </Td>
                  </Tr>
                );
              })}
            </tbody>
          </Table>
        )}

        {total > 0 ? (
          <CardFooter>
            <Pagination
              page={page}
              pageCount={pageCount}
              total={total}
              pageSize={PAGE_SIZE}
              onPageChange={setPage}
              noun="learners"
            />
          </CardFooter>
        ) : null}
      </Card>

      <StudentDrawer student={detail} onClose={() => setDetail(null)} />
    </div>
  );
}

function Tile({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: string;
  hint: string;
  tone?: 'success' | 'danger';
}) {
  return (
    <div className="rounded-xl border border-hairline bg-surface-container-lowest px-xl py-lg shadow-card">
      <p className="font-label-caps text-label-caps uppercase text-secondary">{label}</p>
      <p
        className={cn(
          'tnum mt-sm font-headline-lg text-headline-lg font-semibold',
          tone === 'success' && 'text-tertiary',
          tone === 'danger' && 'text-error',
          !tone && 'text-on-surface',
        )}
      >
        {value}
      </p>
      <p className="mt-xs text-[12px] text-secondary">{hint}</p>
    </div>
  );
}
