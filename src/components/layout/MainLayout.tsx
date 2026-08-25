import { useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { CommandPalette } from './CommandPalette';
import { CreateCourseModal } from '../CreateCourseModal';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

const COLLAPSE_KEY = 'teqcertify.sidebar.collapsed';

/** Destinations reachable with a "g" chord, e.g. g then c for courses. */
const GO_TO: Record<string, string> = {
  d: '/',
  r: '/reports',
  c: '/courses',
  i: '/instructors',
  l: '/students',
  s: '/settings',
  h: '/help',
};

/** True while focus is in a field, so shortcuts never swallow typed text. */
function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}

export function MainLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(COLLAPSE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((current) => {
      const next = !current;
      try {
        localStorage.setItem(COLLAPSE_KEY, next ? '1' : '0');
      } catch {
        // Storage can be unavailable in private windows — the layout still works.
      }
      return next;
    });
  }, []);

  // Ctrl/Cmd-K opens search; "n" starts a course; "g" then a letter navigates.
  const awaitingGo = useRef(false);

  useEffect(() => {
    let resetTimer = 0;

    function onKeyDown(event: KeyboardEvent) {
      const key = event.key.toLowerCase();

      if ((event.ctrlKey || event.metaKey) && key === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey || isTyping(event.target)) return;

      if (awaitingGo.current) {
        awaitingGo.current = false;
        window.clearTimeout(resetTimer);
        const destination = GO_TO[key];
        if (destination) {
          event.preventDefault();
          navigate(destination);
        }
        return;
      }

      if (key === 'g') {
        awaitingGo.current = true;
        // The chord expires so a stray "g" does not hijack the next keypress.
        resetTimer = window.setTimeout(() => {
          awaitingGo.current = false;
        }, 1200);
        return;
      }

      if (key === 'n') {
        event.preventDefault();
        setCreateOpen(true);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(resetTimer);
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-surface-container-low text-on-surface antialiased">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapsed={toggleCollapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onCreateCourse={() => {
          setMobileOpen(false);
          setCreateOpen(true);
        }}
      />

      <div
        className={cn(
          'flex min-h-screen flex-col transition-[padding] duration-200 ease-out',
          collapsed ? 'md:pl-[76px]' : 'md:pl-[264px]',
        )}
      >
        <Header
          onOpenMobileNav={() => setMobileOpen(true)}
          onOpenCommandPalette={() => setPaletteOpen(true)}
          onCreateCourse={() => setCreateOpen(true)}
        />
        <main className="flex-1 px-lg py-xl lg:px-xxl lg:py-xxl">
          <div key={pathname} className="mx-auto w-full max-w-[1360px] animate-fade-in">
            <Outlet />
          </div>
        </main>
        <footer className="border-t border-hairline px-lg py-lg lg:px-xxl">
          <div className="mx-auto flex w-full max-w-[1360px] flex-col items-center justify-between gap-sm text-[12px] text-secondary sm:flex-row">
            <p>© 2026 TeqCertify Learning Systems. All rights reserved.</p>
            <p className="flex items-center gap-lg">
              <span>v4.2.0</span>
              <span className="inline-flex items-center gap-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-tertiary" />
                All systems operational
              </span>
            </p>
          </div>
        </footer>
      </div>

      {paletteOpen ? <CommandPalette onClose={() => setPaletteOpen(false)} /> : null}
      <CreateCourseModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </div>
  );
}
