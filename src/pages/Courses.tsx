import { useMemo, useState } from 'react';
import {
  BookOpen,
  CloudUpload,
  Ellipsis,
  LayoutGrid,
  Plus,
  Rows3,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Rating } from '../components/ui/Rating';
import { Progress } from '../components/ui/Progress';
import { SearchInput, Select } from '../components/ui/Field';
import { Tabs } from '../components/ui/Tabs';
import { EmptyState } from '../components/ui/EmptyState';
import { Pagination } from '../components/ui/Pagination';
import { SortableTh, Table, Td, Th, Tr } from '../components/ui/Table';
import { Menu, MenuDivider, MenuItem } from '../components/ui/Menu';
import { courseStatusMeta, levelTone, progressTone } from '../components/ui/statusMaps';
import { CourseCard } from '../components/courses/CourseCard';
import { CourseDrawer } from '../components/courses/CourseDrawer';
import { CreateCourseModal } from '../components/CreateCourseModal';
import { courseCategories, courses } from '../data/courses';
import { instructorName } from '../data/instructors';
import type { Course, CourseStatus } from '../data/types';
import { usePagination, useSort } from '../lib/hooks';
import { formatDate, formatNumber } from '../lib/utils';

type StatusFilter = CourseStatus | 'all';
type SortKey = 'title' | 'enrolled' | 'completionRate' | 'rating' | 'updatedAt' | 'revenue';

const PAGE_SIZE = 9;

