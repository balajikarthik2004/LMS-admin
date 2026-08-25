import { LogOut, PanelLeftClose, Plus, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { Logo } from './Logo';
import { navSections } from './navigation';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapsed: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onCreateCourse: () => void;
}

export function Sidebar({
  collapsed,
  onToggleCollapsed,
  mobileOpen,
  onCloseMobile,
  onCreateCourse,
}: SidebarProps) {
  return (
    <>
      {mobileOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 animate-fade-in bg-inverse-surface/35 backdrop-blur-[2px] md:hidden"
        />
      ) : null}

      <nav
        aria-label="Primary"
        className={cn(
          'fixed left-0 top-0 z-50 flex h-screen w-[264px] flex-col border-r border-hairline bg-surface-container-low',
          'transition-[width,transform] duration-200 ease-out',
          collapsed ? 'md:w-[76px]' : 'md:w-[264px]',
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
        )}
      >
        <div className="flex h-16 items-center justify-between gap-sm border-b border-hairline px-lg">
          <Logo markOnly={collapsed} />
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="rounded-lg p-1.5 text-secondary hover:bg-surface-container-high md:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden px-md py-lg">
          {navSections.map((section) => (
            <div key={section.title} className="mb-lg last:mb-0">
              {collapsed ? (
                <div className="mx-auto mb-sm h-px w-6 bg-hairline" />
              ) : (
                <p className="mb-xs px-md font-label-caps text-[10px] uppercase tracking-[0.12em] text-secondary">
                  {section.title}
                </p>
              )}
              <ul className="space-y-0.5">
                {section.items.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      onClick={onCloseMobile}
                      title={collapsed ? item.label : undefined}
                      className={({ isActive }) =>
                        cn(
                          'group relative flex items-center gap-md rounded-lg px-md py-2.5 text-body-sm font-medium transition-colors duration-150',
                          collapsed && 'justify-center px-0',
                          isActive
                            ? 'bg-surface-container-lowest text-on-surface shadow-card'
                            : 'text-secondary hover:bg-surface-container-high hover:text-on-surface',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            className={cn(
                              'absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-primary-container transition-opacity',
                              isActive ? 'opacity-100' : 'opacity-0',
                            )}
                          />
                          <item.icon
                            className={cn(
                              'h-[18px] w-[18px] shrink-0 transition-colors',
                              isActive
                                ? 'text-primary-container'
                                : 'text-secondary group-hover:text-on-surface',
                            )}
                          />
                          {collapsed ? null : (
                            <>
                              <span className="flex-1 truncate">{item.label}</span>
                              {item.badge ? (
                                <span className="tnum rounded-full bg-primary-fixed px-1.5 py-0.5 text-[11px] font-semibold text-on-primary-fixed-variant">
                                  {item.badge}
                                </span>
                              ) : null}
                            </>
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="space-y-sm border-t border-hairline p-md">
          <button
            type="button"
            onClick={onCreateCourse}
            className="flex w-full items-center justify-center gap-sm rounded-lg bg-primary-container py-2.5 text-body-sm font-medium text-white shadow-card transition-all hover:bg-primary-hover hover:shadow-card-hover"
            title={collapsed ? 'Create course' : undefined}
          >
            <Plus className="h-[18px] w-[18px]" />
            {collapsed ? null : 'Create course'}
          </button>

          <div className={cn('flex items-center gap-xs', collapsed && 'flex-col')}>
            <button
              type="button"
              onClick={onToggleCollapsed}
              className="hidden flex-1 items-center justify-center gap-sm rounded-lg px-md py-2 text-[13px] text-secondary transition-colors hover:bg-surface-container-high hover:text-on-surface md:flex"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <PanelLeftClose
                className={cn('h-4 w-4 transition-transform', collapsed && 'rotate-180')}
              />
              {collapsed ? null : 'Collapse'}
            </button>
            <button
              type="button"
              className={cn(
                'flex items-center justify-center gap-sm rounded-lg px-md py-2 text-[13px] text-secondary transition-colors hover:bg-error-container hover:text-on-error-container',
                collapsed ? 'w-full' : 'flex-1',
              )}
              aria-label="Sign out"
            >
              <LogOut className="h-4 w-4" />
              {collapsed ? null : 'Sign out'}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
