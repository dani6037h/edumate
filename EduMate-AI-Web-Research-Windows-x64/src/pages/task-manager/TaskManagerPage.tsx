import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { store } from '../../store/appStore';
import { useAppStore } from '../../store/useAppStore';
import type { Task, Priority } from '../../types';
import { Button } from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui/Input';
import { cn } from '../../utils/classNames';
import { generateId, getToday, formatDate } from '../../utils/helpers';
import {
  Plus, Search, CheckCircle2, Circle, Trash2,
  Edit2, X, BookOpen, Clock, ListTodo,
} from 'lucide-react';

function isValidDateOnly(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

const taskSchema = z.object({
  title: z.string().trim().min(1, 'عنوان تکلیف الزامی است'),
  description: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  subjectId: z.string().optional(),
  dueDate: z.string().optional().refine(value => !value || isValidDateOnly(value), 'تاریخ مهلت معتبر نیست'),
  estimatedMinutes: z.number().int('زمان باید عدد صحیح باشد').min(1, 'زمان تخمینی باید حداقل ۱ دقیقه باشد').max(1440, 'زمان تخمینی نمی‌تواند بیشتر از ۲۴ ساعت باشد').optional(),
});
type TaskForm = z.infer<typeof taskSchema>;

export function TaskManagerPage() {
  const state = useAppStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const tasks = state.tasks;
  const subjects = state.subjects;
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'in-progress' | 'completed'>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | Priority>('all');
  const [sortMode, setSortMode] = useState<'due' | 'priority' | 'newest'>('due');
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<TaskForm>({
    resolver: zodResolver(taskSchema),
    defaultValues: { priority: 'medium', subjectId: '', dueDate: '', estimatedMinutes: undefined },
  });

  const filteredTasks = useMemo(() => tasks.filter(task => {
    const query = searchQuery.trim().toLocaleLowerCase();
    const matchesSearch = !query || task.title.toLocaleLowerCase().includes(query) || (task.description ?? '').toLocaleLowerCase().includes(query);
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  }).sort((a, b) => {
    if (a.status === 'completed' && b.status !== 'completed') return 1;
    if (a.status !== 'completed' && b.status === 'completed') return -1;
    if (sortMode === 'priority') {
      const rank: Record<Priority, number> = { urgent: 0, high: 1, medium: 2, low: 3 };
      return rank[a.priority] - rank[b.priority] || (a.dueDate ?? '9999-12-31').localeCompare(b.dueDate ?? '9999-12-31');
    }
    if (sortMode === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (a.dueDate && b.dueDate && a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate);
    if (a.dueDate && !b.dueDate) return -1;
    if (!a.dueDate && b.dueDate) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  }), [tasks, searchQuery, statusFilter, priorityFilter, sortMode]);

  const today = getToday();
  useEffect(() => {
    const targetId = searchParams.get('task');
    if (!targetId) return;
    const targetTask = tasks.find(task => task.id === targetId);
    if (!targetTask) return;
    setSearchQuery(targetTask.title);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.requestAnimationFrame(() => document.getElementById(`task-${targetId}`)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }));
    setSearchParams({}, { replace: true });
  }, [searchParams, setSearchParams, tasks]);
  const pendingCount = tasks.filter(task => task.status !== 'completed').length;
  const inProgressCount = tasks.filter(task => task.status === 'in-progress').length;
  const completedCount = tasks.filter(task => task.status === 'completed').length;
  const overdueCount = tasks.filter(task => task.status !== 'completed' && task.dueDate && task.dueDate < today).length;

  const openAddForm = () => {
    setEditingTask(null);
    reset({ title: '', description: '', priority: 'medium', subjectId: '', dueDate: '', estimatedMinutes: undefined });
    setShowForm(true);
  };
  const openEditForm = (task: Task) => {
    setEditingTask(task);
    reset({
      title: task.title,
      description: task.description ?? '',
      priority: task.priority,
      subjectId: task.subjectId ?? '',
      dueDate: task.dueDate ?? '',
      estimatedMinutes: task.estimatedMinutes,
    });
    setShowForm(true);
  };

  const onSubmit = (data: TaskForm) => {
    const taskData = {
      title: data.title.trim(),
      description: data.description?.trim() || undefined,
      priority: data.priority,
      subjectId: data.subjectId || undefined,
      dueDate: data.dueDate || undefined,
      estimatedMinutes: data.estimatedMinutes && Number.isFinite(data.estimatedMinutes) ? data.estimatedMinutes : undefined,
    };
    if (editingTask) store.updateTask(editingTask.id, taskData);
    else store.addTask({
      id: generateId(), ...taskData, status: 'pending', createdAt: new Date().toISOString(),
    });
    setShowForm(false);
    setEditingTask(null);
    reset({ priority: 'medium', subjectId: '', dueDate: '', estimatedMinutes: undefined });
  };

  const toggleStatus = (task: Task) => {
    const nextStatus = task.status === 'completed' ? 'pending' : 'completed';
    store.updateTask(task.id, { status: nextStatus, completedAt: nextStatus === 'completed' ? new Date().toISOString() : undefined });
  };
  const setTaskInProgress = (task: Task) => {
    store.updateTask(task.id, { status: task.status === 'in-progress' ? 'pending' : 'in-progress', completedAt: undefined });
  };
  const deleteTask = (taskId: string) => {
    if (window.confirm('آیا از حذف این تکلیف اطمینان دارید؟')) store.deleteTask(taskId);
  };

  const priorityConfig: Record<Priority, { label: string; color: string; bgColor: string }> = {
    low: { label: 'کم', color: 'text-teal-800', bgColor: 'bg-teal-100' },
    medium: { label: 'متوسط', color: 'text-amber-800', bgColor: 'bg-amber-100' },
    high: { label: 'بالا', color: 'text-orange-800', bgColor: 'bg-orange-100' },
    urgent: { label: 'فوری', color: 'text-red-800', bgColor: 'bg-red-100' },
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-1 text-sm font-bold text-primary-700">کارها را روشن و قابل مدیریت نگه دار</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">مدیریت تکالیف</h1>
          <p className="mt-1 text-sm text-neutral-500">{pendingCount} تکلیف باقی‌مانده · {completedCount} تکمیل‌شده از {tasks.length} مورد</p>
        </div>
        <Button onClick={openAddForm} className="w-full sm:w-auto"><Plus size={17} />تکلیف جدید</Button>
      </header>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5" aria-label="آمار تکالیف">
        {[
          { label: 'باقی‌مانده', value: pendingCount, icon: Circle, tone: 'bg-amber-50 text-amber-700' },
          { label: 'در حال انجام', value: inProgressCount, icon: Clock, tone: 'bg-blue-50 text-blue-700' },
          { label: 'انجام‌شده', value: completedCount, icon: CheckCircle2, tone: 'bg-teal-50 text-teal-700' },
          { label: 'گذشته از مهلت', value: overdueCount, icon: Clock, tone: 'bg-red-50 text-red-700' },
          { label: 'کل تکالیف', value: tasks.length, icon: ListTodo, tone: 'bg-primary-50 text-primary-700' },
        ].map(stat => (
          <article key={stat.label} className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
            <span className={cn('mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl', stat.tone)}><stat.icon size={20} /></span>
            <p className="text-sm text-neutral-500">{stat.label}</p>
            <p className="mt-1 text-2xl font-extrabold tabular-nums text-neutral-900">{stat.value}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} aria-hidden="true" />
            <Input aria-label="جستجو در تکالیف" placeholder="جستجو در عنوان یا توضیحات..." value={searchQuery} onChange={event => setSearchQuery(event.target.value)} className="pr-10" />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:w-[34rem]">
            <label className="block text-xs font-semibold text-neutral-500">وضعیت
              <select aria-label="فیلتر وضعیت تکالیف" value={statusFilter} onChange={event => setStatusFilter(event.target.value as typeof statusFilter)} className="mt-1 min-h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100">
                <option value="all">همه وضعیت‌ها</option><option value="pending">در انتظار</option><option value="in-progress">در حال انجام</option><option value="completed">انجام‌شده</option>
              </select>
            </label>
            <label className="block text-xs font-semibold text-neutral-500">اولویت
              <select aria-label="فیلتر اولویت تکالیف" value={priorityFilter} onChange={event => setPriorityFilter(event.target.value as typeof priorityFilter)} className="mt-1 min-h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100">
                <option value="all">همه اولویت‌ها</option><option value="urgent">فوری</option><option value="high">بالا</option><option value="medium">متوسط</option><option value="low">کم</option>
              </select>
            </label>
            <label className="col-span-2 block text-xs font-semibold text-neutral-500 sm:col-span-1">مرتب‌سازی
              <select aria-label="مرتب‌سازی تکالیف" value={sortMode} onChange={event => setSortMode(event.target.value as typeof sortMode)} className="mt-1 min-h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100">
                <option value="due">نزدیک‌ترین مهلت</option><option value="priority">بالاترین اولویت</option><option value="newest">جدیدترین</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      {showForm && (
        <section className="rounded-2xl border border-primary-100 bg-white p-5 shadow-lg shadow-primary-900/5 sm:p-6" aria-labelledby="task-form-title">
          <div className="mb-5 flex items-center justify-between">
            <h2 id="task-form-title" className="flex items-center gap-2 font-bold text-neutral-900">{editingTask ? <Edit2 size={18} /> : <Plus size={18} />}{editingTask ? 'ویرایش تکلیف' : 'افزودن تکلیف'}</h2>
            <Button variant="glass" size="icon" aria-label="بستن فرم" onClick={() => setShowForm(false)}><X size={18} /></Button>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input label="عنوان تکلیف" placeholder="مثلاً حل تمرین فصل سوم ریاضی" {...register('title')} error={errors.title?.message} autoFocus />
            <Textarea label="توضیحات (اختیاری)" placeholder="جزئیات یا منابع موردنیاز..." {...register('description')} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Select label="اولویت" options={[
                { value: 'low', label: 'کم' }, { value: 'medium', label: 'متوسط' },
                { value: 'high', label: 'بالا' }, { value: 'urgent', label: 'فوری' },
              ]} {...register('priority')} error={errors.priority?.message} />
              <Input label="مهلت انجام (اختیاری)" type="date" {...register('dueDate')} error={errors.dueDate?.message} />
              <Select label="درس مرتبط (اختیاری)" options={[{ value: '', label: 'بدون درس مشخص' }, ...subjects.map(subject => ({ value: subject.id, label: subject.name }))]} {...register('subjectId')} />
              <Input label="زمان تخمینی (دقیقه، اختیاری)" type="number" min={1} max={1440} placeholder="مثلاً ۴۵" {...register('estimatedMinutes', { setValueAs: value => value === '' ? undefined : Number(value) })} error={errors.estimatedMinutes?.message} />
            </div>
            <div className="flex flex-col-reverse gap-2 border-t border-neutral-100 pt-4 sm:flex-row sm:justify-end">
              <Button variant="ghost" type="button" onClick={() => setShowForm(false)}>انصراف</Button>
              <Button type="submit" isLoading={isSubmitting}>{editingTask ? 'ذخیره تغییرات' : 'ثبت تکلیف'}</Button>
            </div>
          </form>
        </section>
      )}

      {filteredTasks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-white px-5 py-12 text-center">
          <CheckCircle2 size={38} className="mx-auto mb-3 text-neutral-300" />
          <p className="font-semibold text-neutral-700">{searchQuery ? 'تکلیفی با این عبارت و فیلترها پیدا نشد.' : priorityFilter !== 'all' ? 'تکلیفی با این اولویت پیدا نشد.' : statusFilter === 'completed' ? 'هنوز تکلیفی تکمیل نشده است.' : statusFilter === 'pending' ? 'تکلیف در انتظاری وجود ندارد.' : statusFilter === 'in-progress' ? 'تکلیفی در حال انجام نیست.' : 'هنوز تکلیفی ثبت نشده است.'}</p>
          {(searchQuery || statusFilter !== 'all' || priorityFilter !== 'all') && <Button variant="outline" className="mt-4" onClick={() => { setSearchQuery(''); setStatusFilter('all'); setPriorityFilter('all'); setSortMode('due'); }}>پاک کردن فیلترها</Button>}
          {!searchQuery && statusFilter === 'all' && <Button className="mt-4" onClick={openAddForm}><Plus size={16} />افزودن اولین تکلیف</Button>}
        </div>
      ) : (
        <section className="space-y-3" aria-label="فهرست تکالیف">
          {filteredTasks.map(task => {
            const subject = subjects.find(item => item.id === task.subjectId);
            const priority = priorityConfig[task.priority];
            const isOverdue = Boolean(task.dueDate && task.dueDate < today && task.status !== 'completed');
            return (
              <article key={task.id} id={`task-${task.id}`} className={cn('rounded-2xl border bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5', isOverdue ? 'border-amber-200' : 'border-neutral-200', task.status === 'completed' && 'bg-neutral-50')}>
                <div className="flex items-start gap-3">
                  <button type="button" onClick={() => toggleStatus(task)} aria-label={task.status === 'completed' ? `بازگرداندن ${task.title} به فهرست باقی‌مانده` : `علامت‌گذاری ${task.title} به‌عنوان انجام‌شده`} aria-pressed={task.status === 'completed'} className="ui-glass-control ui-task-toggle">
                    {task.status === 'completed' ? <CheckCircle2 size={22} /> : <Circle size={22} className="text-neutral-400" />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className={cn('font-bold', task.status === 'completed' ? 'text-neutral-500 line-through' : 'text-neutral-900')}>{task.title}</h3>
                      <span className={cn('rounded-full px-2.5 py-1 text-xs font-bold', priority.bgColor, priority.color)}>{priority.label}</span>
                      {isOverdue && <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700">گذشته از مهلت</span>}
                      {task.status === 'in-progress' && <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">در حال انجام</span>}
                    </div>
                    {task.description && <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{task.description}</p>}
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-500 sm:text-sm">
                      {task.subjectId && <span className="inline-flex items-center gap-1.5"><BookOpen size={14} />{subject?.name ?? 'درس حذف‌شده'}</span>}
                      {task.dueDate && <span className={cn('inline-flex items-center gap-1.5', isOverdue && 'font-semibold text-red-700')}><Clock size={14} />مهلت: {formatDate(task.dueDate)}</span>}
                      {task.estimatedMinutes && <span>{task.estimatedMinutes} دقیقه تخمینی</span>}
                    </div>
                    {task.status !== 'completed' && <Button size="sm" variant="outline" className="mt-3" onClick={() => setTaskInProgress(task)}><Clock size={14} />{task.status === 'in-progress' ? 'بازگشت به انتظار' : 'شروع تکلیف'}</Button>}
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <Button variant="glass" size="icon" aria-label={`ویرایش ${task.title}`} onClick={() => openEditForm(task)}><Edit2 size={17} /></Button>
                    <Button variant="glass" size="icon" aria-label={`حذف ${task.title}`} className="text-red-600" onClick={() => deleteTask(task.id)}><Trash2 size={17} /></Button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
