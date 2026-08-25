import { useState } from 'react';
import {
  CalendarDays,
  ChartNoAxesCombined,
  Download,
  FileText,
  Printer,
  Share2,
  Table as TableIcon,
} from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Select } from '../components/ui/Field';
import { Tabs } from '../components/ui/Tabs';
import { Table, Td, Th, Tr } from '../components/ui/Table';
import { StatCard } from '../components/ui/StatCard';
import { AreaChart } from '../components/charts/AreaChart';
import { BarList, ColumnChart, FunnelChart } from '../components/charts/BarChart';
import { DonutChart } from '../components/charts/DonutChart';
import { Heatmap } from '../components/charts/Heatmap';
import {
  activityHeatmap,
  categoryMix,
  completionByCategory,
  engagementByDay,
  enrollmentSeries,
  heatmapDays,
  heatmapHours,
  learnerFunnel,
  quarterEnrollment,
  weeklyEnrollment,
} from '../data/analytics';
import { courses } from '../data/courses';
import { instructorName } from '../data/instructors';
import { formatCurrency, formatDate, formatNumber } from '../lib/utils';

type ReportTab = 'engagement' | 'outcomes' | 'revenue';

const tabs = [
  { id: 'engagement' as ReportTab, label: 'Engagement' },
  { id: 'outcomes' as ReportTab, label: 'Learning outcomes' },
  { id: 'revenue' as ReportTab, label: 'Revenue' },
];

const savedReports = [
  {
    name: 'Monthly executive summary',
    schedule: 'Sent 1st of each month',
    recipients: 'Leadership group (9)',
    format: 'PDF',
    lastRun: '2026-08-01',
  },
  {
    name: 'Cohort completion breakdown',
    schedule: 'Every Monday, 07:00',
    recipients: 'Curriculum team (14)',
    format: 'CSV',
    lastRun: '2026-08-24',
  },
  {
    name: 'At-risk learner outreach list',
    schedule: 'Every Wednesday, 09:00',
    recipients: 'Success managers (6)',
    format: 'CSV',
    lastRun: '2026-08-19',
  },
  {
    name: 'Compliance training status',
    schedule: 'Quarterly',
    recipients: 'Compliance and HR (11)',
    format: 'XLSX',
    lastRun: '2026-07-01',
  },
];