export function Courses() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [category, setCategory] = useState('all');
  const [level, setLevel] = useState('all');
  const [view, setView] = useState<'grid' | 'table'>('grid');
  const [selected, setSelected] = useState<Course | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const { sort, toggle } = useSort<SortKey>({ key: 'enrolled', direction: 'desc' });

  const statusTabs = useMemo(() => {
    const count = (s: CourseStatus) => courses.filter((c) => c.status === s).length;
    return [
      { id: 'all' as StatusFilter, label: 'All', count: courses.length },
      { id: 'published' as StatusFilter, label: 'Published', count: count('published') },
      { id: 'review' as StatusFilter, label: 'In review', count: count('review') },
      { id: 'draft' as StatusFilter, label: 'Drafts', count: count('draft') },
      { id: 'archived' as StatusFilter, label: 'Archived', count: count('archived') },
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = courses.filter((course) => {
      if (status !== 'all' && course.status !== status) return false;
      if (category !== 'all' && course.category !== category) return false;
      if (level !== 'all' && course.level !== level) return false;
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.code.toLowerCase().includes(q) ||
        course.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        instructorName(course.instructorId).toLowerCase().includes(q)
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
  }, [query, status, category, level, sort]);

  const { page, pageCount, slice, setPage, total } = usePagination(filtered, PAGE_SIZE);

  const summary = useMemo(() => {
    const published = courses.filter((c) => c.status === 'published');
    const learners = published.reduce((sum, c) => sum + c.enrolled, 0);
    const avgRating =
      published.reduce((sum, c) => sum + c.rating, 0) / Math.max(published.length, 1);
    const avgCompletion =
      published.reduce((sum, c) => sum + c.completionRate, 0) / Math.max(published.length, 1);
    return { published: published.length, learners, avgRating, avgCompletion };
  }, []);

  const resetFilters = () => {
    setQuery('');
    setStatus('all');
    setCategory('all');
    setLevel('all');
  };

  return (
    <div className="space-y-xl">
      <PageHeader
        eyebrow="Catalogue"
        title="Courses"
        description="Manage the curriculum, move drafts through editorial review and keep an eye on how each course performs once it is live."
        actions={
          <>
            <Button variant="outline">
              <CloudUpload className="h-4 w-4" />
              Import
            </Button>
            <Button onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              Create course
            </Button>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-lg sm:grid-cols-2 xl:grid-cols-4">
        <SummaryTile label="Live courses" value={String(summary.published)} hint="of 16 in the catalogue" />
        <SummaryTile
          label="Learners enrolled"
          value={formatNumber(summary.learners)}
          hint="across published courses"
        />
        <SummaryTile
          label="Average completion"
          value={`${summary.avgCompletion.toFixed(1)}%`}
          hint="platform target is 80%"
        />
        <SummaryTile
          label="Average rating"
          value={summary.avgRating.toFixed(2)}
          hint="from 5,478 learner reviews"
          icon={<Star className="h-4 w-4 fill-warning text-warning" />}
        />
      </section>

      <Card>
        <div className="border-b border-hairline px-xl pt-lg">
          <Tabs items={statusTabs} value={status} onChange={setStatus} />
        </div>

        <div className="flex flex-col gap-md border-b border-hairline bg-surface-container-low px-xl py-lg xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-1 flex-col gap-md sm:flex-row sm:items-center">
            <SearchInput
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search courses…"
              wrapperClassName="w-full sm:min-w-56 sm:flex-1 sm:max-w-[20rem]"
            />
            <div className="flex flex-col gap-md sm:flex-row sm:items-center">
              <Select
                aria-label="Filter by category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full sm:w-44"
              >
                <option value="all">All categories</option>
                {courseCategories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
              <Select
                aria-label="Filter by level"
                value={level}
                onChange={(event) => setLevel(event.target.value)}
                className="w-full sm:w-40"
              >
                <option value="all">All levels</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between gap-md">
            <span className="tnum text-[13px] text-secondary xl:hidden">{total} results</span>
            <div className="flex items-center gap-sm">
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                <SlidersHorizontal className="h-4 w-4" />
                Reset
              </Button>
              <div className="flex items-center rounded-lg border border-hairline bg-surface-container-lowest p-0.5">
                <ViewButton
                  active={view === 'grid'}
                  onClick={() => setView('grid')}
                  label="Grid view"
                >
                  <LayoutGrid className="h-4 w-4" />
                </ViewButton>
                <ViewButton
                  active={view === 'table'}
                  onClick={() => setView('table')}
                  label="Table view"
                >
                  <Rows3 className="h-4 w-4" />
                </ViewButton>
              </div>
            </div>
          </div>
        </div>

        {total === 0 ? (
          <EmptyState
            icon={<BookOpen className="h-6 w-6" />}
            title="No courses match those filters"
            description="Try a broader search, or clear the filters to see the whole catalogue again."
            action={
              <Button variant="outline" onClick={resetFilters}>
                Clear filters
              </Button>
            }
          />
        ) : view === 'grid' ? (
          <div className="grid grid-cols-1 gap-lg p-xl stagger sm:grid-cols-2 2xl:grid-cols-3">
            {slice.map((course) => (
              <CourseCard key={course.id} course={course} onOpen={setSelected} />
            ))}
          </div>
        ) : (
          <Table minWidth="min-w-[980px]">
            <thead>
              <tr>
                <SortableTh sortKey="title" sort={sort} onSort={toggle}>
                  Course
                </SortableTh>
                <Th>Instructor</Th>
                <Th>Status</Th>
                <SortableTh sortKey="enrolled" sort={sort} onSort={toggle} align="right">
                  Enrolled
                </SortableTh>
                <SortableTh sortKey="completionRate" sort={sort} onSort={toggle}>
                  Completion
                </SortableTh>
                <SortableTh sortKey="rating" sort={sort} onSort={toggle}>
                  Rating
                </SortableTh>
                <SortableTh sortKey="updatedAt" sort={sort} onSort={toggle} align="right">
                  Updated
                </SortableTh>
                <Th align="right" />
              </tr>
            </thead>
            <tbody>
              {slice.map((course) => (
                <Tr key={course.id} onClick={() => setSelected(course)}>
                  <Td>
                    <div className="flex items-center gap-md">
                      <span
                        className="h-9 w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: course.accent }}
                      />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-on-surface">{course.title}</p>
                        <p className="mt-0.5 flex items-center gap-sm text-[12px] text-secondary">
                          <span className="font-code">{course.code}</span>
                          <span>·</span>
                          <span>{course.category}</span>
                          <Badge tone={levelTone[course.level] ?? 'neutral'}>{course.level}</Badge>
                        </p>
                      </div>
                    </div>
                  </Td>
                  <Td>
                    <span className="flex items-center gap-sm">
                      <Avatar name={instructorName(course.instructorId)} size="xs" />
                      <span className="truncate text-[13px]">
                        {instructorName(course.instructorId)}
                      </span>
                    </span>
                  </Td>
                  <Td>
                    <Badge tone={courseStatusMeta[course.status].tone} dot>
                      {courseStatusMeta[course.status].label}
                    </Badge>
                  </Td>
                  <Td align="right" className="tnum font-medium">
                    {formatNumber(course.enrolled)}
                  </Td>
                  <Td>
                    <div className="flex items-center gap-sm">
                      <Progress
                        value={course.completionRate}
                        tone={progressTone(course.completionRate)}
                        className="w-20"
                      />
                      <span className="tnum text-[13px] text-secondary">
                        {course.completionRate}%
                      </span>
                    </div>
                  </Td>
                  <Td>
                    <Rating value={course.rating} />
                  </Td>
                  <Td align="right" className="tnum whitespace-nowrap text-[13px] text-secondary">
                    {formatDate(course.updatedAt)}
                  </Td>
                  <Td align="right">
                    <Menu
                      trigger={({ toggle: openMenu }) => (
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            openMenu();
                          }}
                          aria-label={`Actions for ${course.title}`}
                          className="rounded-lg p-1 text-secondary transition-colors hover:bg-surface-container-high hover:text-on-surface"
                        >
                          <Ellipsis className="h-4 w-4" />
                        </button>
                      )}
                    >
                      {(close) => (
                        <>
                          <MenuItem onClick={close}>Edit curriculum</MenuItem>
                          <MenuItem onClick={close}>Manage enrolments</MenuItem>
                          <MenuItem onClick={close}>Duplicate</MenuItem>
                          <MenuDivider />
                          <MenuItem tone="danger" onClick={close}>
                            Archive course
                          </MenuItem>
                        </>
                      )}
                    </Menu>
                  </Td>
                </Tr>
              ))}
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
              noun="courses"
            />
          </CardFooter>
        ) : null}
      </Card>

      <CourseDrawer course={selected} onClose={() => setSelected(null)} />
      <CreateCourseModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </div>
  );
}

function SummaryTile({
  label,
  value,
  hint,
  icon,
}: {
  label: string;
  value: string;
  hint: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-hairline bg-surface-container-lowest px-xl py-lg shadow-card">
      <p className="font-label-caps text-label-caps uppercase text-secondary">{label}</p>
      <p className="tnum mt-sm flex items-center gap-sm font-headline-lg text-headline-lg font-semibold text-on-surface">
        {value}
        {icon}
      </p>
      <p className="mt-xs text-[12px] text-secondary">{hint}</p>
    </div>
  );
}

function ViewButton({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={
        active
          ? 'rounded bg-surface-container-high p-1.5 text-on-surface'
          : 'rounded p-1.5 text-secondary transition-colors hover:text-on-surface'
      }
    >
      {children}
    </button>
  );
}
