import { useEffect, useMemo, useRef, useState } from 'react';
import { store } from '../../store/appStore';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../../components/ui/Button';
import { MarkdownRenderer } from '../../components/ui/MarkdownRenderer';
import { Input, Select, Textarea } from '../../components/ui/Input';
import { generateId, formatDateTime } from '../../utils/helpers';
import { Plus, Search, Trash2, Edit2, StickyNote, X, Save, Eye, PencilLine, FileText, Upload } from 'lucide-react';


export function NotesPage() {
  const state = useAppStore();
  const notes = state.notes;
  const subjects = state.subjects;
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editSubjectId, setEditSubjectId] = useState('');
  const [previewMode, setPreviewMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewNote, setShowNewNote] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubjectId, setNewSubjectId] = useState('');
  const [saveState, setSaveState] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const saveFailedRef = useRef(false);

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase();
    return [...notes].filter(note => {
      const subjectName = subjects.find(subject => subject.id === note.subjectId)?.name ?? '';
      return !query || note.title.toLocaleLowerCase().includes(query) || note.content.toLocaleLowerCase().includes(query) || subjectName.toLocaleLowerCase().includes(query);
    }).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [notes, searchQuery, subjects]);

  const startEdit = (note: typeof notes[number]) => {
    if (editingId && editingId !== note.id) {
      const previous = notes.find(item => item.id === editingId);
      if (previous && editTitle.trim()) {
        const saved = store.updateNote(editingId, { title: editTitle.trim(), content: editContent, subjectId: editSubjectId || undefined, updatedAt: new Date().toISOString() });
        if (!saved) {
          saveFailedRef.current = true;
          setSaveState('ذخیره در مرورگر ناموفق بود؛ فضای ذخیره‌سازی را بررسی کن.');
          return;
        }
      }
    }
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
    setEditSubjectId(note.subjectId ?? '');
    setPreviewMode(false);
    saveFailedRef.current = false;
    setSaveState('تغییرات در حال ذخیره‌اند');
  };
  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditContent('');
    setEditSubjectId('');
    setPreviewMode(false);
    setSaveState('');
  };
  const saveNote = (noteId: string) => {
    if (!editTitle.trim()) return;
    const saved = store.updateNote(noteId, { title: editTitle.trim(), content: editContent, subjectId: editSubjectId || undefined, updatedAt: new Date().toISOString() });
    saveFailedRef.current = !saved;
    if (!saved) {
      setSaveState('ذخیره‌سازی مرورگر ناموفق بود. فضای آزاد دستگاه را بررسی کن و دوباره تلاش کن.');
      return;
    }
    cancelEdit();
  };
  useEffect(() => {
    if (!editingId) return;
    const currentNote = notes.find(note => note.id === editingId);
    if (!currentNote) return;
    if (!editTitle.trim()) {
      setSaveState('برای ذخیره، عنوان یادداشت را وارد کن.');
      return;
    }

    const hasChanges = currentNote.title !== editTitle.trim()
      || currentNote.content !== editContent
      || currentNote.subjectId !== (editSubjectId || undefined);
    if (!hasChanges) {
      setSaveState(saveFailedRef.current
        ? 'ذخیره‌سازی مرورگر ناموفق بود. با ویرایش دوباره یا فشردن ذخیره، تلاش مجدد انجام بده.'
        : 'همهٔ تغییرات ذخیره شده‌اند');
      return;
    }

    setSaveState('در انتظار ذخیره…');
    const timer = window.setTimeout(() => {
      const saved = store.updateNote(editingId, {
        title: editTitle.trim(),
        content: editContent,
        subjectId: editSubjectId || undefined,
        updatedAt: new Date().toISOString(),
      });
      saveFailedRef.current = !saved;
      setSaveState(saved
        ? 'ذخیرهٔ خودکار انجام شد'
        : 'ذخیره‌سازی مرورگر ناموفق بود؛ فضای ذخیره‌سازی را بررسی کن.');
    }, 650);
    return () => window.clearTimeout(timer);
  }, [editingId, editTitle, editContent, editSubjectId, notes]);

  const handleImportFile = async (file?: File) => {
    if (!file || !editingId) return;
    const allowedExtension = /\.(txt|md|markdown|csv)$/i.test(file.name);
    if (!allowedExtension) {
      setSaveState('فقط فایل‌های TXT، Markdown و CSV پشتیبانی می‌شوند.');
      return;
    }
    if (file.size > 512 * 1024) {
      setSaveState('حجم فایل باید حداکثر ۵۱۲ کیلوبایت باشد.');
      return;
    }
    try {
      const text = await file.text();
      if (!text.trim()) {
        setSaveState('فایل انتخاب‌شده خالی است.');
        return;
      }
      setEditContent(previous => previous.trim() ? `${previous}\n\n${text}` : text);
      setPreviewMode(false);
      setSaveState(`محتوای «${file.name}» وارد شد؛ ذخیره خودکار انجام می‌شود.`);
    } catch {
      setSaveState('خواندن فایل ممکن نشد. فایل دیگری را امتحان کن.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const addNote = () => {
    const title = newTitle.trim();
    if (!title) return;
    const now = new Date().toISOString();
    store.addNote({ id: generateId(), title, content: '', subjectId: newSubjectId || undefined, createdAt: now, updatedAt: now });
    setNewTitle('');
    setNewSubjectId('');
    setShowNewNote(false);
  };
  const deleteNote = (noteId: string) => {
    if (window.confirm('آیا از حذف این یادداشت اطمینان دارید؟')) {
      store.deleteNote(noteId);
      if (editingId === noteId) cancelEdit();
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-1 text-sm font-bold text-primary-700">ایده‌ها و نکته‌ها همیشه در دسترس</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">یادداشت‌ها</h1>
          <p className="mt-1 text-sm text-neutral-500">{notes.length} یادداشت ذخیره‌شده</p>
        </div>
        <Button className="w-full sm:w-auto" onClick={() => { setShowNewNote(true); setNewTitle(''); }}><Plus size={17} />یادداشت جدید</Button>
      </header>

      {showNewNote && (
        <section className="rounded-2xl border border-primary-100 bg-white p-4 shadow-lg shadow-primary-900/5 sm:p-5" aria-label="ایجاد یادداشت">
          <form onSubmit={event => { event.preventDefault(); addNote(); }} className="space-y-3">
            <Input label="عنوان یادداشت" value={newTitle} onChange={event => setNewTitle(event.target.value)} placeholder="مثلاً نکات فصل دوم زیست" autoFocus />
            <Select label="درس مرتبط (اختیاری)" value={newSubjectId} onChange={event => setNewSubjectId(event.target.value)} options={[{ value: '', label: 'بدون درس مشخص' }, ...subjects.map(subject => ({ value: subject.id, label: subject.name }))]} />
            <div className="flex flex-wrap justify-end gap-2">
              <Button variant="ghost" type="button" onClick={() => { setShowNewNote(false); setNewTitle(''); setNewSubjectId(''); }}>انصراف</Button>
              <Button type="submit" disabled={!newTitle.trim()}><Plus size={16} />ایجاد یادداشت</Button>
            </div>
          </form>
        </section>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.md,.markdown,.csv,text/plain,text/markdown,text/csv"
        className="sr-only"
        tabIndex={-1}
        aria-label="انتخاب فایل متنی برای وارد کردن به یادداشت"
        onChange={event => { void handleImportFile(event.target.files?.[0]); }}
      />

      <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className="relative">
          <Search className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} aria-hidden="true" />
          <Input aria-label="جستجو در یادداشت‌ها" placeholder="جستجو در عنوان، متن یا درس مرتبط..." value={searchQuery} onChange={event => setSearchQuery(event.target.value)} className="pr-10" />
        </div>
      </section>

      {filteredNotes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-white px-5 py-12 text-center">
          <StickyNote size={40} className="mx-auto mb-3 text-neutral-300" />
          <p className="font-semibold text-neutral-700">{notes.length === 0 ? 'هنوز یادداشتی ایجاد نشده است.' : 'یادداشتی با این عبارت پیدا نشد.'}</p>
          <p className="mt-1 text-sm text-neutral-500">{notes.length === 0 ? 'یادداشت‌های مهم خود را اینجا نگه دارید.' : 'عبارت جستجو را تغییر دهید یا پاک کنید.'}</p>
          {notes.length === 0 ? <Button className="mt-4" onClick={() => setShowNewNote(true)}><Plus size={16} />ایجاد اولین یادداشت</Button> : <Button className="mt-4" variant="outline" onClick={() => setSearchQuery('')}>پاک کردن جستجو</Button>}
        </div>
      ) : (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3" aria-label="فهرست یادداشت‌ها">
          {filteredNotes.map(note => {
            const isEditing = editingId === note.id;
            const relatedSubject = subjects.find(subject => subject.id === note.subjectId);
            return (
              <article key={note.id} className="flex min-w-0 flex-col rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
                <div className="mb-3 flex items-start justify-between gap-2">
                  {isEditing ? <Input aria-label="عنوان یادداشت" value={editTitle} onChange={event => setEditTitle(event.target.value)} /> : <h2 className="min-w-0 flex-1 break-words font-bold text-neutral-900">{note.title}</h2>}
                  {!isEditing && <div className="flex shrink-0 items-center gap-1">
                    <Button size="icon" variant="glass" aria-label={`ویرایش ${note.title}`} onClick={() => startEdit(note)}><Edit2 size={16} /></Button>
                    <Button size="icon" variant="glass" aria-label={`حذف ${note.title}`} className="text-red-600" onClick={() => deleteNote(note.id)}><Trash2 size={16} /></Button>
                  </div>}
                </div>
                {relatedSubject && !isEditing && <span className="mb-2 self-start rounded-full bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-700">{relatedSubject.name}</span>}
                {isEditing ? (
                  <div className="space-y-3">
                    <Select label="درس مرتبط (اختیاری)" value={editSubjectId} onChange={event => setEditSubjectId(event.target.value)} options={[{ value: '', label: 'بدون درس مشخص' }, ...subjects.map(subject => ({ value: subject.id, label: subject.name }))]} />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-neutral-500">متن یادداشت · پشتیبانی از Markdown ساده</span>
                      <Button size="sm" variant="outline" type="button" onClick={() => fileInputRef.current?.click()}><Upload size={14} />وارد کردن فایل متنی</Button>
                      <div className="ui-segmented-control" role="group" aria-label="حالت ویرایش یادداشت">
                        <button type="button" aria-pressed={!previewMode} onClick={() => setPreviewMode(false)} className="ui-segmented-button"><PencilLine size={13} />ویرایش</button>
                        <button type="button" aria-pressed={previewMode} onClick={() => setPreviewMode(true)} className="ui-segmented-button"><Eye size={13} />پیش‌نمایش</button>
                      </div>
                    </div>
                    {previewMode ? <div className="min-h-36 rounded-xl border border-neutral-200 bg-neutral-50 p-3"><MarkdownRenderer source={editContent} /></div> : <Textarea aria-label="متن Markdown یادداشت" value={editContent} onChange={event => setEditContent(event.target.value)} className="min-h-36 font-mono text-sm" autoFocus />}
                    <p className="flex min-h-5 items-center gap-1 text-xs text-neutral-500" role="status" aria-live="polite"><FileText size={13} />{saveState || 'ذخیرهٔ خودکار فعال است.'}</p>
                  </div>
                ) : <MarkdownRenderer source={note.content} />}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-100 pt-3">
                  <span className="text-xs text-neutral-400">آخرین ویرایش: {formatDateTime(note.updatedAt)}</span>
                  {isEditing && <div className="flex gap-2">
                    <Button size="sm" onClick={() => saveNote(note.id)} disabled={!editTitle.trim()}><Save size={14} />ذخیره</Button>
                    <Button size="sm" variant="ghost" onClick={cancelEdit}><X size={14} />انصراف</Button>
                  </div>}
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