export function Reports() {
  const [tab, setTab] = useState<ReportTab>('engagement');
  const [range, setRange] = useState('year');

  const series =
    range === 'month' ? weeklyEnrollment : range === 'quarter' ? quarterEnrollment : enrollmentSeries;

  const revenueCourses = [...courses]
    .filter((course) => course.revenue > 0)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 8);

  const totalRevenue = courses.reduce((sum, course) => sum + course.revenue, 0);

  return (
    <div className="space-y-xl">
      <PageHeader
        eyebrow="Insights"
        title="Analytics and reports"
        description="Engagement, learning outcomes and revenue in one place, with scheduled exports for the teams that need them on a cadence."
        actions={
          <>
            <Button variant="ghost">
              <Printer className="h-4 w-4" />
              Print
            </Button>
            <Button variant="outline">
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <Button>
              <Download className="h-4 w-4" />
              Export report
            </Button>
          </>
        }
      />

      <div className="flex flex-col gap-md rounded-xl border border-hairline bg-surface-container-lowest px-xl py-lg shadow-card sm:flex-row sm:items-center sm:justify-between">
        <Tabs variant="pill" items={tabs} value={tab} onChange={setTab} />
        <div className="flex items-center gap-md">
          <span className="hidden items-center gap-xs text-[13px] text-secondary sm:flex">
            <CalendarDays className="h-4 w-4" />
            Period
          </span>
          <Select
            aria-label="Reporting period"
            value={range}
            onChange={(event) => setRange(event.target.value)}
            className="w-44"
          >
            <option value="month">Last 30 days</option>
            <option value="quarter">This quarter</option>
            <option value="year">Last 12 months</option>
          </Select>
        </div>
      </div>

      {tab === 'engagement' ? (
        <div className="space-y-xl">
          <section className="grid grid-cols-1 gap-lg sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Sessions started"
              value="18,086"
              delta={6.4}
              caption="weekly average across all cohorts"
              accent="primary"
            />
            <StatCard
              label="Avg. session length"
              value="34 min"
              delta={2.1}
              caption="up from 33 minutes last period"
              accent="info"
            />
            <StatCard
              label="Weekly active rate"
              value="61.3%"
              delta={-1.8}
              caption="learners active in the last 7 days"
              accent="warning"
            />
            <StatCard
              label="Mobile sessions"
              value="42.7%"
              delta={5.2}
              caption="share of all learning sessions"
              accent="tertiary"
            />
          </section>

          <Card>
            <CardHeader
              title="Enrolments and completions"
              description="Two-series view over the selected period"
              icon={<ChartNoAxesCombined className="h-4 w-4" />}
            />
            <CardBody>
              <AreaChart
                data={series}
                primaryLabel="Enrolments"
                secondaryLabel="Completions"
                height={320}
              />
            </CardBody>
          </Card>

          <section className="grid grid-cols-1 gap-xl lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader
                title="When learners study"
                description="Session intensity by weekday and time of day"
              />
              <CardBody>
                <Heatmap
                  data={activityHeatmap}
                  rowLabels={heatmapDays}
                  colLabels={heatmapHours}
                />
                <p className="mt-lg border-t border-hairline pt-md text-[13px] leading-5 text-secondary">
                  Peak load sits between 12:00 and 16:00 midweek. Weekend evenings are the quietest
                  window and the safest slot for maintenance.
                </p>
              </CardBody>
            </Card>

            <Card>
              <CardHeader title="Sessions by day" description="Average per weekday" />
              <CardBody>
                <ColumnChart data={engagementByDay} height={240} />
              </CardBody>
            </Card>
          </section>
        </div>
      ) : null}

      {tab === 'outcomes' ? (
        <div className="space-y-xl">
          <section className="grid grid-cols-1 gap-xl lg:grid-cols-2">
            <Card>
              <CardHeader
                title="Learner funnel"
                description="From invitation through to a verified certificate"
              />
              <CardBody>
                <FunnelChart data={learnerFunnel} />
              </CardBody>
            </Card>

            <Card>
              <CardHeader
                title="Completion by category"
                description="Percentage of enrolled learners who finish"
              />
              <CardBody>
                <BarList data={completionByCategory} asPercent max={100} />
                <p className="mt-lg border-t border-hairline pt-md text-[13px] leading-5 text-secondary">
                  Leadership and Compliance sit well below the rest. Both are shorter courses with
                  lower intrinsic motivation, so completion nudges land differently there.
                </p>
              </CardBody>
            </Card>
          </section>

          <Card>
            <CardHeader
              title="Course scorecard"
              description="Every published course, ranked by completion rate"
            />
            <Table minWidth="min-w-[900px]">
              <thead>
                <tr>
                  <Th>Course</Th>
                  <Th>Instructor</Th>
                  <Th align="right">Enrolled</Th>
                  <Th align="right">Completion</Th>
                  <Th align="right">Avg. score</Th>
                  <Th align="right">Rating</Th>
                  <Th align="right">Health</Th>
                </tr>
              </thead>
              <tbody>
                {[...courses]
                  .filter((course) => course.status === 'published')
                  .sort((a, b) => b.completionRate - a.completionRate)
                  .map((course) => {
                    const health =
                      course.completionRate >= 82
                        ? { label: 'Strong', tone: 'success' as const }
                        : course.completionRate >= 70
                          ? { label: 'Steady', tone: 'info' as const }
                          : { label: 'Needs work', tone: 'danger' as const };
                    return (
                      <Tr key={course.id}>
                        <Td>
                          <p className="truncate font-medium text-on-surface">{course.title}</p>
                          <p className="font-code text-[11px] text-secondary">{course.code}</p>
                        </Td>
                        <Td className="text-[13px] text-secondary">
                          {instructorName(course.instructorId)}
                        </Td>
                        <Td align="right" className="tnum">
                          {formatNumber(course.enrolled)}
                        </Td>
                        <Td align="right" className="tnum font-medium">
                          {course.completionRate}%
                        </Td>
                        <Td align="right" className="tnum">
                          {course.avgScore.toFixed(1)}
                        </Td>
                        <Td align="right" className="tnum">
                          {course.rating.toFixed(1)}
                        </Td>
                        <Td align="right">
                          <Badge tone={health.tone}>{health.label}</Badge>
                        </Td>
                      </Tr>
                    );
                  })}
              </tbody>
            </Table>
          </Card>
        </div>
      ) : null}

      {tab === 'revenue' ? (
        <div className="space-y-xl">
          <section className="grid grid-cols-1 gap-lg sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Lifetime revenue"
              value={formatCurrency(totalRevenue)}
              delta={8.7}
              caption="across all paid courses"
              accent="tertiary"
            />
            <StatCard
              label="Revenue per learner"
              value="$412"
              delta={3.1}
              caption="blended across plans"
              accent="primary"
            />
            <StatCard
              label="Seat utilisation"
              value="83.2%"
              delta={4.4}
              caption="12,482 of 15,000 seats"
              accent="info"
            />
            <StatCard
              label="Renewal rate"
              value="94.1%"
              delta={0.6}
              caption="enterprise accounts, trailing year"
              accent="tertiary"
            />
          </section>

          <section className="grid grid-cols-1 gap-xl lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader title="Revenue by course" description="Top earners, lifetime" />
              <CardBody>
                <BarList
                  data={revenueCourses.map((course) => ({
                    label: course.title,
                    value: course.revenue,
                  }))}
                />
              </CardBody>
            </Card>

            <Card>
              <CardHeader title="Enrolment mix" description="Where the volume sits" />
              <CardBody>
                <DonutChart data={categoryMix} size={160} />
              </CardBody>
            </Card>
          </section>
        </div>
      ) : null}

      <Card>
        <CardHeader
          title="Scheduled reports"
          description="Exports that run automatically and land in inboxes"
          icon={<FileText className="h-4 w-4" />}
          action={
            <Button variant="outline" size="sm">
              <TableIcon className="h-4 w-4" />
              New schedule
            </Button>
          }
        />
        <Table minWidth="min-w-[760px]">
          <thead>
            <tr>
              <Th>Report</Th>
              <Th>Schedule</Th>
              <Th>Recipients</Th>
              <Th>Format</Th>
              <Th align="right">Last run</Th>
              <Th align="right" />
            </tr>
          </thead>
          <tbody>
            {savedReports.map((report) => (
              <Tr key={report.name}>
                <Td className="font-medium">{report.name}</Td>
                <Td className="text-[13px] text-secondary">{report.schedule}</Td>
                <Td className="text-[13px] text-secondary">{report.recipients}</Td>
                <Td>
                  <Badge tone="muted">{report.format}</Badge>
                </Td>
                <Td align="right" className="tnum whitespace-nowrap text-[13px] text-secondary">
                  {formatDate(report.lastRun)}
                </Td>
                <Td align="right">
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}
