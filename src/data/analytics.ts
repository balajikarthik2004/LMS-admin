import type { ActivityEvent, AlertItem, Deadline, NotificationItem, SeriesPoint } from './types';

/** Fixed reference point so relative timestamps render deterministically. */
export const NOW = new Date('2026-08-25T09:30:00');

export interface KpiDefinition {
  id: string;
  label: string;
  value: string;
  raw: number;
  delta: number;
  caption: string;
  spark: number[];
  accent: 'primary' | 'tertiary' | 'info' | 'warning';
}

export const kpis: KpiDefinition[] = [
  {
    id: 'learners',
    label: 'Active learners',
    value: '12,482',
    raw: 12482,
    delta: 4.2,
    caption: '1,038 new this month',
    spark: [9840, 10120, 10460, 10310, 10890, 11240, 11180, 11620, 11940, 12070, 12310, 12482],
    accent: 'primary',
  },
  {
    id: 'courses',
    label: 'Courses live',
    value: '348',
    raw: 348,
    delta: 0,
    caption: '12 awaiting review',
    spark: [318, 322, 327, 331, 336, 338, 341, 344, 346, 347, 348, 348],
    accent: 'info',
  },
  {
    id: 'completion',
    label: 'Completion rate',
    value: '78.5%',
    raw: 78.5,
    delta: 1.2,
    caption: 'Target 80% by Q4',
    spark: [71.4, 72.1, 73.6, 73.2, 74.8, 75.1, 76.0, 76.4, 77.2, 77.6, 77.9, 78.5],
    accent: 'tertiary',
  },
  {
    id: 'score',
    label: 'Avg. assessment score',
    value: '84.2',
    raw: 84.2,
    delta: -0.5,
    caption: 'Down from 84.6 last month',
    spark: [83.1, 83.6, 84.0, 84.4, 84.9, 85.1, 84.8, 85.0, 84.7, 84.6, 84.4, 84.2],
    accent: 'warning',
  },
];

export const enrollmentSeries: SeriesPoint[] = [
  { label: 'Sep', value: 640, secondary: 412 },
  { label: 'Oct', value: 712, secondary: 468 },
  { label: 'Nov', value: 688, secondary: 501 },
  { label: 'Dec', value: 540, secondary: 386 },
  { label: 'Jan', value: 902, secondary: 604 },
  { label: 'Feb', value: 964, secondary: 651 },
  { label: 'Mar', value: 1088, secondary: 742 },
  { label: 'Apr', value: 1024, secondary: 778 },
  { label: 'May', value: 1196, secondary: 836 },
  { label: 'Jun', value: 1142, secondary: 869 },
  { label: 'Jul', value: 1284, secondary: 941 },
  { label: 'Aug', value: 1418, secondary: 1062 },
];

export const weeklyEnrollment: SeriesPoint[] = [
  { label: 'Wk 1', value: 286, secondary: 198 },
  { label: 'Wk 2', value: 341, secondary: 244 },
  { label: 'Wk 3', value: 398, secondary: 287 },
  { label: 'Wk 4', value: 393, secondary: 333 },
];

export const quarterEnrollment: SeriesPoint[] = [
  { label: 'Jun', value: 1142, secondary: 869 },
  { label: 'Jul', value: 1284, secondary: 941 },
  { label: 'Aug', value: 1418, secondary: 1062 },
];

export const categoryMix: SeriesPoint[] = [
  { label: 'Data & AI', value: 4270 },
  { label: 'Engineering', value: 3216 },
  { label: 'Cloud & DevOps', value: 2154 },
  { label: 'Security', value: 1460 },
  { label: 'Design', value: 1062 },
  { label: 'Product', value: 820 },
];

export const completionByCategory: SeriesPoint[] = [
  { label: 'Engineering', value: 89 },
  { label: 'Data & AI', value: 84 },
  { label: 'Design', value: 85 },
  { label: 'Cloud & DevOps', value: 81 },
  { label: 'Product', value: 83 },
  { label: 'Security', value: 77 },
  { label: 'Compliance', value: 64 },
  { label: 'Leadership', value: 58 },
];

