import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { store } from '../../store/appStore';
import { useAppStore } from '../../store/useAppStore';
import type { Subject } from '../../types';
import { Button } from '../../components/ui/Button';
import { Input, Textarea } from '../../components/ui/Input';
import { generateId } from '../../utils/helpers';
import { Plus, Trash2, Edit2, X, BookOpen, Clock, Search } from 'lucide-react';

const subjectSchema = z.object({
  name: z.string().trim().min(1, 'نام درس الزامی است'),
  description: z.string().optional(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'رنگ نامعتبر است'),
  icon: z.string().optional(),
  professor: z.string().optional(),
  weeklyGoalHours: z.number().min(1, 'حداقل ۱ ساعت').max(40, 'حداکثر ۴۰ ساعت'),
});
type SubjectForm = z.infer<typeof subjectSchema>;
const COLORS = ['#4f46e5', '#7c3aed', '#db2777', '#dc2626', '#d97706', '#0d9488', '#0891b2', '#2563eb', '#6366f1', '#ea580c', '#059669', '#475569'];

export function SubjectsPage() {
  const state = useAppStore();
  const subjects = state.subjects;
  const [showForm, setShowForm] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { register, handleSubmit, reset, setValue, watch, formState: { errors, isSubmitting } } = useForm<SubjectForm>({
    resolver: zodResolver(subjectSchema),
    defaultValues: { color: COLORS[0], icon: 'BookOpen', weeklyGoalHours: 5 },
  });
  const selectedColor = watch('color');

  const weeklyHoursBySubject = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    start.setDate(start.getDate() - ((start.getDay() + 1) % 7));
    const totals = new Map<string, number>();
    for (const session of state.sessions) {
      const started = new Date(session.startTime);
      if (session.completed && started >= start && started <= now) {
        totals.set(session.subjectId, (totals.get(session.subjectId) ?? 0) + session.duration);
      }
    }
    return totals;
  }, [state.sessions]);

  const filteredSubjects = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase();
    return [...subjects].filter(subject => !query || subject.name.toLocaleLowerCase().includes(query) || (subject.description ?? '').toLocaleLowerCase().includes(query) || (subject.professor ?? '').toLocaleLowerCase().includes(query))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [subjects, searchQuery]);

  const openAddForm = () => {
    setEditingSubject(null);
    reset({ name: '', description: '', professor: '', color: COLORS[0], icon: 'BookOpen', weeklyGoalHours: 5 });
    setShowForm(true);
  };
  const openEditForm = (subject: Subject) => {
    setEditingSubject(subject);
    reset({ name: subject.name, description: subject.description ?? '', color: subject.color, icon: subject.icon, professor: subject.professor ?? '', weeklyGoalHours: subject.weeklyGoalHours });
    setShowForm(true);
  };
  const onSubmit = (data: SubjectForm) => {
    const updates = { ...data, name: data.name.trim(), description: data.description?.trim() || undefined, professor: data.professor?.trim() || undefined };
    if (editingSubject) store.updateSubject(editingSubject.id, updates);
    else {
      const now = new Date().toISOString();
      const subject: Subject = { id: generateId(), ...updates, icon: data.icon || 'BookOpen', totalHoursSpent: 0, createdAt: now, updatedAt: now };
      store.addSubject(subject);
    }
    setShowForm(false);
    setEditingSubject(null);
  };
  const deleteSubject = (id: string) => {
    if (window.confirm('با حذف این درس، ارتباط آن با تکالیف، جلسه‌ها، یادداشت‌ها و آزمون‌ها نیز برداشته می‌شود. ادامه می‌دهید؟')) store.deleteSubject(id);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-1 text-sm font-bold text-primary-700">محتوای درسی را یک‌جا مدیریت کن</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">درس‌ها</h1>
          <p className="mt-1 text-sm text-neutral-500">{subjects.length} درس ثبت‌شده</p>
        </div>
        <Button onClick={openAddForm} className="w-full sm:w-auto"><Plus size={17} />درس جدید</Button>
      </header>

      <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className="relative">
          <Search className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} aria-hidden="true" />
          <Input aria-label="جستجو در درس‌ها" placeholder="جستجو بر اساس نام درس، توضیحات یا استاد..." value={searchQuery} onChange={event => setSearchQuery(event.target.value)} className="pr-10" />
        </div>
      </section>

      {filteredSubjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-white px-5 py-12 text-center">
          <BookOpen size={40} className="mx-auto mb-3 text-neutral-300" />
          <p className="font-semibold text-neutral-700">{subjects.length === 0 ? 'هنوز درسی ثبت نکرده‌اید.' : 'درسی با این عبارت پیدا نشد.'}</p>
          <p className="mt-1 text-sm text-neutral-500">{subjects.length === 0 ? 'برای شروع، اولین درس خود را اضافه کنید.' : 'عبارت جستجو را تغییر دهید یا پاک کنید.'}</p>
          {subjects.length === 0 ? <Button className="mt-4" onClick={openAddForm}><Plus size={16} />افزودن اولین درس</Button> : <Button className="mt-4" variant="outline" onClick={() => setSearchQuery('')}>پاک کردن جستجو</Button>}
        </div>
      ) : (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="فهرست درس‌ها">
          {filteredSubjects.map(subject => {
            const hoursThisWeek = Number(((weeklyHoursBySubject.get(subject.id) ?? 0) / 60).toFixed(1));
            const progress = Math.min(100, Math.max(0, (hoursThisWeek / Math.max(subject.weeklyGoalHours, 1)) * 100));
            return (
              <article key={subject.id} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: `${subject.color}18`, color: subject.color }}><BookOpen size={23} /></span>
                  <div className="flex items-center gap-1">
                    <Button size="icon" variant="glass" aria-label={`ویرایش درس ${subject.name}`} onClick={() => openEditForm(subject)}><Edit2 size={17} /></Button>
                    <Button size="icon" variant="glass" aria-label={`حذف درس ${subject.name}`} className="text-red-600" onClick={() => deleteSubject(subject.id)}><Trash2 size={17} /></Button>
                  </div>
                </div>
                <h2 className="mt-4 text-lg font-extrabold text-neutral-900">{subject.name}</h2>
                {subject.description && <p className="mt-1 line-clamp-2 text-sm text-neutral-500">{subject.description}</p>}
                {subject.professor && <p className="mt-2 text-sm text-neutral-600">استاد: {subject.professor}</p>}
                <div className="mt-5 border-t border-neutral-100 pt-4">
                  <div className="mb-2 flex items-center justify-between gap-2 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-neutral-500"><Clock size={14} />مطالعهٔ تکمیل‌شدهٔ این هفته</span>
                    <span className="font-bold tabular-nums text-neutral-800">{hoursThisWeek} / {subject.weeklyGoalHours} ساعت</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-neutral-100" role="progressbar" aria-label={`پیشرفت ${subject.name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
                    <div className="h-full rounded-full transition-[width] duration-300" style={{ width: `${progress}%`, backgroundColor: subject.color }} />
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {showForm && (
        <section className="rounded-2xl border border-primary-100 bg-white p-5 shadow-lg shadow-primary-900/5 sm:p-6" aria-labelledby="subject-form-title">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 id="subject-form-title" className="flex items-center gap-2 font-bold text-neutral-900">{editingSubject ? <Edit2 size={18} /> : <Plus size={18} />}{editingSubject ? 'ویرایش درس' : 'افزودن درس'}</h2>
            <Button size="icon" variant="glass" aria-label="بستن فرم" onClick={() => setShowForm(false)}><X size={18} /></Button>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input label="نام درس" placeholder="مثلاً ریاضی" {...register('name')} error={errors.name?.message} autoFocus />
            <Textarea label="توضیحات (اختیاری)" placeholder="موضوعات یا توضیحات این درس..." {...register('description')} />
            <Input label="نام استاد (اختیاری)" placeholder="نام استاد" {...register('professor')} />
            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-neutral-700">رنگ اختصاصی درس</legend>
              <div className="flex flex-wrap gap-2">
                {COLORS.map(color => <button key={color} type="button" onClick={() => setValue('color', color, { shouldDirty: true, shouldValidate: true })} aria-label={`انتخاب رنگ ${color}`} aria-pressed={selectedColor === color} className="ui-color-swatch rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2" style={{ backgroundColor: color }} />)}
              </div>
              {errors.color && <p className="mt-1 text-sm text-red-600" role="alert">{errors.color.message}</p>}
            </fieldset>
            <Input label="هدف هفتگی (ساعت)" type="number" min={1} max={40} {...register('weeklyGoalHours', { valueAsNumber: true })} error={errors.weeklyGoalHours?.message} />
            <div className="flex flex-col-reverse gap-2 border-t border-neutral-100 pt-4 sm:flex-row sm:justify-end">
              <Button variant="ghost" type="button" onClick={() => setShowForm(false)}>انصراف</Button>
              <Button type="submit" isLoading={isSubmitting}>{editingSubject ? 'ذخیره تغییرات' : 'ثبت درس'}</Button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
