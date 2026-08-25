import type { BadgeTone } from './Badge';
import type { ProgressTone } from './Progress';
import type { CourseStatus, EnrollmentStatus, InstructorStatus } from '../../data/types';

export const courseStatusMeta: Record<CourseStatus, { label: string; tone: BadgeTone }> = {
  published: { label: 'Published', tone: 'success' },
  review: { label: 'In review', tone: 'warning' },
  draft: { label: 'Draft', tone: 'muted' },
  archived: { label: 'Archived', tone: 'neutral' },
};

export const enrollmentStatusMeta: Record<
  EnrollmentStatus,
  { label: string; tone: BadgeTone }
> = {
  active: { label: 'Active', tone: 'success' },
  'at-risk': { label: 'At risk', tone: 'danger' },
  completed: { label: 'Completed', tone: 'info' },
  inactive: { label: 'Inactive', tone: 'muted' },
};

export const instructorStatusMeta: Record<
  InstructorStatus,
  { label: string; tone: BadgeTone }
> = {
  active: { label: 'Active', tone: 'success' },
  'on-leave': { label: 'On leave', tone: 'warning' },
  inactive: { label: 'Inactive', tone: 'muted' },
};

export const levelTone: Record<string, BadgeTone> = {
  Beginner: 'info',
  Intermediate: 'primary',
  Advanced: 'neutral',
};

/** Picks a progress-bar tone from a completion percentage. */
export function progressTone(value: number): ProgressTone {
  if (value >= 80) return 'success';
  if (value >= 60) return 'primary';
  if (value >= 35) return 'warning';
  return 'danger';
}
