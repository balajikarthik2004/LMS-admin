import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  CircleCheckBig,
  Download,
  GraduationCap,
  TriangleAlert,
  Users,
} from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import { progressTone } from '../components/ui/statusMaps';
import { Tabs } from '../components/ui/Tabs';
import { AreaChart } from '../components/charts/AreaChart';
import { ColumnChart } from '../components/charts/BarChart';
import { DonutChart } from '../components/charts/DonutChart';
import { Gauge } from '../components/charts/Gauge';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';
import { AlertsPanel } from '../components/dashboard/AlertsPanel';
import {
  activity,
  alerts,
  categoryMix,
  deadlines,
  engagementByDay,
  enrollmentSeries,
  kpis,
  NOW,
  quarterEnrollment,
  weeklyEnrollment,
} from '../data/analytics';
import { courses } from '../data/courses';
import { instructorName } from '../data/instructors';
import { formatDate, formatNumber, relativeTime } from '../lib/utils';

const kpiIcons = [Users, BookOpen, CircleCheckBig, GraduationCap];

const rangeTabs = [
  { id: 'month' as const, label: '30 days' },
  { id: 'quarter' as const, label: 'Quarter' },
  { id: 'year' as const, label: '12 months' },
];

export function Dashboard() {
  const [range, setRange] = useState<'month' | 'quarter' | 'year'>('year');

  const series =
    range === 'month' ? weeklyEnrollment : range === 'quarter' ? quarterEnrollment : enrollmentSeries;

  const topCourses = useMemo(
    () =>
      courses
        .filter((course) => course.status === 'published')
        .sort((a, b) => b.enrolled - a.enrolled)
        .slice(0, 5),
    [],
  );

  return (
    <div className="space-y-xxl">
      <PageHeader
        eyebrow={NOW.toLocaleDateString('en-US', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}
        title="Good morning, Balaji"
        description="Enrolments are up 4.2% month on month and completion has crossed 78%. Twelve courses are still waiting on editorial review."
        actions={
          <>
            <Button variant="outline">
              <Download className="h-4 w-4" />
              Export summary
            </Button>
            <Link
              to="/reports"
              className="inline-flex h-10 items-center gap-sm rounded-lg bg-primary-container px-lg text-body-sm font-medium text-white shadow-card transition-all hover:bg-primary-hover hover:shadow-card-hover"
            >
              <ChartNoAxesCombined className="h-4 w-4" />
              Open analytics
            </Link>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-lg stagger sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi, index) => {
          const Icon = kpiIcons[index];
          return (
            <StatCard
              key={kpi.id}
              label={kpi.label}
              value={kpi.value}
              delta={kpi.delta}
              caption={kpi.caption}
              spark={kpi.spark}
              accent={kpi.accent}
              icon={<Icon className="h-4 w-4" />}
            />
          );
        })}
      </section>

      <section className="grid grid-cols-1 items-start gap-xl lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Enrolment trends"
            description="New enrolments against course completions"
            action={<Tabs variant="pill" items={rangeTabs} value={range} onChange={setRange} />}
          />
          <CardBody>
            <AreaChart
              data={series}
              primaryLabel="Enrolments"
              secondaryLabel="Completions"
              height={400}
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Needs attention"
            icon={<TriangleAlert className="h-4 w-4" />}
            action={
              <Badge tone="danger" dot pulse>
                {alerts.filter((a) => a.severity !== 'info').length} open
              </Badge>
            }
          />
          <CardBody className="space-y-lg">
            <AlertsPanel alerts={alerts.slice(0, 4)} />
            <Button variant="outline" className="w-full justify-center">
              View all alerts
              <ArrowRight className="h-4 w-4" />
            </Button>
          </CardBody>
        </Card>
      </section>

      <section className="grid grid-cols-1 items-start gap-xl lg:grid-cols-3">
        <Card>
          <CardHeader title="Enrolment mix" description="Active learners by category" />
          <CardBody>
            <DonutChart data={categoryMix} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Completion goal" description="Platform-wide, against the Q4 target" />
          <CardBody className="flex flex-col items-center justify-center gap-lg">
            <Gauge value={78.5} target={80} label="Completed" caption="Target 80% marked in green" />
            <dl className="grid w-full grid-cols-2 gap-md border-t border-hairline pt-lg text-center">
              <div>
                <dt className="font-label-caps text-label-caps uppercase text-secondary">
                  Certificates
                </dt>
                <dd className="tnum mt-xs font-headline-sm text-headline-sm font-semibold text-on-surface">
                  8,641
                </dd>
              </div>
              <div>
                <dt className="font-label-caps text-label-caps uppercase text-secondary">
                  Avg. time to finish
                </dt>
                <dd className="tnum mt-xs font-headline-sm text-headline-sm font-semibold text-on-surface">
                  21 days
                </dd>
              </div>
            </dl>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Weekly engagement" description="Learning sessions started per day" />
          <CardBody>
            <ColumnChart data={engagementByDay} height={196} />
            <p className="mt-lg border-t border-hairline pt-md text-[13px] text-secondary">
              Weekday sessions hold steady above 3,100. Weekend activity is a third of that, which
              is where scheduled nudges have the most headroom.
            </p>
          </CardBody>
        </Card>
      </section>

      <section className="grid grid-cols-1 items-start gap-xl lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Top performing courses"
            description="Ranked by active enrolments this month"
            action={
              <Link
                to="/courses"
                className="inline-flex items-center gap-xs text-[13px] font-medium text-primary hover:underline"
              >
                All courses
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <ul className="divide-y divide-hairline">
            {topCourses.map((course, index) => (
              <li
                key={course.id}
                className="flex items-center gap-lg px-xl py-lg transition-colors hover:bg-surface-container-low"
              >
                <span className="tnum flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-container-high text-[13px] font-semibold text-secondary">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-sm">
                    <p className="truncate text-body-sm font-medium text-on-surface">
                      {course.title}
                    </p>
                    <span className="hidden shrink-0 font-code text-[11px] text-secondary sm:inline">
                      {course.code}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[12px] text-secondary">
                    {instructorName(course.instructorId)} · {course.category}
                  </p>
                  <div className="mt-sm flex items-center gap-md">
                    <Progress
                      value={course.completionRate}
                      tone={progressTone(course.completionRate)}
                      className="max-w-40"
                    />
                    <span className="tnum text-[12px] text-secondary">
                      {course.completionRate}% complete
                    </span>
                  </div>
                </div>
                <div className="hidden shrink-0 text-right sm:block">
                  <p className="tnum text-body-sm font-semibold text-on-surface">
                    {formatNumber(course.enrolled)}
                  </p>
                  <p className="text-[12px] text-secondary">learners</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader
            title="Recent activity"
            description="Live feed across the platform"
            action={<Badge tone="success" dot pulse>Live</Badge>}
          />
          <CardBody className="max-h-[520px] overflow-y-auto">
            <ActivityFeed events={activity} />
          </CardBody>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader
            title="Upcoming deadlines"
            description="Assessments and cut-offs in the next two weeks"
            icon={<CalendarDays className="h-4 w-4" />}
          />
          <div className="grid grid-cols-1 gap-px bg-hairline sm:grid-cols-2 xl:grid-cols-4">
            {deadlines.map((deadline) => {
              const rate = Math.round((deadline.submissions / deadline.expected) * 100);
              return (
                <div key={deadline.id} className="bg-surface-container-lowest p-xl">
                  <div className="flex items-start justify-between gap-md">
                    <p className="text-body-sm font-medium text-on-surface">{deadline.title}</p>
                    <Badge tone={rate < 70 ? 'warning' : 'success'}>
                      {relativeTime(deadline.due, NOW)}
                    </Badge>
                  </div>
                  <p className="mt-xs truncate text-[13px] text-secondary">{deadline.course}</p>
                  <div className="mt-lg space-y-sm">
                    <div className="flex items-baseline justify-between">
                      <span className="tnum text-body-sm font-semibold text-on-surface">
                        {formatNumber(deadline.submissions)}
                        <span className="font-normal text-secondary">
                          {' '}
                          / {formatNumber(deadline.expected)}
                        </span>
                      </span>
                      <span className="tnum text-[12px] text-secondary">{rate}%</span>
                    </div>
                    <Progress value={rate} tone={progressTone(rate)} />
                  </div>
                  <div className="mt-lg flex items-center justify-between border-t border-hairline pt-md text-[12px] text-secondary">
                    <span className="inline-flex items-center gap-xs">
                      <Award className="h-3.5 w-3.5" />
                      {deadline.owner.split(' ').slice(-1)[0]}
                    </span>
                    <span>{formatDate(deadline.due)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </section>
    </div>
  );
}
