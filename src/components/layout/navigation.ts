import {
  BookOpen,
  ChartColumn,
  CircleQuestionMark,
  LayoutDashboard,
  Settings,
  SquareUser,
  Users,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
  /** Rendered as a pill on the right of the nav row. */
  badge?: string;
  description: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const navSections: NavSection[] = [
  {
    title: 'Overview',
    items: [
      {
        label: 'Dashboard',
        path: '/',
        icon: LayoutDashboard,
        description: 'Platform health, enrolment trends and alerts',
      },
      {
        label: 'Reports',
        path: '/reports',
        icon: ChartColumn,
        description: 'Analytics, exports and scheduled reports',
      },
    ],
  },
  {
    title: 'Catalogue',
    items: [
      {
        label: 'Courses',
        path: '/courses',
        icon: BookOpen,
        badge: '12',
        description: 'Curriculum, publishing and review queue',
      },
      {
        label: 'Instructors',
        path: '/instructors',
        icon: SquareUser,
        description: 'Teaching staff, workload and ratings',
      },
    ],
  },
  {
    title: 'People',
    items: [
      {
        label: 'Learners',
        path: '/students',
        icon: Users,
        description: 'Profiles, cohorts, progress and risk',
      },
    ],
  },
  {
    title: 'Workspace',
    items: [
      {
        label: 'Settings',
        path: '/settings',
        icon: Settings,
        description: 'Branding, access, notifications and billing',
      },
      {
        label: 'Help centre',
        path: '/help',
        icon: CircleQuestionMark,
        description: 'Guides, keyboard shortcuts and support',
      },
    ],
  },
];

export const allNavItems = navSections.flatMap((section) => section.items);

/** Page title shown in the header for a given pathname. */
export function routeTitle(pathname: string) {
  const match = allNavItems.find((item) =>
    item.path === '/' ? pathname === '/' : pathname.startsWith(item.path),
  );
  return match?.label ?? 'Not found';
}
