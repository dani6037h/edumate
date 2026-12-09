import { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, GraduationCap, Sparkles, ExternalLink } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Select } from '../../components/ui/Input';
import { store } from '../../store/appStore';
import { generateId } from '../../utils/helpers';
import type { Quiz, QuizQuestion, Subject } from '../../types';
import type { SourceDifficulty, SourceQuestionMode } from '../../data/grade9MathSource';
import { GRADE9_BOOKS, getGrade9Book, countBookQuestions } from '../../data/grade9BooksCatalog';
import { Grade9ResourceLibrary } from './Grade9ResourceLibrary';
import { cn } from '../../utils/classNames';

interface SourceQuizBuilderProps {
  subjects: Subject[];
  initialBookId?: string;
  onCreated: () => void;
  onCancel: () => void;
}

const shuffle = <T,>(items: T[]): T[] => {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
};

const difficultyLabels: Record<SourceDifficulty, string> = {
  easy: 'آسان',
  medium: 'متوسط',
  challenge: 'چالشی',
};

export function SourceQuizBuilder({ subjects, initialBookId = 'math', onCreated, onCancel }: SourceQuizBuilderProps) {
  const [bookId, setBookId] = useState(initialBookId);
  const book = getGrade9Book(bookId);
  const bookQuestionCount = countBookQuestions(book);
  const [bankId, setBankId] = useState<string>('all');
  const [chapterId, setChapterId] = useState('all');
  const [lessonId, setLessonId] = useState('all');
  const [difficulty, setDifficulty] = useState<'all' | SourceDifficulty>('all');
  const [mode, setMode] = useState<'all' | SourceQuestionMode>('all');
  const [questionCount, setQuestionCount] = useState('10');
  const [timeLimit, setTimeLimit] = useState('20');
  const [error, setError] = useState('');

  const selectedChapter = chapterId === 'all' ? undefined : book.chapters.find(chapter => chapter.id === chapterId);
  const lessonOptions = selectedChapter?.lessons ?? [];
  const selectedBank = book.banks.find(bank => bank.id === bankId);
  const filteredQuestions = useMemo(() => book.banks.filter(bank => bankId === 'all' || bank.id === bankId).flatMap(bank => bank.questions.map(question => ({ ...question, bank }))).filter(question =>
    (chapterId === 'all' || question.chapterId === chapterId)
    && (lessonId === 'all' || question.lessonId === lessonId)
    && (difficulty === 'all' || question.difficulty === difficulty)
    && (mode === 'all' || question.mode === mode),
  ), [book, bankId, chapterId, lessonId, difficulty, mode]);

  const countValues = [...new Set([1, 2, 3, 4, 5, 10, 15, 20, 30, 40, 50, 60, 75, 100, filteredQuestions.length]
    .filter(count => count > 0 && count <= filteredQuestions.length))].sort((a, b) => a - b);
  const countOptions = countValues.map(count => ({ value: String(count), label: count === filteredQuestions.length ? `تمام سؤال‌های موجود · ${count} سؤال` : `${count} سؤال` }));

  useEffect(() => {
    const availableCounts = [...new Set([1, 2, 3, 4, 5, 10, 15, 20, 30, 40, 50, 60, 75, 100, filteredQuestions.length]
      .filter(count => count > 0 && count <= filteredQuestions.length))].sort((a, b) => a - b);
    if (availableCounts.length > 0 && !availableCounts.includes(Number(questionCount))) {
      setQuestionCount(String(availableCounts.includes(10) ? 10 : availableCounts[availableCounts.length - 1]));
    }
  }, [filteredQuestions.length, questionCount]);

  const actualCount = Number(questionCount);
  const filteredPages = filteredQuestions.flatMap(item => item.page === undefined ? [] : [item.page]);
  const chapterSummary = selectedChapter
    ? selectedChapter.title
    : 'تمام فصل‌ها و بخش‌های کتاب';
  const lessonSummary = lessonId !== 'all' ? lessonOptions.find(lesson => lesson.id === lessonId)?.title : undefined;

  const createSourceQuiz = () => {
    setError('');
    if (filteredQuestions.length === 0) {
      setError('با این فیلترها سؤالی پیدا نشد. فصل، درس یا سطح دشواری را تغییر دهید.');
      return;
    }
    if (!Number.isInteger(actualCount) || actualCount < 1 || actualCount > filteredQuestions.length) {
      setError(`با انتخاب‌های فعلی فقط ${filteredQuestions.length} سؤال در دسترس است. تعداد سؤال را کاهش دهید یا فیلترها را بازتر کنید.`);
      return;
    }

    const selected = shuffle(filteredQuestions).slice(0, actualCount);
    const quizQuestions: QuizQuestion[] = selected.map(item => {
      const chapter = book.chapters.find(chapter => chapter.id === item.chapterId);
      const lesson = chapter?.lessons.find(lesson => lesson.id === item.lessonId);
      return {
        id: generateId(),
        question: item.question,
        type: 'mcq',
        options: item.options,
        correctAnswer: String(item.correctIndex + 1),
        explanation: item.explanation,
        sourceRef: {
          sourceId: item.bank.id,
          sourceTitle: item.bank.title,
          answerTitle: item.bank.answerTitle,
          kind: item.bank.kind,
          chapterNumber: chapter?.number ?? 0,
          chapterTitle: chapter?.title ?? book.title,
          lessonTitle: lesson?.title ?? '',
          ...(item.page !== undefined ? { printedPage: item.page } : {}),
        },
      };
    });

    const parsedTimeLimit = timeLimit === 'none' ? undefined : Number(timeLimit);
    if (parsedTimeLimit !== undefined && (!Number.isInteger(parsedTimeLimit) || parsedTimeLimit < 1 || parsedTimeLimit > 180)) {
      setError('زمان آزمون معتبر نیست.');
      return;
    }

    const titleParts = [`آزمون ${book.title} نهم`];
    if (selectedBank?.kind !== 'textbook') titleParts.push(selectedBank?.shortTitle ?? 'همهٔ بانک‌ها');
    if (selectedChapter) titleParts.push(selectedChapter.title);
    if (lessonSummary) titleParts.push(lessonSummary);
    const pageNumbers = selected.flatMap(item => item.page === undefined ? [] : [item.page]);
    const pageDescription = pageNumbers.length ? ` · صفحات چاپی ${Math.min(...pageNumbers)} تا ${Math.max(...pageNumbers)} (سؤال‌های کتاب)` : '';
    const subject = subjects.find(item => book.subjectPattern.test(item.name));

    const quiz: Quiz = {
      id: generateId(),
      title: titleParts.join(' | '),
      description: `${selectedBank?.title ?? 'ترکیب بانک‌های انتخابی کتاب'}${selectedBank?.kind === 'textbook' ? ` (${selectedBank.description}) · ${selectedBank.answerTitle}` : ''} · ${chapterSummary}${lessonSummary ? ` · درس ${lessonSummary}` : ''}${pageDescription}`,
      subjectId: subject?.id ?? '',
      questions: quizQuestions,
      timeLimitMinutes: parsedTimeLimit,
      createdAt: new Date().toISOString(),
      source: {
        sourceId: selectedBank?.id ?? `all-grade9-${book.id}`,
        sourceTitle: selectedBank?.title ?? `همهٔ بانک‌های ${book.title} نهم`,
        answerTitle: selectedBank?.answerTitle ?? 'پاسخ‌نامه و توضیح بانک‌های انتخابی',
        chapterNumber: selectedChapter?.number,
        chapterTitle: selectedChapter?.title,
        lessonTitle: lessonSummary,
        questionCount: quizQuestions.length,
      },
    };
    store.addQuiz(quiz);
    onCreated();
  };

  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden rounded-2xl border border-fuchsia-200/70 bg-gradient-to-br from-white via-fuchsia-50/80 to-violet-100/80 p-4 shadow-[0_16px_50px_-34px_rgba(168,85,247,.55)] sm:p-5">
        <div className="pointer-events-none absolute -right-10 -top-14 h-40 w-40 rounded-full bg-fuchsia-300/25 blur-3xl" />
        <div className="relative flex items-start gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-white/70 text-violet-700 shadow-inner backdrop-blur-xl"><BookOpen size={23} /></span>
          <div className="min-w-0">
            <h3 className="font-extrabold text-neutral-900">بانک‌های {book.title} نهم</h3>
            <p className="mt-1 text-sm leading-6 text-neutral-600">یک بانک را انتخاب کن یا از همهٔ بانک‌ها آزمون ترکیبی بساز. پاسخ تشریحی هر سؤال پس از آزمون نمایش داده می‌شود.</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-violet-800">{book.chapters.length} فصل / بخش</span>
              <span className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-violet-800">{book.chapters.reduce((sum, chapter) => sum + chapter.lessons.length, 0)} درس / مبحث</span>
              <span className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-violet-800">{bookQuestionCount} سؤال آماده</span>
            </div>
          </div>
        </div>
      </div>

      <Select label="کتاب پایه نهم" value={bookId} onChange={event => { setBookId(event.target.value); setBankId('all'); setChapterId('all'); setLessonId('all'); setMode('all'); setDifficulty('all'); setQuestionCount('10'); setError(''); }} options={GRADE9_BOOKS.map(item => ({ value: item.id, label: `${item.title} · ${countBookQuestions(item)} سؤال` }))} />
      {book.note && <p className="text-xs leading-6 text-neutral-500">{book.note}</p>}
      <fieldset className="space-y-3">
        <legend className="text-sm font-extrabold text-neutral-800">انتخاب بانک سؤال</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {book.banks.map(bank => <div key={bank.id} className={cn('math-bank-card rounded-2xl border p-3', bankId === bank.id && 'is-selected')}>
            <label className="flex cursor-pointer items-start gap-3">
              <input type="radio" name="grade9-bank" value={bank.id} checked={bankId === bank.id} onChange={() => { setBankId(bank.id); setError(''); }} className="mt-1 h-4 w-4 shrink-0 accent-violet-600" />
              <span className="min-w-0 flex-1"><span className="block text-sm font-extrabold text-neutral-900">{bank.shortTitle}</span><span className="mt-1 block text-xs leading-6 text-neutral-600">{bank.description}</span><span className="mt-2 block text-xs font-bold text-violet-700">{bank.questions.length} سؤال · {bank.kind === 'practice' ? 'تألیف مستقل' : 'بانک اولیه'}</span></span>
            </label>
            {bank.referenceUrl && <a href={bank.referenceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 mr-7 inline-flex items-center gap-1 text-xs font-semibold text-violet-700 underline underline-offset-4">مشاهدهٔ نمونه‌سؤال‌های {bank.referenceName}<ExternalLink size={12} /></a>}
          </div>)}
          <label className={cn('math-bank-card flex cursor-pointer items-center gap-3 rounded-2xl border p-3 sm:col-span-2', bankId === 'all' && 'is-selected')}><input type="radio" name="grade9-bank" value="all" checked={bankId === 'all'} onChange={() => { setBankId('all'); setError(''); }} className="h-4 w-4 shrink-0 accent-violet-600" /><span className="flex-1 text-sm font-extrabold text-neutral-900">ترکیب همهٔ بانک‌ها</span><span className="text-xs font-bold text-violet-700">{bookQuestionCount} سؤال</span></label>
        </div>
        <p className="text-xs leading-6 text-neutral-500">تمرین‌های تألیفی عین سؤال‌های ناشران نیستند. بانک مرور و بازیابی بعضی مفاهیم مشترک دارند؛ نمونه‌سؤال‌های ناشران در منابع آنلاین جداگانه قرار دارند. ارجاع صفحه فقط برای بانک اولیهٔ ریاضی حفظ شده است.</p>
      </fieldset>
      <div className="grid gap-4 md:grid-cols-2">
        <Select label="فصل / بخش" value={chapterId} onChange={event => { setChapterId(event.target.value); setLessonId('all'); setError(''); }} options={[{ value: 'all', label: 'همهٔ فصل‌ها' }, ...book.chapters.map(chapter => ({ value: chapter.id, label: `${chapter.number} · ${chapter.title} (${book.banks.reduce((sum, bank) => sum + bank.questions.filter(q => q.chapterId === chapter.id).length, 0)} سؤال)` }))]} />
        <Select label="درس / مبحث" value={lessonId} onChange={event => { setLessonId(event.target.value); setError(''); }} disabled={chapterId === 'all'} options={[{ value: 'all', label: 'تمام درس‌های فصل انتخاب‌شده' }, ...lessonOptions.map(lesson => ({ value: lesson.id, label: `${lesson.title} (${book.banks.reduce((sum, bank) => sum + bank.questions.filter(q => q.lessonId === lesson.id).length, 0)} سؤال)` }))]} />
        <Select label="نوع سؤال" value={mode} onChange={event => { setMode(event.target.value as 'all' | SourceQuestionMode); setError(''); }} options={[{ value: 'all', label: 'ترکیبی: همهٔ انواع' }, { value: 'concept', label: 'مفهومی' }, { value: 'practice', label: 'کاربردی / محاسباتی' }]} />
        <Select label="سطح دشواری" value={difficulty} onChange={event => { setDifficulty(event.target.value as 'all' | SourceDifficulty); setError(''); }} options={[{ value: 'all', label: 'ترکیبی از همهٔ سطح‌ها' }, { value: 'easy', label: difficultyLabels.easy }, { value: 'medium', label: difficultyLabels.medium }, { value: 'challenge', label: difficultyLabels.challenge }]} />
        <Select label="تعداد سؤال" value={questionCount} onChange={event => setQuestionCount(event.target.value)} options={countOptions} disabled={countOptions.length === 0} />
        <Select label="زمان آزمون" value={timeLimit} onChange={event => setTimeLimit(event.target.value)} options={[{ value: 'none', label: 'بدون محدودیت زمانی' }, { value: '10', label: '۱۰ دقیقه' }, { value: '20', label: '۲۰ دقیقه' }, { value: '30', label: '۳۰ دقیقه' }, { value: '45', label: '۴۵ دقیقه' }, { value: '60', label: '۶۰ دقیقه' }]} />
      </div>

      <div className="grid gap-3 rounded-2xl border border-violet-100 bg-white/70 p-4 sm:grid-cols-3">
        <div><p className="text-xs text-neutral-500">محدودهٔ انتخابی</p><p className="mt-1 text-sm font-bold text-neutral-800">{chapterSummary}</p>{lessonSummary && <p className="mt-1 text-xs text-neutral-500">{lessonSummary}</p>}</div>
        <div><p className="text-xs text-neutral-500">سؤال‌های قابل استفاده</p><p className="mt-1 text-2xl font-black tabular-nums text-violet-700">{filteredQuestions.length}</p></div>
        <div><p className="text-xs text-neutral-500">بانک انتخابی</p><p className="mt-1 text-sm font-bold text-neutral-800">{selectedBank?.shortTitle ?? 'همهٔ بانک‌ها'}</p>{filteredPages.length > 0 && <p className="mt-1 text-xs text-neutral-500">صفحات چاپی کتاب: {Math.min(...filteredPages)} تا {Math.max(...filteredPages)}</p>}</div>
      </div>

      {filteredQuestions.length > 0 && (
        <div className="rounded-xl bg-neutral-50/80 p-3 text-xs leading-6 text-neutral-600">
          <div className="flex items-center gap-2 font-bold text-neutral-700"><GraduationCap size={16} /> بانک سؤال و پاسخ</div>
          هر سؤال همراه پاسخ صحیح، توضیح و مشخصات بانک ذخیره می‌شود. شمارهٔ صفحه فقط برای سؤال‌های بانک اولیه نمایش داده می‌شود.
        </div>
      )}
      {filteredQuestions.length === 0 && <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800" role="status">با این فیلترها سؤالی موجود نیست؛ بانک، درس یا سطح دشواری را تغییر بده.</p>}
      {error && <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700" role="alert">{error}</p>}

      <Grade9ResourceLibrary bookId={book.id} />
      <div className="flex flex-col-reverse gap-2 border-t border-neutral-100 pt-4 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onCancel}>انصراف</Button>
        <Button type="button" onClick={createSourceQuiz} disabled={filteredQuestions.length === 0 || !countOptions.length || actualCount > filteredQuestions.length}>
          <Sparkles size={17} />
          <span>ساخت آزمون از منبع</span>
          <CheckCircle2 size={16} />
        </Button>
      </div>
    </div>
  );
}
