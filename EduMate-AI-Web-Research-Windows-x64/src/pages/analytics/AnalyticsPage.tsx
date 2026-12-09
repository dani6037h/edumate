import { useMemo } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Clock, TrendingUp, CheckCircle2, Target, Calendar } from 'lucide-react';

export function AnalyticsPage() {
  const state = useAppStore();
  const stats = useMemo(() => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekStart = new Date(todayStart);
    weekStart.setDate(weekStart.getDate() - 6);
    const monthStart = new Date(todayStart);
    monthStart.setDate(monthStart.getDate() - 29);
    const completedSessions = state.sessions.filter(session => session.completed
      && Number.isFinite(new Date(session.startTime).getTime())
      && new Date(session.startTime).getTime() <= now.getTime()
      && Number.isFinite(session.duration) && session.duration > 0);
    const sessionsInRange = (start: Date) => completedSessions.filter(session => {
      const timestamp = new Date(session.startTime).getTime();
      return timestamp >= start.getTime() && timestamp <= now.getTime();
    });
    const sumMinutes = (sessions: typeof state.sessions) => sessions.reduce((sum, session) => sum + (Number.isFinite(session.duration) ? session.duration : 0), 0);
    const todaySessions = sessionsInRange(todayStart);
    const weekSessions = sessionsInRange(weekStart);
    const monthSessions = sessionsInRange(monthStart);

    const dailyData = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(todayStart);
      date.setDate(todayStart.getDate() - (6 - index));
      const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
      const minutes = completedSessions.filter(session => {
        const sessionDate = new Date(session.startTime);
        return `${sessionDate.getFullYear()}-${sessionDate.getMonth()}-${sessionDate.getDate()}` === key;
      }).reduce((sum, session) => sum + session.duration, 0);
      return { date: date.toLocaleDateString('fa-IR', { weekday: 'short' }), hours: Number((minutes / 60).toFixed(1)) };
    });

    const subjectMinutes = new Map<string, number>();
    for (const session of monthSessions) {
      if (!session.subjectId) continue;
      subjectMinutes.set(session.subjectId, (subjectMinutes.get(session.subjectId) ?? 0) + Math.max(0, session.duration));
    }
    const subjectData = state.subjects.map(subject => ({
      name: subject.name,
      hours: Number(((subjectMinutes.get(subject.id) ?? 0) / 60).toFixed(1)),
      color: subject.color,
    })).filter(subject => subject.hours > 0);
    const recentAttempts = [...state.attempts].sort((a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()).slice(-8).map(attempt => ({
      score: attempt.score,
      date: new Date(attempt.completedAt).toLocaleDateString('fa-IR', { month: 'numeric', day: 'numeric' }),
    }));
    const avgScore = state.attempts.length ? Math.round(state.attempts.reduce((sum, attempt) => sum + attempt.score, 0) / state.attempts.length) : 0;

    return {
      todayMinutes: sumMinutes(todaySessions), weekMinutes: sumMinutes(weekSessions), monthMinutes: sumMinutes(monthSessions),
      completedTasks: state.tasks.filter(task => task.status === 'completed').length,
      pendingTasks: state.tasks.filter(task => task.status !== 'completed').length,
      dailyData, subjectData, recentAttempts, totalSessions: monthSessions.length, avgScore,
    };
  }, [state.sessions, state.tasks, state.subjects, state.attempts]);

  const cards = [
    { icon: Clock, label: 'مطالعهٔ امروز', value: `${(stats.todayMinutes / 60).toFixed(1)} ساعت`, note: 'جلسات تکمیل‌شده', color: 'text-primary-700', bg: 'bg-primary-50' },
    { icon: TrendingUp, label: 'مطالعهٔ ۷ روز اخیر', value: `${(stats.weekMinutes / 60).toFixed(1)} ساعت`, note: 'مجموع زمان تکمیل‌شده', color: 'text-teal-700', bg: 'bg-teal-50' },
    { icon: Calendar, label: 'مطالعهٔ ۳۰ روز اخیر', value: `${(stats.monthMinutes / 60).toFixed(1)} ساعت`, note: 'مجموع زمان تکمیل‌شده', color: 'text-orange-700', bg: 'bg-orange-50' },
    { icon: CheckCircle2, label: 'تکالیف انجام‌شده', value: stats.completedTasks.toString(), note: `${stats.pendingTasks} تکلیف باقی‌مانده`, color: 'text-amber-700', bg: 'bg-amber-50' },
    { icon: Target, label: 'میانگین نمرهٔ آزمون', value: state.attempts.length ? `${stats.avgScore}٪` : '—', note: `${state.attempts.length} تلاش ثبت‌شده`, color: 'text-violet-700', bg: 'bg-violet-50' },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header><p className="mb-1 text-sm font-bold text-primary-700">بر پایهٔ داده‌های واقعی ثبت‌شده</p><h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">آمار و تحلیل</h1><p className="mt-1 text-sm text-neutral-500">شاخص‌ها فقط از جلسه‌های تکمیل‌شده و آزمون‌های ثبت‌شده محاسبه می‌شوند.</p></header>

      <section aria-label="شاخص‌های عملکرد" className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5 lg:gap-4">
        {cards.map(card => <article key={card.label} className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5"><div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${card.bg}`}><card.icon className={card.color} size={20} aria-hidden="true" /></div><p className="text-sm text-neutral-500">{card.label}</p><p className="mt-1 text-xl font-extrabold tabular-nums text-neutral-900 sm:text-2xl">{card.value}</p><p className="mt-1 text-xs text-neutral-500">{card.note}</p></article>)}
      </section>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
          <h2 className="mb-1 font-bold text-neutral-900">زمان مطالعه در ۷ روز اخیر</h2><p className="mb-4 text-xs text-neutral-500">فقط جلسه‌هایی که به‌عنوان انجام‌شده علامت خورده‌اند.</p>
          <div className="h-[250px] w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={stats.dailyData} margin={{ top: 8, right: 4, left: 0, bottom: 4 }}><CartesianGrid strokeDasharray="3 3" stroke="#e8ebf2" vertical={false} /><XAxis dataKey="date" tick={{ fontSize: 12, fill: '#667085' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 11, fill: '#667085' }} axisLine={false} tickLine={false} width={34} /><Tooltip formatter={(value) => [`${String(value ?? 0)} ساعت`, 'مدت مطالعه']} /><Bar dataKey="hours" fill="#4f46e5" radius={[7, 7, 0, 0]} maxBarSize={34} /></BarChart></ResponsiveContainer></div>
        </section>

        <section className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
          <h2 className="mb-1 font-bold text-neutral-900">توزیع زمان بین درس‌ها</h2><p className="mb-4 text-xs text-neutral-500">۳۰ روز اخیر · بر اساس جلسات تکمیل‌شده</p>
          {stats.subjectData.length ? <><div className="h-[250px] w-full"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={stats.subjectData} cx="50%" cy="50%" innerRadius={58} outerRadius={88} paddingAngle={4} dataKey="hours" nameKey="name">{stats.subjectData.map(subject => <Cell key={subject.name} fill={subject.color} />)}</Pie><Tooltip formatter={(value) => [`${String(value ?? 0)} ساعت`, 'زمان ثبت‌شده']} /></PieChart></ResponsiveContainer></div><div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2">{stats.subjectData.map(subject => <span key={subject.name} className="flex items-center gap-2 text-xs text-neutral-600"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: subject.color }} aria-hidden="true" />{subject.name} · {subject.hours} ساعت</span>)}</div></> : <div className="flex h-[250px] items-center justify-center text-center text-sm text-neutral-500">هنوز زمان مطالعهٔ تکمیل‌شده‌ای برای درس‌ها ثبت نشده است.</div>}
        </section>
      </div>

      {stats.recentAttempts.length > 0 && <section className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5"><h2 className="mb-4 font-bold text-neutral-900">روند نمرهٔ آزمون‌ها</h2><div className="h-[220px] w-full"><ResponsiveContainer width="100%" height="100%"><LineChart data={stats.recentAttempts} margin={{ top: 6, right: 4, left: 0, bottom: 4 }}><CartesianGrid strokeDasharray="3 3" stroke="#e8ebf2" /><XAxis dataKey="date" tick={{ fontSize: 11, fill: '#667085' }} /><YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#667085' }} width={32} /><Tooltip formatter={(value) => [`${String(value ?? 0)}٪`, 'نمره']} /><Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={2.5} dot={{ r: 4, fill: '#4f46e5' }} /></LineChart></ResponsiveContainer></div></section>}

      {stats.totalSessions === 0 && stats.recentAttempts.length === 0 && <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-10 text-center"><Target className="mx-auto mb-3 text-neutral-300" size={40} aria-hidden="true" /><p className="font-semibold text-neutral-700">هنوز دادهٔ کافی برای تحلیل وجود ندارد.</p><p className="mt-1 text-sm text-neutral-500">بعد از تکمیل جلسه‌های مطالعه و ثبت آزمون‌ها، نمودارها اینجا نمایش داده می‌شوند.</p></div>}
    </div>
  );
}
