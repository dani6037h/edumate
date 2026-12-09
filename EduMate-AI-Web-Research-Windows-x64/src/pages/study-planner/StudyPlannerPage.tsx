import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { store } from '../../store/appStore';
import { useAppStore } from '../../store/useAppStore';
import type { StudySession, Priority } from '../../types';
import { Button } from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Input';
import { generateId, getToday, formatDate } from '../../utils/helpers';
import { cn } from '../../utils/classNames';
import {
  Plus, Calendar as CalendarIcon, Clock, Trash2, Edit2, X,
  ChevronLeft, ChevronRight, CheckCircle2, Circle, CalendarDays,
} from 'lucide-react';

const sessionSchema = z.object({
  title: z.string().trim().min(1, 'عنوان جلسه الزامی است'),
  subjectId: z.string().min(1, 'یک درس انتخاب کنید'),
  startTime: z.string().min(1, 'زمان شروع الزامی است').refine(value => !Number.isNaN(new Date(value).getTime()), 'زمان شروع معتبر نیست'),
  endTime: z.string().min(1, 'زمان پایان الزامی است').refine(value => !Number.isNaN(new Date(value).getTime()), 'زمان پایان معتبر نیست'),
  notes: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
});
type SessionForm = z.infer<typeof sessionSchema>;

function dateTimeLocal(dateKey: string, time: string) {
  return `${dateKey}T${time}`;
}
function startOfWeek(dateKey: string) {
  const date = new Date(`${dateKey}T12:00:00`);
  date.setDate(date.getDate() - ((date.getDay() + 1) % 7));
  return date;
}
function dateKey(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function dateKeyFromDateTime(value: string) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value.slice(0, 10);
  return dateKey(parsed);
}
function toLocalDateTimeInput(value: string) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value.slice(0, 16);
  return `${dateKey(parsed)}T${String(parsed.getHours()).padStart(2, '0')}:${String(parsed.getMinutes()).padStart(2, '0')}`;
}