export const learnerFunnel: SeriesPoint[] = [
  { label: 'Invited', value: 18420 },
  { label: 'Activated', value: 14760 },
  { label: 'Started a course', value: 12482 },
  { label: 'Reached 50%', value: 10394 },
  { label: 'Completed', value: 9798 },
  { label: 'Certified', value: 8641 },
];

export const engagementByDay: SeriesPoint[] = [
  { label: 'Mon', value: 3120 },
  { label: 'Tue', value: 3486 },
  { label: 'Wed', value: 3392 },
  { label: 'Thu', value: 3204 },
  { label: 'Fri', value: 2740 },
  { label: 'Sat', value: 1180 },
  { label: 'Sun', value: 964 },
];

/** 7 rows (Mon..Sun) x 12 columns (2-hour buckets) of session intensity, 0-100. */
export const activityHeatmap: number[][] = [
  [6, 4, 3, 12, 34, 58, 71, 66, 52, 44, 28, 14],
  [7, 5, 4, 16, 41, 64, 78, 74, 58, 47, 31, 16],
  [8, 5, 4, 15, 39, 62, 80, 76, 61, 49, 33, 18],
  [7, 4, 3, 14, 37, 59, 74, 70, 56, 45, 30, 15],
  [6, 4, 3, 11, 31, 51, 63, 58, 43, 34, 22, 12],
  [4, 3, 2, 6, 14, 22, 29, 33, 30, 26, 19, 10],
  [3, 2, 2, 5, 11, 18, 24, 27, 25, 22, 16, 9],
];

export const heatmapDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const heatmapHours = ['12a', '2a', '4a', '6a', '8a', '10a', '12p', '2p', '4p', '6p', '8p', '10p'];

export const activity: ActivityEvent[] = [
  {
    id: 'act-01',
    kind: 'publish',
    actor: 'Dr. Priya Raghavan',
    action: 'submitted for review',
    target: 'LLM Application Engineering',
    at: '2026-08-25T09:12:00',
  },
  {
    id: 'act-02',
    kind: 'certificate',
    actor: 'Fatima Al-Sayed',
    action: 'earned a certificate in',
    target: 'Applied Machine Learning with Python',
    at: '2026-08-25T08:47:00',
  },
  {
    id: 'act-03',
    kind: 'enrollment',
    actor: '42 learners',
    action: 'enrolled in',
    target: 'TypeScript Foundations for Teams',
    at: '2026-08-25T08:05:00',
  },
  {
    id: 'act-04',
    kind: 'flag',
    actor: 'Quality bot',
    action: 'flagged low completion in',
    target: 'Leadership Essentials for New Managers',
    at: '2026-08-25T07:30:00',
  },
  {
    id: 'act-05',
    kind: 'submission',
    actor: 'Hiroshi Tanaka',
    action: 'submitted the capstone for',
    target: 'Kubernetes for Platform Engineers',
    at: '2026-08-25T06:58:00',
  },
  {
    id: 'act-06',
    kind: 'instructor',
    actor: 'Sofia Marchetti',
    action: 'published module 8 of',
    target: 'Outcome-Driven Product Discovery',
    at: '2026-08-25T05:41:00',
  },
  {
    id: 'act-07',
    kind: 'payment',
    actor: 'Northwind Group',
    action: 'renewed 240 seats on',
    target: 'the Enterprise plan',
    at: '2026-08-24T22:16:00',
  },
  {
    id: 'act-08',
    kind: 'completion',
    actor: 'Tariq Mansour',
    action: 'completed',
    target: 'Experimentation and A/B Testing',
    at: '2026-08-24T20:33:00',
  },
  {
    id: 'act-09',
    kind: 'enrollment',
    actor: '18 learners',
    action: 'joined the cohort for',
    target: 'Accessibility Certification Path',
    at: '2026-08-24T18:02:00',
  },
  {
    id: 'act-10',
    kind: 'instructor',
    actor: 'Marcus Ellery',
    action: 'answered 14 questions in',
    target: 'Infrastructure as Code with Terraform',
    at: '2026-08-24T16:20:00',
  },
];

