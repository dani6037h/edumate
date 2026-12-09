import { GRADE9_MATH_QUESTION_BANK, GRADE9_MATH_SOURCE, type SourceBankQuestion } from './grade9MathSource';
import { GRADE9_MATH_PRACTICE_BANKS } from './grade9MathPractice';

export interface MathBank {
  id: string;
  title: string;
  shortTitle: string;
  answerTitle: string;
  description: string;
  kind: 'textbook' | 'practice';
  referenceName?: string;
  referenceUrl?: string;
  questions: Array<Omit<SourceBankQuestion, 'page'> & { page?: number }>;
}

export const MATH_BANKS: MathBank[] = [
  { ...GRADE9_MATH_SOURCE, shortTitle: 'کتاب و پاسخ‌نامه', kind: 'textbook', description: GRADE9_MATH_SOURCE.edition, questions: GRADE9_MATH_QUESTION_BANK },
  { id: 'filimo-practice', title: 'تمرین تکمیلی ۱ (تألیف EduMate)', shortTitle: 'مجموعهٔ تمرینی ۱', answerTitle: 'پاسخ تشریحی تألیفی EduMate', kind: 'practice', description: 'تمرین‌های مستقل فصل‌به‌فصل؛ منبع مطالعه: فیلیمومدرسه', referenceName: 'فیلیمومدرسه', referenceUrl: 'https://blog.filimo.school/nemoone/nemoone-math/nemoone-math-9th/', questions: GRADE9_MATH_PRACTICE_BANKS['filimo-practice'] },
  { id: 'aligebra-practice', title: 'تمرین تکمیلی ۲ (تألیف EduMate)', shortTitle: 'مجموعهٔ تمرینی ۲', answerTitle: 'پاسخ تشریحی تألیفی EduMate', kind: 'practice', description: 'نسخه‌های دیگر تمرین‌های فصل‌به‌فصل؛ منبع مطالعه: علی‌جبرا', referenceName: 'علی‌جبرا', referenceUrl: 'https://www.aligebra.com/school/9th/math9/sample-questions/', questions: GRADE9_MATH_PRACTICE_BANKS['aligebra-practice'] },
  { id: 'yaadestan-practice', title: 'تمرین تکمیلی ۳ (تألیف EduMate)', shortTitle: 'مجموعهٔ تمرینی ۳', answerTitle: 'پاسخ تشریحی تألیفی EduMate', kind: 'practice', description: 'مرور هر هشت فصل با مقادیر متفاوت؛ منبع مطالعه: یادستان', referenceName: 'یادستان', referenceUrl: 'https://yaadestan.com/school/math-9/nobat-2', questions: GRADE9_MATH_PRACTICE_BANKS['yaadestan-practice'] },
];

// References point to original public landing pages, not redistributed files.
export const MATH_WEB_RESOURCES = [
  { id: 'filimo', name: 'فیلیمومدرسه', description: 'نمونه‌سؤال و پاسخ فصل‌های ۱ تا ۸', access: 'PDF و تصاویر پاسخ', url: 'https://blog.filimo.school/nemoone/nemoone-math/nemoone-math-9th/' },
  { id: 'filimo-context', name: 'فیلیمومدرسه · سؤال‌های بافت‌دار', description: 'مجموعهٔ نمونه‌سؤال‌های بافت‌دار منتشرشده همراه پاسخ تشریحی', access: 'PDF', url: 'https://blog.filimo.school/nemoone/sample-math-question/' },
  { id: 'aligebra', name: 'علی‌جبرا', description: 'تمرین هر هشت فصل و آزمون‌های جامع نوبت دوم', access: 'حل ویدیویی؛ اشتراک لازم است', url: 'https://www.aligebra.com/school/9th/math9/sample-questions/' },
  { id: 'yaadestan-first', name: 'یادستان · نوبت اول', description: 'فصل‌های ۱ تا ۴، همراه پاسخ و توضیح', access: 'آزمون آنلاین', url: 'https://yaadestan.com/school/math-9/nobat-1' },
  { id: 'yaadestan-second', name: 'یادستان · نوبت دوم', description: 'آزمون جامع هشت فصل همراه پاسخ تشریحی', access: 'آزمون آنلاین', url: 'https://yaadestan.com/school/math-9/nobat-2' },
  { id: 'ghadam', name: 'قدم', description: 'آرشیو تست‌ها و برگه‌های ریاضی نهم؛ برخی با پاسخ تشریحی', access: 'آرشیو فایل', url: 'https://ghadam.com/files/تست-ریاضی-نهم' },
  { id: '1xai', name: '1xAi', description: 'تمرین‌های فصل‌به‌فصل و امتحان‌های نوبت اول و دوم با پاسخ؛ تولید هوش مصنوعی', access: 'آنلاین و نسخهٔ چاپی', url: 'https://1xai.ir/nemoone-soal/riazi-nohom' },
  { id: 'official', name: 'پایگاه رسمی کتاب‌های درسی', description: 'مرجع رسمی دریافت کتاب و بررسی سرفصل‌ها؛ بانک سؤال نیست', access: 'مرجع کتاب', url: 'https://chap.sch.ir/' },
] as const;

export const getMathBank = (id: string) => MATH_BANKS.find(bank => bank.id === id);
export const MATH_BANK_QUESTION_COUNT = MATH_BANKS.reduce((sum, bank) => sum + bank.questions.length, 0);
