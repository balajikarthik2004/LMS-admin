export type CourseStatus = 'published' | 'draft' | 'review' | 'archived';
export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type EnrollmentStatus = 'active' | 'at-risk' | 'completed' | 'inactive';
export type InstructorStatus = 'active' | 'on-leave' | 'inactive';
export type Trend = 'up' | 'down' | 'flat';

export interface Course {
  id: string;
  code: string;
  title: string;
  summary: string;
  category: string;
  level: CourseLevel;
  status: CourseStatus;
  instructorId: string;
  modules: number;
  lessons: number;
  durationHours: number;
  enrolled: number;
  capacity: number;
  completionRate: number;
  avgScore: number;
  rating: number;
  reviews: number;
  price: number;
  revenue: number;
  updatedAt: string;
  createdAt: string;
  certificate: boolean;
  tags: string[];
  accent: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  cohort: string;
  department: string;
  country: string;
  status: EnrollmentStatus;
  coursesEnrolled: number;
  coursesCompleted: number;
  progress: number;
  avgScore: number;
  hoursLearned: number;
  certificates: number;
  streakDays: number;
  lastActive: string;
  joinedAt: string;
}

export interface Instructor {
  id: string;
  name: string;
  email: string;
  title: string;
  department: string;
  status: InstructorStatus;
  courses: number;
  learners: number;
  rating: number;
  responseHours: number;
  completionRate: number;
  contentHours: number;
  joinedAt: string;
  lastActive: string;
  specialties: string[];
  bio: string;
}

export interface SeriesPoint {
  label: string;
  value: number;
  secondary?: number;
}

export interface ActivityEvent {
  id: string;
  kind:
    | 'enrollment'
    | 'completion'
    | 'publish'
    | 'submission'
    | 'certificate'
    | 'flag'
    | 'instructor'
    | 'payment';
  actor: string;
  action: string;
  target: string;
  at: string;
}

export interface AlertItem {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  detail: string;
  meta: string;
  href: string;
}

export interface Deadline {
  id: string;
  title: string;
  course: string;
  due: string;
  owner: string;
  submissions: number;
  expected: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  at: string;
  unread: boolean;
  kind: 'system' | 'learner' | 'content' | 'billing';
}
