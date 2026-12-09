import { useEffect, useMemo, useRef, useState } from 'react';
import { store } from '../../store/appStore';
import { useAppStore } from '../../store/useAppStore';
import type { Quiz, QuizAttempt, QuizQuestion, QuizType, Subject } from '../../types';
import { Button } from '../../components/ui/Button';
import { MathText } from '../../components/ui/MathText';
import { reviewSavedQuestion } from '../../data/grade9QuestionCorrections';
import { Input, Select, Textarea } from '../../components/ui/Input';
import { generateId } from '../../utils/helpers';
import { cn } from '../../utils/classNames';
import { Plus, Trash2, FileText, Clock, Award, CheckCircle2, Play, X, ChevronLeft, ChevronRight, BookOpen, Sparkles } from 'lucide-react';
import { SourceQuizBuilder } from './SourceQuizBuilder';
import { Grade9ResourceLibrary } from './Grade9ResourceLibrary';
import { GRADE9_BOOKS, GRADE9_TOTAL_QUESTIONS, GRADE9_TOTAL_BANKS, getGrade9Bank, countBookQuestions } from '../../data/grade9BooksCatalog';

function QuestionSource({ question }: { question: QuizQuestion }) {
  const ref = question.sourceRef;
  if (!ref) return null;
  const bank = getGrade9Bank(ref.sourceId);
  return <span className="block text-xs leading-6">{ref.sourceTitle} · {ref.chapterTitle} · {ref.lessonTitle}{ref.printedPage !== undefined ? ` · صفحهٔ ${ref.printedPage} کتاب` : ''}{ref.kind === 'practice' && ' · تمرین تألیفی'}{bank?.referenceUrl && <>{' · '}<a className="font-semibold text-violet-700 underline underline-offset-2" href={bank.referenceUrl} target="_blank" rel="noopener noreferrer">منبع مطالعه: {bank.referenceName}</a></>}</span>;
}

function shouldFormatMath(question: QuizQuestion): boolean {
  const sourceId = question.sourceRef?.sourceId;
  return !sourceId || !sourceId.startsWith('g9-') || sourceId.startsWith('g9-science-');
}

