import { BookmarkCheck, FileTextIcon, LayoutDashboard, Newspaper } from 'lucide-react';

export const LIMIT_OPTIONS = [10, 25, 50, 100, 150, 200] as const;
export const TICKET_STATUS = ['open', 'in_progress', 'in_review', 'done', 'closed', 'reopened'];
export const CHAR_LIMIT = 50;
export const APP_TABS = {
  PROJECTS: 'projects',
  MILESTONES: 'milestones',
  USERS: 'users',
  TICKETS: 'tickets',
  SETTINGS: 'settings',
} as const;

export const APP_TABS_LABEL = {
  PROJECTS: 'Project Management',
  MILESTONES: 'Milestones Management',
  USERS: 'User Management',
  TICKETS: 'Ticket Management',
  SETTINGS: 'System Settings',
} as const;
export const statusClasses: Record<string, string> = {
  'not-started': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  completed: 'bg-green-500/10 text-green-600 border-green-500/20',
  on_hold: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  'in-progress': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
};

export const TICKET_TABS = {
  DETAILS: 'details',
  COMMENTS: 'comments',
} as const;

export const FORGOT_PASSWORD_STEPS = {
  EMAIL: 'email',
  OTP: 'otp',
  RESET: 'reset',
} as const;

export const FORGOT_PASSWORD_TEXT = {
  TITLE_EMAIL: 'Forgot Password',
  TITLE_OTP: 'Verify OTP',
  TITLE_RESET: 'Reset Password',

  DESC_EMAIL: 'Enter your email to receive an OTP',
  DESC_OTP: 'OTP sent to ',
  DESC_RESET: 'Set your new password',
};

export const NAV_ITEMS = [
  {
    label: 'Home',
    href: '/',
    icon: LayoutDashboard,
    requiresAuthRedirect: true,
  },
  {
    label: 'Agents Dashboard',
    href: '/agents-dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Feed Section',
    href: '/ai-feed',
    icon: Newspaper,
  },
  {
    label: 'My Favorite Feeds',
    href: '/ai-feed/favorites',
    icon: BookmarkCheck,
  },
  {
    label: 'Project Reports',
    href: '/project-reports',
    icon: FileTextIcon,
  },
] as const;

export const PROJECT_OPTIONS = [
  'The Machine Pilot',
  'Santorio Tech Refactor Phase 3',
  'Logan',
  'Conscious -  Sprint 3 (HiQ)',
  'Ryzosphere - MVP (Sep Extension)',
  'Ryzosphere Website',
  'Augustine Institute',
  'Dynamic Context Agent',
  'Connie',
  'Santorio Agent',
  'Other',
  'Client Facing App',
];
