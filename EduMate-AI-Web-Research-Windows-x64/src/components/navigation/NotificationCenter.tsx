import { useEffect, useRef, useState } from 'react';
import { Bell, CheckCheck, Inbox, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { store } from '../../store/appStore';
import { useAppStore } from '../../store/useAppStore';
import { formatDateTime } from '../../utils/helpers';
import { Button } from '../ui/Button';

const notificationLabels: Record<string, string> = {
  'task-due': 'مهلت تکلیف',
  deadline: 'موعد مهم',
  achievement: 'دستاورد',
  reminder: 'یادآور',
  system: 'سیستم',
};

export function NotificationCenter() {
  const { notifications } = useAppStore();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const unreadCount = notifications.filter(notification => !notification.read).length;

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const openNotification = (id: string, link?: string) => {
    store.markNotificationRead(id);
    setIsOpen(false);
    if (link?.startsWith('/') && !link.startsWith('//')) navigate(link);
  };

  return (
    <div ref={rootRef} className="relative">
      <Button
        ref={triggerRef}
        variant="glass"
        size="icon"
        aria-label={unreadCount ? `${unreadCount} اعلان خوانده‌نشده` : 'اعلان‌ها'}
        aria-expanded={isOpen}
        aria-controls="notification-panel"
        onClick={() => setIsOpen(value => !value)}
      >
        <Bell size={18} />
        {unreadCount > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-600 px-1 text-[10px] font-bold leading-none text-white">{unreadCount > 9 ? '۹+' : unreadCount}</span>}
      </Button>

      {isOpen && (
        <section id="notification-panel" className="absolute right-0 top-[calc(100%+0.65rem)] z-[70] w-[min(88vw,22rem)] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl" aria-label="مرکز اعلان‌ها">
          <header className="flex items-center justify-between gap-2 border-b border-neutral-100 px-4 py-3">
            <div>
              <h2 className="font-extrabold text-neutral-900">اعلان‌ها</h2>
              <p className="mt-0.5 text-xs text-neutral-500">{unreadCount} خوانده‌نشده از {notifications.length}</p>
            </div>
            <div className="flex items-center gap-1">
              {unreadCount > 0 && <Button size="icon" variant="glass" aria-label="علامت‌گذاری همه به‌عنوان خوانده‌شده" onClick={() => store.markAllNotificationsRead()}><CheckCheck size={17} /></Button>}
              {notifications.length > 0 && <Button size="icon" variant="glass" aria-label="پاک کردن اعلان‌ها" onClick={() => store.clearNotifications()}><Trash2 size={16} /></Button>}
            </div>
          </header>
          <div className="max-h-[min(65vh,28rem)] overflow-y-auto p-2">
            {notifications.length === 0 ? (
              <div className="px-4 py-10 text-center">
                <Inbox size={32} className="mx-auto mb-2 text-neutral-300" />
                <p className="font-semibold text-neutral-700">اعلانی وجود ندارد</p>
                <p className="mt-1 text-xs text-neutral-500">یادآورها و رویدادهای مهم اینجا نمایش داده می‌شوند.</p>
              </div>
            ) : notifications.map(notification => (
              <button
                key={notification.id}
                type="button"
                onClick={() => openNotification(notification.id, notification.link)}
                className={`ui-glass-control ui-notification-item ${notification.read ? '' : 'is-unread'}`}
              >
                <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${notification.read ? 'bg-neutral-300' : 'bg-primary-600'}`} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-neutral-900">{notification.title}</span>
                    <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold text-neutral-600">{notificationLabels[notification.type] ?? 'اعلان'}</span>
                  </span>
                  <span className="mt-1 block break-words text-xs leading-6 text-neutral-600">{notification.message}</span>
                  <time className="mt-1 block text-[10px] text-neutral-400" dateTime={notification.createdAt}>{formatDateTime(notification.createdAt)}</time>
                </span>
              </button>
            ))}
          </div>
          <footer className="border-t border-neutral-100 bg-neutral-50 px-4 py-2 text-[11px] leading-5 text-neutral-500">
            اعلان‌های داخل برنامه محلی هستند؛ ارسال ایمیل و اعلان مرورگر در این نسخه فعال نیست.
          </footer>
        </section>
      )}
    </div>
  );
}
