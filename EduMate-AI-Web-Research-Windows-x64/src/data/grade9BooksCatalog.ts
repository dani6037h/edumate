import { GRADE9_MATH_CHAPTERS } from './grade9MathSource';
import { MATH_BANKS, MATH_WEB_RESOURCES, type MathBank } from './grade9MathCatalog';
import { GRADE9_PRACTICE_BOOK_DATA } from './grade9BooksData';

export interface Grade9Chapter { id: string; number: number; title: string; lessons: { id: string; title: string }[] }
export interface Grade9PracticeBookData {
  id: string; title: string; code: string; chapters: Grade9Chapter[];
  banks: { id: string; kind: 'concept' | 'reverse' | 'application'; questions: MathBank['questions'] }[];
}
export interface Grade9Resource { id: string; name: string; description: string; access: string; url: string }
export interface Grade9Book { id: string; title: string; chapters: Grade9Chapter[]; banks: MathBank[]; resources: Grade9Resource[]; note?: string; subjectPattern: RegExp }
const res = (id: string, name: string, description: string, access: string, url: string): Grade9Resource => ({ id, name, description, access, url });
const common = [
  res('kanoon', 'کانون فرهنگی آموزش (قلم‌چی)', 'آرشیو امتحانات پایه نهم؛ درس و سال را در سایت انتخاب کن.', 'آرشیو آزمون و پاسخ‌های موجود', 'https://www.kanoon.ir/Public/ExamQuestions?group=27'),
  res('kanoon-coordinated', 'قلم‌چی · امتحانات هماهنگ', 'نمونه برگه‌های هماهنگ پایه نهم؛ پوشش درس‌ها مطابق آرشیو ناشر.', 'آرشیو برگه‌ها', 'https://www.kanoon.ir/Article/327586'),
  res('sharif', 'دبیرستان علامه شریف', 'آرشیو آموزشی پایه نهم؛ محتوای هر درس را در صفحه پیدا کن.', 'آرشیو مدرسه', 'https://dabirestan.a-sharif.ir/pages/%D9%86%D9%87%D9%85-4663'),
  res('official', 'پایگاه رسمی کتاب‌های درسی', 'مرجع تطبیق چاپ کتاب، متن و سرفصل‌ها؛ بانک نمونه‌سؤال نیست.', 'مرجع رسمی کتاب', 'https://chap.sch.ir/'),
  res('natilos', 'ناتی‌لوس · کتاب‌های پایه نهم', 'فهرست دسترسی به کتاب‌ها و چاپ‌های پایه نهم.', 'فهرست کتاب', 'https://natilos.ir/site/downloadha/download-books-class9.html'),
];
const filimo = (id: string, url: string) => res(id, 'فیلیمومدرسه', 'نمونه‌سؤال‌های منتشرشده و پاسخ‌های موجود؛ برگه یا درس موردنظر را انتخاب کن.', 'نمونه‌سؤال و پاسخ آنلاین/PDF', url);
const bookLink = (slug: string) => res('daneshchi', 'دانشچی', 'دسترسی به کتاب و اطلاعات چاپ؛ برای تطبیق متن و سرفصل‌ها.', 'مرجع مطالعه', `https://www.daneshchi.ir/${slug}/`);
const ai = (slug: string) => res('1xai', '1xAi · تمرین هوش مصنوعی', 'تمرین‌های آنلاین تولیدشده با هوش مصنوعی؛ پاسخ‌ها نیاز به بررسی دارند.', 'تمرین آنلاین، نه منبع رسمی', `https://1xai.ir/nemoone-soal/${slug}`);
const specific: Record<string, Grade9Resource[]> = {
  science: [filimo('filimo-science','https://blog.filimo.school/nemoone/nemoone-science/nemoone-science-9th/s1-16/'), res('yaadestan','یادستان','آرشیو تمرین و آزمون علوم و ریاضی نهم','آزمون آنلاین','https://yaadestan.com/school/grade-9/exams'), ai('olum-nohom')],
  social: [filimo('filimo-social','https://blog.filimo.school/nemoone/nemoone-social-studies/nemoone-social-studies-9th/'),bookLink('motaleat-9')],
  persian: [filimo('filimo-persian','https://blog.filimo.school/nemoone/nemoone-farsi/nemoone-farsi-9th/'),bookLink('farsi-9'),ai('farsi-nohom')],
  writing: [],
  arabic: [filimo('filimo-arabic','https://blog.filimo.school/nemoone/nemoone-arabic/nemoone-arabic-9th/'),bookLink('arabi-9')],
  english: [filimo('filimo-english','https://blog.filimo.school/nemoone/nemoone-english/nemoone-english-9th/'),bookLink('english-9'),ai('zaban-englisi-nohom')],
  workbook: [bookLink('workbook-9'),ai('enwb-9')],
  religion: [filimo('filimo-religion','https://blog.filimo.school/nemoone/nemoone-payam/nemoone-payam-9th/'),bookLink('payam-aseman-9')],
  quran: [bookLink('quran-9'),ai('quran-nohom')],
  technology: [filimo('filimo-tech','https://blog.filimo.school/nemoone/nemoone-technology/nemoone-technology-9th/s1-51/'),bookLink('fanavari-9'),ai('tech-9')],
  arts: [bookLink('honar-9')],
  defense: [bookLink('amadegi-9'),ai('defense-9')],
  newreligion: [bookLink('man-ta-khoda-9')],
};
const notes: Record<string,string> = {
  writing: 'تمرین‌های شناخت و نگارش؛ برای سنجش انشای کامل، تمرین نوشتاری کتاب را نیز انجام بده.',
  arts: 'دسته‌بندی موضوعی هنرها؛ سؤال‌ها جایگزین اجرای عملی و ارزیابی اثر هنری نیستند.',
  technology: 'پودمان‌های موضوعی و مهارتی؛ چاپ‌ها و پودمان‌های انتخابی ممکن است متفاوت باشند. کار عملی را با راهنمای معلم انجام بده.',
  defense: 'مرور مفاهیم چاپ جدید و اصول ایمنی عمومی؛ مهارت‌های عملی باید با مربی بررسی شوند.',
  religion: 'نسخهٔ پیام‌های آسمان؛ در صورت استفاده مدرسه از «از من تا خدا»، بانک جداگانه آن را انتخاب کن.',
  newreligion: 'کتاب تربیت دینی جدید؛ مرور مفاهیم داستان و اخلاق، نه رونویسی متن یا سؤال‌های رسمی کتاب.',
  quran: 'واژگان و مفاهیم موضوعی درس‌ها؛ برای قرائت و ترجمهٔ آیات مشخص به متن کتاب مراجعه کن.',
  persian: 'درس‌های آزاد با تمرین عمومی ادبیات بومی پوشش داده شده‌اند؛ متن انتخابی مدرسه ممکن است متفاوت باشد.',
  workbook: 'تمرین‌های مستقل جمله‌سازی و املا؛ متن و فعالیت‌های اصلی کتاب کار در منابع مطالعه قرار دارند.',
};
const patterns: Record<string, RegExp> = { science: /علوم/, social: /اجتماعی/, persian: /فارسی|ادبیات/, writing: /نگارش|انشا/, arabic: /عربی/, english: /انگلیسی|زبان خارجی/, workbook: /انگلیسی|زبان خارجی/, religion: /پیام|دینی/, quran: /قرآن/, technology: /فناوری|کار و فن/, arts: /هنر/, defense: /دفاعی/, newreligion: /من تا خدا|دینی/ };
const bankLabels = {
  concept: { shortTitle: 'مرور مفاهیم و واژگان', description: 'سؤال‌های چهارگزینه‌ای شناخت مفهوم، واژه و نکات کلیدی.' },
  reverse: { shortTitle: 'بازیابی مفاهیم', description: 'صورت معکوس همان نکات برای مرور و بازیابی فعال؛ مفاهیم با بانک مرور مشترک‌اند.' },
  application: { shortTitle: 'تمرین کاربردی', description: 'نمونه‌های مستقل حل مسئله، دستور زبان، جمله‌سازی یا کاربرد مفاهیم؛ متناسب با کتاب.' },
};
export const GRADE9_BOOKS: Grade9Book[] = [
  { id: 'math', title: 'ریاضی', chapters: GRADE9_MATH_CHAPTERS, banks: MATH_BANKS, resources: [...MATH_WEB_RESOURCES, ...common.filter(r => r.id !== 'official')], subjectPattern: /ریاضی/ },
  ...GRADE9_PRACTICE_BOOK_DATA.map((book): Grade9Book => ({
    id: book.id, title: book.title, chapters: book.chapters, subjectPattern: patterns[book.id], note: notes[book.id],
    resources: [...(specific[book.id] ?? []), ...common],
    banks: book.banks.map(bank => ({ id: bank.id, title: `${book.title} نهم · ${bankLabels[bank.kind].shortTitle} (تألیف EduMate)`, ...bankLabels[bank.kind], answerTitle: 'پاسخ و توضیح تألیفی EduMate', kind: 'practice', questions: bank.questions })),
  })),
];
export const getGrade9Book = (id: string) => GRADE9_BOOKS.find(book => book.id === id) ?? GRADE9_BOOKS[0];
export const getGrade9Bank = (id: string) => GRADE9_BOOKS.flatMap(book => book.banks).find(bank => bank.id === id);
export const countBookQuestions = (book: Grade9Book) => book.banks.reduce((sum, bank) => sum + bank.questions.length, 0);
export const GRADE9_TOTAL_QUESTIONS = GRADE9_BOOKS.reduce((sum, book) => sum + countBookQuestions(book), 0);
export const GRADE9_TOTAL_BANKS = GRADE9_BOOKS.reduce((sum, book) => sum + book.banks.length, 0);
