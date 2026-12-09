import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import {
  Clock, CheckCircle2, AlertCircle, TrendingUp, Calendar,
  BookOpen, Plus, ListTodo, MessageSquare, Target,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { formatTime, getToday } from '../../utils/helpers';

export function DashboardPage() {
  const navigate = useNavigate();
  const state = useAppStore();
  const today = getToday();

  const stats = useMemo(() => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const completedTasks = state.tasks.filter(task => task.status === 'completed');
    const pendingTasks = state.tasks.filter(task => task.status !== 'completed');
    const overdueTasks = pendingTasks.filter(task => task.dueDate && task.dueDate < today);
    const completedSessions = state.sessions.filter(session => {
      const timestamp = new Date(session.startTime).getTime();
      return session.completed && Number.isFinite(timestamp) && timestamp <= now.getTime()
        && Number.isFinite(session.duration) && session.duration > 0;
    });
    const durationInRange = (start: Date) => completedSessions
      .filter(session => new Date(session.startTime).getTime() >= start.getTime())
      .reduce((total, session) => total + session.duration, 0);
    const todayMinutes = durationInRange(todayStart);

    const weekStart = new Date(todayStart);
    weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 1) % 7));
    const weekMinutes = durationInRange(weekStart);
    const weeklyGoalMinutes = state.subjects.reduce((total, subject) => total + Math.max(0, subject.weeklyGoalHours) * 60, 0);
    const weeklyGoalPercent = weeklyGoalMinutes > 0 ? Math.min(100, Math.round((weekMinutes / weeklyGoalMinutes) * 100)) : 0;

    const studyDayKeys = new Set(completedSessions.map(session => {
      const date = new Date(session.startTime);
      return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    }));
    const todayKey = (date: Date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    const streakCursor = new Date(todayStart);
    if (!studyDayKeys.has(todayKey(streakCursor))) streakCursor.setDate(streakCursor.getDate() - 1);
    let streakDays = 0;
    while (studyDayKeys.has(todayKey(streakCursor))) {
      streakDays += 1;
      streakCursor.setDate(streakCursor.getDate() - 1);
      if (streakDays > 3650) break;
    }

    const weeklyMinutesBySubject = new Map<string, number>();
    for (const session of completedSessions) {
      const timestamp = new Date(session.startTime).getTime();
      if (timestamp >= weekStart.getTime() && session.subjectId) {
        weeklyMinutesBySubject.set(session.subjectId, (weeklyMinutesBySubject.get(session.subjectId) ?? 0) + session.duration);
      }
    }
    const subjectProgress = state.subjects.map(subject => {
      const minutes = weeklyMinutesBySubject.get(subject.id) ?? 0;
      const goalMinutes = Math.max(1, subject.weeklyGoalHours * 60);
      return { id: subject.id, name: subject.name, minutes, percent: Math.min(100, Math.round((minutes / goalMinutes) * 100)), goalHours: subject.weeklyGoalHours, color: subject.color };
    });

    return {
      todayMinutes, weekMinutes, weeklyGoalMinutes, weeklyGoalPercent, streakDays,
      completedTasks: completedTasks.length, pendingTasks: pendingTasks.length,
      overdueTasks: overdueTasks.length, subjectProgress,
    };
  }, [state.tasks, state.sessions, state.subjects, today]);

  const recentTasks = useMemo(() => [...state.tasks]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5), [state.tasks]);

  const upcomingSessions = useMemo(() => state.sessions
    .filter(session => !session.completed && new Date(session.startTime).getTime() >= Date.now())
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
    .slice(0, 5), [state.sessions]);

  const upcomingDeadlines = useMemo(() => state.tasks
    .filter(task => task.status !== 'completed' && task.dueDate && task.dueDate >= today)
    .sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? ''))
    .slice(0, 5), [state.tasks, today]);

  const priorityColors: Record<string, string> = {
    low: 'bg-teal-100 text-teal-800',
    medium: 'bg-amber-100 text-amber-800',
    high: 'bg-red-100 text-red-800',
    urgent: 'bg-red-200 text-red-900',
  };

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">
            سلام، {state.profile?.userName || 'دانشجو'}
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {new Date().toLocaleDateString('fa-IR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <Button onClick={() => navigate('/tasks')} className="w-full sm:w-auto">
          <Plus size={17} aria-hidden="true" />
          تکلیف جدید
        </Button>
      </div>

      <section aria-label="خلاصه عملکرد" className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5 lg:gap-4">
        {[
          { icon: Clock, label: 'مطالعهٔ تکمیل‌شده امروز', value: formatTime(stats.todayMinutes), color: 'text-primary-700', bg: 'bg-primary-50' },
          { icon: CheckCircle2, label: 'تکالیف انجام‌شده', value: stats.completedTasks.toString(), color: 'text-teal-700', bg: 'bg-teal-50' },
          { icon: AlertCircle, label: 'تکالیف باقی‌مانده', value: stats.pendingTasks.toString(), color: 'text-amber-700', bg: 'bg-amber-50' },
          { icon: TrendingUp, label: 'مطالعهٔ تکمیل‌شده این هفته', value: formatTime(stats.weekMinutes), color: 'text-orange-700', bg: 'bg-orange-50' },
          { icon: Target, label: 'روزهای پیاپی مطالعه', value: `${stats.streakDays} روز`, color: 'text-violet-700', bg: 'bg-violet-50' },
        ].map(stat => (
          <article key={stat.label} className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
            <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg}`}>
              <stat.icon className={stat.color} size={20} aria-hidden="true" />
            </div>
            <p className="text-sm text-neutral-500">{stat.label}</p>
            <p className="mt-1 text-xl font-extrabold tabular-nums text-neutral-900">{stat.value}</p>
          </article>
        ))}
      </section>

      {stats.overdueTasks > 0 && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-900" role="status">
          <span className="text-sm font-semibold">{stats.overdueTasks} تکلیف از مهلت تعیین‌شده گذشته است.</span>
          <Button size="sm" variant="outline" onClick={() => navigate('/tasks')}>بررسی تکالیف</Button>
        </div>
      )}

      {stats.subjectProgress.length > 0 && (
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5" aria-labelledby="weekly-goals-heading">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div><h2 id="weekly-goals-heading" className="font-bold text-neutral-900">هدف هفتگی مطالعه</h2><p className="mt-1 text-xs text-neutral-500">پیشرفت بر اساس جلسه‌های تکمیل‌شده از ابتدای هفته</p></div>
            <span className="text-sm font-extrabold tabular-nums text-primary-700">{stats.weeklyGoalPercent}٪ کل اهداف</span>
          </div>
          <div className="mb-5 h-2.5 overflow-hidden rounded-full bg-neutral-100" role="progressbar" aria-label="پیشرفت مجموع هدف هفتگی" aria-valuemin={0} aria-valuemax={100} aria-valuenow={stats.weeklyGoalPercent}>
            <div className="h-full rounded-full bg-primary-600 transition-[width] duration-300" style={{ width: `${stats.weeklyGoalPercent}%` }} />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {stats.subjectProgress.map(subject => (
              <div key={subject.id} className="rounded-xl bg-neutral-50 p-3">
                <div className="mb-2 flex items-center justify-between gap-2"><span className="truncate text-sm font-bold text-neutral-800">{subject.name}</span><span className="shrink-0 text-xs tabular-nums text-neutral-500">{(subject.minutes / 60).toFixed(1)} / {subject.goalHours} ساعت</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-neutral-200" role="progressbar" aria-label={`پیشرفت هدف ${subject.name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={subject.percent}><div className="h-full rounded-full" style={{ width: `${subject.percent}%`, backgroundColor: subject.color }} /></div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-neutral-100 p-4">
            <div className="flex items-center gap-2">
              <ListTodo className="text-primary-600" size={20} aria-hidden="true" />
              <h2 className="font-bold text-neutral-900">تکالیف اخیر</h2>
            </div>
            <Button size="sm" variant="ghost" onClick={() => navigate('/tasks')}>مشاهده همه</Button>
          </div>
          <div className="space-y-2 p-4">
            {recentTasks.length === 0 ? (
              <div className="py-8 text-center text-neutral-500">
                <ListTodo size={36} className="mx-auto mb-2 text-neutral-300" aria-hidden="true" />
                <p>هنوز تکلیفی ثبت نشده است.</p>
              </div>
            ) : recentTasks.map(task => (
              <div key={task.id} className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-neutral-50">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${task.status === 'completed' ? 'bg-teal-500' : task.status === 'in-progress' ? 'bg-amber-500' : 'bg-neutral-300'}`} aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className={`truncate text-sm font-semibold ${task.status === 'completed' ? 'text-neutral-400 line-through' : 'text-neutral-900'}`}>{task.title}</p>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    {task.subjectId && 'درس مرتبط'}
                    {task.subjectId && task.dueDate && ' · '}
                    {task.dueDate && `مهلت: ${new Date(`${task.dueDate}T12:00:00`).toLocaleDateString('fa-IR')}`}
                  </p>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-1 text-xs font-semibold ${priorityColors[task.priority]}`}>
                  {task.priority === 'low' ? 'کم' : task.priority === 'medium' ? 'متوسط' : task.priority === 'high' ? 'بالا' : 'فوری'}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-neutral-100 p-4">
            <div className="flex items-center gap-2">
              <Calendar className="text-primary-600" size={20} aria-hidden="true" />
              <h2 className="font-bold text-neutral-900">جلسات پیشِ رو</h2>
            </div>
            <Button size="sm" variant="ghost" onClick={() => navigate('/study-planner')}>مشاهده همه</Button>
          </div>
          <div className="space-y-2 p-4">
            {upcomingSessions.length === 0 ? (
              <div className="py-8 text-center text-neutral-500">
                <Calendar size={36} className="mx-auto mb-2 text-neutral-300" aria-hidden="true" />
                <p>جلسهٔ آینده‌ای برنامه‌ریزی نشده است.</p>
              </div>
            ) : upcomingSessions.map(session => (
              <div key={session.id} className="rounded-xl bg-neutral-50 p-3">
                <p className="font-semibold text-neutral-900">{session.title}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-500">
                  <span>{new Date(session.startTime).toLocaleString('fa-IR', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                  <span>{formatTime(session.duration)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm" aria-labelledby="deadlines-heading">
        <div className="flex items-center justify-between border-b border-neutral-100 p-4"><div className="flex items-center gap-2"><Clock className="text-primary-600" size={20} aria-hidden="true" /><h2 id="deadlines-heading" className="font-bold text-neutral-900">مهلت‌های پیشِ رو</h2></div><Button size="sm" variant="ghost" onClick={() => navigate('/tasks')}>مدیریت تکالیف</Button></div>
        <div className="space-y-2 p-4">
          {upcomingDeadlines.length === 0 ? <p className="py-6 text-center text-sm text-neutral-500">مهلت نزدیکی برای تکالیف ثبت نشده است.</p> : upcomingDeadlines.map(task => <div key={task.id} className="flex items-center justify-between gap-3 rounded-xl bg-neutral-50 p-3"><span className="min-w-0 truncate text-sm font-semibold text-neutral-800">{task.title}</span><span className="shrink-0 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800">{new Date(`${task.dueDate}T12:00:00`).toLocaleDateString('fa-IR', { month: 'short', day: 'numeric' })}</span></div>)}
        </div>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
        <h2 className="mb-4 font-bold text-neutral-900">دسترسی سریع</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: ListTodo, label: 'افزودن تکلیف', path: '/tasks' },
            { icon: Calendar, label: 'برنامه‌ریزی', path: '/study-planner' },
            { icon: BookOpen, label: 'مدیریت درس‌ها', path: '/subjects' },
            { icon: MessageSquare, label: 'دستیار هوشمند', path: '/ai-assistant' },
          ].map(action => (
            <button
              key={action.path}
              type="button"
              onClick={() => navigate(action.path)}
              className="ui-glass-control ui-glass-tile"
            >
              <action.icon className="text-primary-600" size={23} aria-hidden="true" />
              <span className="text-sm font-semibold text-neutral-700">{action.label}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
