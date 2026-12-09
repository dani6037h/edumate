import { useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LogOut, GraduationCap } from 'lucide-react';
import { store } from '../../store/appStore';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../ui/Button';
import { cn } from '../../utils/classNames';
import { NotificationCenter } from './NotificationCenter';
import { NavGlyph, type NavGlyphName } from './NavGlyph';

interface NavItem {
  icon: NavGlyphName;
  label: string;
  path: string;
}

const navItems: NavItem[] = [
  { icon: 'home', label: 'داشبورد', path: '/dashboard' },
  { icon: 'tasks', label: 'تکالیف', path: '/tasks' },
  { icon: 'planner', label: 'برنامه‌ریزی', path: '/study-planner' },
  { icon: 'assistant', label: 'دستیار هوشمند', path: '/ai-assistant' },
  { icon: 'subjects', label: 'درس‌ها', path: '/subjects' },
  { icon: 'notes', label: 'یادداشت‌ها', path: '/notes' },
  { icon: 'analytics', label: 'آمار و تحلیل', path: '/analytics' },
  { icon: 'quizzes', label: 'آزمون‌ها', path: '/quizzes' },
  { icon: 'settings', label: 'تنظیمات', path: '/settings' },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { profile, user } = useAppStore();
  const navigate = useNavigate();
  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    sidebarRef.current?.querySelector<HTMLElement>('nav a')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = sidebarRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLogout = () => {
    store.logout();
    onClose();
    navigate('/login', { replace: true });
  };

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="بستن فهرست"
          className="fixed inset-0 z-40 cursor-default bg-neutral-950/45 backdrop-blur-[2px] lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        ref={sidebarRef}
        id="app-sidebar"
        role={isOpen ? 'dialog' : undefined}
        aria-modal={isOpen ? true : undefined}
        aria-label="فهرست اصلی"
        className={cn(
          'ui-navbar ui-navbar--sidebar fixed inset-y-0 right-0 z-50 flex h-dvh w-[min(84vw,18rem)] flex-col transition-transform duration-300 ease-out will-change-transform',
          'lg:sticky lg:top-0 lg:z-10 lg:h-screen lg:w-64 lg:translate-x-0 lg:shadow-none',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="ui-navbar__header flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="ui-navbar__brand-mark flex h-11 w-11 items-center justify-center rounded-2xl text-white">
              <GraduationCap size={23} aria-hidden="true" />
            </div>
            <div>
              <span className="ui-navbar__brand-title block text-lg font-extrabold leading-tight">EduMate AI</span>
              <span className="ui-navbar__brand-caption mt-0.5 block text-xs">همراه هوشمند یادگیری</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <NotificationCenter />
          </div>
        </div>

        <nav className="ui-navbar__nav min-h-0 flex-1 overflow-y-auto p-3" aria-label="بخش‌های برنامه">
          <p className="ui-navbar__eyebrow px-3 pb-2 pt-2 text-[11px] font-bold tracking-wider">فضای یادگیری</p>
          <ul className="space-y-1">
            {navItems.map(item => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) => cn(
                    'ui-nav-link group flex min-h-12 w-full items-center gap-3 rounded-2xl border px-3 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                    isActive && 'is-active',
                  )}
                >
                  {({ isActive }) => (
                    <>
                      <span className="ui-nav-glyph-wrap">
                        <NavGlyph name={item.icon} size={20} strokeWidth={isActive ? 2 : 1.75} />
                      </span>
                      <span className="flex-1">{item.label}</span>
                      {isActive && <span className="ui-nav-active-mark" aria-hidden="true" />}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ui-navbar__footer border-t p-3">
          <Button variant="ghost" size="sm" className="mb-2 w-full lg:hidden" onClick={onClose}>بستن فهرست</Button>
          <div className="ui-navbar__account flex items-center gap-3 rounded-2xl p-3">
            <div className="ui-navbar__avatar flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold" aria-hidden="true">
              {(profile?.userName || user?.name || 'ک').trim().slice(0, 1)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="ui-navbar__account-name truncate text-sm font-bold">{profile?.userName || user?.name || 'دانشجو'}</p>
              <p className="ui-navbar__account-meta truncate text-xs">{user?.email || profile?.email || 'حساب محلی'}</p>
            </div>
            <Button
              variant="glass"
              size="icon"
              className="text-neutral-500 hover:bg-red-50 hover:text-red-600"
              aria-label="خروج از حساب"
              onClick={handleLogout}
            >
              <LogOut size={17} />
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}
