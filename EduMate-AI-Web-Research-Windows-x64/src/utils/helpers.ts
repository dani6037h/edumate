export class StorageAdapter {
  static get<T>(key: string, defaultValue: T): T {
    try {
      if (typeof window === 'undefined') return defaultValue;
      const stored = window.localStorage.getItem(key);
      return stored === null ? defaultValue : (JSON.parse(stored) as T);
    } catch {
      return defaultValue;
    }
  }

  static set<T>(key: string, value: T): boolean {
    try {
      if (typeof window === 'undefined') return false;
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`ذخیره‌سازی ${key} انجام نشد:`, error);
      return false;
    }
  }

  static remove(key: string): void {
    try {
      if (typeof window === 'undefined') return;
      window.localStorage.removeItem(key);
    } catch {
      // Storage may be unavailable in private or restricted browser contexts.
    }
  }

  static clearEduMateData(): void {
    try {
      if (typeof window === 'undefined') return;
      Object.keys(window.localStorage)
        .filter(key => key.startsWith('edumate_'))
        .forEach(key => window.localStorage.removeItem(key));
    } catch {
      // The store will still reset in memory when persistent storage is unavailable.
    }
  }
}

export function generateId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

export function getToday(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDateKey(date: Date): string {
  return getToday(date);
}

export function parseLocalDate(dateString: string): Date {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function formatDate(dateString: string, locale = 'fa-IR'): string {
  const date = dateString.length === 10 ? parseLocalDate(dateString) : new Date(dateString);
  if (Number.isNaN(date.getTime())) return 'تاریخ نامعتبر';
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatDateTime(dateString: string, locale = 'fa-IR'): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return 'زمان نامعتبر';
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatTime(minutes: number): string {
  const safeMinutes = Math.max(0, Math.round(minutes || 0));
  if (safeMinutes < 60) return `${safeMinutes} دقیقه`;
  const hours = Math.floor(safeMinutes / 60);
  const remainingMinutes = safeMinutes % 60;
  return remainingMinutes === 0
    ? `${hours} ساعت`
    : `${hours} ساعت و ${remainingMinutes} دقیقه`;
}

export function isOverdue(dueDate?: string, now = new Date()): boolean {
  return Boolean(dueDate && dueDate < getToday(now));
}
