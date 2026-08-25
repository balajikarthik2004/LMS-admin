import {
  Bell,
  Check,
  ChevronDown,
  CreditCard,
  LogOut,
  Menu as MenuIcon,
  Plus,
  Search,
  Settings as SettingsIcon,
  UserCog,
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Menu, MenuDivider, MenuItem, MenuLabel } from '../ui/Menu';
import { notifications, NOW } from '../../data/analytics';
import { cn, relativeTime } from '../../lib/utils';
import { routeTitle } from './navigation';

interface HeaderProps {
  onOpenMobileNav: () => void;
  onOpenCommandPalette: () => void;
  onCreateCourse: () => void;
}

const kindTone = {
  system: 'muted',
  learner: 'primary',
  content: 'info',
  billing: 'success',
} as const;

export function Header({ onOpenMobileNav, onOpenCommandPalette, onCreateCourse }: HeaderProps) {
  const { pathname } = useLocation();
  const unread = notifications.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-surface-container-lowest/85 backdrop-blur-md">
      <div className="flex h-16 items-center gap-md px-lg lg:px-xl">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation"
          className="rounded-lg p-2 text-secondary transition-colors hover:bg-surface-container-high hover:text-on-surface md:hidden"
        >
          <MenuIcon className="h-5 w-5" />
        </button>

        <div className="min-w-0 flex-1">
          <nav aria-label="Breadcrumb" className="hidden items-center gap-xs text-[12px] text-secondary sm:flex">
            <span>Workspace</span>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-on-surface">{routeTitle(pathname)}</span>
          </nav>
          <h1 className="truncate font-headline-sm text-[17px] font-semibold text-on-surface">
            {routeTitle(pathname)}
          </h1>
        </div>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="group hidden h-9 items-center gap-sm rounded-lg border border-hairline bg-surface-container-low px-md text-body-sm text-secondary transition-colors hover:border-secondary-fixed-dim hover:bg-surface-container lg:flex lg:w-72"
        >
          <Search className="h-4 w-4" />
          <span className="flex-1 text-left">Search courses, learners…</span>
          <kbd className="rounded border border-hairline bg-surface-container-lowest px-1.5 py-0.5 font-code text-[11px] text-secondary">
            Ctrl K
          </kbd>
        </button>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          aria-label="Search"
          className="rounded-lg p-2 text-secondary transition-colors hover:bg-surface-container-high hover:text-on-surface lg:hidden"
        >
          <Search className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={onCreateCourse}
          className="hidden h-9 items-center gap-sm rounded-lg bg-primary-container px-md text-body-sm font-medium text-white shadow-card transition-all hover:bg-primary-hover hover:shadow-card-hover sm:inline-flex"
        >
          <Plus className="h-4 w-4" />
          New course
        </button>

        <NotificationsMenu unread={unread} />
        <AccountMenu />
      </div>
    </header>
  );
}

function NotificationsMenu({ unread }: { unread: number }) {
  return (
    <Menu
      width="w-[360px]"
      trigger={({ open, toggle }) => (
        <button
          type="button"
          onClick={toggle}
          aria-label={`Notifications, ${unread} unread`}
          aria-expanded={open}
          className={cn(
            'relative rounded-lg p-2 text-secondary transition-colors hover:bg-surface-container-high hover:text-on-surface',
            open && 'bg-surface-container-high text-on-surface',
          )}
        >
          <Bell className="h-5 w-5" />
          {unread > 0 ? (
            <span className="tnum absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary-container px-1 text-[10px] font-semibold text-white ring-2 ring-surface-container-lowest">
              {unread}
            </span>
          ) : null}
        </button>
      )}
    >
      {(close) => (
        <div>
          <div className="flex items-center justify-between px-md pb-sm pt-2">
            <p className="text-body-sm font-semibold text-on-surface">Notifications</p>
            <button
              type="button"
              onClick={close}
              className="inline-flex items-center gap-xs text-[12px] font-medium text-primary hover:underline"
            >
              <Check className="h-3.5 w-3.5" />
              Mark all read
            </button>
          </div>
          <MenuDivider />
          <ul className="max-h-80 overflow-y-auto">
            {notifications.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={close}
                  className="flex w-full gap-md rounded-lg p-md text-left transition-colors hover:bg-surface-container-low"
                >
                  <span
                    className={cn(
                      'mt-1.5 h-2 w-2 shrink-0 rounded-full',
                      item.unread ? 'bg-primary-container' : 'bg-secondary-fixed-dim',
                    )}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-body-sm font-medium leading-5 text-on-surface">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-[13px] leading-5 text-secondary">
                      {item.detail}
                    </span>
                    <span className="mt-sm flex items-center gap-sm">
                      <Badge tone={kindTone[item.kind]}>{item.kind}</Badge>
                      <span className="text-[11px] text-secondary">
                        {relativeTime(item.at, NOW)}
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <MenuDivider />
          <button
            type="button"
            onClick={close}
            className="w-full rounded-lg py-2 text-center text-[13px] font-medium text-secondary transition-colors hover:bg-surface-container-high hover:text-on-surface"
          >
            View all activity
          </button>
        </div>
      )}
    </Menu>
  );
}

function AccountMenu() {
  return (
    <Menu
      trigger={({ open, toggle }) => (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-label="Account menu"
          className={cn(
            'flex items-center gap-sm rounded-lg py-1 pl-1 pr-2 transition-colors hover:bg-surface-container-high',
            open && 'bg-surface-container-high',
          )}
        >
          <Avatar name="Balaji Krishnan" size="sm" />
          <span className="hidden text-left lg:block">
            <span className="block text-[13px] font-medium leading-4 text-on-surface">
              Balaji Krishnan
            </span>
            <span className="block text-[11px] leading-4 text-secondary">Platform admin</span>
          </span>
          <ChevronDown className="hidden h-4 w-4 text-secondary lg:block" />
        </button>
      )}
    >
      {(close) => (
        <div>
          <div className="flex items-center gap-md px-md py-2">
            <Avatar name="Balaji Krishnan" size="md" />
            <div className="min-w-0">
              <p className="truncate text-body-sm font-medium text-on-surface">Balaji Krishnan</p>
              <p className="truncate text-[12px] text-secondary">balaji.krishnan@gwcdata.ai</p>
            </div>
          </div>
          <MenuDivider />
          <MenuLabel>Account</MenuLabel>
          <MenuItem icon={<UserCog className="h-4 w-4" />} onClick={close}>
            Profile and preferences
          </MenuItem>
          <MenuItem icon={<SettingsIcon className="h-4 w-4" />} onClick={close} shortcut="G S">
            Workspace settings
          </MenuItem>
          <MenuItem icon={<CreditCard className="h-4 w-4" />} onClick={close}>
            Billing and seats
          </MenuItem>
          <MenuDivider />
          <MenuItem icon={<LogOut className="h-4 w-4" />} tone="danger" onClick={close}>
            Sign out
          </MenuItem>
        </div>
      )}
    </Menu>
  );
}
