import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { BookOpen, CornerDownLeft, Search, SquareUser, Users } from 'lucide-react';
import { courses } from '../../data/courses';
import { students } from '../../data/students';
import { instructors } from '../../data/instructors';
import { allNavItems } from './navigation';
import { cn } from '../../lib/utils';
import { useEscapeKey, useScrollLock } from '../../lib/hooks';

interface Command {
  id: string;
  label: string;
  hint: string;
  group: string;
  path: string;
  icon: typeof Search;
}

interface CommandPaletteProps {
  onClose: () => void;
}

/**
 * Ctrl/Cmd-K search across navigation, courses, learners and instructors.
 * Mounted only while open, so every launch starts from a clean query.
 */
export function CommandPalette({ onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEscapeKey(onClose);
  useScrollLock(true);

  const commands = useMemo<Command[]>(
    () => [
      ...allNavItems.map((item) => ({
        id: `nav-${item.path}`,
        label: item.label,
        hint: item.description,
        group: 'Navigate',
        path: item.path,
        icon: item.icon,
      })),
      ...courses.map((course) => ({
        id: course.id,
        label: course.title,
        hint: `${course.code} · ${course.category} · ${course.status}`,
        group: 'Courses',
        path: '/courses',
        icon: BookOpen,
      })),
      ...students.map((student) => ({
        id: student.id,
        label: student.name,
        hint: `${student.email} · ${student.cohort}`,
        group: 'Learners',
        path: '/students',
        icon: Users,
      })),
      ...instructors.map((instructor) => ({
        id: instructor.id,
        label: instructor.name,
        hint: `${instructor.title} · ${instructor.department}`,
        group: 'Instructors',
        path: '/instructors',
        icon: SquareUser,
      })),
    ],
    [],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = q
      ? commands.filter(
          (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q),
        )
      : commands.filter((c) => c.group === 'Navigate');
    return matched.slice(0, 12);
  }, [commands, query]);

  // Focus after the panel paints so the caret lands in the input.
  useEffect(() => {
    const id = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(id);
  }, []);

  function run(command: Command) {
    navigate(command.path);
    onClose();
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setCursor((c) => (results.length ? (c + 1) % results.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setCursor((c) => (results.length ? (c - 1 + results.length) % results.length : 0));
    } else if (event.key === 'Enter' && results[cursor]) {
      event.preventDefault();
      run(results[cursor]);
    }
  }

  let lastGroup = '';

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center p-lg pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <button
        type="button"
        aria-label="Close search"
        onClick={onClose}
        className="absolute inset-0 animate-fade-in bg-inverse-surface/40 backdrop-blur-[3px]"
      />
      <div className="relative w-full max-w-[36rem] animate-pop overflow-hidden rounded-xl border border-hairline bg-surface-container-lowest shadow-overlay">
        <div className="flex items-center gap-md border-b border-hairline px-lg">
          <Search className="h-[18px] w-[18px] shrink-0 text-secondary" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setCursor(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search courses, learners, instructors or pages…"
            className="h-14 flex-1 bg-transparent text-body-lg text-on-surface outline-none placeholder:text-secondary"
            aria-label="Search"
          />
          <kbd className="rounded border border-hairline bg-surface-container-low px-1.5 py-0.5 font-code text-[11px] text-secondary">
            Esc
          </kbd>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-sm">
          {results.length === 0 ? (
            <p className="px-lg py-xl text-center text-body-sm text-secondary">
              No matches for “{query}”.
            </p>
          ) : (
            results.map((command, index) => {
              const showGroup = command.group !== lastGroup;
              lastGroup = command.group;
              return (
                <div key={command.id}>
                  {showGroup ? (
                    <p className="px-md pb-1 pt-2 font-label-caps text-label-caps uppercase text-secondary">
                      {command.group}
                    </p>
                  ) : null}
                  <button
                    type="button"
                    onMouseEnter={() => setCursor(index)}
                    onClick={() => run(command)}
                    className={cn(
                      'flex w-full items-center gap-md rounded-lg px-md py-2.5 text-left transition-colors',
                      index === cursor ? 'bg-surface-container-high' : 'hover:bg-surface-container-low',
                    )}
                  >
                    <command.icon className="h-[18px] w-[18px] shrink-0 text-secondary" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-body-sm font-medium text-on-surface">
                        {command.label}
                      </span>
                      <span className="block truncate text-[12px] text-secondary">
                        {command.hint}
                      </span>
                    </span>
                    {index === cursor ? (
                      <CornerDownLeft className="h-4 w-4 shrink-0 text-secondary" />
                    ) : null}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center gap-lg border-t border-hairline bg-surface-container-low px-lg py-sm text-[11px] text-secondary">
          <span className="flex items-center gap-xs">
            <Key>↑</Key>
            <Key>↓</Key>
            to navigate
          </span>
          <span className="flex items-center gap-xs">
            <Key>↵</Key>
            to open
          </span>
          <span className="ml-auto flex items-center gap-xs">
            <Key>Esc</Key>
            to close
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-hairline bg-surface-container-lowest px-1 font-code text-[11px] text-secondary">
      {children}
    </kbd>
  );
}