function normalizeAnswer(value: string): string {
  const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
  const arabicDigits = '٠١٢٣٤٥٦٧٨٩';
  return value
    .normalize('NFKC')
    .replace(/[۰-۹]/g, digit => String(persianDigits.indexOf(digit)))
    .replace(/[٠-٩]/g, digit => String(arabicDigits.indexOf(digit)))
    .replace(/[\u200c\u200f\u202a-\u202e]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLocaleLowerCase();
}

function isCorrectAnswer(question: QuizQuestion, answer: string): boolean {
  if (!answer.trim()) return false;
  return normalizeAnswer(answer) === normalizeAnswer(String(question.correctAnswer));
}

function getCorrectAnswerLabel(question: QuizQuestion): string {
  if (question.type === 'truefalse') return String(question.correctAnswer) === 'true' ? 'صحیح' : 'غلط';
  if (question.type === 'mcq') {
    const index = Number(question.correctAnswer) - 1;
    return question.options?.[index] ?? 'پاسخ مشخص نشده';
  }
  return String(question.correctAnswer);
}

function getSubmittedAnswerLabel(question: QuizQuestion, answer: string): string {
  if (!answer) return '';
  if (question.type === 'truefalse') return answer === 'true' ? 'صحیح' : 'غلط';
  if (question.type === 'mcq') return question.options?.[Number(answer) - 1] ?? '';
  return answer;
}

interface QuestionDraft {
  id: string;
  question: string;
  type: QuizType;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export function QuizzesPage() {
  const state = useAppStore();
  const quizzes = state.quizzes;
  const attempts = state.attempts;
  const subjects = state.subjects;
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [showCreator, setShowCreator] = useState(false);
  const [showSourceBuilder, setShowSourceBuilder] = useState(false);
  const [initialBookId, setInitialBookId] = useState('math');
  const [resultAttempt, setResultAttempt] = useState<QuizAttempt | null>(null);
  const [validationMessage, setValidationMessage] = useState('');
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);
  const [timeExpired, setTimeExpired] = useState(false);
  const startedAtRef = useRef<number | null>(null);
  const timeoutHandlerRef = useRef<() => void>(() => undefined);
  const submissionStartedRef = useRef(false);

  const activeQuiz = useMemo(() => {
    const quiz = quizzes.find(item => item.id === activeQuizId);
    return quiz ? { ...quiz, questions: quiz.questions.map(reviewSavedQuestion) } : null;
  }, [quizzes, activeQuizId]);
  const currentQuestion = activeQuiz?.questions[currentQuestionIndex];
  const progress = activeQuiz?.questions.length ? ((currentQuestionIndex + 1) / activeQuiz.questions.length) * 100 : 0;
  const latestAttempts = useMemo(() => attempts.reduce<Record<string, QuizAttempt | undefined>>((map, attempt) => {
    if (!map[attempt.quizId] || new Date(attempt.completedAt).getTime() > new Date(map[attempt.quizId]!.completedAt).getTime()) map[attempt.quizId] = attempt;
    return map;
  }, {}), [attempts]);

  const startQuiz = (quizId: string) => {
    const quiz = quizzes.find(item => item.id === quizId);
    if (!quiz || quiz.questions.length === 0) return;
    setActiveQuizId(quizId);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setQuizCompleted(false);
    setResultAttempt(null);
    setValidationMessage('');
    setTimeExpired(false);
    submissionStartedRef.current = false;
    startedAtRef.current = Date.now();
    setRemainingSeconds(quiz.timeLimitMinutes ? quiz.timeLimitMinutes * 60 : null);
  };
  const selectAnswer = (questionId: string, answer: string) => {
    setSelectedAnswers(previous => ({ ...previous, [questionId]: answer }));
    setValidationMessage('');
  };
  const submitQuiz = (isTimeout = false) => {
    if (!activeQuiz || quizCompleted || submissionStartedRef.current) return;
    const unanswered = activeQuiz.questions.filter(question => !String(selectedAnswers[question.id] ?? '').trim());
    if (unanswered.length > 0 && !isTimeout) {
      setValidationMessage(`${unanswered.length} سؤال هنوز پاسخ داده نشده است.`);
      return;
    }
    submissionStartedRef.current = true;
    const correct = activeQuiz.questions.filter(question => isCorrectAnswer(question, String(selectedAnswers[question.id] ?? ''))).length;
    setTimeExpired(isTimeout);
    setRemainingSeconds(0);
    const attempt: QuizAttempt = {
      id: generateId(), quizId: activeQuiz.id,
      score: Math.round((correct / activeQuiz.questions.length) * 100),
      totalQuestions: activeQuiz.questions.length,
      answers: selectedAnswers,
      completedAt: new Date().toISOString(),
      timeSpentSeconds: startedAtRef.current ? Math.max(0, Math.round((Date.now() - startedAtRef.current) / 1000)) : 0,
    };
    store.addAttempt(attempt);
    setResultAttempt(attempt);
    setQuizCompleted(true);
  };
  const deleteQuiz = (quizId: string) => {
    if (window.confirm('با حذف آزمون، سوابق تلاش‌های آن نیز حذف می‌شود. ادامه می‌دهید؟')) store.deleteQuiz(quizId);
  };
  const closeQuiz = () => {
    setActiveQuizId(null);
    setQuizCompleted(false);
    setResultAttempt(null);
    setValidationMessage('');
    setRemainingSeconds(null);
    setTimeExpired(false);
    submissionStartedRef.current = false;
    startedAtRef.current = null;
  };

  timeoutHandlerRef.current = () => submitQuiz(true);
  useEffect(() => {
    if (!activeQuiz || quizCompleted || !activeQuiz.timeLimitMinutes || !startedAtRef.current) {
      if (!activeQuiz || !activeQuiz.timeLimitMinutes) setRemainingSeconds(null);
      return;
    }
    const deadline = startedAtRef.current + activeQuiz.timeLimitMinutes * 60_000;
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemainingSeconds(remaining);
      if (remaining === 0) timeoutHandlerRef.current();
    };
    tick();
    const intervalId = window.setInterval(tick, 1000);
    return () => window.clearInterval(intervalId);
  }, [activeQuizId, activeQuiz?.timeLimitMinutes, quizCompleted]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-1 text-sm font-bold text-primary-700">یادگیری را با تمرین بسنج</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">آزمون‌ها</h1>
          <p className="mt-1 text-sm text-neutral-500">{quizzes.length} آزمون · {attempts.length} تلاش ثبت‌شده</p>
        </div>
        {!activeQuizId && (
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button onClick={() => { setShowSourceBuilder(value => !value); setShowCreator(false); }} className="w-full sm:w-auto"><Sparkles size={17} />آزمون از منبع</Button>
            <Button variant="outline" onClick={() => { setShowCreator(value => !value); setShowSourceBuilder(false); }} className="w-full sm:w-auto"><Plus size={17} />آزمون دستی</Button>
          </div>
        )}
      </header>

      {!activeQuizId && !showCreator && !showSourceBuilder && <section className="rounded-2xl border border-violet-200/70 bg-white p-4 sm:p-5" aria-label="بانک نمونه‌سؤال">
        <div className="mb-4"><h2 className="flex items-center gap-2 font-extrabold text-neutral-900"><BookOpen size={20} className="text-violet-600" />بانک نمونه‌سؤال پایه نهم</h2><p className="mt-1 text-sm leading-6 text-neutral-500">{GRADE9_BOOKS.length} عنوان و نسخهٔ کتاب · {GRADE9_TOTAL_BANKS} بانک آفلاین · {GRADE9_TOTAL_QUESTIONS.toLocaleString('fa-IR')} سؤال با پاسخ</p></div>
        <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4" aria-label="انتخاب کتاب">{GRADE9_BOOKS.map(book => <button type="button" key={book.id} onClick={() => { setInitialBookId(book.id); setShowSourceBuilder(true); setShowCreator(false); }} className="math-bank-card group flex min-w-0 flex-col items-start gap-2 rounded-2xl border p-3 text-start transition-colors hover:border-violet-400 focus-visible:outline-2 focus-visible:outline-violet-500"><BookOpen size={18} className="text-violet-600" aria-hidden="true"/><span className="text-sm font-extrabold leading-6 text-neutral-900">{book.title}</span><span className="mt-auto text-xs leading-5 text-neutral-500">{book.chapters.length} فصل / بخش</span><span className="text-xs font-bold text-violet-700">{countBookQuestions(book).toLocaleString('fa-IR')} سؤال</span></button>)}</div>
        <Grade9ResourceLibrary />
      </section>}

      {showSourceBuilder && !activeQuizId && (
        <section className="rounded-3xl border border-fuchsia-200/70 bg-white/80 p-5 shadow-[0_20px_70px_-45px_rgba(168,85,247,.55)] backdrop-blur-xl sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-bold text-neutral-900"><BookOpen size={19} className="text-violet-600" />ساخت آزمون از بانک سؤال</h2>
            <Button size="icon" variant="glass" aria-label="بستن سازنده آزمون منبعی" onClick={() => setShowSourceBuilder(false)}><X size={18} /></Button>
          </div>
          <SourceQuizBuilder initialBookId={initialBookId} subjects={subjects} onCreated={() => setShowSourceBuilder(false)} onCancel={() => setShowSourceBuilder(false)} />
        </section>
      )}

      {showCreator && !activeQuizId && (
        <section className="rounded-2xl border border-primary-100 bg-white p-5 shadow-lg shadow-primary-900/5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-bold text-neutral-900"><FileText size={19} className="text-primary-600" />ساخت آزمون جدید</h2>
            <Button size="icon" variant="glass" aria-label="بستن سازنده آزمون" onClick={() => setShowCreator(false)}><X size={18} /></Button>
          </div>
          <QuizCreator subjects={subjects} onCreated={() => setShowCreator(false)} onCancel={() => setShowCreator(false)} />
        </section>
      )}

      {activeQuiz && !quizCompleted && (
        <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-7" aria-label="اجرای آزمون">
          <div className="mb-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div><p className="text-xs font-bold text-primary-700">{activeQuiz.title}</p><p className="mt-1 text-sm font-semibold text-neutral-700">سؤال {currentQuestionIndex + 1} از {activeQuiz.questions.length}</p>{currentQuestion?.sourceRef && <div className="mt-1 text-neutral-500"><QuestionSource question={currentQuestion} /></div>}</div>
              <div className="flex items-center gap-2">
                {remainingSeconds !== null && <span className={cn('rounded-full px-3 py-1 text-sm font-bold tabular-nums', remainingSeconds <= 60 ? 'bg-red-50 text-red-700' : 'bg-neutral-100 text-neutral-700')} role="timer" aria-live="off">{new Intl.NumberFormat('fa-IR', { minimumIntegerDigits: 2, useGrouping: false }).format(Math.floor(remainingSeconds / 60))}:{new Intl.NumberFormat('fa-IR', { minimumIntegerDigits: 2, useGrouping: false }).format(remainingSeconds % 60)}</span>}
                <span className="rounded-full bg-primary-50 px-3 py-1 text-sm font-bold text-primary-700">{Math.round(progress)}٪</span>
              </div>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-neutral-100"><div className="h-full rounded-full bg-primary-600 transition-[width] duration-300" style={{ width: `${progress}%` }} /></div>
          </div>
          {currentQuestion && (
            <>
              <h2 className="mb-6 text-lg font-extrabold leading-8 text-neutral-900 sm:text-xl"><MathText text={currentQuestion.question} formatMath={shouldFormatMath(currentQuestion)} /></h2>
              {currentQuestion.type === 'custom' ? (
                <Input
                  label="پاسخ شما"
                  value={selectedAnswers[currentQuestion.id] ?? ''}
                  onChange={event => selectAnswer(currentQuestion.id, event.target.value)}
                  placeholder="پاسخ کوتاه را وارد کنید..."
                  autoFocus
                />
              ) : (
                <div className="space-y-3">
                  {(currentQuestion.type === 'truefalse'
                    ? [{ label: 'صحیح', value: 'true' }, { label: 'غلط', value: 'false' }]
                    : (currentQuestion.options ?? []).map((option, index) => ({ label: option, value: String(index + 1) }))
                  ).map((option, index) => {
                    const selected = selectedAnswers[currentQuestion.id] === option.value;
                    return (
                      <button key={option.value} type="button" onClick={() => selectAnswer(currentQuestion.id, option.value)} aria-pressed={selected} className="ui-glass-control ui-choice-button">
                        <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold', selected ? 'bg-primary-600 text-white' : 'bg-neutral-100 text-neutral-600')}>{currentQuestion.type === 'truefalse' ? (index === 0 ? '✓' : '×') : String.fromCharCode(65 + index)}</span>
                        <span className="font-medium"><MathText text={option.label} formatMath={shouldFormatMath(currentQuestion)} /></span>
                      </button>
                    );
                  })}
                </div>
              )}
              {validationMessage && <p className="mt-4 text-sm font-semibold text-red-600" role="alert">{validationMessage}</p>}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-5">
                <Button variant="ghost" onClick={() => setCurrentQuestionIndex(index => Math.max(0, index - 1))} disabled={currentQuestionIndex === 0}><ChevronRight size={17} />قبلی</Button>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={closeQuiz}>خروج از آزمون</Button>
                  {currentQuestionIndex < activeQuiz.questions.length - 1
                    ? <Button onClick={() => setCurrentQuestionIndex(index => Math.min(activeQuiz.questions.length - 1, index + 1))}>بعدی<ChevronLeft size={17} /></Button>
                    : <Button onClick={() => submitQuiz()}><CheckCircle2 size={17} />ثبت پاسخ‌ها</Button>}
                </div>
              </div>
            </>
          )}
        </section>
      )}

      {quizCompleted && activeQuiz && resultAttempt && (
        <section className="rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm sm:p-10">
          <span className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-teal-50 text-teal-700"><Award size={42} /></span>
          <p className="text-center text-sm font-bold text-primary-700">آزمون به پایان رسید</p>
          <h2 className="mt-1 text-center text-2xl font-extrabold text-neutral-900">نتیجهٔ شما</h2>
          {timeExpired && <p className="mt-3 rounded-xl bg-amber-50 p-3 text-center text-sm font-semibold text-amber-800">زمان آزمون به پایان رسید؛ پاسخ‌های ثبت‌شده محاسبه شدند.</p>}
          <p className="my-5 text-center text-5xl font-extrabold tabular-nums text-primary-700">{resultAttempt.score}٪</p>
          <p className="text-center text-neutral-600">{activeQuiz.questions.filter(question => isCorrectAnswer(question, String(resultAttempt.answers[question.id] ?? ''))).length} پاسخ درست از {resultAttempt.totalQuestions} سؤال</p>
          <p className="mt-1 text-sm text-neutral-500">زمان پاسخ‌گویی: {Math.floor(resultAttempt.timeSpentSeconds / 60)} دقیقه و {resultAttempt.timeSpentSeconds % 60} ثانیه</p>
          <div className="mt-7 space-y-3" aria-label="بررسی پاسخ‌ها">
            <h3 className="font-extrabold text-neutral-900">بررسی پاسخ‌ها</h3>
            {activeQuiz.questions.map((question, index) => {
              const answer = String(resultAttempt.answers[question.id] ?? '');
              const isCorrect = isCorrectAnswer(question, answer);
              const correctAnswer = getCorrectAnswerLabel(question);
              const submittedAnswer = getSubmittedAnswerLabel(question, answer);
              return (
                <article key={question.id} className={cn('rounded-xl border p-4', isCorrect ? 'border-teal-200 bg-teal-50/50' : 'border-red-200 bg-red-50/50')}>
                  <div className="flex flex-wrap items-center justify-between gap-2"><h4 className="font-bold text-neutral-900">سؤال {index + 1}: <MathText text={question.question} formatMath={shouldFormatMath(question)} /></h4><span className={cn('rounded-full px-2.5 py-1 text-xs font-bold', isCorrect ? 'bg-teal-100 text-teal-800' : 'bg-red-100 text-red-800')}>{isCorrect ? 'درست' : 'نیاز به مرور'}</span></div>
                  <p className="mt-2 text-sm text-neutral-600">پاسخ شما: <MathText text={submittedAnswer || 'بدون پاسخ'} formatMath={shouldFormatMath(question)} /></p>
                  <p className="mt-1 text-sm font-semibold text-teal-800">پاسخ صحیح: <MathText text={correctAnswer} formatMath={shouldFormatMath(question)} /></p>
                  {question.explanation && <p className="mt-2 border-t border-current/10 pt-2 text-sm leading-6 text-neutral-600">توضیح: <MathText text={question.explanation} formatMath={shouldFormatMath(question)} /></p>}
                  {question.sourceRef && <div className="mt-2 text-violet-700"><QuestionSource question={question} /></div>}
                </article>
              );
            })}
          </div>
          <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
            <Button onClick={() => startQuiz(activeQuiz.id)}><Play size={16} />تلاش دوباره</Button>
            <Button variant="outline" onClick={closeQuiz}>بازگشت به آزمون‌ها</Button>
          </div>
        </section>
      )}

      {!activeQuizId && !showCreator && !showSourceBuilder && quizzes.length === 0 && (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-white px-5 py-12 text-center">
          <FileText size={42} className="mx-auto mb-3 text-neutral-300" />
          <p className="font-semibold text-neutral-700">هنوز آزمونی ساخته نشده است.</p>
          <p className="mt-1 text-sm text-neutral-500">سؤال‌های چهارگزینه‌ای یا صحیح و غلط بسازید و نتیجه را ثبت کنید.</p>
          <Button className="mt-4" onClick={() => setShowCreator(true)}><Plus size={16} />ساخت اولین آزمون</Button>
        </div>
      )}

      {!activeQuizId && !showCreator && !showSourceBuilder && quizzes.length > 0 && (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3" aria-label="فهرست آزمون‌ها">
          {quizzes.map(quiz => {
            const quizAttempts = attempts.filter(attempt => attempt.quizId === quiz.id);
            const average = quizAttempts.length ? Math.round(quizAttempts.reduce((sum, attempt) => sum + attempt.score, 0) / quizAttempts.length) : null;
            const latestAttempt = latestAttempts[quiz.id];
            const subjectName = subjects.find(subject => subject.id === quiz.subjectId)?.name;
            return (
              <article key={quiz.id} className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                <div className="mb-4 flex items-start justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700"><FileText size={21} /></span>
                  <Button size="icon" variant="glass" aria-label={`حذف آزمون ${quiz.title}`} className="text-red-600" onClick={() => deleteQuiz(quiz.id)}><Trash2 size={17} /></Button>
                </div>
                <h2 className="text-lg font-extrabold text-neutral-900">{quiz.title}</h2>
                {quiz.description && <p className="mt-1 line-clamp-2 text-sm text-neutral-500">{quiz.description}</p>}
                {quiz.source && <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-fuchsia-200 bg-fuchsia-50 px-2.5 py-1 text-xs font-bold text-fuchsia-800"><BookOpen size={13} />منبع‌محور · {quiz.source.chapterTitle ?? 'همهٔ فصل‌ها'}</span>}
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                  <span className="inline-flex items-center gap-1"><Clock size={14} />{quiz.questions.length} سؤال</span>
                  {quiz.timeLimitMinutes && <span className="rounded-full bg-amber-50 px-2.5 py-1">{quiz.timeLimitMinutes} دقیقه</span>}
                  {subjectName && <span className="rounded-full bg-neutral-100 px-2.5 py-1">{subjectName}</span>}
                  {average !== null && <span className={cn('rounded-full px-2.5 py-1 font-bold', average >= 70 ? 'bg-teal-50 text-teal-700' : average >= 50 ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700')}>میانگین {average}٪</span>}
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
                  <span>{quizAttempts.length} بار اجرا شده</span>
                  {latestAttempt && <span className="font-semibold text-neutral-600">آخرین نتیجه: {latestAttempt.score}٪</span>}
                </div>
                <Button className="mt-4 w-full" onClick={() => startQuiz(quiz.id)} disabled={quiz.questions.length === 0}><Play size={16} />شروع آزمون</Button>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}

function QuizCreator({ subjects, onCreated, onCancel }: { subjects: Subject[]; onCreated: () => void; onCancel: () => void }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? '');
  const [timeLimit, setTimeLimit] = useState('');
  const [questions, setQuestions] = useState<QuestionDraft[]>([]);
  const [error, setError] = useState('');

  const addQuestion = () => {
    setQuestions(current => [...current, { id: generateId(), question: '', type: 'mcq', options: ['', '', '', ''], correctAnswer: '1', explanation: '' }]);
    setError('');
  };
  const updateQuestion = (id: string, changes: Partial<QuestionDraft>) => {
    setQuestions(current => current.map(question => question.id === id ? { ...question, ...changes } : question));
  };
  const updateOption = (question: QuestionDraft, index: number, value: string) => {
    const options = [...question.options];
    options[index] = value;
    updateQuestion(question.id, { options });
  };
  const createQuiz = () => {
    if (!title.trim()) { setError('عنوان آزمون را وارد کنید.'); return; }
    if (questions.length === 0) { setError('حداقل یک سؤال به آزمون اضافه کنید.'); return; }
    for (let index = 0; index < questions.length; index += 1) {
      const question = questions[index];
      if (!question.question.trim()) { setError(`متن سؤال ${index + 1} را وارد کنید.`); return; }
      if (question.type === 'mcq') {
        if (question.options.some(option => !option.trim())) { setError(`هر چهار گزینهٔ سؤال ${index + 1} را کامل کنید.`); return; }
        if (!['1', '2', '3', '4'].includes(question.correctAnswer)) { setError(`پاسخ درست سؤال ${index + 1} را انتخاب کنید.`); return; }
      } else if (question.type === 'truefalse' && !['true', 'false'].includes(question.correctAnswer)) {
        setError(`پاسخ درست سؤال ${index + 1} را مشخص کنید.`); return;
      } else if (question.type === 'custom' && !question.correctAnswer.trim()) {
        setError(`پاسخ نمونهٔ سؤال ${index + 1} را وارد کنید.`); return;
      }
    }
    const quizQuestions: QuizQuestion[] = questions.map(question => ({
      id: question.id,
      question: question.question.trim(),
      type: question.type,
      options: question.type === 'mcq' ? question.options.map(option => option.trim()) : undefined,
      correctAnswer: question.type === 'custom' ? question.correctAnswer.trim() : question.correctAnswer,
      explanation: question.explanation.trim() || undefined,
    }));
    const parsedTimeLimit = timeLimit.trim() ? Number(timeLimit) : undefined;
    if (parsedTimeLimit !== undefined && (!Number.isInteger(parsedTimeLimit) || parsedTimeLimit < 1 || parsedTimeLimit > 180)) {
      setError('زمان آزمون باید عددی بین ۱ تا ۱۸۰ دقیقه باشد.'); return;
    }
    const quiz: Quiz = { id: generateId(), title: title.trim(), description: description.trim() || undefined, subjectId, questions: quizQuestions, timeLimitMinutes: parsedTimeLimit, createdAt: new Date().toISOString() };
    store.addQuiz(quiz);
    onCreated();
  };

  return (
    <form onSubmit={event => { event.preventDefault(); createQuiz(); }} className="space-y-5">
      <Input label="عنوان آزمون" value={title} onChange={event => setTitle(event.target.value)} placeholder="مثلاً آزمون فصل اول ریاضی" autoFocus />
      <Textarea label="توضیحات (اختیاری)" value={description} onChange={event => setDescription(event.target.value)} placeholder="موضوع آزمون یا راهنمای شرکت‌کننده..." />
      <Input label="محدودیت زمان به دقیقه (اختیاری)" type="number" min={1} max={180} value={timeLimit} onChange={event => setTimeLimit(event.target.value)} placeholder="مثلاً ۲۰" helperText="در صورت خالی بودن، آزمون بدون محدودیت زمان اجرا می‌شود." />
      {subjects.length > 0 && <Select label="درس مرتبط (اختیاری)" value={subjectId} onChange={event => setSubjectId(event.target.value)} options={[{ value: '', label: 'بدون درس مشخص' }, ...subjects.map(subject => ({ value: subject.id, label: subject.name }))]} />}
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-neutral-100 py-4">
        <div><h3 className="font-bold text-neutral-900">سؤال‌های آزمون</h3><p className="mt-1 text-xs text-neutral-500">نوع سؤال و پاسخ صحیح را برای هر مورد تعیین کنید.</p></div>
        <Button type="button" variant="outline" onClick={addQuestion}><Plus size={16} />افزودن سؤال</Button>
      </div>
      {questions.length === 0 && <p className="rounded-xl bg-neutral-50 p-4 text-center text-sm text-neutral-500">هنوز سؤالی اضافه نشده است.</p>}
      <div className="space-y-4">
        {questions.map((question, index) => (
          <article key={question.id} className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h4 className="font-bold text-neutral-800">سؤال {index + 1}</h4>
              <Button type="button" size="icon" variant="glass" aria-label={`حذف سؤال ${index + 1}`} className="text-red-600" onClick={() => setQuestions(current => current.filter(item => item.id !== question.id))}><Trash2 size={16} /></Button>
            </div>
            <div className="space-y-3">
              <Input label="متن سؤال" value={question.question} onChange={event => updateQuestion(question.id, { question: event.target.value })} placeholder="صورت سؤال را وارد کنید..." />
              <Select label="نوع سؤال" value={question.type} onChange={event => { const value = event.target.value as QuestionDraft['type']; updateQuestion(question.id, { type: value, correctAnswer: value === 'truefalse' ? 'true' : value === 'custom' ? '' : '1' }); }} options={[{ value: 'mcq', label: 'چهارگزینه‌ای' }, { value: 'truefalse', label: 'صحیح یا غلط' }, { value: 'custom', label: 'پاسخ کوتاه' }]} />
              {question.type === 'mcq' ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {question.options.map((option, optionIndex) => <Input key={optionIndex} label={`گزینه ${optionIndex + 1}`} value={option} onChange={event => updateOption(question, optionIndex, event.target.value)} placeholder={`متن گزینه ${optionIndex + 1}`} />)}
                </div>
              ) : question.type === 'truefalse' ? <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-800">برای این سؤال، پاسخ «صحیح» یا «غلط» را به‌عنوان پاسخ درست انتخاب کنید.</p> : (
                <Input label="پاسخ نمونهٔ صحیح" value={question.correctAnswer} onChange={event => updateQuestion(question.id, { correctAnswer: event.target.value })} placeholder="پاسخ مورد انتظار را وارد کنید..." />
              )}
              {question.type !== 'custom' && <Select label="پاسخ صحیح" value={question.correctAnswer} onChange={event => updateQuestion(question.id, { correctAnswer: event.target.value })} options={question.type === 'truefalse' ? [{ value: 'true', label: 'صحیح' }, { value: 'false', label: 'غلط' }] : question.options.map((option, optionIndex) => ({ value: String(optionIndex + 1), label: `گزینه ${optionIndex + 1}${option.trim() ? ` — ${option.trim().slice(0, 40)}` : ''}` }))} />}
              <Input label="توضیح پاسخ (اختیاری)" value={question.explanation} onChange={event => updateQuestion(question.id, { explanation: event.target.value })} placeholder="دلیل درست بودن پاسخ..." />
            </div>
          </article>
        ))}
      </div>
      {error && <p className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700" role="alert">{error}</p>}
      <div className="flex flex-col-reverse gap-2 border-t border-neutral-100 pt-4 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onCancel}>انصراف</Button>
        <Button type="submit" disabled={questions.length === 0}><CheckCircle2 size={16} />ذخیره آزمون</Button>
      </div>
    </form>
  );
}
