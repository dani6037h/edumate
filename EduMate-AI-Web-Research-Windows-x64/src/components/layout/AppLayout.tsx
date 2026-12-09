import { useCallback, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { Sidebar } from '../navigation/Sidebar';
import { MobileBottomNav } from '../navigation/MobileBottomNav';
import { NotificationCenter } from '../navigation/NotificationCenter';
import { store } from '../../store/appStore';
import { useAppStore } from '../../store/useAppStore';
import { useEffect } from 'react';

export function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const state = useAppStore();

  useEffect(() => {
    store.refreshDeadlineNotifications();
  }, [state.user?.id, state.profile?.notificationsEnabled, state.tasks, state.notifications]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const selectedTheme = state.profile?.theme ?? 'light';
    const applyTheme = () => {
      document.documentElement.dataset.theme = selectedTheme === 'system'
        ? (media.matches ? 'dark' : 'light')
        : selectedTheme;
    };
    applyTheme();
    if (selectedTheme === 'system') media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [state.profile?.theme]);
  const closeSidebar = useCallback(() => setIsSidebarOpen(false), []);

  return (
    <div dir="rtl" className="min-h-screen flex bg-neutral-50">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-xl bg-primary-700 px-4 py-3 font-semibold text-white focus:fixed focus:right-4 focus:top-4 focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-primary-300"
      >
        رفتن به محتوای اصلی
      </a>
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      <div className="min-w-0 flex-1 flex flex-col">
        <header className="ui-navbar ui-navbar--mobile sticky top-0 z-30 flex h-16 items-center justify-between px-4 lg:hidden">
          <div className="flex items-center gap-2.5">
            <span className="ui-navbar__brand-mark flex h-9 w-9 items-center justify-center rounded-[13px] text-white">
              <GraduationCap size={19} aria-hidden="true" />
            </span>
            <span className="ui-navbar__brand-title font-bold tracking-tight">EduMate AI</span>
          </div>
          <NotificationCenter />
        </header>
        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 pb-[calc(6.25rem+env(safe-area-inset-bottom))] outline-none lg:pb-0">
          <Outlet />
        </main>
      </div>
      <MobileBottomNav onMoreClick={() => setIsSidebarOpen(open => !open)} isMoreOpen={isSidebarOpen} />
    </div>
  );
}