export const alerts: AlertItem[] = [
  {
    id: 'alr-01',
    severity: 'critical',
    title: 'Overdue course reviews',
    detail: '12 courses have been awaiting editorial sign-off for more than five days.',
    meta: '12 courses',
    href: '/courses',
  },
  {
    id: 'alr-02',
    severity: 'warning',
    title: 'Low-completion cohort',
    detail: 'Leadership Essentials is at 58% completion, 22 points below the platform average.',
    meta: 'LDR-101',
    href: '/courses',
  },
  {
    id: 'alr-03',
    severity: 'warning',
    title: 'Learners at risk of dropping off',
    detail: '284 learners have not opened a lesson in 21 days across four cohorts.',
    meta: '284 learners',
    href: '/students',
  },
  {
    id: 'alr-04',
    severity: 'info',
    title: 'Inactive instructors',
    detail: 'Three instructors have not signed in this month, including two with live cohorts.',
    meta: '3 instructors',
    href: '/instructors',
  },
  {
    id: 'alr-05',
    severity: 'info',
    title: 'Certificate template expiring',
    detail: 'The compliance certificate template references a policy version retiring in September.',
    meta: 'CMP-110',
    href: '/settings',
  },
];

export const deadlines: Deadline[] = [
  {
    id: 'dl-01',
    title: 'Capstone submission',
    course: 'Applied Machine Learning with Python',
    due: '2026-08-27',
    owner: 'Dr. Priya Raghavan',
    submissions: 412,
    expected: 520,
  },
  {
    id: 'dl-02',
    title: 'Module 6 assessment',
    course: 'Kubernetes for Platform Engineers',
    due: '2026-08-29',
    owner: 'Marcus Ellery',
    submissions: 288,
    expected: 340,
  },
  {
    id: 'dl-03',
    title: 'Peer review round 2',
    course: 'Design Systems at Scale',
    due: '2026-09-01',
    owner: 'Aisha Bello',
    submissions: 146,
    expected: 210,
  },
  {
    id: 'dl-04',
    title: 'Mandatory refresh cut-off',
    course: 'Annual Compliance and Data Protection',
    due: '2026-09-05',
    owner: 'Owen Mackay',
    submissions: 2044,
    expected: 3204,
  },
];

export const notifications: NotificationItem[] = [
  {
    id: 'ntf-01',
    title: 'LLM Application Engineering is ready for review',
    detail: 'Dr. Priya Raghavan submitted 11 modules for editorial sign-off.',
    at: '2026-08-25T09:12:00',
    unread: true,
    kind: 'content',
  },
  {
    id: 'ntf-02',
    title: '284 learners flagged as at risk',
    detail: 'The weekly retention sweep finished. Four cohorts need outreach.',
    at: '2026-08-25T07:00:00',
    unread: true,
    kind: 'learner',
  },
  {
    id: 'ntf-03',
    title: 'Northwind Group renewed 240 seats',
    detail: 'Enterprise plan renewed through August 2027.',
    at: '2026-08-24T22:16:00',
    unread: true,
    kind: 'billing',
  },
  {
    id: 'ntf-04',
    title: 'SSO certificate rotates in 14 days',
    detail: 'Rotate the SAML signing certificate before 8 September to avoid sign-in failures.',
    at: '2026-08-24T11:05:00',
    unread: false,
    kind: 'system',
  },
  {
    id: 'ntf-05',
    title: 'Monthly analytics export completed',
    detail: 'July engagement export is available for download for the next 30 days.',
    at: '2026-08-23T06:40:00',
    unread: false,
    kind: 'system',
  },
];
