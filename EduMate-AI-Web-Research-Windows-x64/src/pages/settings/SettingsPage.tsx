import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { store } from '../../store/appStore';
import { useAppStore } from '../../store/useAppStore';
import type { Profile } from '../../types';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Switch } from '../../components/ui/Switch';
import { cn } from '../../utils/classNames';
import { User, Bell, Shield, Palette, LogOut, Trash2, Save, CheckCircle2, Moon, Sun, Monitor, Download, Upload, Database } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const profileSchema = z.object({ userName: z.string().trim().min(1, 'نام کاربری الزامی است').max(60, 'نام بیش از حد طولانی است') });
type ProfileForm = z.infer<typeof profileSchema>;

const fallbackProfile: Profile = {
  userId: '', userName: '', language: 'fa', theme: 'light',
  notificationsEnabled: true, emailNotifications: true, pushNotifications: false,
};

export function SettingsPage() {
  const state = useAppStore();
  const navigate = useNavigate();
  const profile = state.profile ?? { ...fallbackProfile, userId: state.user?.id ?? '', userName: state.user?.name ?? '', email: state.user?.email ?? '' };
  const [isEditing, setIsEditing] = useState(false);
  const [notice, setNotice] = useState('');
  const [backupNotice, setBackupNotice] = useState('');
  const [backupError, setBackupError] = useState('');
  const backupInputRef = useRef<HTMLInputElement>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema), defaultValues: { userName: profile.userName ?? '' },
  });


  const patchProfile = (patch: Partial<Profile>) => store.updateProfile({ ...profile, ...patch });
  const handleSave = (data: ProfileForm) => {
    patchProfile({ userName: data.userName.trim() });
    setIsEditing(false);
    setNotice('تغییرات پروفایل ذخیره شد.');
  };
  const startEditing = () => {
    reset({ userName: profile.userName ?? '' });
    setIsEditing(true);
    setNotice('');
  };
  const setTheme = (theme: Profile['theme']) => {
    patchProfile({ theme });
    if (theme !== 'system') document.documentElement.dataset.theme = theme;
  };
  const clearAllData = () => {
    if (window.confirm('تمام درس‌ها، تکالیف، جلسه‌ها، یادداشت‌ها و سوابق محلی حذف می‌شوند. این کار قابل بازگشت نیست. ادامه می‌دهید؟')) {
      store.reset();
      navigate('/login', { replace: true });
    }
  };
  const handleLogout = () => {
    store.logout();
    navigate('/login', { replace: true });
  };

  const exportBackup = () => {
    if (!state.user) return;
    setBackupError('');
    setBackupNotice('');
    const backup = {
      app: 'EduMate AI',
      version: 1,
      exportedAt: new Date().toISOString(),
      user: { id: state.user.id, email: state.user.email },
      data: {
        profile: state.profile,
        subjects: state.subjects,
        tasks: state.tasks,
        sessions: state.sessions,
        notes: state.notes,
        quizzes: state.quizzes,
        attempts: state.attempts,
        conversations: state.conversations,
        notifications: state.notifications,
      },
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `edumate-ai-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setBackupNotice('فایل پشتیبان با موفقیت آماده شد. آن را در محل امنی نگه دارید.');
  };

  const importBackup = async (file?: File) => {
    if (!file) return;
    setBackupError('');
    setBackupNotice('');
    if (file.size > 10 * 1024 * 1024) {
      setBackupError('حجم فایل پشتیبان نباید بیشتر از ۱۰ مگابایت باشد.');
      if (backupInputRef.current) backupInputRef.current.value = '';
      return;
    }
    try {
      const backup: unknown = JSON.parse(await file.text());
      if (!window.confirm('با بازیابی، اطلاعات فعلی این حساب با اطلاعات فایل پشتیبان جایگزین می‌شود. ادامه می‌دهید؟')) return;
      if (!store.restoreBackup(backup)) {
        setBackupError('این فایل معتبر نیست، متعلق به این حساب نیست یا ساختار پشتیبانی‌نشده‌ای دارد.');
        return;
      }
      setBackupNotice('اطلاعات پشتیبان با موفقیت بازیابی شد.');
    } catch {
      setBackupError('خواندن فایل ممکن نبود. مطمئن شوید فایل JSON سالم و کامل است.');
    } finally {
      if (backupInputRef.current) backupInputRef.current.value = '';
    }
  };

  const summary = useMemo(() => [
    { icon: profile.theme === 'dark' ? Moon : profile.theme === 'system' ? Monitor : Sun, label: 'ظاهر برنامه', value: profile.theme === 'system' ? 'هماهنگ با دستگاه' : profile.theme === 'dark' ? 'تاریک' : 'روشن', tone: 'bg-amber-50 text-amber-700' },
    { icon: CheckCircle2, label: 'اعلان‌های عمومی', value: profile.notificationsEnabled ? 'فعال' : 'غیرفعال', tone: 'bg-teal-50 text-teal-700' },
    { icon: Bell, label: 'اعلان ایمیلی', value: profile.emailNotifications ? 'فعال' : 'غیرفعال', tone: 'bg-blue-50 text-blue-700' },
  ], [profile.theme, profile.notificationsEnabled, profile.emailNotifications]);

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header>
        <p className="mb-1 text-sm font-bold text-primary-700">کنترل تجربهٔ کاربری و اطلاعات حساب</p>
        <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">تنظیمات</h1>
        <p className="mt-1 text-sm text-neutral-500">تنظیمات در همین مرورگر ذخیره می‌شوند.</p>
      </header>

      <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6" aria-labelledby="profile-heading">
        <div className="mb-5 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-700"><User size={20} /></span><h2 id="profile-heading" className="font-bold text-neutral-900">پروفایل</h2></div>
        {isEditing ? (
          <form onSubmit={handleSubmit(handleSave)} className="space-y-4">
            <Input label="نام نمایشی" placeholder="نام شما" {...register('userName')} error={errors.userName?.message} autoFocus />
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button variant="ghost" type="button" onClick={() => setIsEditing(false)}>انصراف</Button>
              <Button type="submit" isLoading={isSubmitting}><Save size={16} />ذخیره تغییرات</Button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex min-w-0 flex-1 items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-100 text-xl font-extrabold text-primary-700">{(profile.userName || state.user?.name || 'ک').trim().slice(0, 1)}</span>
              <div className="min-w-0"><p className="truncate font-bold text-neutral-900">{profile.userName || state.user?.name || 'کاربر'}</p><p className="truncate text-sm text-neutral-500">{state.user?.email || profile.email || 'ایمیل ثبت نشده'}</p></div>
            </div>
            <Button variant="outline" onClick={startEditing}>ویرایش پروفایل</Button>
          </div>
        )}
        {notice && <p className="mt-3 text-sm font-medium text-teal-700" role="status">{notice}</p>}
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6" aria-labelledby="appearance-heading">
        <div className="mb-5 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><Palette size={20} /></span><h2 id="appearance-heading" className="font-bold text-neutral-900">ظاهر برنامه</h2></div>
        <div className="ui-theme-toggle-row mb-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
          <div className="min-w-0">
            <p className="ui-theme-toggle-title font-bold">حالت شب و روز</p>
            <p className="ui-theme-toggle-description mt-1 text-xs">کلید شیشه‌ای برای جابه‌جایی سریع بین ظاهر روشن و تاریک</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="ui-theme-toggle-state text-xs font-semibold" aria-live="polite">{profile.theme === 'dark' ? 'تاریک' : profile.theme === 'system' ? 'خودکار' : 'روشن'}</span>
            <Switch className="ui-theme-switch" label="تغییر حالت روشن و تاریک" checked={profile.theme === 'dark'} onCheckedChange={value => setTheme(value ? 'dark' : 'light')} />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {([
            { value: 'light', label: 'روشن', icon: Sun, description: 'تم روشن' },
            { value: 'dark', label: 'تاریک', icon: Moon, description: 'تم تاریک' },
            { value: 'system', label: 'خودکار', icon: Monitor, description: 'هماهنگ با دستگاه' },
          ] as const).map(item => (
            <button key={item.value} type="button" aria-pressed={profile.theme === item.value} onClick={() => setTheme(item.value)} className="ui-glass-control ui-theme-tile">
              <item.icon size={24} className="mb-2" /><span className="font-bold">{item.label}</span><span className="mt-1 text-xs opacity-70">{item.description}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6" aria-labelledby="notifications-heading">
        <div className="mb-5 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700"><Bell size={20} /></span><h2 id="notifications-heading" className="font-bold text-neutral-900">اعلان‌ها</h2></div>
        <div className="divide-y divide-neutral-100">
          <div className="flex min-h-16 items-center justify-between gap-4 py-3"><div><p className="font-semibold text-neutral-800">اعلان‌های عمومی</p><p className="text-xs text-neutral-500">نمایش یادآورها و اعلان‌های داخل برنامه</p></div><Switch label="فعال‌سازی اعلان‌های عمومی" checked={profile.notificationsEnabled} onCheckedChange={value => patchProfile({ notificationsEnabled: value })} /></div>
          <div className="flex min-h-16 items-center justify-between gap-4 py-3"><div><p className="font-semibold text-neutral-800">اعلان ایمیلی</p><p className="text-xs text-neutral-500">تنظیم ترجیح دریافت ایمیل؛ ارسال واقعی در این نسخه فعال نیست</p></div><Switch label="فعال‌سازی اعلان ایمیلی" checked={profile.emailNotifications} onCheckedChange={value => patchProfile({ emailNotifications: value })} /></div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="خلاصه تنظیمات">
        {summary.map(item => <article key={item.label} className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm"><span className={cn('mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl', item.tone)}><item.icon size={18} /></span><p className="text-xs text-neutral-500">{item.label}</p><p className="mt-1 font-bold text-neutral-900">{item.value}</p></article>)}
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6" aria-labelledby="backup-heading">
        <div className="mb-4 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700"><Database size={20} /></span><div><h2 id="backup-heading" className="font-bold text-neutral-900">پشتیبان‌گیری و بازیابی اطلاعات</h2><p className="mt-1 text-xs text-neutral-500">پشتیبان فقط داده‌های همین حساب را شامل می‌شود و رمز عبور را صادر نمی‌کند.</p></div></div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button variant="outline" onClick={exportBackup}><Download size={16} />دریافت فایل پشتیبان</Button>
          <Button variant="outline" onClick={() => backupInputRef.current?.click()}><Upload size={16} />بازیابی از فایل پشتیبان</Button>
          <input ref={backupInputRef} type="file" accept="application/json,.json" className="sr-only" aria-label="انتخاب فایل پشتیبان JSON" onChange={event => void importBackup(event.target.files?.[0])} />
        </div>
        {backupNotice && <p className="mt-3 text-sm font-medium text-teal-700" role="status">{backupNotice}</p>}
        {backupError && <p className="mt-3 text-sm font-medium text-red-600" role="alert">{backupError}</p>}
        <p className="mt-3 text-xs leading-6 text-neutral-500">برای حفظ حریم خصوصی، فایل پشتیبان را در دستگاه یا فضای ابری امن نگه دارید. بازیابی فقط برای حسابی با شناسه و ایمیل یکسان انجام می‌شود.</p>
      </section>

      <section className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm sm:p-6" aria-labelledby="danger-heading">
        <div className="mb-4 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600"><Shield size={20} /></span><div><h2 id="danger-heading" className="font-bold text-red-700">بخش اقدامات حساس</h2><p className="text-xs text-neutral-500">قبل از انجام این عملیات، پیام تأیید را با دقت بخوانید.</p></div></div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button variant="danger" onClick={clearAllData}><Trash2 size={16} />پاک کردن همهٔ داده‌ها</Button>
          <Button variant="outline" className="text-red-700 hover:bg-red-50" onClick={handleLogout}><LogOut size={16} />خروج از حساب</Button>
        </div>
      </section>
    </div>
  );
}