export function StudyPlannerPage() {
  const state = useAppStore();
  const sessions = state.sessions;
  const subjects = state.subjects;
  const [showForm, setShowForm] = useState(false);
  const [editingSession, setEditingSession] = useState<StudySession | null>(null);
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [view, setView] = useState<'day' | 'week' | 'month'>('day');
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [formError, setFormError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sessionFilter, setSessionFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | Priority>('all');

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<SessionForm>({
    resolver: zodResolver(sessionSchema),
    defaultValues: { subjectId: '', startTime: dateTimeLocal(getToday(), '09:00'), endTime: dateTimeLocal(getToday(), '10:00'), notes: '', priority: 'medium' },
  });

  const sessionsByDate = useMemo(() => {
    const grouped: Record<string, StudySession[]> = {};
    for (const session of sessions) {
      const key = dateKeyFromDateTime(session.startTime);
      (grouped[key] ??= []).push(session);
    }
    for (const entries of Object.values(grouped)) {
      entries.sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
    }
    return grouped;
  }, [sessions]);

  const getDaySessions = (key: string) => sessionsByDate[key] ?? [];
  const getFilteredDaySessions = (key: string) => getDaySessions(key).filter(session => {
    const subjectName = subjects.find(subject => subject.id === session.subjectId)?.name ?? '';
    const query = searchQuery.trim().toLocaleLowerCase();
    const matchesSearch = !query || session.title.toLocaleLowerCase().includes(query)
      || (session.notes ?? '').toLocaleLowerCase().includes(query)
      || subjectName.toLocaleLowerCase().includes(query);
    const matchesStatus = sessionFilter === 'all' || (sessionFilter === 'completed' ? session.completed : !session.completed);
    const matchesPriority = priorityFilter === 'all' || (session.priority ?? 'medium') === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });
  const selectedWeekDates = useMemo(() => {
    const start = startOfWeek(selectedDate);
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });
  }, [selectedDate]);

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDate = new Date(year, month + 1, 0).getDate();
    const offset = (firstDay.getDay() + 1) % 7; // Saturday-first calendar
    const count = Math.ceil((offset + lastDate) / 7) * 7;
    return Array.from({ length: count }, (_, index) => {
      const dayNumber = index - offset + 1;
      const date = new Date(year, month, dayNumber);
      return { date, isCurrentMonth: date.getMonth() === month };
    });
  }, [currentMonth]);

  const openAddForm = () => {
    setEditingSession(null);
    setFormError('');
    reset({
      title: '', subjectId: subjects[0]?.id ?? '',
      startTime: dateTimeLocal(selectedDate, '09:00'),
      endTime: dateTimeLocal(selectedDate, '10:00'), notes: '', priority: 'medium',
    });
    setShowForm(true);
  };

  const openEditForm = (session: StudySession) => {
    setEditingSession(session);
    setFormError('');
    reset({
      title: session.title,
      subjectId: session.subjectId,
      startTime: toLocalDateTimeInput(session.startTime),
      endTime: toLocalDateTimeInput(session.endTime),
      notes: session.notes ?? '',
      priority: session.priority ?? 'medium',
    });
    setShowForm(true);
  };

  const onSubmit = (data: SessionForm) => {
    const start = new Date(data.startTime);
    const end = new Date(data.endTime);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      setFormError('تاریخ یا زمان واردشده معتبر نیست.');
      return;
    }
    const duration = Math.round((end.getTime() - start.getTime()) / 60000);
    if (!Number.isFinite(duration) || duration <= 0) {
      setFormError('زمان پایان باید بعد از زمان شروع باشد.');
      return;
    }
    if (duration > 1440) {
      setFormError('مدت هر جلسه نمی‌تواند بیشتر از ۲۴ ساعت باشد.');
      return;
    }
    const overlappingSession = sessions.find(session => {
      if (session.id === editingSession?.id) return false;
      const existingStart = new Date(session.startTime).getTime();
      const existingEnd = new Date(session.endTime).getTime();
      return Number.isFinite(existingStart) && Number.isFinite(existingEnd)
        && start.getTime() < existingEnd && end.getTime() > existingStart;
    });
    if (overlappingSession) {
      setFormError(`این بازه با جلسهٔ «${overlappingSession.title}» هم‌پوشانی دارد. زمان دیگری انتخاب کنید.`);
      return;
    }
    const sessionData = {
      title: data.title.trim(),
      subjectId: data.subjectId,
      startTime: start.toISOString(),
      endTime: end.toISOString(),
      duration,
      priority: data.priority,
      notes: data.notes?.trim() || undefined,
    };
    if (editingSession) {
      store.updateSession(editingSession.id, sessionData);
    } else {
      const newSession: StudySession = {
        id: generateId(), ...sessionData, completed: false, createdAt: new Date().toISOString(),
      };
      store.addSession(newSession);
    }
    setShowForm(false);
    setEditingSession(null);
    setFormError('');
  };

  const deleteSession = (sessionId: string) => {
    if (window.confirm('آیا از حذف این جلسه اطمینان دارید؟')) store.deleteSession(sessionId);
  };

  const toggleCompleted = (session: StudySession) => {
    store.updateSession(session.id, { completed: !session.completed });
  };

  const navigatePeriod = (direction: -1 | 1) => {
    if (view === 'month') {
      setCurrentMonth(current => new Date(current.getFullYear(), current.getMonth() + direction, 1));
      return;
    }
    const date = new Date(`${selectedDate}T12:00:00`);
    date.setDate(date.getDate() + direction * (view === 'week' ? 7 : 1));
    setSelectedDate(dateKey(date));
    setCurrentMonth(new Date(date.getFullYear(), date.getMonth(), 1));
  };

  const goToToday = () => {
    const today = getToday();
    setSelectedDate(today);
    setCurrentMonth(new Date());
  };

  const completedCount = sessions.filter(session => session.completed).length;
  const pendingCount = sessions.length - completedCount;
  const totalMinutes = sessions.reduce((sum, session) => sum + (Number.isFinite(session.duration) ? session.duration : 0), 0);
  const totalHours = Number((totalMinutes / 60).toFixed(1));
  const dayNames = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];
  const displayPeriod = view === 'month'
    ? currentMonth.toLocaleDateString('fa-IR', { month: 'long', year: 'numeric' })
    : view === 'week'
      ? `${selectedWeekDates[0].toLocaleDateString('fa-IR', { day: 'numeric', month: 'long' })} تا ${selectedWeekDates[6].toLocaleDateString('fa-IR', { day: 'numeric', month: 'long', year: 'numeric' })}`
      : formatDate(selectedDate);

  const renderSession = (session: StudySession) => {
    const subject = subjects.find(item => item.id === session.subjectId);
    return (
      <article key={session.id} className={cn('rounded-2xl border bg-white p-4 shadow-sm transition-shadow hover:shadow-md', session.completed ? 'border-teal-100 bg-teal-50/40' : 'border-neutral-200')}>
        <div className="flex items-start gap-3">
          <button type="button" onClick={() => toggleCompleted(session)} aria-label={session.completed ? `علامت‌گذاری ${session.title} به‌عنوان انجام‌نشده` : `علامت‌گذاری ${session.title} به‌عنوان انجام‌شده`} aria-pressed={session.completed} className="ui-glass-control ui-task-toggle mt-0.5">
            {session.completed ? <CheckCircle2 size={22} /> : <Circle size={22} className="text-neutral-400" />}
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className={cn('font-bold', session.completed ? 'text-neutral-500 line-through' : 'text-neutral-900')}>{session.title}</h3>
              {subject && <span className="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-700">{subject.name}</span>}
              {session.completed && <span className="rounded-full bg-teal-100 px-2 py-1 text-xs font-semibold text-teal-700">انجام‌شده</span>}
              <span className={cn('rounded-full px-2 py-1 text-xs font-semibold', session.priority === 'urgent' ? 'bg-red-100 text-red-800' : session.priority === 'high' ? 'bg-orange-100 text-orange-800' : session.priority === 'low' ? 'bg-teal-100 text-teal-800' : 'bg-amber-100 text-amber-800')}>{session.priority === 'urgent' ? 'فوری' : session.priority === 'high' ? 'بالا' : session.priority === 'low' ? 'کم' : 'متوسط'}</span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-500">
              <span className="inline-flex items-center gap-1.5"><Clock size={14} />{new Date(session.startTime).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })} تا {new Date(session.endTime).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}</span>
              <span>{session.duration} دقیقه</span>
            </div>
            {session.notes && <p className="mt-2 whitespace-pre-wrap text-sm text-neutral-600">{session.notes}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Button variant="glass" size="icon" aria-label={`ویرایش ${session.title}`} onClick={() => openEditForm(session)}><Edit2 size={17} /></Button>
            <Button variant="glass" size="icon" aria-label={`حذف ${session.title}`} className="text-red-600" onClick={() => deleteSession(session.id)}><Trash2 size={17} /></Button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-1 text-sm font-bold text-primary-700">برنامهٔ منظم، پیشرفت پایدار</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">برنامه‌ریزی مطالعاتی</h1>
          <p className="mt-1 text-sm text-neutral-500">{sessions.length} جلسه ثبت‌شده · {totalHours} ساعت زمان برنامه‌ریزی‌شده</p>
        </div>
        <div className="flex w-full gap-2 sm:w-auto">
          <Button variant="outline" onClick={goToToday} className="flex-1 sm:flex-none"><CalendarIcon size={16} />امروز</Button>
          <Button onClick={openAddForm} className="flex-1 sm:flex-none"><Plus size={17} />جلسه جدید</Button>
        </div>
      </header>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="خلاصه جلسات">
        {[
          { label: 'همهٔ جلسات', value: sessions.length, icon: CalendarIcon, tone: 'text-primary-700 bg-primary-50' },
          { label: 'در انتظار', value: pendingCount, icon: Circle, tone: 'text-amber-700 bg-amber-50' },
          { label: 'انجام‌شده', value: completedCount, icon: CheckCircle2, tone: 'text-teal-700 bg-teal-50' },
          { label: 'ساعت برنامه‌ریزی', value: totalHours, icon: Clock, tone: 'text-orange-700 bg-orange-50' },
        ].map(item => (
          <article key={item.label} className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
            <span className={cn('mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl', item.tone)}><item.icon size={20} /></span>
            <p className="text-sm text-neutral-500">{item.label}</p>
            <p className="mt-1 text-2xl font-extrabold tabular-nums text-neutral-900">{item.value}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="ui-segmented-control w-full sm:w-auto" role="group" aria-label="نوع نمایش تقویم">
            {(['day', 'week', 'month'] as const).map(item => (
              <button key={item} type="button" aria-pressed={view === item} onClick={() => setView(item)} className="ui-segmented-button flex-1 sm:flex-none">{item === 'day' ? 'روزانه' : item === 'week' ? 'هفتگی' : 'ماهانه'}</button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2 sm:justify-end">
            <Button variant="glass" size="icon" aria-label="بازهٔ قبلی" onClick={() => navigatePeriod(-1)}><ChevronRight size={19} /></Button>
            <span className="min-w-0 text-center text-sm font-bold text-neutral-800 sm:min-w-48">{displayPeriod}</span>
            <Button variant="glass" size="icon" aria-label="بازهٔ بعدی" onClick={() => navigatePeriod(1)}><ChevronLeft size={19} /></Button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:grid-cols-[minmax(0,1fr)_12rem_12rem]" aria-label="جستجو و فیلتر جلسه‌ها">
        <Input aria-label="جستجو در جلسه‌ها" placeholder="جستجو در عنوان، درس یا یادداشت جلسه..." value={searchQuery} onChange={event => setSearchQuery(event.target.value)} />
        <Select aria-label="فیلتر وضعیت جلسه‌ها" value={sessionFilter} onChange={event => setSessionFilter(event.target.value as typeof sessionFilter)} options={[
          { value: 'all', label: 'همهٔ جلسه‌ها' }, { value: 'pending', label: 'در انتظار' }, { value: 'completed', label: 'انجام‌شده' },
        ]} />
        <Select aria-label="فیلتر اولویت جلسه‌ها" value={priorityFilter} onChange={event => setPriorityFilter(event.target.value as typeof priorityFilter)} options={[
          { value: 'all', label: 'همهٔ اولویت‌ها' }, { value: 'urgent', label: 'فوری' }, { value: 'high', label: 'بالا' }, { value: 'medium', label: 'متوسط' }, { value: 'low', label: 'کم' },
        ]} />
      </section>

      {showForm && (
        <section className="rounded-2xl border border-primary-100 bg-white p-5 shadow-lg shadow-primary-900/5 sm:p-6" aria-labelledby="session-form-title">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 id="session-form-title" className="flex items-center gap-2 font-bold text-neutral-900">{editingSession ? <Edit2 size={18} /> : <Plus size={18} />}{editingSession ? 'ویرایش جلسه' : 'افزودن جلسه'}</h2>
            <Button variant="glass" size="icon" aria-label="بستن فرم" onClick={() => setShowForm(false)}><X size={18} /></Button>
          </div>
          {subjects.length === 0 && <p className="mb-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">برای ثبت جلسه ابتدا یک درس بسازید. <Link className="font-bold underline" to="/subjects">رفتن به بخش درس‌ها</Link></p>}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input label="عنوان جلسه" placeholder="مثلاً مرور فصل دوم فیزیک" {...register('title')} error={errors.title?.message} autoFocus />
            <Select label="درس" placeholder="انتخاب درس" options={subjects.map(subject => ({ value: subject.id, label: subject.name }))} {...register('subjectId')} error={errors.subjectId?.message} disabled={subjects.length === 0} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="زمان شروع" type="datetime-local" {...register('startTime')} error={errors.startTime?.message} />
              <Input label="زمان پایان" type="datetime-local" {...register('endTime')} error={errors.endTime?.message} />
            </div>
            <Select label="اولویت جلسه" options={[{ value: 'low', label: 'کم' }, { value: 'medium', label: 'متوسط' }, { value: 'high', label: 'بالا' }, { value: 'urgent', label: 'فوری' }]} {...register('priority')} error={errors.priority?.message} />
            <Textarea label="یادداشت (اختیاری)" placeholder="مباحث یا هدف این جلسه..." {...register('notes')} />
            {formError && <p className="text-sm font-medium text-red-600" role="alert">{formError}</p>}
            <div className="flex flex-col-reverse gap-2 border-t border-neutral-100 pt-4 sm:flex-row sm:justify-end">
              <Button variant="ghost" type="button" onClick={() => setShowForm(false)}>انصراف</Button>
              <Button type="submit" isLoading={isSubmitting} disabled={subjects.length === 0}>{editingSession ? 'ذخیره تغییرات' : 'ثبت جلسه'}</Button>
            </div>
          </form>
        </section>
      )}

      {view === 'month' && (
        <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5" aria-label="تقویم ماهانه">
          <div className="mb-2 grid grid-cols-7 gap-1">
            {dayNames.map(day => <div key={day} className="py-2 text-center text-[11px] font-bold text-neutral-500 sm:text-xs">{day}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map(({ date, isCurrentMonth }) => {
              const key = dateKey(date);
              const dateSessions = getFilteredDaySessions(key);
              const isToday = key === getToday();
              const selected = key === selectedDate;
              return (
                <button key={key} type="button" onClick={() => { setSelectedDate(key); setView('day'); }} aria-label={`${date.toLocaleDateString('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' })}، ${dateSessions.length} جلسه`} aria-pressed={selected} className={cn('ui-glass-control ui-calendar-day sm:min-h-28 sm:p-2', !isCurrentMonth && 'opacity-55', isToday && 'font-extrabold')}>
                  <span className={cn('inline-flex h-6 min-w-6 items-center justify-center rounded-lg text-xs sm:text-sm', isToday && 'bg-primary-600 text-white')}>{date.getDate().toLocaleString('fa-IR')}</span>
                  <span className="mt-1 hidden space-y-1 sm:block">
                    {dateSessions.slice(0, 2).map(session => <span key={session.id} className={cn('block truncate rounded px-1 py-0.5 text-[10px]', session.completed ? 'bg-teal-100 text-teal-800' : 'bg-primary-100 text-primary-800')}>{session.title}</span>)}
                    {dateSessions.length > 2 && <span className="block text-[10px] text-neutral-500">+{dateSessions.length - 2} مورد</span>}
                  </span>
                  {dateSessions.length > 0 && <span className="mx-auto mt-1 block h-1 w-1 rounded-full bg-primary-500 sm:hidden" />}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {view === 'day' && (
        <section className="space-y-3" aria-label="جلسات روز انتخاب‌شده">
          <div className="flex items-center justify-between gap-2 rounded-xl bg-primary-50 px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-bold text-primary-800"><CalendarDays size={18} />{formatDate(selectedDate)}</div>
            <span className="text-xs font-semibold text-primary-700">{getFilteredDaySessions(selectedDate).length} جلسه</span>
          </div>
          {getFilteredDaySessions(selectedDate).length === 0 ? (
            <div className="rounded-2xl border border-dashed border-neutral-300 bg-white px-5 py-12 text-center">
              <CalendarIcon size={36} className="mx-auto mb-3 text-neutral-300" />
              <p className="font-semibold text-neutral-700">برای این روز جلسه‌ای ثبت نشده است.</p>
              <p className="mt-1 text-sm text-neutral-500">می‌توانید برنامهٔ مطالعهٔ این روز را اضافه کنید.</p>
              <Button className="mt-4" onClick={openAddForm}><Plus size={16} />افزودن جلسه</Button>
            </div>
          ) : getFilteredDaySessions(selectedDate).map(renderSession)}
        </section>
      )}

      {view === 'week' && (
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-7" aria-label="برنامهٔ هفتگی">
          {selectedWeekDates.map(date => {
            const key = dateKey(date);
            const daySessions = getFilteredDaySessions(key);
            const selected = key === selectedDate;
            return (
              <article key={key} className={cn('min-w-0 rounded-2xl border bg-white p-3 shadow-sm', selected ? 'border-primary-300 ring-1 ring-primary-100' : 'border-neutral-200')}>
                <button type="button" onClick={() => setSelectedDate(key)} aria-pressed={selected} className="ui-glass-control ui-calendar-header-button">
                  <span className="text-sm font-bold text-neutral-800">{dayNames[(date.getDay() + 1) % 7]}</span>
                  <span className={cn('flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold', selected ? 'bg-primary-600 text-white' : 'bg-neutral-100 text-neutral-700')}>{date.getDate().toLocaleString('fa-IR')}</span>
                </button>
                <p className="mb-2 text-xs text-neutral-500">{daySessions.length} جلسه</p>
                {daySessions.length === 0 ? <p className="rounded-lg bg-neutral-50 p-2 text-xs text-neutral-400">بدون برنامه</p> : (
                  <div className="space-y-2">
                    {daySessions.map(session => (
                      <button key={session.id} type="button" onClick={() => { setSelectedDate(key); setView('day'); }} className={cn('ui-glass-control ui-calendar-event', session.completed && 'is-completed')}>
                        <span className="block font-bold">{new Date(session.startTime).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}</span>
                        <span className="mt-1 block line-clamp-2">{session.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
