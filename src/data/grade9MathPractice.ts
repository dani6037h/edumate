// Original EduMate exercises aligned with the existing grade-9 lesson map.
// These are not copied publisher questions. No source page numbers are asserted.
import type { SourceBankQuestion } from './grade9MathSource';
export type PracticeQuestion = Omit<SourceBankQuestion, 'page'>;
export const GRADE9_MATH_PRACTICE_BANKS: Record<string, PracticeQuestion[]> = {
  "filimo-practice": [
    {
      "id": "filimo-practice-ch1-l1-1-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "چند عضو در مجموعهٔ عددهای صحیح از -۴ تا ۶، با احتساب دو سر، وجود دارد؟",
      "options": [
        "۱۲",
        "۱۱",
        "۱۳",
        "۱۰"
      ],
      "correctIndex": 1,
      "explanation": "از -۴ تا ۶ تعداد عددهای صحیح برابر ۶−(-۴)+۱=۱۱ است."
    },
    {
      "id": "filimo-practice-ch1-l1-1-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مجموعهٔ مضرب‌های مثبت ۳ که کوچک‌تر از ۱۲ هستند چند عضو دارد؟",
      "options": [
        "۴",
        "۵",
        "۲",
        "۳"
      ],
      "correctIndex": 3,
      "explanation": "مضرب‌ها از ۳ تا ۹ ادامه دارند؛ خود ۱۲ مجاز نیست، پس ۳ عضو داریم."
    },
    {
      "id": "filimo-practice-ch1-l1-2-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "چند عضو در مجموعهٔ عددهای صحیح از -۵ تا ۷، با احتساب دو سر، وجود دارد؟",
      "options": [
        "۱۳",
        "۱۴",
        "۱۵",
        "۱۲"
      ],
      "correctIndex": 0,
      "explanation": "از -۵ تا ۷ تعداد عددهای صحیح برابر ۷−(-۵)+۱=۱۳ است."
    },
    {
      "id": "filimo-practice-ch1-l1-2-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مجموعهٔ مضرب‌های مثبت ۴ که کوچک‌تر از ۲۰ هستند چند عضو دارد؟",
      "options": [
        "۵",
        "۶",
        "۴",
        "۳"
      ],
      "correctIndex": 2,
      "explanation": "مضرب‌ها از ۴ تا ۱۶ ادامه دارند؛ خود ۲۰ مجاز نیست، پس ۴ عضو داریم."
    },
    {
      "id": "filimo-practice-ch1-l2-1-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "برای مجموعهٔ A = {۴، ۶، ۸} کدام نمایش معادل است؟",
      "options": [
        "{۴، ۶}",
        "{۸، ۴، ۶، ۸}",
        "{۴، ۶، ۹}",
        "{۴، ۸}"
      ],
      "correctIndex": 1,
      "explanation": "ترتیب و تکرار اعضا، مجموعه را تغییر نمی‌دهد؛ اعضای متمایز باید دقیقاً یکسان باشند."
    },
    {
      "id": "filimo-practice-ch1-l2-1-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مجموعه‌ای ۴ عضوی است. چند زیرمجموعهٔ ناتهی دارد؟",
      "options": [
        "۱۶",
        "۸",
        "۱۴",
        "۱۵"
      ],
      "correctIndex": 3,
      "explanation": "تعداد کل زیرمجموعه‌ها ۲ به توان ۴ یعنی ۱۶ است؛ مجموعهٔ تهی را کم می‌کنیم."
    },
    {
      "id": "filimo-practice-ch1-l2-2-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "برای مجموعهٔ A = {۵، ۷، ۹} کدام نمایش معادل است؟",
      "options": [
        "{۹، ۵، ۷، ۹}",
        "{۵، ۷}",
        "{۵، ۷، ۱۰}",
        "{۵، ۹}"
      ],
      "correctIndex": 0,
      "explanation": "ترتیب و تکرار اعضا، مجموعه را تغییر نمی‌دهد؛ اعضای متمایز باید دقیقاً یکسان باشند."
    },
    {
      "id": "filimo-practice-ch1-l2-2-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مجموعه‌ای ۵ عضوی است. چند زیرمجموعهٔ ناتهی دارد؟",
      "options": [
        "۳۲",
        "۱۶",
        "۳۱",
        "۳۰"
      ],
      "correctIndex": 2,
      "explanation": "تعداد کل زیرمجموعه‌ها ۲ به توان ۵ یعنی ۳۲ است؛ مجموعهٔ تهی را کم می‌کنیم."
    },
    {
      "id": "filimo-practice-ch1-l3-1-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "اگر n(A) = ۸، n(B) = ۹ و n(A∩B) = ۳ باشد، n(A∪B) چند است؟",
      "options": [
        "۱۵",
        "۱۴",
        "۱۶",
        "۱۳"
      ],
      "correctIndex": 1,
      "explanation": "در اجتماع، عضوهای مشترک یک بار شمرده می‌شوند: ۸+۹−۳=۱۴."
    },
    {
      "id": "filimo-practice-ch1-l3-1-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "از مجموعهٔ A با ۱۲ عضو، ۳ عضو در B نیز هستند. تعداد اعضای A−B چقدر است؟",
      "options": [
        "۱۰",
        "۱۱",
        "۸",
        "۹"
      ],
      "correctIndex": 3,
      "explanation": "تفاضل A−B اعضای مشترک را حذف می‌کند: ۱۲−۳=۹."
    },
    {
      "id": "filimo-practice-ch1-l3-2-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "اگر n(A) = ۹، n(B) = ۱۰ و n(A∩B) = ۴ باشد، n(A∪B) چند است؟",
      "options": [
        "۱۵",
        "۱۶",
        "۱۷",
        "۱۴"
      ],
      "correctIndex": 0,
      "explanation": "در اجتماع، عضوهای مشترک یک بار شمرده می‌شوند: ۹+۱۰−۴=۱۵."
    },
    {
      "id": "filimo-practice-ch1-l3-2-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "از مجموعهٔ A با ۱۳ عضو، ۴ عضو در B نیز هستند. تعداد اعضای A−B چقدر است؟",
      "options": [
        "۱۰",
        "۱۱",
        "۹",
        "۸"
      ],
      "correctIndex": 2,
      "explanation": "تفاضل A−B اعضای مشترک را حذف می‌کند: ۱۳−۴=۹."
    },
    {
      "id": "filimo-practice-ch1-l4-1-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در جعبه‌ای ۴ مهرهٔ سفید و ۶ مهرهٔ سیاه است. با انتخاب تصادفی یک مهره، احتمال سفید بودن چیست؟",
      "options": [
        "۳/۵",
        "۲/۵",
        "۴/۱۱",
        "۱/۳"
      ],
      "correctIndex": 1,
      "explanation": "از ۱۰ مهرهٔ هم‌شانس، ۴ سفید است؛ احتمال برابر ۲/۵ است."
    },
    {
      "id": "filimo-practice-ch1-l4-1-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "از کارت‌های شمارهٔ ۱ تا ۱۶، یک کارت به‌تصادف برداشته می‌شود. احتمال مضرب ۳ بودن شماره چیست؟",
      "options": [
        "۱/۴",
        "۳/۸",
        "۱/۱۶",
        "۵/۱۶"
      ],
      "correctIndex": 3,
      "explanation": "پنج مضرب مثبت ۳ تا ۱۵ وجود دارد؛ پنج حالت مطلوب از ۱۶ حالت."
    },
    {
      "id": "filimo-practice-ch1-l4-2-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در جعبه‌ای ۵ مهرهٔ سفید و ۷ مهرهٔ سیاه است. با انتخاب تصادفی یک مهره، احتمال سفید بودن چیست؟",
      "options": [
        "۵/۱۲",
        "۷/۱۲",
        "۵/۱۳",
        "۵/۱۴"
      ],
      "correctIndex": 0,
      "explanation": "از ۱۲ مهرهٔ هم‌شانس، ۵ سفید است؛ احتمال برابر ۵/۱۲ است."
    },
    {
      "id": "filimo-practice-ch1-l4-2-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "از کارت‌های شمارهٔ ۱ تا ۲۱، یک کارت به‌تصادف برداشته می‌شود. احتمال مضرب ۴ بودن شماره چیست؟",
      "options": [
        "۴/۲۱",
        "۲/۷",
        "۵/۲۱",
        "۱/۲۱"
      ],
      "correctIndex": 2,
      "explanation": "پنج مضرب مثبت ۴ تا ۲۰ وجود دارد؛ پنج حالت مطلوب از ۲۱ حالت."
    },
    {
      "id": "filimo-practice-ch2-l1-1-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l1",
      "difficulty": "medium",
      "mode": "practice",
      "question": "میانگین دو عدد گویای ۴/۷ و ۶/۷ کدام است؟",
      "options": [
        "۱۰/۷",
        "۵/۷",
        "۶/۷",
        "۴/۷"
      ],
      "correctIndex": 1,
      "explanation": "مجموع دو کسر ۱۰/۷ است؛ با تقسیم بر ۲ به ۵/۷ می‌رسیم."
    },
    {
      "id": "filimo-practice-ch2-l1-1-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l1",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل -۴/۱۱ + ۶/۱۱ چیست؟",
      "options": [
        "۱۰/۱۱",
        "-۲/۱۱",
        "۱/۱۱",
        "۲/۱۱"
      ],
      "correctIndex": 3,
      "explanation": "مخرج‌ها برابرند، پس صورت‌ها را جمع می‌کنیم: (-۴+۶)/۱۱=۲/۱۱."
    },
    {
      "id": "filimo-practice-ch2-l1-2-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l1",
      "difficulty": "medium",
      "mode": "practice",
      "question": "میانگین دو عدد گویای ۵/۷ و ۱ کدام است؟",
      "options": [
        "۶/۷",
        "۱۲/۷",
        "۱",
        "۵/۷"
      ],
      "correctIndex": 0,
      "explanation": "مجموع دو کسر ۱۲/۷ است؛ با تقسیم بر ۲ به ۶/۷ می‌رسیم."
    },
    {
      "id": "filimo-practice-ch2-l1-2-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l1",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل -۵/۱۱ + ۷/۱۱ چیست؟",
      "options": [
        "۱۲/۱۱",
        "-۲/۱۱",
        "۲/۱۱",
        "۱/۱۱"
      ],
      "correctIndex": 2,
      "explanation": "مخرج‌ها برابرند، پس صورت‌ها را جمع می‌کنیم: (-۵+۷)/۱۱=۲/۱۱."
    },
    {
      "id": "filimo-practice-ch2-l2-1-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "کدام گزینه عددی گنگ است؟ (برای مقایسه، √۱۶ گویاست.)",
      "options": [
        "√۱۶",
        "√۱۷",
        "۲/۳",
        "-۶"
      ],
      "correctIndex": 1,
      "explanation": "۱۷ بین مربع‌های کامل ۱۶ و ۲۵ قرار دارد؛ ریشهٔ آن گویا نیست. سه گزینهٔ دیگر گویا هستند."
    },
    {
      "id": "filimo-practice-ch2-l2-1-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "عدد √۲۰ بین کدام دو عدد صحیح متوالی قرار دارد؟",
      "options": [
        "۳ و ۴",
        "۵ و ۶",
        "۶ و ۷",
        "۴ و ۵"
      ],
      "correctIndex": 3,
      "explanation": "۱۶ < ۲۰ < ۲۵؛ با جذرگیری، ریشه بین ۴ و ۵ است."
    },
    {
      "id": "filimo-practice-ch2-l2-2-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "کدام گزینه عددی گنگ است؟ (برای مقایسه، √۲۵ گویاست.)",
      "options": [
        "√۲۶",
        "√۲۵",
        "۵/۷",
        "-۷"
      ],
      "correctIndex": 0,
      "explanation": "۲۶ بین مربع‌های کامل ۲۵ و ۳۶ قرار دارد؛ ریشهٔ آن گویا نیست. سه گزینهٔ دیگر گویا هستند."
    },
    {
      "id": "filimo-practice-ch2-l2-2-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "عدد √۳۰ بین کدام دو عدد صحیح متوالی قرار دارد؟",
      "options": [
        "۴ و ۵",
        "۶ و ۷",
        "۵ و ۶",
        "۷ و ۸"
      ],
      "correctIndex": 2,
      "explanation": "۲۵ < ۳۰ < ۳۶؛ با جذرگیری، ریشه بین ۵ و ۶ است."
    },
    {
      "id": "filimo-practice-ch2-l3-1-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "فاصلهٔ دو نقطهٔ -۴ و ۶ روی محور اعداد چند واحد است؟",
      "options": [
        "۱۱",
        "۱۰",
        "۱۲",
        "۹"
      ],
      "correctIndex": 1,
      "explanation": "فاصله قدر مطلق تفاضل است: |-۴−۶|=۱۰."
    },
    {
      "id": "filimo-practice-ch2-l3-1-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "عدد ۴٫۴۵ را تا نزدیک‌ترین عدد صحیح گرد کنید.",
      "options": [
        "۵",
        "۶",
        "۳",
        "۴"
      ],
      "correctIndex": 3,
      "explanation": "بخش اعشاری ۴۵ صدم است؛ با توجه به مرز نیم، نزدیک‌ترین عدد صحیح ۴ است."
    },
    {
      "id": "filimo-practice-ch2-l3-2-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "فاصلهٔ دو نقطهٔ -۵ و ۷ روی محور اعداد چند واحد است؟",
      "options": [
        "۱۲",
        "۱۳",
        "۱۴",
        "۱۱"
      ],
      "correctIndex": 0,
      "explanation": "فاصله قدر مطلق تفاضل است: |-۵−۷|=۱۲."
    },
    {
      "id": "filimo-practice-ch2-l3-2-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "عدد ۵٫۴۷ را تا نزدیک‌ترین عدد صحیح گرد کنید.",
      "options": [
        "۶",
        "۷",
        "۵",
        "۴"
      ],
      "correctIndex": 2,
      "explanation": "بخش اعشاری ۴۷ صدم است؛ با توجه به مرز نیم، نزدیک‌ترین عدد صحیح ۵ است."
    },
    {
      "id": "filimo-practice-ch3-l1-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "برای رد گزارهٔ «همهٔ مضرب‌های ۳ فردند» کدام مورد مثال نقض است؟",
      "options": [
        "هیچ عددی",
        "۶",
        "عددِ یک",
        "همهٔ اعداد فرد"
      ],
      "correctIndex": 1,
      "explanation": "۶ مضرب ۳ و زوج است. یک مثال نقض برای رد حکم کلی کافی است."
    },
    {
      "id": "filimo-practice-ch3-l1-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "اگر همهٔ اعضای A مضرب ۳ باشند و عدد ۱۰ عضو A فرض شود، نتیجهٔ درست چیست؟",
      "options": [
        "عدد حتماً مضرب است",
        "مجموعه حتماً تهی است",
        "همهٔ مضرب‌ها عضو A هستند",
        "فرض‌ها ناسازگارند"
      ],
      "correctIndex": 3,
      "explanation": "۱۰ با تقسیم بر ۳ باقیماندهٔ ۱ دارد؛ نمی‌تواند هم عضو A و هم نامضرب باشد."
    },
    {
      "id": "filimo-practice-ch3-l1-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "برای رد گزارهٔ «همهٔ مضرب‌های ۴ فردند» کدام مورد مثال نقض است؟",
      "options": [
        "۸",
        "هیچ عددی",
        "عددِ یک",
        "همهٔ اعداد فرد"
      ],
      "correctIndex": 0,
      "explanation": "۸ مضرب ۴ و زوج است. یک مثال نقض برای رد حکم کلی کافی است."
    },
    {
      "id": "filimo-practice-ch3-l1-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "اگر همهٔ اعضای A مضرب ۴ باشند و عدد ۱۳ عضو A فرض شود، نتیجهٔ درست چیست؟",
      "options": [
        "عدد حتماً مضرب است",
        "مجموعه حتماً تهی است",
        "فرض‌ها ناسازگارند",
        "همهٔ مضرب‌ها عضو A هستند"
      ],
      "correctIndex": 2,
      "explanation": "۱۳ با تقسیم بر ۴ باقیماندهٔ ۱ دارد؛ نمی‌تواند هم عضو A و هم نامضرب باشد."
    },
    {
      "id": "filimo-practice-ch3-l2-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "دو زاویهٔ متقابل به رأس‌اند؛ یکی ۳۴ درجه است. اندازهٔ دیگری چند درجه است؟",
      "options": [
        "۳۵",
        "۳۴",
        "۳۶",
        "۳۳"
      ],
      "correctIndex": 1,
      "explanation": "زاویه‌های متقابل به رأس برابرند؛ بنابراین اندازهٔ زاویهٔ دوم همان اندازهٔ زاویهٔ اول است."
    },
    {
      "id": "filimo-practice-ch3-l2-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "در یک مثلث متساوی‌الساقین، زاویهٔ رأس ۲۸ درجه است. هر زاویهٔ قاعده چند درجه است؟",
      "options": [
        "۷۷",
        "۷۸",
        "۷۵",
        "۷۶"
      ],
      "correctIndex": 3,
      "explanation": "دو زاویهٔ قاعده برابرند و مجموع زاویه‌های مثلث ۱۸۰ درجه است: (۱۸۰−۲۸)÷۲=۷۶."
    },
    {
      "id": "filimo-practice-ch3-l2-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "دو زاویهٔ متقابل به رأس‌اند؛ یکی ۳۵ درجه است. اندازهٔ دیگری چند درجه است؟",
      "options": [
        "۳۵",
        "۳۶",
        "۳۷",
        "۳۴"
      ],
      "correctIndex": 0,
      "explanation": "زاویه‌های متقابل به رأس برابرند؛ بنابراین اندازهٔ زاویهٔ دوم همان اندازهٔ زاویهٔ اول است."
    },
    {
      "id": "filimo-practice-ch3-l2-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "در یک مثلث متساوی‌الساقین، زاویهٔ رأس ۳۰ درجه است. هر زاویهٔ قاعده چند درجه است؟",
      "options": [
        "۷۶",
        "۷۷",
        "۷۵",
        "۷۴"
      ],
      "correctIndex": 2,
      "explanation": "دو زاویهٔ قاعده برابرند و مجموع زاویه‌های مثلث ۱۸۰ درجه است: (۱۸۰−۳۰)÷۲=۷۵."
    },
    {
      "id": "filimo-practice-ch3-l3-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l3",
      "difficulty": "easy",
      "mode": "concept",
      "question": "هر یک از دو مثلث ضلع‌های ۴، ۶ و ۸ دارند و طول هر سه ضلع متناظر برابر است. کدام حالت هم‌نهشتی کاربرد دارد؟",
      "options": [
        "زاویه، زاویه، زاویه",
        "ضلع، ضلع، ضلع",
        "دو زاویه بدون ضلع",
        "فقط یک ضلع"
      ],
      "correctIndex": 1,
      "explanation": "برابری هر سه ضلع متناظر، حالت ض‌ض‌ض هم‌نهشتی را برقرار می‌کند."
    },
    {
      "id": "filimo-practice-ch3-l3-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l3",
      "difficulty": "easy",
      "mode": "concept",
      "question": "در دو مثلث، دو ضلع متناظر به طول‌های ۴ و ۶ و زاویهٔ بین آن‌ها برابرند. با کدام حالت هم‌نهشتی ثابت می‌شود؟",
      "options": [
        "زاویه، زاویه، زاویه",
        "ضلع، ضلع، ضلع (بدون دانستن ضلع سوم)",
        "فقط یک زاویه",
        "ضلع، زاویه، ضلع"
      ],
      "correctIndex": 3,
      "explanation": "اگر دو ضلع و زاویهٔ بین آن‌ها برابر باشند، حالت ض‌ز‌ض برقرار است."
    },
    {
      "id": "filimo-practice-ch3-l3-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l3",
      "difficulty": "easy",
      "mode": "concept",
      "question": "هر یک از دو مثلث ضلع‌های ۵، ۷ و ۹ دارند و طول هر سه ضلع متناظر برابر است. کدام حالت هم‌نهشتی کاربرد دارد؟",
      "options": [
        "ضلع، ضلع، ضلع",
        "زاویه، زاویه، زاویه",
        "دو زاویه بدون ضلع",
        "فقط یک ضلع"
      ],
      "correctIndex": 0,
      "explanation": "برابری هر سه ضلع متناظر، حالت ض‌ض‌ض هم‌نهشتی را برقرار می‌کند."
    },
    {
      "id": "filimo-practice-ch3-l3-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l3",
      "difficulty": "easy",
      "mode": "concept",
      "question": "در دو مثلث، دو ضلع متناظر به طول‌های ۵ و ۷ و زاویهٔ بین آن‌ها برابرند. با کدام حالت هم‌نهشتی ثابت می‌شود؟",
      "options": [
        "زاویه، زاویه، زاویه",
        "ضلع، ضلع، ضلع (بدون دانستن ضلع سوم)",
        "ضلع، زاویه، ضلع",
        "فقط یک زاویه"
      ],
      "correctIndex": 2,
      "explanation": "اگر دو ضلع و زاویهٔ بین آن‌ها برابر باشند، حالت ض‌ز‌ض برقرار است."
    },
    {
      "id": "filimo-practice-ch3-l4-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در مثلث ABC که AB=AC=۱۴ و BC=۶ است، میانهٔ AM بر BC عمود است. BM چند است؟",
      "options": [
        "۴",
        "۳",
        "۵",
        "۲"
      ],
      "correctIndex": 1,
      "explanation": "میانه، ضلع مقابل را نصف می‌کند: ۶÷۲=۳."
    },
    {
      "id": "filimo-practice-ch3-l4-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در یک مثلث قائم‌الزاویه، دو ضلع عمود بر هم ۹ و ۱۲ سانتی‌مترند. وتر چند سانتی‌متر است؟",
      "options": [
        "۱۶",
        "۱۷",
        "۱۴",
        "۱۵"
      ],
      "correctIndex": 3,
      "explanation": "طبق فیثاغورس، مربع وتر = (۹)²+(۱۲)²؛ جذر حاصل ۱۵ است."
    },
    {
      "id": "filimo-practice-ch3-l4-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در مثلث ABC که AB=AC=۱۵ و BC=۸ است، میانهٔ AM بر BC عمود است. BM چند است؟",
      "options": [
        "۴",
        "۵",
        "۶",
        "۳"
      ],
      "correctIndex": 0,
      "explanation": "میانه، ضلع مقابل را نصف می‌کند: ۸÷۲=۴."
    },
    {
      "id": "filimo-practice-ch3-l4-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در یک مثلث قائم‌الزاویه، دو ضلع عمود بر هم ۱۲ و ۱۶ سانتی‌مترند. وتر چند سانتی‌متر است؟",
      "options": [
        "۲۱",
        "۲۲",
        "۲۰",
        "۱۹"
      ],
      "correctIndex": 2,
      "explanation": "طبق فیثاغورس، مربع وتر = (۱۲)²+(۱۶)²؛ جذر حاصل ۲۰ است."
    },
    {
      "id": "filimo-practice-ch3-l5-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l5",
      "difficulty": "medium",
      "mode": "practice",
      "question": "نسبت طول‌های مثلث کوچک به مثلث مشابه بزرگ ۲ به ۶ است. اگر ضلع متناظر در مثلث کوچک ۸ باشد، ضلع بزرگ چند است؟",
      "options": [
        "۲۵",
        "۲۴",
        "۲۶",
        "۲۳"
      ],
      "correctIndex": 1,
      "explanation": "ضریب تشابه از کوچک به بزرگ ۶/۲ است؛ ۸×۶÷۲=۲۴."
    },
    {
      "id": "filimo-practice-ch3-l5-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l5",
      "difficulty": "medium",
      "mode": "practice",
      "question": "دو شکل متشابه‌اند و نسبت طول‌های شکل بزرگ به کوچک ۳ است. نسبت مساحت بزرگ به کوچک چند است؟",
      "options": [
        "۳",
        "۶",
        "۱۰",
        "۹"
      ],
      "correctIndex": 3,
      "explanation": "نسبت مساحت‌ها مربع نسبت طول‌های متناظر است: ۳²=۹."
    },
    {
      "id": "filimo-practice-ch3-l5-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l5",
      "difficulty": "medium",
      "mode": "practice",
      "question": "نسبت طول‌های مثلث کوچک به مثلث مشابه بزرگ ۲ به ۷ است. اگر ضلع متناظر در مثلث کوچک ۱۰ باشد، ضلع بزرگ چند است؟",
      "options": [
        "۳۵",
        "۳۶",
        "۳۷",
        "۳۴"
      ],
      "correctIndex": 0,
      "explanation": "ضریب تشابه از کوچک به بزرگ ۷/۲ است؛ ۱۰×۷÷۲=۳۵."
    },
    {
      "id": "filimo-practice-ch3-l5-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l5",
      "difficulty": "medium",
      "mode": "practice",
      "question": "دو شکل متشابه‌اند و نسبت طول‌های شکل بزرگ به کوچک ۴ است. نسبت مساحت بزرگ به کوچک چند است؟",
      "options": [
        "۴",
        "۸",
        "۱۶",
        "۱۷"
      ],
      "correctIndex": 2,
      "explanation": "نسبت مساحت‌ها مربع نسبت طول‌های متناظر است: ۴²=۱۶."
    },
    {
      "id": "filimo-practice-ch4-l1-1-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "حاصل ۳⁻² × ۳³ چیست؟",
      "options": [
        "۴",
        "۳",
        "۵",
        "۲"
      ],
      "correctIndex": 1,
      "explanation": "در ضرب توان‌های با پایهٔ برابر، توان‌ها جمع می‌شوند؛ −۲+۳=۱، پس حاصل خود پایه است."
    },
    {
      "id": "filimo-practice-ch4-l1-1-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "حاصل تقسیم ۳⁵ بر ۳² چقدر است؟",
      "options": [
        "۹",
        "۸۱",
        "۲۴۳",
        "۲۷"
      ],
      "correctIndex": 3,
      "explanation": "توان‌ها را کم می‌کنیم: ۵−۲=۳، بنابراین ۳³=۲۷."
    },
    {
      "id": "filimo-practice-ch4-l1-2-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "حاصل ۴⁻² × ۴³ چیست؟",
      "options": [
        "۴",
        "۵",
        "۶",
        "۳"
      ],
      "correctIndex": 0,
      "explanation": "در ضرب توان‌های با پایهٔ برابر، توان‌ها جمع می‌شوند؛ −۲+۳=۱، پس حاصل خود پایه است."
    },
    {
      "id": "filimo-practice-ch4-l1-2-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "حاصل تقسیم ۴⁵ بر ۴² چقدر است؟",
      "options": [
        "۱۶",
        "۲۵۶",
        "۶۴",
        "۱۰۲۴"
      ],
      "correctIndex": 2,
      "explanation": "توان‌ها را کم می‌کنیم: ۵−۲=۳، بنابراین ۴³=۶۴."
    },
    {
      "id": "filimo-practice-ch4-l2-1-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "نمایش علمی عدد ۴۰۰۰۰ کدام است؟",
      "options": [
        "۴ × ۱۰^۳",
        "۴ × ۱۰^۴",
        "۴ × ۱۰^۶",
        "۴ × ۱۰^-۴"
      ],
      "correctIndex": 1,
      "explanation": "در نماد علمی ضریب باید دست‌کم ۱ و کمتر از ۱۰ باشد؛ تعداد جابه‌جایی ممیز، توان ۱۰ را تعیین می‌کند."
    },
    {
      "id": "filimo-practice-ch4-l2-1-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل (۲ × ۱۰^۳) × (۳ × ۱۰²) را به صورت ضریب ۶ ضرب در توانی از ۱۰ بنویسید. توان چند است؟",
      "options": [
        "۶",
        "۷",
        "۴",
        "۵"
      ],
      "correctIndex": 3,
      "explanation": "ضریب‌ها ۲×۳=۶ و توان‌های ۱۰ جمع می‌شوند: ۳+۲=۵."
    },
    {
      "id": "filimo-practice-ch4-l2-2-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "نمایش علمی عدد ۵۰۰۰۰۰ کدام است؟",
      "options": [
        "۵ × ۱۰^۵",
        "۵ × ۱۰^۴",
        "۵ × ۱۰^۷",
        "۵ × ۱۰^-۵"
      ],
      "correctIndex": 0,
      "explanation": "در نماد علمی ضریب باید دست‌کم ۱ و کمتر از ۱۰ باشد؛ تعداد جابه‌جایی ممیز، توان ۱۰ را تعیین می‌کند."
    },
    {
      "id": "filimo-practice-ch4-l2-2-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل (۲ × ۱۰^۴) × (۳ × ۱۰²) را به صورت ضریب ۶ ضرب در توانی از ۱۰ بنویسید. توان چند است؟",
      "options": [
        "۷",
        "۸",
        "۶",
        "۵"
      ],
      "correctIndex": 2,
      "explanation": "ضریب‌ها ۲×۳=۶ و توان‌های ۱۰ جمع می‌شوند: ۴+۲=۶."
    },
    {
      "id": "filimo-practice-ch4-l3-1-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "ساده‌ترین شکل √۴۸ چیست؟",
      "options": [
        "۱۲√۳",
        "۴√۳",
        "۱۶√۳",
        "۴√۲"
      ],
      "correctIndex": 1,
      "explanation": "عدد زیر رادیکال برابر ۱۶×۳ است. جذر مربع کامل ۴ خارج می‌شود."
    },
    {
      "id": "filimo-practice-ch4-l3-1-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "ریشهٔ سوم عدد -۶۴ چند است؟",
      "options": [
        "-۳",
        "-۲",
        "-۵",
        "-۴"
      ],
      "correctIndex": 3,
      "explanation": "چون (-۴)³=-۶۴، ریشهٔ سوم همان -۴ است."
    },
    {
      "id": "filimo-practice-ch4-l3-2-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "ساده‌ترین شکل √۷۵ چیست؟",
      "options": [
        "۵√۳",
        "۱۵√۳",
        "۲۵√۳",
        "۵√۲"
      ],
      "correctIndex": 0,
      "explanation": "عدد زیر رادیکال برابر ۲۵×۳ است. جذر مربع کامل ۵ خارج می‌شود."
    },
    {
      "id": "filimo-practice-ch4-l3-2-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "ریشهٔ سوم عدد -۱۲۵ چند است؟",
      "options": [
        "-۴",
        "-۳",
        "-۵",
        "-۶"
      ],
      "correctIndex": 2,
      "explanation": "چون (-۵)³=-۱۲۵، ریشهٔ سوم همان -۵ است."
    },
    {
      "id": "filimo-practice-ch4-l4-1-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل √۳۲ + √۷۲ کدام است؟",
      "options": [
        "۲√۲",
        "۱۰√۲",
        "۲۴√۲",
        "۱۰√۴"
      ],
      "correctIndex": 1,
      "explanation": "دو رادیکال به ۴√۲ و ۶√۲ ساده می‌شوند؛ ضرایب جمع می‌شوند."
    },
    {
      "id": "filimo-practice-ch4-l4-1-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل ۶√۵ − √۴۵ چیست؟",
      "options": [
        "۹√۵",
        "۱۸√۵",
        "۳√۱۰",
        "۳√۵"
      ],
      "correctIndex": 3,
      "explanation": "رادیکال دوم ۳√۵ است؛ تفاضل ضرایب ۶−۳=۳ است."
    },
    {
      "id": "filimo-practice-ch4-l4-2-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل √۵۰ + √۹۸ کدام است؟",
      "options": [
        "۱۲√۲",
        "۲√۲",
        "۳۵√۲",
        "۱۲√۴"
      ],
      "correctIndex": 0,
      "explanation": "دو رادیکال به ۵√۲ و ۷√۲ ساده می‌شوند؛ ضرایب جمع می‌شوند."
    },
    {
      "id": "filimo-practice-ch4-l4-2-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل ۷√۵ − √۸۰ چیست؟",
      "options": [
        "۱۱√۵",
        "۲۸√۵",
        "۳√۵",
        "۳√۱۰"
      ],
      "correctIndex": 2,
      "explanation": "رادیکال دوم ۴√۵ است؛ تفاضل ضرایب ۷−۴=۳ است."
    },
    {
      "id": "filimo-practice-ch5-l1-1-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "بسط (x + ۴)² کدام است؟",
      "options": [
        "x² + ۱۶",
        "x² + ۸x + ۱۶",
        "x² + ۴x + ۱۶",
        "x² − ۸x + ۱۶"
      ],
      "correctIndex": 1,
      "explanation": "از اتحاد مربع مجموع استفاده می‌کنیم: مربع جملهٔ اول، دو برابر حاصل‌ضرب دو جمله و مربع جملهٔ دوم."
    },
    {
      "id": "filimo-practice-ch5-l1-1-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "اگر x=۳ باشد، مقدار عبارت ۳x²−۲x+۱ چند است؟",
      "options": [
        "۲۳",
        "۲۴",
        "۲۱",
        "۲۲"
      ],
      "correctIndex": 3,
      "explanation": "با جایگذاری: ۳×۹−۲×۳+۱=۲۲."
    },
    {
      "id": "filimo-practice-ch5-l1-2-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "بسط (x + ۵)² کدام است؟",
      "options": [
        "x² + ۱۰x + ۲۵",
        "x² + ۲۵",
        "x² + ۵x + ۲۵",
        "x² − ۱۰x + ۲۵"
      ],
      "correctIndex": 0,
      "explanation": "از اتحاد مربع مجموع استفاده می‌کنیم: مربع جملهٔ اول، دو برابر حاصل‌ضرب دو جمله و مربع جملهٔ دوم."
    },
    {
      "id": "filimo-practice-ch5-l1-2-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "اگر x=۴ باشد، مقدار عبارت ۳x²−۲x+۱ چند است؟",
      "options": [
        "۴۲",
        "۴۳",
        "۴۱",
        "۴۰"
      ],
      "correctIndex": 2,
      "explanation": "با جایگذاری: ۳×۱۶−۲×۴+۱=۴۱."
    },
    {
      "id": "filimo-practice-ch5-l2-1-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l2",
      "difficulty": "medium",
      "mode": "concept",
      "question": "تجزیهٔ x²−۱۶ کدام است؟",
      "options": [
        "(x−۴)²",
        "(x−۴)(x+۴)",
        "(x+۴)²",
        "x(x−۴)"
      ],
      "correctIndex": 1,
      "explanation": "تفاضل دو مربع با اتحاد مزدوج برابر حاصل‌ضرب مجموع و تفاضل دو پایه است."
    },
    {
      "id": "filimo-practice-ch5-l2-1-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "با اتحاد مزدوج، حاصل ۲۴×۲۲ را پیدا کنید.",
      "options": [
        "۵۲۹",
        "۵۳۰",
        "۵۲۷",
        "۵۲۸"
      ],
      "correctIndex": 3,
      "explanation": "اعداد دو طرف ۲۳ هستند؛ حاصل برابر ۲۳²−۱=۵۲۸."
    },
    {
      "id": "filimo-practice-ch5-l2-2-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l2",
      "difficulty": "medium",
      "mode": "concept",
      "question": "تجزیهٔ x²−۱۶۹ کدام است؟",
      "options": [
        "(x−۱۳)(x+۱۳)",
        "(x−۱۳)²",
        "(x+۱۳)²",
        "x(x−۱۳)"
      ],
      "correctIndex": 0,
      "explanation": "از اتحاد مزدوج داریم x²−۱۶۹=x²−۱۳²=(x−۱۳)(x+۱۳)."
    },
    {
      "id": "filimo-practice-ch5-l2-2-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "با اتحاد مزدوج، حاصل ۲۵×۲۳ را پیدا کنید.",
      "options": [
        "۵۷۶",
        "۵۷۷",
        "۵۷۵",
        "۵۷۴"
      ],
      "correctIndex": 2,
      "explanation": "اعداد دو طرف ۲۴ هستند؛ حاصل برابر ۲۴²−۱=۵۷۵."
    },
    {
      "id": "filimo-practice-ch5-l3-1-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l3",
      "difficulty": "medium",
      "mode": "concept",
      "question": "مجموعهٔ جواب نامعادلهٔ −۲x > -۸ چیست؟",
      "options": [
        "x > ۴",
        "x < ۴",
        "x ≤ ۴",
        "x ≥ ۴"
      ],
      "correctIndex": 1,
      "explanation": "با تقسیم دو طرف بر عدد منفی −۲، جهت نامعادله عوض می‌شود؛ مرز نیز عضو جواب نیست."
    },
    {
      "id": "filimo-practice-ch5-l3-1-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l3",
      "difficulty": "medium",
      "mode": "concept",
      "question": "جواب نامعادلهٔ ۳x+۶ ≤ ۱۵ کدام است؟",
      "options": [
        "x ≥ ۳",
        "x < ۳",
        "x ≤ ۴",
        "x ≤ ۳"
      ],
      "correctIndex": 3,
      "explanation": "ابتدا ۶ را از دو طرف کم و سپس بر ۳ مثبت تقسیم می‌کنیم: x ≤ ۳."
    },
    {
      "id": "filimo-practice-ch5-l3-2-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l3",
      "difficulty": "medium",
      "mode": "concept",
      "question": "مجموعهٔ جواب نامعادلهٔ −۲x > -۱۰ چیست؟",
      "options": [
        "x < ۵",
        "x > ۵",
        "x ≤ ۵",
        "x ≥ ۵"
      ],
      "correctIndex": 0,
      "explanation": "با تقسیم دو طرف بر عدد منفی −۲، جهت نامعادله عوض می‌شود؛ مرز نیز عضو جواب نیست."
    },
    {
      "id": "filimo-practice-ch5-l3-2-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l3",
      "difficulty": "medium",
      "mode": "concept",
      "question": "جواب نامعادلهٔ ۳x+۷ ≤ ۱۹ کدام است؟",
      "options": [
        "x ≥ ۴",
        "x < ۴",
        "x ≤ ۴",
        "x ≤ ۵"
      ],
      "correctIndex": 2,
      "explanation": "ابتدا ۷ را از دو طرف کم و سپس بر ۳ مثبت تقسیم می‌کنیم: x ≤ ۴."
    },
    {
      "id": "filimo-practice-ch6-l1-1-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "در معادلهٔ خط y=۲x+۶، اگر x=۴ باشد، عرض نقطه چند است؟",
      "options": [
        "۱۵",
        "۱۴",
        "۱۶",
        "۱۳"
      ],
      "correctIndex": 1,
      "explanation": "با جایگذاری طول نقطه، y=۲×۴+۶=۱۴."
    },
    {
      "id": "filimo-practice-ch6-l1-1-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "کدام نقطه روی خط y=x−۴ قرار دارد؟",
      "options": [
        "(۶، ۳)",
        "(۶، ۱۰)",
        "(۶، -۲)",
        "(۶، ۲)"
      ],
      "correctIndex": 3,
      "explanation": "برای طول ۶، عرض باید ۶−۴=۲ باشد."
    },
    {
      "id": "filimo-practice-ch6-l1-2-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "در معادلهٔ خط y=۲x+۷، اگر x=۵ باشد، عرض نقطه چند است؟",
      "options": [
        "۱۷",
        "۱۸",
        "۱۹",
        "۱۶"
      ],
      "correctIndex": 0,
      "explanation": "با جایگذاری طول نقطه، y=۲×۵+۷=۱۷."
    },
    {
      "id": "filimo-practice-ch6-l1-2-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "کدام نقطه روی خط y=x−۵ قرار دارد؟",
      "options": [
        "(۷، ۳)",
        "(۷، ۱۲)",
        "(۷، ۲)",
        "(۷، -۲)"
      ],
      "correctIndex": 2,
      "explanation": "برای طول ۷، عرض باید ۷−۵=۲ باشد."
    },
    {
      "id": "filimo-practice-ch6-l2-1-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "شیب خطی که از نقاط (۱، ۴) و (۳، ۱۰) می‌گذرد چند است؟",
      "options": [
        "۴",
        "۳",
        "۵",
        "۲"
      ],
      "correctIndex": 1,
      "explanation": "شیب برابر تغییر عرض بر تغییر طول است: (۱۰−۴)÷(۳−۱)=۳."
    },
    {
      "id": "filimo-practice-ch6-l2-1-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "عرض از مبدأ خط y=۴x−۶ چند است؟",
      "options": [
        "-۵",
        "-۴",
        "-۷",
        "-۶"
      ],
      "correctIndex": 3,
      "explanation": "در محل برخورد با محور عرض‌ها x=۰ است، بنابراین y=-۶."
    },
    {
      "id": "filimo-practice-ch6-l2-2-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "شیب خطی که از نقاط (۱، ۵) و (۳، ۱۳) می‌گذرد چند است؟",
      "options": [
        "۴",
        "۵",
        "۶",
        "۳"
      ],
      "correctIndex": 0,
      "explanation": "شیب برابر تغییر عرض بر تغییر طول است: (۱۳−۵)÷(۳−۱)=۴."
    },
    {
      "id": "filimo-practice-ch6-l2-2-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "عرض از مبدأ خط y=۵x−۷ چند است؟",
      "options": [
        "-۶",
        "-۵",
        "-۷",
        "-۸"
      ],
      "correctIndex": 2,
      "explanation": "در محل برخورد با محور عرض‌ها x=۰ است، بنابراین y=-۷."
    },
    {
      "id": "filimo-practice-ch6-l3-1-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در دستگاه x+y=۱۰ و x−y=-۲، مقدار x چیست؟",
      "options": [
        "۵",
        "۴",
        "۶",
        "۳"
      ],
      "correctIndex": 1,
      "explanation": "با جمع دو معادله ۲x=۸؛ پس x=۴."
    },
    {
      "id": "filimo-practice-ch6-l3-1-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در دستگاه y=۲x+۱ و x+y=۱۰، مقدار y چند است؟",
      "options": [
        "۸",
        "۹",
        "۶",
        "۷"
      ],
      "correctIndex": 3,
      "explanation": "جایگذاری می‌دهد ۳x+۱=۱۰، پس x=۳ و y=۷."
    },
    {
      "id": "filimo-practice-ch6-l3-2-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در دستگاه x+y=۱۲ و x−y=-۲، مقدار x چیست؟",
      "options": [
        "۵",
        "۶",
        "۷",
        "۴"
      ],
      "correctIndex": 0,
      "explanation": "با جمع دو معادله ۲x=۱۰؛ پس x=۵."
    },
    {
      "id": "filimo-practice-ch6-l3-2-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در دستگاه y=۲x+۱ و x+y=۱۳، مقدار y چند است؟",
      "options": [
        "۱۰",
        "۱۱",
        "۹",
        "۸"
      ],
      "correctIndex": 2,
      "explanation": "جایگذاری می‌دهد ۳x+۱=۱۳، پس x=۴ و y=۹."
    },
    {
      "id": "filimo-practice-ch7-l1-1-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l1",
      "difficulty": "medium",
      "mode": "concept",
      "question": "کدام گزینه ساده‌شدهٔ (x²−۱۶)/(x−۴) را همراه با دامنهٔ درست نشان می‌دهد؟",
      "options": [
        "x−۴ ، x≠۴",
        "x+۴ ، x≠۴",
        "x+۴ برای همهٔ x",
        "x²+۴"
      ],
      "correctIndex": 1,
      "explanation": "صورت را به (x−۴)(x+۴) تجزیه می‌کنیم؛ عامل مشترک حذف می‌شود، اما x=۴ همچنان ممنوع است."
    },
    {
      "id": "filimo-practice-ch7-l1-1-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l1",
      "difficulty": "medium",
      "mode": "concept",
      "question": "دامنهٔ عبارت ۱/(x+۴) کدام است؟",
      "options": [
        "همهٔ اعداد به‌جز ۴",
        "همهٔ اعداد حقیقی",
        "فقط صفر",
        "همهٔ اعداد حقیقی به‌جز -۴"
      ],
      "correctIndex": 3,
      "explanation": "مخرج نمی‌تواند صفر باشد؛ x+۴=۰ در x=-۴ رخ می‌دهد."
    },
    {
      "id": "filimo-practice-ch7-l1-2-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l1",
      "difficulty": "medium",
      "mode": "concept",
      "question": "کدام گزینه ساده‌شدهٔ (x²−۲۵)/(x−۵) را همراه با دامنهٔ درست نشان می‌دهد؟",
      "options": [
        "x+۵ ، x≠۵",
        "x−۵ ، x≠۵",
        "x+۵ برای همهٔ x",
        "x²+۵"
      ],
      "correctIndex": 0,
      "explanation": "صورت را به (x−۵)(x+۵) تجزیه می‌کنیم؛ عامل مشترک حذف می‌شود، اما x=۵ همچنان ممنوع است."
    },
    {
      "id": "filimo-practice-ch7-l1-2-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l1",
      "difficulty": "medium",
      "mode": "concept",
      "question": "دامنهٔ عبارت ۱/(x+۵) کدام است؟",
      "options": [
        "همهٔ اعداد به‌جز ۵",
        "همهٔ اعداد حقیقی",
        "همهٔ اعداد حقیقی به‌جز -۵",
        "فقط صفر"
      ],
      "correctIndex": 2,
      "explanation": "مخرج نمی‌تواند صفر باشد؛ x+۵=۰ در x=-۵ رخ می‌دهد."
    },
    {
      "id": "filimo-practice-ch7-l2-1-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل ۴/x + ۶/x برای x≠۰ چیست؟",
      "options": [
        "۱۰/(۲x)",
        "۱۰/x",
        "۲۴/x",
        "۲/x"
      ],
      "correctIndex": 1,
      "explanation": "مخرج مشترک x است؛ صورت‌ها را جمع می‌کنیم و مخرج ثابت می‌ماند."
    },
    {
      "id": "filimo-practice-ch7-l2-1-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل (x/۴) ÷ (x/۶) برای x≠۰ چیست؟",
      "options": [
        "۲/۳",
        "۵/۲",
        "۱/۲۴",
        "۳/۲"
      ],
      "correctIndex": 3,
      "explanation": "تقسیم را به ضرب در معکوس تبدیل می‌کنیم: x/۴ × ۶/x = ۳/۲. "
    },
    {
      "id": "filimo-practice-ch7-l2-2-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل ۵/x + ۷/x برای x≠۰ چیست؟",
      "options": [
        "۱۲/x",
        "۱۲/(۲x)",
        "۳۵/x",
        "۲/x"
      ],
      "correctIndex": 0,
      "explanation": "مخرج مشترک x است؛ صورت‌ها را جمع می‌کنیم و مخرج ثابت می‌ماند."
    },
    {
      "id": "filimo-practice-ch7-l2-2-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل (x/۵) ÷ (x/۷) برای x≠۰ چیست؟",
      "options": [
        "۵/۷",
        "۱۲/۵",
        "۷/۵",
        "۱/۳۵"
      ],
      "correctIndex": 2,
      "explanation": "تقسیم را به ضرب در معکوس تبدیل می‌کنیم: x/۵ × ۷/x = ۷/۵. "
    },
    {
      "id": "filimo-practice-ch7-l3-1-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "خارج قسمت تقسیم x²+۸x+۱۶ بر x+۴ چیست؟",
      "options": [
        "x−۴",
        "x+۴",
        "x+۸",
        "x²+۴"
      ],
      "correctIndex": 1,
      "explanation": "صورت مربع کامل (x+a)² است؛ با تقسیم یک عامل x+a، همان عامل باقی می‌ماند."
    },
    {
      "id": "filimo-practice-ch7-l3-1-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در تقسیم چندجمله‌ای x²+۴x+۶ بر x، باقی‌مانده چیست؟",
      "options": [
        "۷",
        "۸",
        "۵",
        "۶"
      ],
      "correctIndex": 3,
      "explanation": "x² و ۴x بر x بخش‌پذیرند؛ جملهٔ ثابت ۶ باقی می‌ماند."
    },
    {
      "id": "filimo-practice-ch7-l3-2-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "خارج قسمت تقسیم x²+۱۰x+۲۵ بر x+۵ چیست؟",
      "options": [
        "x+۵",
        "x−۵",
        "x+۱۰",
        "x²+۵"
      ],
      "correctIndex": 0,
      "explanation": "صورت مربع کامل (x+a)² است؛ با تقسیم یک عامل x+a، همان عامل باقی می‌ماند."
    },
    {
      "id": "filimo-practice-ch7-l3-2-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در تقسیم چندجمله‌ای x²+۵x+۷ بر x، باقی‌مانده چیست؟",
      "options": [
        "۸",
        "۹",
        "۷",
        "۶"
      ],
      "correctIndex": 2,
      "explanation": "x² و ۵x بر x بخش‌پذیرند؛ جملهٔ ثابت ۷ باقی می‌ماند."
    },
    {
      "id": "filimo-practice-ch8-l1-1-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مساحت کره‌ای به شعاع ۴ سانتی‌متر به صورت kπ است. k چند است؟",
      "options": [
        "۱۶",
        "۶۴",
        "۳۲",
        "۴۸"
      ],
      "correctIndex": 1,
      "explanation": "مساحت کره ۴πr² است؛ ۴×۴²=۶۴."
    },
    {
      "id": "filimo-practice-ch8-l1-1-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "شعاع کرهٔ دوم ۳ برابر کرهٔ اول است. حجم دوم چند برابر حجم اول است؟",
      "options": [
        "۳",
        "۹",
        "۲۸",
        "۲۷"
      ],
      "correctIndex": 3,
      "explanation": "حجم کره با مکعب شعاع متناسب است؛ نسبت حجم‌ها ۳³=۲۷."
    },
    {
      "id": "filimo-practice-ch8-l1-2-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مساحت کره‌ای به شعاع ۵ سانتی‌متر به صورت kπ است. k چند است؟",
      "options": [
        "۱۰۰",
        "۲۵",
        "۵۰",
        "۷۵"
      ],
      "correctIndex": 0,
      "explanation": "مساحت کره ۴πr² است؛ ۴×۵²=۱۰۰."
    },
    {
      "id": "filimo-practice-ch8-l1-2-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "شعاع کرهٔ دوم ۴ برابر کرهٔ اول است. حجم دوم چند برابر حجم اول است؟",
      "options": [
        "۴",
        "۱۶",
        "۶۴",
        "۶۵"
      ],
      "correctIndex": 2,
      "explanation": "حجم کره با مکعب شعاع متناسب است؛ نسبت حجم‌ها ۴³=۶۴."
    },
    {
      "id": "filimo-practice-ch8-l2-1-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حجم هرمی با مساحت قاعدهٔ ۱۲ سانتی‌متر مربع و ارتفاع ۶ سانتی‌متر چند سانتی‌متر مکعب است؟",
      "options": [
        "۲۵",
        "۲۴",
        "۲۶",
        "۲۳"
      ],
      "correctIndex": 1,
      "explanation": "حجم هرم برابر یک سوم مساحت قاعده ضرب در ارتفاع است: ۱۲×۶÷۳=۲۴."
    },
    {
      "id": "filimo-practice-ch8-l2-1-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "مخروطی شعاع قاعدهٔ ۴ و ارتفاع ۹ دارد. حجم به صورت kπ است. k چند است؟",
      "options": [
        "۴۹",
        "۵۰",
        "۴۷",
        "۴۸"
      ],
      "correctIndex": 3,
      "explanation": "حجم مخروط πr²h/۳ است؛ ضریب π برابر ۴²×۹÷۳=۴۸."
    },
    {
      "id": "filimo-practice-ch8-l2-2-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حجم هرمی با مساحت قاعدهٔ ۱۵ سانتی‌متر مربع و ارتفاع ۷ سانتی‌متر چند سانتی‌متر مکعب است؟",
      "options": [
        "۳۵",
        "۳۶",
        "۳۷",
        "۳۴"
      ],
      "correctIndex": 0,
      "explanation": "حجم هرم برابر یک سوم مساحت قاعده ضرب در ارتفاع است: ۱۵×۷÷۳=۳۵."
    },
    {
      "id": "filimo-practice-ch8-l2-2-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "مخروطی شعاع قاعدهٔ ۵ و ارتفاع ۱۲ دارد. حجم به صورت kπ است. k چند است؟",
      "options": [
        "۱۰۱",
        "۱۰۲",
        "۱۰۰",
        "۹۹"
      ],
      "correctIndex": 2,
      "explanation": "حجم مخروط πr²h/۳ است؛ ضریب π برابر ۵²×۱۲÷۳=۱۰۰."
    },
    {
      "id": "filimo-practice-ch8-l3-1-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "استوانه‌ای به شعاع ۴ و ارتفاع ۶ داریم. حجم آن به صورت kπ است. k چند است؟",
      "options": [
        "۹۷",
        "۹۶",
        "۹۸",
        "۹۵"
      ],
      "correctIndex": 1,
      "explanation": "حجم استوانه مساحت قاعده ضرب در ارتفاع است: π×۴²×۶=۹۶π."
    },
    {
      "id": "filimo-practice-ch8-l3-1-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مساحت کل مکعبی با ضلع ۳ سانتی‌متر چند سانتی‌متر مربع است؟",
      "options": [
        "۹",
        "۳۶",
        "۷۲",
        "۵۴"
      ],
      "correctIndex": 3,
      "explanation": "مکعب شش وجه مربع هم‌اندازه دارد؛ ۶×۳²=۵۴."
    },
    {
      "id": "filimo-practice-ch8-l3-2-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "استوانه‌ای به شعاع ۵ و ارتفاع ۷ داریم. حجم آن به صورت kπ است. k چند است؟",
      "options": [
        "۱۷۵",
        "۱۷۶",
        "۱۷۷",
        "۱۷۴"
      ],
      "correctIndex": 0,
      "explanation": "حجم استوانه مساحت قاعده ضرب در ارتفاع است: π×۵²×۷=۱۷۵π."
    },
    {
      "id": "filimo-practice-ch8-l3-2-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مساحت کل مکعبی با ضلع ۴ سانتی‌متر چند سانتی‌متر مربع است؟",
      "options": [
        "۱۶",
        "۶۴",
        "۹۶",
        "۱۲۸"
      ],
      "correctIndex": 2,
      "explanation": "مکعب شش وجه مربع هم‌اندازه دارد؛ ۶×۴²=۹۶."
    }
  ],
  "aligebra-practice": [
    {
      "id": "aligebra-practice-ch1-l1-1-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "چند عضو در مجموعهٔ عددهای صحیح از -۶ تا ۸، با احتساب دو سر، وجود دارد؟",
      "options": [
        "۱۵",
        "۱۶",
        "۱۷",
        "۱۴"
      ],
      "correctIndex": 0,
      "explanation": "از -۶ تا ۸ تعداد عددهای صحیح برابر ۸−(-۶)+۱=۱۵ است."
    },
    {
      "id": "aligebra-practice-ch1-l1-1-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مجموعهٔ مضرب‌های مثبت ۵ که کوچک‌تر از ۳۰ هستند چند عضو دارد؟",
      "options": [
        "۶",
        "۷",
        "۵",
        "۴"
      ],
      "correctIndex": 2,
      "explanation": "مضرب‌ها از ۵ تا ۲۵ ادامه دارند؛ خود ۳۰ مجاز نیست، پس ۵ عضو داریم."
    },
    {
      "id": "aligebra-practice-ch1-l1-2-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "چند عضو در مجموعهٔ عددهای صحیح از -۷ تا ۹، با احتساب دو سر، وجود دارد؟",
      "options": [
        "۱۸",
        "۱۹",
        "۱۶",
        "۱۷"
      ],
      "correctIndex": 3,
      "explanation": "از -۷ تا ۹ تعداد عددهای صحیح برابر ۹−(-۷)+۱=۱۷ است."
    },
    {
      "id": "aligebra-practice-ch1-l1-2-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مجموعهٔ مضرب‌های مثبت ۶ که کوچک‌تر از ۴۲ هستند چند عضو دارد؟",
      "options": [
        "۷",
        "۶",
        "۸",
        "۵"
      ],
      "correctIndex": 1,
      "explanation": "مضرب‌ها از ۶ تا ۳۶ ادامه دارند؛ خود ۴۲ مجاز نیست، پس ۶ عضو داریم."
    },
    {
      "id": "aligebra-practice-ch1-l2-1-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "برای مجموعهٔ A = {۶، ۸، ۱۰} کدام نمایش معادل است؟",
      "options": [
        "{۱۰، ۶، ۸، ۱۰}",
        "{۶، ۸}",
        "{۶، ۸، ۱۱}",
        "{۶، ۱۰}"
      ],
      "correctIndex": 0,
      "explanation": "ترتیب و تکرار اعضا، مجموعه را تغییر نمی‌دهد؛ اعضای متمایز باید دقیقاً یکسان باشند."
    },
    {
      "id": "aligebra-practice-ch1-l2-1-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مجموعه‌ای ۶ عضوی است. چند زیرمجموعهٔ ناتهی دارد؟",
      "options": [
        "۶۴",
        "۳۲",
        "۶۳",
        "۶۲"
      ],
      "correctIndex": 2,
      "explanation": "تعداد کل زیرمجموعه‌ها ۲ به توان ۶ یعنی ۶۴ است؛ مجموعهٔ تهی را کم می‌کنیم."
    },
    {
      "id": "aligebra-practice-ch1-l2-2-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "برای مجموعهٔ A = {۷، ۹، ۱۱} کدام نمایش معادل است؟",
      "options": [
        "{۷، ۹}",
        "{۷، ۹، ۱۲}",
        "{۷، ۱۱}",
        "{۱۱، ۷، ۹، ۱۱}"
      ],
      "correctIndex": 3,
      "explanation": "ترتیب و تکرار اعضا، مجموعه را تغییر نمی‌دهد؛ اعضای متمایز باید دقیقاً یکسان باشند."
    },
    {
      "id": "aligebra-practice-ch1-l2-2-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مجموعه‌ای ۷ عضوی است. چند زیرمجموعهٔ ناتهی دارد؟",
      "options": [
        "۱۲۸",
        "۱۲۷",
        "۶۴",
        "۱۲۶"
      ],
      "correctIndex": 1,
      "explanation": "تعداد کل زیرمجموعه‌ها ۲ به توان ۷ یعنی ۱۲۸ است؛ مجموعهٔ تهی را کم می‌کنیم."
    },
    {
      "id": "aligebra-practice-ch1-l3-1-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "اگر n(A) = ۱۰، n(B) = ۱۱ و n(A∩B) = ۵ باشد، n(A∪B) چند است؟",
      "options": [
        "۱۶",
        "۱۷",
        "۱۸",
        "۱۵"
      ],
      "correctIndex": 0,
      "explanation": "در اجتماع، عضوهای مشترک یک بار شمرده می‌شوند: ۱۰+۱۱−۵=۱۶."
    },
    {
      "id": "aligebra-practice-ch1-l3-1-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "از مجموعهٔ A با ۱۴ عضو، ۵ عضو در B نیز هستند. تعداد اعضای A−B چقدر است؟",
      "options": [
        "۱۰",
        "۱۱",
        "۹",
        "۸"
      ],
      "correctIndex": 2,
      "explanation": "تفاضل A−B اعضای مشترک را حذف می‌کند: ۱۴−۵=۹."
    },
    {
      "id": "aligebra-practice-ch1-l3-2-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "اگر n(A) = ۱۱، n(B) = ۱۲ و n(A∩B) = ۶ باشد، n(A∪B) چند است؟",
      "options": [
        "۱۸",
        "۱۹",
        "۱۶",
        "۱۷"
      ],
      "correctIndex": 3,
      "explanation": "در اجتماع، عضوهای مشترک یک بار شمرده می‌شوند: ۱۱+۱۲−۶=۱۷."
    },
    {
      "id": "aligebra-practice-ch1-l3-2-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "از مجموعهٔ A با ۱۵ عضو، ۶ عضو در B نیز هستند. تعداد اعضای A−B چقدر است؟",
      "options": [
        "۱۰",
        "۹",
        "۱۱",
        "۸"
      ],
      "correctIndex": 1,
      "explanation": "تفاضل A−B اعضای مشترک را حذف می‌کند: ۱۵−۶=۹."
    },
    {
      "id": "aligebra-practice-ch1-l4-1-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در جعبه‌ای ۶ مهرهٔ سفید و ۸ مهرهٔ سیاه است. با انتخاب تصادفی یک مهره، احتمال سفید بودن چیست؟",
      "options": [
        "۳/۷",
        "۴/۷",
        "۲/۵",
        "۳/۸"
      ],
      "correctIndex": 0,
      "explanation": "از ۱۴ مهرهٔ هم‌شانس، ۶ سفید است؛ احتمال برابر ۳/۷ است."
    },
    {
      "id": "aligebra-practice-ch1-l4-1-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "از کارت‌های شمارهٔ ۱ تا ۲۶، یک کارت به‌تصادف برداشته می‌شود. احتمال مضرب ۵ بودن شماره چیست؟",
      "options": [
        "۲/۱۳",
        "۳/۱۳",
        "۵/۲۶",
        "۱/۲۶"
      ],
      "correctIndex": 2,
      "explanation": "پنج مضرب مثبت ۵ تا ۲۵ وجود دارد؛ پنج حالت مطلوب از ۲۶ حالت."
    },
    {
      "id": "aligebra-practice-ch1-l4-2-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در جعبه‌ای ۷ مهرهٔ سفید و ۹ مهرهٔ سیاه است. با انتخاب تصادفی یک مهره، احتمال سفید بودن چیست؟",
      "options": [
        "۹/۱۶",
        "۷/۱۷",
        "۷/۱۸",
        "۷/۱۶"
      ],
      "correctIndex": 3,
      "explanation": "از ۱۶ مهرهٔ هم‌شانس، ۷ سفید است؛ احتمال برابر ۷/۱۶ است."
    },
    {
      "id": "aligebra-practice-ch1-l4-2-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "از کارت‌های شمارهٔ ۱ تا ۳۱، یک کارت به‌تصادف برداشته می‌شود. احتمال مضرب ۶ بودن شماره چیست؟",
      "options": [
        "۴/۳۱",
        "۵/۳۱",
        "۶/۳۱",
        "۱/۳۱"
      ],
      "correctIndex": 1,
      "explanation": "پنج مضرب مثبت ۶ تا ۳۰ وجود دارد؛ پنج حالت مطلوب از ۳۱ حالت."
    },
    {
      "id": "aligebra-practice-ch2-l1-1-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l1",
      "difficulty": "medium",
      "mode": "practice",
      "question": "میانگین دو عدد گویای ۶/۷ و ۸/۷ کدام است؟",
      "options": [
        "۱",
        "۲",
        "۸/۷",
        "۶/۷"
      ],
      "correctIndex": 0,
      "explanation": "مجموع دو کسر ۲ است؛ با تقسیم بر ۲ به ۱ می‌رسیم."
    },
    {
      "id": "aligebra-practice-ch2-l1-1-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l1",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل -۶/۱۱ + ۸/۱۱ چیست؟",
      "options": [
        "۱۴/۱۱",
        "-۲/۱۱",
        "۲/۱۱",
        "۱/۱۱"
      ],
      "correctIndex": 2,
      "explanation": "مخرج‌ها برابرند، پس صورت‌ها را جمع می‌کنیم: (-۶+۸)/۱۱=۲/۱۱."
    },
    {
      "id": "aligebra-practice-ch2-l1-2-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l1",
      "difficulty": "medium",
      "mode": "practice",
      "question": "میانگین دو عدد گویای ۱ و ۹/۷ کدام است؟",
      "options": [
        "۱۶/۷",
        "۹/۷",
        "۱",
        "۸/۷"
      ],
      "correctIndex": 3,
      "explanation": "مجموع دو کسر ۱۶/۷ است؛ با تقسیم بر ۲ به ۸/۷ می‌رسیم."
    },
    {
      "id": "aligebra-practice-ch2-l1-2-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l1",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل -۷/۱۱ + ۹/۱۱ چیست؟",
      "options": [
        "۱۶/۱۱",
        "۲/۱۱",
        "-۲/۱۱",
        "۱/۱۱"
      ],
      "correctIndex": 1,
      "explanation": "مخرج‌ها برابرند، پس صورت‌ها را جمع می‌کنیم: (-۷+۹)/۱۱=۲/۱۱."
    },
    {
      "id": "aligebra-practice-ch2-l2-1-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "کدام گزینه عددی گنگ است؟ (برای مقایسه، √۳۶ گویاست.)",
      "options": [
        "√۳۷",
        "√۳۶",
        "۳/۴",
        "-۸"
      ],
      "correctIndex": 0,
      "explanation": "۳۷ بین مربع‌های کامل ۳۶ و ۴۹ قرار دارد؛ ریشهٔ آن گویا نیست. سه گزینهٔ دیگر گویا هستند."
    },
    {
      "id": "aligebra-practice-ch2-l2-1-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "عدد √۴۲ بین کدام دو عدد صحیح متوالی قرار دارد؟",
      "options": [
        "۵ و ۶",
        "۷ و ۸",
        "۶ و ۷",
        "۸ و ۹"
      ],
      "correctIndex": 2,
      "explanation": "۳۶ < ۴۲ < ۴۹؛ با جذرگیری، ریشه بین ۶ و ۷ است."
    },
    {
      "id": "aligebra-practice-ch2-l2-2-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "کدام گزینه عددی گنگ است؟ (برای مقایسه، √۴۹ گویاست.)",
      "options": [
        "√۴۹",
        "۷/۹",
        "-۹",
        "√۵۰"
      ],
      "correctIndex": 3,
      "explanation": "۵۰ بین مربع‌های کامل ۴۹ و ۶۴ قرار دارد؛ ریشهٔ آن گویا نیست. سه گزینهٔ دیگر گویا هستند."
    },
    {
      "id": "aligebra-practice-ch2-l2-2-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "عدد √۵۶ بین کدام دو عدد صحیح متوالی قرار دارد؟",
      "options": [
        "۶ و ۷",
        "۷ و ۸",
        "۸ و ۹",
        "۹ و ۱۰"
      ],
      "correctIndex": 1,
      "explanation": "۴۹ < ۵۶ < ۶۴؛ با جذرگیری، ریشه بین ۷ و ۸ است."
    },
    {
      "id": "aligebra-practice-ch2-l3-1-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "فاصلهٔ دو نقطهٔ -۶ و ۸ روی محور اعداد چند واحد است؟",
      "options": [
        "۱۴",
        "۱۵",
        "۱۶",
        "۱۳"
      ],
      "correctIndex": 0,
      "explanation": "فاصله قدر مطلق تفاضل است: |-۶−۸|=۱۴."
    },
    {
      "id": "aligebra-practice-ch2-l3-1-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "عدد ۶٫۴۹ را تا نزدیک‌ترین عدد صحیح گرد کنید.",
      "options": [
        "۷",
        "۸",
        "۶",
        "۵"
      ],
      "correctIndex": 2,
      "explanation": "بخش اعشاری ۴۹ صدم است؛ با توجه به مرز نیم، نزدیک‌ترین عدد صحیح ۶ است."
    },
    {
      "id": "aligebra-practice-ch2-l3-2-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "فاصلهٔ دو نقطهٔ -۷ و ۹ روی محور اعداد چند واحد است؟",
      "options": [
        "۱۷",
        "۱۸",
        "۱۵",
        "۱۶"
      ],
      "correctIndex": 3,
      "explanation": "فاصله قدر مطلق تفاضل است: |-۷−۹|=۱۶."
    },
    {
      "id": "aligebra-practice-ch2-l3-2-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "عدد ۷٫۵۱ را تا نزدیک‌ترین عدد صحیح گرد کنید.",
      "options": [
        "۹",
        "۸",
        "۱۰",
        "۷"
      ],
      "correctIndex": 1,
      "explanation": "بخش اعشاری ۵۱ صدم است؛ با توجه به مرز نیم، نزدیک‌ترین عدد صحیح ۸ است."
    },
    {
      "id": "aligebra-practice-ch3-l1-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "برای رد گزارهٔ «همهٔ مضرب‌های ۵ فردند» کدام مورد مثال نقض است؟",
      "options": [
        "۱۰",
        "هیچ عددی",
        "عددِ یک",
        "همهٔ اعداد فرد"
      ],
      "correctIndex": 0,
      "explanation": "۱۰ مضرب ۵ و زوج است. یک مثال نقض برای رد حکم کلی کافی است."
    },
    {
      "id": "aligebra-practice-ch3-l1-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "اگر همهٔ اعضای A مضرب ۵ باشند و عدد ۱۶ عضو A فرض شود، نتیجهٔ درست چیست؟",
      "options": [
        "عدد حتماً مضرب است",
        "مجموعه حتماً تهی است",
        "فرض‌ها ناسازگارند",
        "همهٔ مضرب‌ها عضو A هستند"
      ],
      "correctIndex": 2,
      "explanation": "۱۶ با تقسیم بر ۵ باقیماندهٔ ۱ دارد؛ نمی‌تواند هم عضو A و هم نامضرب باشد."
    },
    {
      "id": "aligebra-practice-ch3-l1-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "برای رد گزارهٔ «همهٔ مضرب‌های ۶ فردند» کدام مورد مثال نقض است؟",
      "options": [
        "هیچ عددی",
        "عددِ یک",
        "همهٔ اعداد فرد",
        "۱۲"
      ],
      "correctIndex": 3,
      "explanation": "۱۲ مضرب ۶ و زوج است. یک مثال نقض برای رد حکم کلی کافی است."
    },
    {
      "id": "aligebra-practice-ch3-l1-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "اگر همهٔ اعضای A مضرب ۶ باشند و عدد ۱۹ عضو A فرض شود، نتیجهٔ درست چیست؟",
      "options": [
        "عدد حتماً مضرب است",
        "فرض‌ها ناسازگارند",
        "مجموعه حتماً تهی است",
        "همهٔ مضرب‌ها عضو A هستند"
      ],
      "correctIndex": 1,
      "explanation": "۱۹ با تقسیم بر ۶ باقیماندهٔ ۱ دارد؛ نمی‌تواند هم عضو A و هم نامضرب باشد."
    },
    {
      "id": "aligebra-practice-ch3-l2-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "دو زاویهٔ متقابل به رأس‌اند؛ یکی ۳۶ درجه است. اندازهٔ دیگری چند درجه است؟",
      "options": [
        "۳۶",
        "۳۷",
        "۳۸",
        "۳۵"
      ],
      "correctIndex": 0,
      "explanation": "زاویه‌های متقابل به رأس برابرند؛ بنابراین اندازهٔ زاویهٔ دوم همان اندازهٔ زاویهٔ اول است."
    },
    {
      "id": "aligebra-practice-ch3-l2-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "در یک مثلث متساوی‌الساقین، زاویهٔ رأس ۳۲ درجه است. هر زاویهٔ قاعده چند درجه است؟",
      "options": [
        "۷۵",
        "۷۶",
        "۷۴",
        "۷۳"
      ],
      "correctIndex": 2,
      "explanation": "دو زاویهٔ قاعده برابرند و مجموع زاویه‌های مثلث ۱۸۰ درجه است: (۱۸۰−۳۲)÷۲=۷۴."
    },
    {
      "id": "aligebra-practice-ch3-l2-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "دو زاویهٔ متقابل به رأس‌اند؛ یکی ۳۷ درجه است. اندازهٔ دیگری چند درجه است؟",
      "options": [
        "۳۸",
        "۳۹",
        "۳۶",
        "۳۷"
      ],
      "correctIndex": 3,
      "explanation": "زاویه‌های متقابل به رأس برابرند؛ بنابراین اندازهٔ زاویهٔ دوم همان اندازهٔ زاویهٔ اول است."
    },
    {
      "id": "aligebra-practice-ch3-l2-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "در یک مثلث متساوی‌الساقین، زاویهٔ رأس ۳۴ درجه است. هر زاویهٔ قاعده چند درجه است؟",
      "options": [
        "۷۴",
        "۷۳",
        "۷۵",
        "۷۲"
      ],
      "correctIndex": 1,
      "explanation": "دو زاویهٔ قاعده برابرند و مجموع زاویه‌های مثلث ۱۸۰ درجه است: (۱۸۰−۳۴)÷۲=۷۳."
    },
    {
      "id": "aligebra-practice-ch3-l3-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l3",
      "difficulty": "easy",
      "mode": "concept",
      "question": "هر یک از دو مثلث ضلع‌های ۶، ۸ و ۱۰ دارند و طول هر سه ضلع متناظر برابر است. کدام حالت هم‌نهشتی کاربرد دارد؟",
      "options": [
        "ضلع، ضلع، ضلع",
        "زاویه، زاویه، زاویه",
        "دو زاویه بدون ضلع",
        "فقط یک ضلع"
      ],
      "correctIndex": 0,
      "explanation": "برابری هر سه ضلع متناظر، حالت ض‌ض‌ض هم‌نهشتی را برقرار می‌کند."
    },
    {
      "id": "aligebra-practice-ch3-l3-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l3",
      "difficulty": "easy",
      "mode": "concept",
      "question": "در دو مثلث، دو ضلع متناظر به طول‌های ۶ و ۸ و زاویهٔ بین آن‌ها برابرند. با کدام حالت هم‌نهشتی ثابت می‌شود؟",
      "options": [
        "زاویه، زاویه، زاویه",
        "ضلع، ضلع، ضلع (بدون دانستن ضلع سوم)",
        "ضلع، زاویه، ضلع",
        "فقط یک زاویه"
      ],
      "correctIndex": 2,
      "explanation": "اگر دو ضلع و زاویهٔ بین آن‌ها برابر باشند، حالت ض‌ز‌ض برقرار است."
    },
    {
      "id": "aligebra-practice-ch3-l3-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l3",
      "difficulty": "easy",
      "mode": "concept",
      "question": "هر یک از دو مثلث ضلع‌های ۷، ۹ و ۱۱ دارند و طول هر سه ضلع متناظر برابر است. کدام حالت هم‌نهشتی کاربرد دارد؟",
      "options": [
        "زاویه، زاویه، زاویه",
        "دو زاویه بدون ضلع",
        "فقط یک ضلع",
        "ضلع، ضلع، ضلع"
      ],
      "correctIndex": 3,
      "explanation": "برابری هر سه ضلع متناظر، حالت ض‌ض‌ض هم‌نهشتی را برقرار می‌کند."
    },
    {
      "id": "aligebra-practice-ch3-l3-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l3",
      "difficulty": "easy",
      "mode": "concept",
      "question": "در دو مثلث، دو ضلع متناظر به طول‌های ۷ و ۹ و زاویهٔ بین آن‌ها برابرند. با کدام حالت هم‌نهشتی ثابت می‌شود؟",
      "options": [
        "زاویه، زاویه، زاویه",
        "ضلع، زاویه، ضلع",
        "ضلع، ضلع، ضلع (بدون دانستن ضلع سوم)",
        "فقط یک زاویه"
      ],
      "correctIndex": 1,
      "explanation": "اگر دو ضلع و زاویهٔ بین آن‌ها برابر باشند، حالت ض‌ز‌ض برقرار است."
    },
    {
      "id": "aligebra-practice-ch3-l4-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در مثلث ABC که AB=AC=۱۶ و BC=۱۰ است، میانهٔ AM بر BC عمود است. BM چند است؟",
      "options": [
        "۵",
        "۶",
        "۷",
        "۴"
      ],
      "correctIndex": 0,
      "explanation": "میانه، ضلع مقابل را نصف می‌کند: ۱۰÷۲=۵."
    },
    {
      "id": "aligebra-practice-ch3-l4-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در یک مثلث قائم‌الزاویه، دو ضلع عمود بر هم ۱۵ و ۲۰ سانتی‌مترند. وتر چند سانتی‌متر است؟",
      "options": [
        "۲۶",
        "۲۷",
        "۲۵",
        "۲۴"
      ],
      "correctIndex": 2,
      "explanation": "طبق فیثاغورس، مربع وتر = (۱۵)²+(۲۰)²؛ جذر حاصل ۲۵ است."
    },
    {
      "id": "aligebra-practice-ch3-l4-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در مثلث ABC که AB=AC=۱۷ و BC=۱۲ است، میانهٔ AM بر BC عمود است. BM چند است؟",
      "options": [
        "۷",
        "۸",
        "۵",
        "۶"
      ],
      "correctIndex": 3,
      "explanation": "میانه، ضلع مقابل را نصف می‌کند: ۱۲÷۲=۶."
    },
    {
      "id": "aligebra-practice-ch3-l4-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در یک مثلث قائم‌الزاویه، دو ضلع عمود بر هم ۱۸ و ۲۴ سانتی‌مترند. وتر چند سانتی‌متر است؟",
      "options": [
        "۳۱",
        "۳۰",
        "۳۲",
        "۲۹"
      ],
      "correctIndex": 1,
      "explanation": "طبق فیثاغورس، مربع وتر = (۱۸)²+(۲۴)²؛ جذر حاصل ۳۰ است."
    },
    {
      "id": "aligebra-practice-ch3-l5-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l5",
      "difficulty": "medium",
      "mode": "practice",
      "question": "نسبت طول‌های مثلث کوچک به مثلث مشابه بزرگ ۲ به ۸ است. اگر ضلع متناظر در مثلث کوچک ۱۲ باشد، ضلع بزرگ چند است؟",
      "options": [
        "۴۸",
        "۴۹",
        "۵۰",
        "۴۷"
      ],
      "correctIndex": 0,
      "explanation": "ضریب تشابه از کوچک به بزرگ ۸/۲ است؛ ۱۲×۸÷۲=۴۸."
    },
    {
      "id": "aligebra-practice-ch3-l5-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l5",
      "difficulty": "medium",
      "mode": "practice",
      "question": "دو شکل متشابه‌اند و نسبت طول‌های شکل بزرگ به کوچک ۵ است. نسبت مساحت بزرگ به کوچک چند است؟",
      "options": [
        "۵",
        "۱۰",
        "۲۵",
        "۲۶"
      ],
      "correctIndex": 2,
      "explanation": "نسبت مساحت‌ها مربع نسبت طول‌های متناظر است: ۵²=۲۵."
    },
    {
      "id": "aligebra-practice-ch3-l5-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l5",
      "difficulty": "medium",
      "mode": "practice",
      "question": "نسبت طول‌های مثلث کوچک به مثلث مشابه بزرگ ۲ به ۹ است. اگر ضلع متناظر در مثلث کوچک ۱۴ باشد، ضلع بزرگ چند است؟",
      "options": [
        "۶۴",
        "۶۵",
        "۶۲",
        "۶۳"
      ],
      "correctIndex": 3,
      "explanation": "ضریب تشابه از کوچک به بزرگ ۹/۲ است؛ ۱۴×۹÷۲=۶۳."
    },
    {
      "id": "aligebra-practice-ch3-l5-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l5",
      "difficulty": "medium",
      "mode": "practice",
      "question": "دو شکل متشابه‌اند و نسبت طول‌های شکل بزرگ به کوچک ۶ است. نسبت مساحت بزرگ به کوچک چند است؟",
      "options": [
        "۶",
        "۳۶",
        "۱۲",
        "۳۷"
      ],
      "correctIndex": 1,
      "explanation": "نسبت مساحت‌ها مربع نسبت طول‌های متناظر است: ۶²=۳۶."
    },
    {
      "id": "aligebra-practice-ch4-l1-1-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "حاصل ۵⁻² × ۵³ چیست؟",
      "options": [
        "۵",
        "۶",
        "۷",
        "۴"
      ],
      "correctIndex": 0,
      "explanation": "در ضرب توان‌های با پایهٔ برابر، توان‌ها جمع می‌شوند؛ −۲+۳=۱، پس حاصل خود پایه است."
    },
    {
      "id": "aligebra-practice-ch4-l1-1-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "حاصل تقسیم ۵⁵ بر ۵² چقدر است؟",
      "options": [
        "۲۵",
        "۶۲۵",
        "۱۲۵",
        "۳۱۲۵"
      ],
      "correctIndex": 2,
      "explanation": "توان‌ها را کم می‌کنیم: ۵−۲=۳، بنابراین ۵³=۱۲۵."
    },
    {
      "id": "aligebra-practice-ch4-l1-2-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "حاصل ۶⁻² × ۶³ چیست؟",
      "options": [
        "۷",
        "۸",
        "۵",
        "۶"
      ],
      "correctIndex": 3,
      "explanation": "در ضرب توان‌های با پایهٔ برابر، توان‌ها جمع می‌شوند؛ −۲+۳=۱، پس حاصل خود پایه است."
    },
    {
      "id": "aligebra-practice-ch4-l1-2-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "حاصل تقسیم ۶⁵ بر ۶² چقدر است؟",
      "options": [
        "۳۶",
        "۲۱۶",
        "۱۲۹۶",
        "۷۷۷۶"
      ],
      "correctIndex": 1,
      "explanation": "توان‌ها را کم می‌کنیم: ۵−۲=۳، بنابراین ۶³=۲۱۶."
    },
    {
      "id": "aligebra-practice-ch4-l2-1-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "نمایش علمی عدد ۶۰۰۰۰۰۰ کدام است؟",
      "options": [
        "۶ × ۱۰^۶",
        "۶ × ۱۰^۵",
        "۶ × ۱۰^۸",
        "۶ × ۱۰^-۶"
      ],
      "correctIndex": 0,
      "explanation": "در نماد علمی ضریب باید دست‌کم ۱ و کمتر از ۱۰ باشد؛ تعداد جابه‌جایی ممیز، توان ۱۰ را تعیین می‌کند."
    },
    {
      "id": "aligebra-practice-ch4-l2-1-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل (۲ × ۱۰^۵) × (۳ × ۱۰²) را به صورت ضریب ۶ ضرب در توانی از ۱۰ بنویسید. توان چند است؟",
      "options": [
        "۸",
        "۹",
        "۷",
        "۶"
      ],
      "correctIndex": 2,
      "explanation": "ضریب‌ها ۲×۳=۶ و توان‌های ۱۰ جمع می‌شوند: ۵+۲=۷."
    },
    {
      "id": "aligebra-practice-ch4-l2-2-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "نمایش علمی عدد ۷۰۰۰۰۰۰۰ کدام است؟",
      "options": [
        "۷ × ۱۰^۶",
        "۷ × ۱۰^۹",
        "۷ × ۱۰^-۷",
        "۷ × ۱۰^۷"
      ],
      "correctIndex": 3,
      "explanation": "در نماد علمی ضریب باید دست‌کم ۱ و کمتر از ۱۰ باشد؛ تعداد جابه‌جایی ممیز، توان ۱۰ را تعیین می‌کند."
    },
    {
      "id": "aligebra-practice-ch4-l2-2-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل (۲ × ۱۰^۶) × (۳ × ۱۰²) را به صورت ضریب ۶ ضرب در توانی از ۱۰ بنویسید. توان چند است؟",
      "options": [
        "۹",
        "۸",
        "۱۰",
        "۷"
      ],
      "correctIndex": 1,
      "explanation": "ضریب‌ها ۲×۳=۶ و توان‌های ۱۰ جمع می‌شوند: ۶+۲=۸."
    },
    {
      "id": "aligebra-practice-ch4-l3-1-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "ساده‌ترین شکل √۱۰۸ چیست؟",
      "options": [
        "۶√۳",
        "۱۸√۳",
        "۳۶√۳",
        "۶√۲"
      ],
      "correctIndex": 0,
      "explanation": "عدد زیر رادیکال برابر ۳۶×۳ است. جذر مربع کامل ۶ خارج می‌شود."
    },
    {
      "id": "aligebra-practice-ch4-l3-1-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "ریشهٔ سوم عدد -۲۱۶ چند است؟",
      "options": [
        "-۵",
        "-۴",
        "-۶",
        "-۷"
      ],
      "correctIndex": 2,
      "explanation": "چون (-۶)³=-۲۱۶، ریشهٔ سوم همان -۶ است."
    },
    {
      "id": "aligebra-practice-ch4-l3-2-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "ساده‌ترین شکل √۱۴۷ چیست؟",
      "options": [
        "۲۱√۳",
        "۴۹√۳",
        "۷√۲",
        "۷√۳"
      ],
      "correctIndex": 3,
      "explanation": "عدد زیر رادیکال برابر ۴۹×۳ است. جذر مربع کامل ۷ خارج می‌شود."
    },
    {
      "id": "aligebra-practice-ch4-l3-2-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "ریشهٔ سوم عدد -۳۴۳ چند است؟",
      "options": [
        "-۶",
        "-۷",
        "-۵",
        "-۸"
      ],
      "correctIndex": 1,
      "explanation": "چون (-۷)³=-۳۴۳، ریشهٔ سوم همان -۷ است."
    },
    {
      "id": "aligebra-practice-ch4-l4-1-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل √۷۲ + √۱۲۸ کدام است؟",
      "options": [
        "۱۴√۲",
        "۲√۲",
        "۴۸√۲",
        "۱۴√۴"
      ],
      "correctIndex": 0,
      "explanation": "دو رادیکال به ۶√۲ و ۸√۲ ساده می‌شوند؛ ضرایب جمع می‌شوند."
    },
    {
      "id": "aligebra-practice-ch4-l4-1-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل ۸√۵ − √۱۲۵ چیست؟",
      "options": [
        "۱۳√۵",
        "۴۰√۵",
        "۳√۵",
        "۳√۱۰"
      ],
      "correctIndex": 2,
      "explanation": "رادیکال دوم ۵√۵ است؛ تفاضل ضرایب ۸−۵=۳ است."
    },
    {
      "id": "aligebra-practice-ch4-l4-2-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل √۹۸ + √۱۶۲ کدام است؟",
      "options": [
        "۲√۲",
        "۶۳√۲",
        "۱۶√۴",
        "۱۶√۲"
      ],
      "correctIndex": 3,
      "explanation": "دو رادیکال به ۷√۲ و ۹√۲ ساده می‌شوند؛ ضرایب جمع می‌شوند."
    },
    {
      "id": "aligebra-practice-ch4-l4-2-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل ۹√۵ − √۱۸۰ چیست؟",
      "options": [
        "۱۵√۵",
        "۳√۵",
        "۵۴√۵",
        "۳√۱۰"
      ],
      "correctIndex": 1,
      "explanation": "رادیکال دوم ۶√۵ است؛ تفاضل ضرایب ۹−۶=۳ است."
    },
    {
      "id": "aligebra-practice-ch5-l1-1-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "بسط (x + ۶)² کدام است؟",
      "options": [
        "x² + ۱۲x + ۳۶",
        "x² + ۳۶",
        "x² + ۶x + ۳۶",
        "x² − ۱۲x + ۳۶"
      ],
      "correctIndex": 0,
      "explanation": "از اتحاد مربع مجموع استفاده می‌کنیم: مربع جملهٔ اول، دو برابر حاصل‌ضرب دو جمله و مربع جملهٔ دوم."
    },
    {
      "id": "aligebra-practice-ch5-l1-1-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "اگر x=۵ باشد، مقدار عبارت ۳x²−۲x+۱ چند است؟",
      "options": [
        "۶۷",
        "۶۸",
        "۶۶",
        "۶۵"
      ],
      "correctIndex": 2,
      "explanation": "با جایگذاری: ۳×۲۵−۲×۵+۱=۶۶."
    },
    {
      "id": "aligebra-practice-ch5-l1-2-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "بسط (x + ۷)² کدام است؟",
      "options": [
        "x² + ۴۹",
        "x² + ۷x + ۴۹",
        "x² − ۱۴x + ۴۹",
        "x² + ۱۴x + ۴۹"
      ],
      "correctIndex": 3,
      "explanation": "از اتحاد مربع مجموع استفاده می‌کنیم: مربع جملهٔ اول، دو برابر حاصل‌ضرب دو جمله و مربع جملهٔ دوم."
    },
    {
      "id": "aligebra-practice-ch5-l1-2-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "اگر x=۶ باشد، مقدار عبارت ۳x²−۲x+۱ چند است؟",
      "options": [
        "۹۸",
        "۹۷",
        "۹۹",
        "۹۶"
      ],
      "correctIndex": 1,
      "explanation": "با جایگذاری: ۳×۳۶−۲×۶+۱=۹۷."
    },
    {
      "id": "aligebra-practice-ch5-l2-1-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l2",
      "difficulty": "medium",
      "mode": "concept",
      "question": "تجزیهٔ x²−۳۶ کدام است؟",
      "options": [
        "(x−۶)(x+۶)",
        "(x−۶)²",
        "(x+۶)²",
        "x(x−۶)"
      ],
      "correctIndex": 0,
      "explanation": "تفاضل دو مربع با اتحاد مزدوج برابر حاصل‌ضرب مجموع و تفاضل دو پایه است."
    },
    {
      "id": "aligebra-practice-ch5-l2-1-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "با اتحاد مزدوج، حاصل ۲۶×۲۴ را پیدا کنید.",
      "options": [
        "۶۲۵",
        "۶۲۶",
        "۶۲۴",
        "۶۲۳"
      ],
      "correctIndex": 2,
      "explanation": "اعداد دو طرف ۲۵ هستند؛ حاصل برابر ۲۵²−۱=۶۲۴."
    },
    {
      "id": "aligebra-practice-ch5-l2-2-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l2",
      "difficulty": "medium",
      "mode": "concept",
      "question": "تجزیهٔ x²−۴۹ کدام است؟",
      "options": [
        "(x−۷)²",
        "(x+۷)²",
        "x(x−۷)",
        "(x−۷)(x+۷)"
      ],
      "correctIndex": 3,
      "explanation": "تفاضل دو مربع با اتحاد مزدوج برابر حاصل‌ضرب مجموع و تفاضل دو پایه است."
    },
    {
      "id": "aligebra-practice-ch5-l2-2-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "با اتحاد مزدوج، حاصل ۲۷×۲۵ را پیدا کنید.",
      "options": [
        "۶۷۶",
        "۶۷۵",
        "۶۷۷",
        "۶۷۴"
      ],
      "correctIndex": 1,
      "explanation": "اعداد دو طرف ۲۶ هستند؛ حاصل برابر ۲۶²−۱=۶۷۵."
    },
    {
      "id": "aligebra-practice-ch5-l3-1-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l3",
      "difficulty": "medium",
      "mode": "concept",
      "question": "مجموعهٔ جواب نامعادلهٔ −۲x > -۱۲ چیست؟",
      "options": [
        "x < ۶",
        "x > ۶",
        "x ≤ ۶",
        "x ≥ ۶"
      ],
      "correctIndex": 0,
      "explanation": "با تقسیم دو طرف بر عدد منفی −۲، جهت نامعادله عوض می‌شود؛ مرز نیز عضو جواب نیست."
    },
    {
      "id": "aligebra-practice-ch5-l3-1-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l3",
      "difficulty": "medium",
      "mode": "concept",
      "question": "جواب نامعادلهٔ ۳x+۸ ≤ ۲۳ کدام است؟",
      "options": [
        "x ≥ ۵",
        "x < ۵",
        "x ≤ ۵",
        "x ≤ ۶"
      ],
      "correctIndex": 2,
      "explanation": "ابتدا ۸ را از دو طرف کم و سپس بر ۳ مثبت تقسیم می‌کنیم: x ≤ ۵."
    },
    {
      "id": "aligebra-practice-ch5-l3-2-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l3",
      "difficulty": "medium",
      "mode": "concept",
      "question": "مجموعهٔ جواب نامعادلهٔ −۲x > -۱۴ چیست؟",
      "options": [
        "x > ۷",
        "x ≤ ۷",
        "x ≥ ۷",
        "x < ۷"
      ],
      "correctIndex": 3,
      "explanation": "با تقسیم دو طرف بر عدد منفی −۲، جهت نامعادله عوض می‌شود؛ مرز نیز عضو جواب نیست."
    },
    {
      "id": "aligebra-practice-ch5-l3-2-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l3",
      "difficulty": "medium",
      "mode": "concept",
      "question": "جواب نامعادلهٔ ۳x+۹ ≤ ۲۷ کدام است؟",
      "options": [
        "x ≥ ۶",
        "x ≤ ۶",
        "x < ۶",
        "x ≤ ۷"
      ],
      "correctIndex": 1,
      "explanation": "ابتدا ۹ را از دو طرف کم و سپس بر ۳ مثبت تقسیم می‌کنیم: x ≤ ۶."
    },
    {
      "id": "aligebra-practice-ch6-l1-1-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "در معادلهٔ خط y=۲x+۸، اگر x=۶ باشد، عرض نقطه چند است؟",
      "options": [
        "۲۰",
        "۲۱",
        "۲۲",
        "۱۹"
      ],
      "correctIndex": 0,
      "explanation": "با جایگذاری طول نقطه، y=۲×۶+۸=۲۰."
    },
    {
      "id": "aligebra-practice-ch6-l1-1-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "کدام نقطه روی خط y=x−۶ قرار دارد؟",
      "options": [
        "(۸، ۳)",
        "(۸، ۱۴)",
        "(۸، ۲)",
        "(۸، -۲)"
      ],
      "correctIndex": 2,
      "explanation": "برای طول ۸، عرض باید ۸−۶=۲ باشد."
    },
    {
      "id": "aligebra-practice-ch6-l1-2-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "در معادلهٔ خط y=۲x+۹، اگر x=۷ باشد، عرض نقطه چند است؟",
      "options": [
        "۲۴",
        "۲۵",
        "۲۲",
        "۲۳"
      ],
      "correctIndex": 3,
      "explanation": "با جایگذاری طول نقطه، y=۲×۷+۹=۲۳."
    },
    {
      "id": "aligebra-practice-ch6-l1-2-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "کدام نقطه روی خط y=x−۷ قرار دارد؟",
      "options": [
        "(۹، ۳)",
        "(۹، ۲)",
        "(۹، ۱۶)",
        "(۹، -۲)"
      ],
      "correctIndex": 1,
      "explanation": "برای طول ۹، عرض باید ۹−۷=۲ باشد."
    },
    {
      "id": "aligebra-practice-ch6-l2-1-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "شیب خطی که از نقاط (۱، ۶) و (۳، ۱۶) می‌گذرد چند است؟",
      "options": [
        "۵",
        "۶",
        "۷",
        "۴"
      ],
      "correctIndex": 0,
      "explanation": "شیب برابر تغییر عرض بر تغییر طول است: (۱۶−۶)÷(۳−۱)=۵."
    },
    {
      "id": "aligebra-practice-ch6-l2-1-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "عرض از مبدأ خط y=۶x−۸ چند است؟",
      "options": [
        "-۷",
        "-۶",
        "-۸",
        "-۹"
      ],
      "correctIndex": 2,
      "explanation": "در محل برخورد با محور عرض‌ها x=۰ است، بنابراین y=-۸."
    },
    {
      "id": "aligebra-practice-ch6-l2-2-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "شیب خطی که از نقاط (۱، ۷) و (۳، ۱۹) می‌گذرد چند است؟",
      "options": [
        "۷",
        "۸",
        "۵",
        "۶"
      ],
      "correctIndex": 3,
      "explanation": "شیب برابر تغییر عرض بر تغییر طول است: (۱۹−۷)÷(۳−۱)=۶."
    },
    {
      "id": "aligebra-practice-ch6-l2-2-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "عرض از مبدأ خط y=۷x−۹ چند است؟",
      "options": [
        "-۸",
        "-۹",
        "-۷",
        "-۱۰"
      ],
      "correctIndex": 1,
      "explanation": "در محل برخورد با محور عرض‌ها x=۰ است، بنابراین y=-۹."
    },
    {
      "id": "aligebra-practice-ch6-l3-1-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در دستگاه x+y=۱۴ و x−y=-۲، مقدار x چیست؟",
      "options": [
        "۶",
        "۷",
        "۸",
        "۵"
      ],
      "correctIndex": 0,
      "explanation": "با جمع دو معادله ۲x=۱۲؛ پس x=۶."
    },
    {
      "id": "aligebra-practice-ch6-l3-1-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در دستگاه y=۲x+۱ و x+y=۱۶، مقدار y چند است؟",
      "options": [
        "۱۲",
        "۱۳",
        "۱۱",
        "۱۰"
      ],
      "correctIndex": 2,
      "explanation": "جایگذاری می‌دهد ۳x+۱=۱۶، پس x=۵ و y=۱۱."
    },
    {
      "id": "aligebra-practice-ch6-l3-2-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در دستگاه x+y=۱۶ و x−y=-۲، مقدار x چیست؟",
      "options": [
        "۸",
        "۹",
        "۶",
        "۷"
      ],
      "correctIndex": 3,
      "explanation": "با جمع دو معادله ۲x=۱۴؛ پس x=۷."
    },
    {
      "id": "aligebra-practice-ch6-l3-2-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در دستگاه y=۲x+۱ و x+y=۱۹، مقدار y چند است؟",
      "options": [
        "۱۴",
        "۱۳",
        "۱۵",
        "۱۲"
      ],
      "correctIndex": 1,
      "explanation": "جایگذاری می‌دهد ۳x+۱=۱۹، پس x=۶ و y=۱۳."
    },
    {
      "id": "aligebra-practice-ch7-l1-1-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l1",
      "difficulty": "medium",
      "mode": "concept",
      "question": "کدام گزینه ساده‌شدهٔ (x²−۳۶)/(x−۶) را همراه با دامنهٔ درست نشان می‌دهد؟",
      "options": [
        "x+۶ ، x≠۶",
        "x−۶ ، x≠۶",
        "x+۶ برای همهٔ x",
        "x²+۶"
      ],
      "correctIndex": 0,
      "explanation": "صورت را به (x−۶)(x+۶) تجزیه می‌کنیم؛ عامل مشترک حذف می‌شود، اما x=۶ همچنان ممنوع است."
    },
    {
      "id": "aligebra-practice-ch7-l1-1-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l1",
      "difficulty": "medium",
      "mode": "concept",
      "question": "دامنهٔ عبارت ۱/(x+۶) کدام است؟",
      "options": [
        "همهٔ اعداد به‌جز ۶",
        "همهٔ اعداد حقیقی",
        "همهٔ اعداد حقیقی به‌جز -۶",
        "فقط صفر"
      ],
      "correctIndex": 2,
      "explanation": "مخرج نمی‌تواند صفر باشد؛ x+۶=۰ در x=-۶ رخ می‌دهد."
    },
    {
      "id": "aligebra-practice-ch7-l1-2-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l1",
      "difficulty": "medium",
      "mode": "concept",
      "question": "کدام گزینه ساده‌شدهٔ (x²−۴۹)/(x−۷) را همراه با دامنهٔ درست نشان می‌دهد؟",
      "options": [
        "x−۷ ، x≠۷",
        "x+۷ برای همهٔ x",
        "x²+۷",
        "x+۷ ، x≠۷"
      ],
      "correctIndex": 3,
      "explanation": "صورت را به (x−۷)(x+۷) تجزیه می‌کنیم؛ عامل مشترک حذف می‌شود، اما x=۷ همچنان ممنوع است."
    },
    {
      "id": "aligebra-practice-ch7-l1-2-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l1",
      "difficulty": "medium",
      "mode": "concept",
      "question": "دامنهٔ عبارت ۱/(x+۷) کدام است؟",
      "options": [
        "همهٔ اعداد به‌جز ۷",
        "همهٔ اعداد حقیقی به‌جز -۷",
        "همهٔ اعداد حقیقی",
        "فقط صفر"
      ],
      "correctIndex": 1,
      "explanation": "مخرج نمی‌تواند صفر باشد؛ x+۷=۰ در x=-۷ رخ می‌دهد."
    },
    {
      "id": "aligebra-practice-ch7-l2-1-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل ۶/x + ۸/x برای x≠۰ چیست؟",
      "options": [
        "۱۴/x",
        "۱۴/(۲x)",
        "۴۸/x",
        "۲/x"
      ],
      "correctIndex": 0,
      "explanation": "مخرج مشترک x است؛ صورت‌ها را جمع می‌کنیم و مخرج ثابت می‌ماند."
    },
    {
      "id": "aligebra-practice-ch7-l2-1-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل (x/۶) ÷ (x/۸) برای x≠۰ چیست؟",
      "options": [
        "۳/۴",
        "۷/۳",
        "۴/۳",
        "۱/۴۸"
      ],
      "correctIndex": 2,
      "explanation": "تقسیم را به ضرب در معکوس تبدیل می‌کنیم: x/۶ × ۸/x = ۴/۳. "
    },
    {
      "id": "aligebra-practice-ch7-l2-2-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل ۷/x + ۹/x برای x≠۰ چیست؟",
      "options": [
        "۱۶/(۲x)",
        "۶۳/x",
        "۲/x",
        "۱۶/x"
      ],
      "correctIndex": 3,
      "explanation": "مخرج مشترک x است؛ صورت‌ها را جمع می‌کنیم و مخرج ثابت می‌ماند."
    },
    {
      "id": "aligebra-practice-ch7-l2-2-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل (x/۷) ÷ (x/۹) برای x≠۰ چیست؟",
      "options": [
        "۷/۹",
        "۹/۷",
        "۱۶/۷",
        "۱/۶۳"
      ],
      "correctIndex": 1,
      "explanation": "تقسیم را به ضرب در معکوس تبدیل می‌کنیم: x/۷ × ۹/x = ۹/۷. "
    },
    {
      "id": "aligebra-practice-ch7-l3-1-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "خارج قسمت تقسیم x²+۱۲x+۳۶ بر x+۶ چیست؟",
      "options": [
        "x+۶",
        "x−۶",
        "x+۱۲",
        "x²+۶"
      ],
      "correctIndex": 0,
      "explanation": "صورت مربع کامل (x+a)² است؛ با تقسیم یک عامل x+a، همان عامل باقی می‌ماند."
    },
    {
      "id": "aligebra-practice-ch7-l3-1-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در تقسیم چندجمله‌ای x²+۶x+۸ بر x، باقی‌مانده چیست؟",
      "options": [
        "۹",
        "۱۰",
        "۸",
        "۷"
      ],
      "correctIndex": 2,
      "explanation": "x² و ۶x بر x بخش‌پذیرند؛ جملهٔ ثابت ۸ باقی می‌ماند."
    },
    {
      "id": "aligebra-practice-ch7-l3-2-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "خارج قسمت تقسیم x²+۱۴x+۴۹ بر x+۷ چیست؟",
      "options": [
        "x−۷",
        "x+۱۴",
        "x²+۷",
        "x+۷"
      ],
      "correctIndex": 3,
      "explanation": "صورت مربع کامل (x+a)² است؛ با تقسیم یک عامل x+a، همان عامل باقی می‌ماند."
    },
    {
      "id": "aligebra-practice-ch7-l3-2-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در تقسیم چندجمله‌ای x²+۷x+۹ بر x، باقی‌مانده چیست؟",
      "options": [
        "۱۰",
        "۹",
        "۱۱",
        "۸"
      ],
      "correctIndex": 1,
      "explanation": "x² و ۷x بر x بخش‌پذیرند؛ جملهٔ ثابت ۹ باقی می‌ماند."
    },
    {
      "id": "aligebra-practice-ch8-l1-1-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مساحت کره‌ای به شعاع ۶ سانتی‌متر به صورت kπ است. k چند است؟",
      "options": [
        "۱۴۴",
        "۳۶",
        "۷۲",
        "۱۰۸"
      ],
      "correctIndex": 0,
      "explanation": "مساحت کره ۴πr² است؛ ۴×۶²=۱۴۴."
    },
    {
      "id": "aligebra-practice-ch8-l1-1-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "شعاع کرهٔ دوم ۵ برابر کرهٔ اول است. حجم دوم چند برابر حجم اول است؟",
      "options": [
        "۵",
        "۲۵",
        "۱۲۵",
        "۱۲۶"
      ],
      "correctIndex": 2,
      "explanation": "حجم کره با مکعب شعاع متناسب است؛ نسبت حجم‌ها ۵³=۱۲۵."
    },
    {
      "id": "aligebra-practice-ch8-l1-2-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مساحت کره‌ای به شعاع ۷ سانتی‌متر به صورت kπ است. k چند است؟",
      "options": [
        "۴۹",
        "۹۸",
        "۱۴۷",
        "۱۹۶"
      ],
      "correctIndex": 3,
      "explanation": "مساحت کره ۴πr² است؛ ۴×۷²=۱۹۶."
    },
    {
      "id": "aligebra-practice-ch8-l1-2-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "شعاع کرهٔ دوم ۶ برابر کرهٔ اول است. حجم دوم چند برابر حجم اول است؟",
      "options": [
        "۶",
        "۲۱۶",
        "۳۶",
        "۲۱۷"
      ],
      "correctIndex": 1,
      "explanation": "حجم کره با مکعب شعاع متناسب است؛ نسبت حجم‌ها ۶³=۲۱۶."
    },
    {
      "id": "aligebra-practice-ch8-l2-1-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حجم هرمی با مساحت قاعدهٔ ۱۸ سانتی‌متر مربع و ارتفاع ۸ سانتی‌متر چند سانتی‌متر مکعب است؟",
      "options": [
        "۴۸",
        "۴۹",
        "۵۰",
        "۴۷"
      ],
      "correctIndex": 0,
      "explanation": "حجم هرم برابر یک سوم مساحت قاعده ضرب در ارتفاع است: ۱۸×۸÷۳=۴۸."
    },
    {
      "id": "aligebra-practice-ch8-l2-1-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "مخروطی شعاع قاعدهٔ ۶ و ارتفاع ۱۵ دارد. حجم به صورت kπ است. k چند است؟",
      "options": [
        "۱۸۱",
        "۱۸۲",
        "۱۸۰",
        "۱۷۹"
      ],
      "correctIndex": 2,
      "explanation": "حجم مخروط πr²h/۳ است؛ ضریب π برابر ۶²×۱۵÷۳=۱۸۰."
    },
    {
      "id": "aligebra-practice-ch8-l2-2-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حجم هرمی با مساحت قاعدهٔ ۲۱ سانتی‌متر مربع و ارتفاع ۹ سانتی‌متر چند سانتی‌متر مکعب است؟",
      "options": [
        "۶۴",
        "۶۵",
        "۶۲",
        "۶۳"
      ],
      "correctIndex": 3,
      "explanation": "حجم هرم برابر یک سوم مساحت قاعده ضرب در ارتفاع است: ۲۱×۹÷۳=۶۳."
    },
    {
      "id": "aligebra-practice-ch8-l2-2-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "مخروطی شعاع قاعدهٔ ۷ و ارتفاع ۱۸ دارد. حجم به صورت kπ است. k چند است؟",
      "options": [
        "۲۹۵",
        "۲۹۴",
        "۲۹۶",
        "۲۹۳"
      ],
      "correctIndex": 1,
      "explanation": "حجم مخروط πr²h/۳ است؛ ضریب π برابر ۷²×۱۸÷۳=۲۹۴."
    },
    {
      "id": "aligebra-practice-ch8-l3-1-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "استوانه‌ای به شعاع ۶ و ارتفاع ۸ داریم. حجم آن به صورت kπ است. k چند است؟",
      "options": [
        "۲۸۸",
        "۲۸۹",
        "۲۹۰",
        "۲۸۷"
      ],
      "correctIndex": 0,
      "explanation": "حجم استوانه مساحت قاعده ضرب در ارتفاع است: π×۶²×۸=۲۸۸π."
    },
    {
      "id": "aligebra-practice-ch8-l3-1-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مساحت کل مکعبی با ضلع ۵ سانتی‌متر چند سانتی‌متر مربع است؟",
      "options": [
        "۲۵",
        "۱۰۰",
        "۱۵۰",
        "۲۰۰"
      ],
      "correctIndex": 2,
      "explanation": "مکعب شش وجه مربع هم‌اندازه دارد؛ ۶×۵²=۱۵۰."
    },
    {
      "id": "aligebra-practice-ch8-l3-2-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "استوانه‌ای به شعاع ۷ و ارتفاع ۹ داریم. حجم آن به صورت kπ است. k چند است؟",
      "options": [
        "۴۴۲",
        "۴۴۳",
        "۴۴۰",
        "۴۴۱"
      ],
      "correctIndex": 3,
      "explanation": "حجم استوانه مساحت قاعده ضرب در ارتفاع است: π×۷²×۹=۴۴۱π."
    },
    {
      "id": "aligebra-practice-ch8-l3-2-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مساحت کل مکعبی با ضلع ۶ سانتی‌متر چند سانتی‌متر مربع است؟",
      "options": [
        "۳۶",
        "۲۱۶",
        "۱۴۴",
        "۲۸۸"
      ],
      "correctIndex": 1,
      "explanation": "مکعب شش وجه مربع هم‌اندازه دارد؛ ۶×۶²=۲۱۶."
    }
  ],
  "yaadestan-practice": [
    {
      "id": "yaadestan-practice-ch1-l1-1-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "چند عضو در مجموعهٔ عددهای صحیح از -۸ تا ۱۰، با احتساب دو سر، وجود دارد؟",
      "options": [
        "۲۰",
        "۲۱",
        "۱۸",
        "۱۹"
      ],
      "correctIndex": 3,
      "explanation": "از -۸ تا ۱۰ تعداد عددهای صحیح برابر ۱۰−(-۸)+۱=۱۹ است."
    },
    {
      "id": "yaadestan-practice-ch1-l1-1-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مجموعهٔ مضرب‌های مثبت ۷ که کوچک‌تر از ۵۶ هستند چند عضو دارد؟",
      "options": [
        "۸",
        "۷",
        "۹",
        "۶"
      ],
      "correctIndex": 1,
      "explanation": "مضرب‌ها از ۷ تا ۴۹ ادامه دارند؛ خود ۵۶ مجاز نیست، پس ۷ عضو داریم."
    },
    {
      "id": "yaadestan-practice-ch1-l1-2-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "چند عضو در مجموعهٔ عددهای صحیح از -۹ تا ۱۱، با احتساب دو سر، وجود دارد؟",
      "options": [
        "۲۲",
        "۲۳",
        "۲۱",
        "۲۰"
      ],
      "correctIndex": 2,
      "explanation": "از -۹ تا ۱۱ تعداد عددهای صحیح برابر ۱۱−(-۹)+۱=۲۱ است."
    },
    {
      "id": "yaadestan-practice-ch1-l1-2-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مجموعهٔ مضرب‌های مثبت ۸ که کوچک‌تر از ۷۲ هستند چند عضو دارد؟",
      "options": [
        "۸",
        "۹",
        "۱۰",
        "۷"
      ],
      "correctIndex": 0,
      "explanation": "مضرب‌ها از ۸ تا ۶۴ ادامه دارند؛ خود ۷۲ مجاز نیست، پس ۸ عضو داریم."
    },
    {
      "id": "yaadestan-practice-ch1-l2-1-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "برای مجموعهٔ A = {۸، ۱۰، ۱۲} کدام نمایش معادل است؟",
      "options": [
        "{۸، ۱۰}",
        "{۸، ۱۰، ۱۳}",
        "{۸، ۱۲}",
        "{۱۲، ۸، ۱۰، ۱۲}"
      ],
      "correctIndex": 3,
      "explanation": "ترتیب و تکرار اعضا، مجموعه را تغییر نمی‌دهد؛ اعضای متمایز باید دقیقاً یکسان باشند."
    },
    {
      "id": "yaadestan-practice-ch1-l2-1-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مجموعه‌ای ۸ عضوی است. چند زیرمجموعهٔ ناتهی دارد؟",
      "options": [
        "۲۵۶",
        "۲۵۵",
        "۱۲۸",
        "۲۵۴"
      ],
      "correctIndex": 1,
      "explanation": "تعداد کل زیرمجموعه‌ها ۲ به توان ۸ یعنی ۲۵۶ است؛ مجموعهٔ تهی را کم می‌کنیم."
    },
    {
      "id": "yaadestan-practice-ch1-l2-2-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "برای مجموعهٔ A = {۹، ۱۱، ۱۳} کدام نمایش معادل است؟",
      "options": [
        "{۹، ۱۱}",
        "{۹، ۱۱، ۱۴}",
        "{۱۳، ۹، ۱۱، ۱۳}",
        "{۹، ۱۳}"
      ],
      "correctIndex": 2,
      "explanation": "ترتیب و تکرار اعضا، مجموعه را تغییر نمی‌دهد؛ اعضای متمایز باید دقیقاً یکسان باشند."
    },
    {
      "id": "yaadestan-practice-ch1-l2-2-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مجموعه‌ای ۹ عضوی است. چند زیرمجموعهٔ ناتهی دارد؟",
      "options": [
        "۵۱۱",
        "۵۱۲",
        "۲۵۶",
        "۵۱۰"
      ],
      "correctIndex": 0,
      "explanation": "تعداد کل زیرمجموعه‌ها ۲ به توان ۹ یعنی ۵۱۲ است؛ مجموعهٔ تهی را کم می‌کنیم."
    },
    {
      "id": "yaadestan-practice-ch1-l3-1-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "اگر n(A) = ۱۲، n(B) = ۱۳ و n(A∩B) = ۷ باشد، n(A∪B) چند است؟",
      "options": [
        "۱۹",
        "۲۰",
        "۱۷",
        "۱۸"
      ],
      "correctIndex": 3,
      "explanation": "در اجتماع، عضوهای مشترک یک بار شمرده می‌شوند: ۱۲+۱۳−۷=۱۸."
    },
    {
      "id": "yaadestan-practice-ch1-l3-1-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "از مجموعهٔ A با ۱۶ عضو، ۷ عضو در B نیز هستند. تعداد اعضای A−B چقدر است؟",
      "options": [
        "۱۰",
        "۹",
        "۱۱",
        "۸"
      ],
      "correctIndex": 1,
      "explanation": "تفاضل A−B اعضای مشترک را حذف می‌کند: ۱۶−۷=۹."
    },
    {
      "id": "yaadestan-practice-ch1-l3-2-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "اگر n(A) = ۱۳، n(B) = ۱۴ و n(A∩B) = ۸ باشد، n(A∪B) چند است؟",
      "options": [
        "۲۰",
        "۲۱",
        "۱۹",
        "۱۸"
      ],
      "correctIndex": 2,
      "explanation": "در اجتماع، عضوهای مشترک یک بار شمرده می‌شوند: ۱۳+۱۴−۸=۱۹."
    },
    {
      "id": "yaadestan-practice-ch1-l3-2-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "از مجموعهٔ A با ۱۷ عضو، ۸ عضو در B نیز هستند. تعداد اعضای A−B چقدر است؟",
      "options": [
        "۹",
        "۱۰",
        "۱۱",
        "۸"
      ],
      "correctIndex": 0,
      "explanation": "تفاضل A−B اعضای مشترک را حذف می‌کند: ۱۷−۸=۹."
    },
    {
      "id": "yaadestan-practice-ch1-l4-1-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در جعبه‌ای ۸ مهرهٔ سفید و ۱۰ مهرهٔ سیاه است. با انتخاب تصادفی یک مهره، احتمال سفید بودن چیست؟",
      "options": [
        "۵/۹",
        "۸/۱۹",
        "۲/۵",
        "۴/۹"
      ],
      "correctIndex": 3,
      "explanation": "از ۱۸ مهرهٔ هم‌شانس، ۸ سفید است؛ احتمال برابر ۴/۹ است."
    },
    {
      "id": "yaadestan-practice-ch1-l4-1-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "از کارت‌های شمارهٔ ۱ تا ۳۶، یک کارت به‌تصادف برداشته می‌شود. احتمال مضرب ۷ بودن شماره چیست؟",
      "options": [
        "۱/۹",
        "۵/۳۶",
        "۱/۶",
        "۱/۳۶"
      ],
      "correctIndex": 1,
      "explanation": "پنج مضرب مثبت ۷ تا ۳۵ وجود دارد؛ پنج حالت مطلوب از ۳۶ حالت."
    },
    {
      "id": "yaadestan-practice-ch1-l4-2-1",
      "chapterId": "ch1",
      "lessonId": "ch1-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در جعبه‌ای ۹ مهرهٔ سفید و ۱۱ مهرهٔ سیاه است. با انتخاب تصادفی یک مهره، احتمال سفید بودن چیست؟",
      "options": [
        "۱۱/۲۰",
        "۳/۷",
        "۹/۲۰",
        "۹/۲۲"
      ],
      "correctIndex": 2,
      "explanation": "از ۲۰ مهرهٔ هم‌شانس، ۹ سفید است؛ احتمال برابر ۹/۲۰ است."
    },
    {
      "id": "yaadestan-practice-ch1-l4-2-2",
      "chapterId": "ch1",
      "lessonId": "ch1-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "از کارت‌های شمارهٔ ۱ تا ۴۱، یک کارت به‌تصادف برداشته می‌شود. احتمال مضرب ۸ بودن شماره چیست؟",
      "options": [
        "۵/۴۱",
        "۴/۴۱",
        "۶/۴۱",
        "۱/۴۱"
      ],
      "correctIndex": 0,
      "explanation": "پنج مضرب مثبت ۸ تا ۴۰ وجود دارد؛ پنج حالت مطلوب از ۴۱ حالت."
    },
    {
      "id": "yaadestan-practice-ch2-l1-1-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l1",
      "difficulty": "medium",
      "mode": "practice",
      "question": "میانگین دو عدد گویای ۸/۷ و ۱۰/۷ کدام است؟",
      "options": [
        "۱۸/۷",
        "۱۰/۷",
        "۸/۷",
        "۹/۷"
      ],
      "correctIndex": 3,
      "explanation": "مجموع دو کسر ۱۸/۷ است؛ با تقسیم بر ۲ به ۹/۷ می‌رسیم."
    },
    {
      "id": "yaadestan-practice-ch2-l1-1-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l1",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل -۸/۱۱ + ۱۰/۱۱ چیست؟",
      "options": [
        "۱۸/۱۱",
        "۲/۱۱",
        "-۲/۱۱",
        "۱/۱۱"
      ],
      "correctIndex": 1,
      "explanation": "مخرج‌ها برابرند، پس صورت‌ها را جمع می‌کنیم: (-۸+۱۰)/۱۱=۲/۱۱."
    },
    {
      "id": "yaadestan-practice-ch2-l1-2-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l1",
      "difficulty": "medium",
      "mode": "practice",
      "question": "میانگین دو عدد گویای ۹/۷ و ۱۱/۷ کدام است؟",
      "options": [
        "۲۰/۷",
        "۱۱/۷",
        "۱۰/۷",
        "۹/۷"
      ],
      "correctIndex": 2,
      "explanation": "مجموع دو کسر ۲۰/۷ است؛ با تقسیم بر ۲ به ۱۰/۷ می‌رسیم."
    },
    {
      "id": "yaadestan-practice-ch2-l1-2-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l1",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل -۹/۱۱ + ۱ چیست؟",
      "options": [
        "۲/۱۱",
        "۲۰/۱۱",
        "-۲/۱۱",
        "۱/۱۱"
      ],
      "correctIndex": 0,
      "explanation": "مخرج‌ها برابرند، پس صورت‌ها را جمع می‌کنیم: (-۹+۱۱)/۱۱=۲/۱۱."
    },
    {
      "id": "yaadestan-practice-ch2-l2-1-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "کدام گزینه عددی گنگ است؟ (برای مقایسه، √۶۴ گویاست.)",
      "options": [
        "√۶۴",
        "۴/۵",
        "-۱۰",
        "√۶۵"
      ],
      "correctIndex": 3,
      "explanation": "۶۵ بین مربع‌های کامل ۶۴ و ۸۱ قرار دارد؛ ریشهٔ آن گویا نیست. سه گزینهٔ دیگر گویا هستند."
    },
    {
      "id": "yaadestan-practice-ch2-l2-1-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "عدد √۷۲ بین کدام دو عدد صحیح متوالی قرار دارد؟",
      "options": [
        "۷ و ۸",
        "۸ و ۹",
        "۹ و ۱۰",
        "۱۰ و ۱۱"
      ],
      "correctIndex": 1,
      "explanation": "۶۴ < ۷۲ < ۸۱؛ با جذرگیری، ریشه بین ۸ و ۹ است."
    },
    {
      "id": "yaadestan-practice-ch2-l2-2-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "کدام گزینه عددی گنگ است؟ (برای مقایسه، √۸۱ گویاست.)",
      "options": [
        "√۸۱",
        "۹/۱۱",
        "√۸۲",
        "-۱۱"
      ],
      "correctIndex": 2,
      "explanation": "۸۲ بین مربع‌های کامل ۸۱ و ۱۰۰ قرار دارد؛ ریشهٔ آن گویا نیست. سه گزینهٔ دیگر گویا هستند."
    },
    {
      "id": "yaadestan-practice-ch2-l2-2-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l2",
      "difficulty": "easy",
      "mode": "concept",
      "question": "عدد √۹۰ بین کدام دو عدد صحیح متوالی قرار دارد؟",
      "options": [
        "۹ و ۱۰",
        "۸ و ۹",
        "۱۰ و ۱۱",
        "۱۱ و ۱۲"
      ],
      "correctIndex": 0,
      "explanation": "۸۱ < ۹۰ < ۱۰۰؛ با جذرگیری، ریشه بین ۹ و ۱۰ است."
    },
    {
      "id": "yaadestan-practice-ch2-l3-1-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "فاصلهٔ دو نقطهٔ -۸ و ۱۰ روی محور اعداد چند واحد است؟",
      "options": [
        "۱۹",
        "۲۰",
        "۱۷",
        "۱۸"
      ],
      "correctIndex": 3,
      "explanation": "فاصله قدر مطلق تفاضل است: |-۸−۱۰|=۱۸."
    },
    {
      "id": "yaadestan-practice-ch2-l3-1-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "عدد ۸٫۵۳ را تا نزدیک‌ترین عدد صحیح گرد کنید.",
      "options": [
        "۱۰",
        "۹",
        "۱۱",
        "۸"
      ],
      "correctIndex": 1,
      "explanation": "بخش اعشاری ۵۳ صدم است؛ با توجه به مرز نیم، نزدیک‌ترین عدد صحیح ۹ است."
    },
    {
      "id": "yaadestan-practice-ch2-l3-2-1",
      "chapterId": "ch2",
      "lessonId": "ch2-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "فاصلهٔ دو نقطهٔ -۹ و ۱۱ روی محور اعداد چند واحد است؟",
      "options": [
        "۲۱",
        "۲۲",
        "۲۰",
        "۱۹"
      ],
      "correctIndex": 2,
      "explanation": "فاصله قدر مطلق تفاضل است: |-۹−۱۱|=۲۰."
    },
    {
      "id": "yaadestan-practice-ch2-l3-2-2",
      "chapterId": "ch2",
      "lessonId": "ch2-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "عدد ۹٫۵۵ را تا نزدیک‌ترین عدد صحیح گرد کنید.",
      "options": [
        "۱۰",
        "۱۱",
        "۱۲",
        "۹"
      ],
      "correctIndex": 0,
      "explanation": "بخش اعشاری ۵۵ صدم است؛ با توجه به مرز نیم، نزدیک‌ترین عدد صحیح ۱۰ است."
    },
    {
      "id": "yaadestan-practice-ch3-l1-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "برای رد گزارهٔ «همهٔ مضرب‌های ۷ فردند» کدام مورد مثال نقض است؟",
      "options": [
        "هیچ عددی",
        "عددِ یک",
        "همهٔ اعداد فرد",
        "۱۴"
      ],
      "correctIndex": 3,
      "explanation": "۱۴ مضرب ۷ و زوج است. یک مثال نقض برای رد حکم کلی کافی است."
    },
    {
      "id": "yaadestan-practice-ch3-l1-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "اگر همهٔ اعضای A مضرب ۷ باشند و عدد ۲۲ عضو A فرض شود، نتیجهٔ درست چیست؟",
      "options": [
        "عدد حتماً مضرب است",
        "فرض‌ها ناسازگارند",
        "مجموعه حتماً تهی است",
        "همهٔ مضرب‌ها عضو A هستند"
      ],
      "correctIndex": 1,
      "explanation": "۲۲ با تقسیم بر ۷ باقیماندهٔ ۱ دارد؛ نمی‌تواند هم عضو A و هم نامضرب باشد."
    },
    {
      "id": "yaadestan-practice-ch3-l1-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "برای رد گزارهٔ «همهٔ مضرب‌های ۸ فردند» کدام مورد مثال نقض است؟",
      "options": [
        "هیچ عددی",
        "عددِ یک",
        "۱۶",
        "همهٔ اعداد فرد"
      ],
      "correctIndex": 2,
      "explanation": "۱۶ مضرب ۸ و زوج است. یک مثال نقض برای رد حکم کلی کافی است."
    },
    {
      "id": "yaadestan-practice-ch3-l1-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "اگر همهٔ اعضای A مضرب ۸ باشند و عدد ۲۵ عضو A فرض شود، نتیجهٔ درست چیست؟",
      "options": [
        "فرض‌ها ناسازگارند",
        "عدد حتماً مضرب است",
        "مجموعه حتماً تهی است",
        "همهٔ مضرب‌ها عضو A هستند"
      ],
      "correctIndex": 0,
      "explanation": "۲۵ با تقسیم بر ۸ باقیماندهٔ ۱ دارد؛ نمی‌تواند هم عضو A و هم نامضرب باشد."
    },
    {
      "id": "yaadestan-practice-ch3-l2-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "دو زاویهٔ متقابل به رأس‌اند؛ یکی ۳۸ درجه است. اندازهٔ دیگری چند درجه است؟",
      "options": [
        "۳۹",
        "۴۰",
        "۳۷",
        "۳۸"
      ],
      "correctIndex": 3,
      "explanation": "زاویه‌های متقابل به رأس برابرند؛ بنابراین اندازهٔ زاویهٔ دوم همان اندازهٔ زاویهٔ اول است."
    },
    {
      "id": "yaadestan-practice-ch3-l2-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "در یک مثلث متساوی‌الساقین، زاویهٔ رأس ۳۶ درجه است. هر زاویهٔ قاعده چند درجه است؟",
      "options": [
        "۷۳",
        "۷۲",
        "۷۴",
        "۷۱"
      ],
      "correctIndex": 1,
      "explanation": "دو زاویهٔ قاعده برابرند و مجموع زاویه‌های مثلث ۱۸۰ درجه است: (۱۸۰−۳۶)÷۲=۷۲."
    },
    {
      "id": "yaadestan-practice-ch3-l2-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "دو زاویهٔ متقابل به رأس‌اند؛ یکی ۳۹ درجه است. اندازهٔ دیگری چند درجه است؟",
      "options": [
        "۴۰",
        "۴۱",
        "۳۹",
        "۳۸"
      ],
      "correctIndex": 2,
      "explanation": "زاویه‌های متقابل به رأس برابرند؛ بنابراین اندازهٔ زاویهٔ دوم همان اندازهٔ زاویهٔ اول است."
    },
    {
      "id": "yaadestan-practice-ch3-l2-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l2",
      "difficulty": "easy",
      "mode": "practice",
      "question": "در یک مثلث متساوی‌الساقین، زاویهٔ رأس ۳۸ درجه است. هر زاویهٔ قاعده چند درجه است؟",
      "options": [
        "۷۱",
        "۷۲",
        "۷۳",
        "۷۰"
      ],
      "correctIndex": 0,
      "explanation": "دو زاویهٔ قاعده برابرند و مجموع زاویه‌های مثلث ۱۸۰ درجه است: (۱۸۰−۳۸)÷۲=۷۱."
    },
    {
      "id": "yaadestan-practice-ch3-l3-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l3",
      "difficulty": "easy",
      "mode": "concept",
      "question": "هر یک از دو مثلث ضلع‌های ۸، ۱۰ و ۱۲ دارند و طول هر سه ضلع متناظر برابر است. کدام حالت هم‌نهشتی کاربرد دارد؟",
      "options": [
        "زاویه، زاویه، زاویه",
        "دو زاویه بدون ضلع",
        "فقط یک ضلع",
        "ضلع، ضلع، ضلع"
      ],
      "correctIndex": 3,
      "explanation": "برابری هر سه ضلع متناظر، حالت ض‌ض‌ض هم‌نهشتی را برقرار می‌کند."
    },
    {
      "id": "yaadestan-practice-ch3-l3-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l3",
      "difficulty": "easy",
      "mode": "concept",
      "question": "در دو مثلث، دو ضلع متناظر به طول‌های ۸ و ۱۰ و زاویهٔ بین آن‌ها برابرند. با کدام حالت هم‌نهشتی ثابت می‌شود؟",
      "options": [
        "زاویه، زاویه، زاویه",
        "ضلع، زاویه، ضلع",
        "ضلع، ضلع، ضلع (بدون دانستن ضلع سوم)",
        "فقط یک زاویه"
      ],
      "correctIndex": 1,
      "explanation": "اگر دو ضلع و زاویهٔ بین آن‌ها برابر باشند، حالت ض‌ز‌ض برقرار است."
    },
    {
      "id": "yaadestan-practice-ch3-l3-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l3",
      "difficulty": "easy",
      "mode": "concept",
      "question": "هر یک از دو مثلث ضلع‌های ۹، ۱۱ و ۱۳ دارند و طول هر سه ضلع متناظر برابر است. کدام حالت هم‌نهشتی کاربرد دارد؟",
      "options": [
        "زاویه، زاویه، زاویه",
        "دو زاویه بدون ضلع",
        "ضلع، ضلع، ضلع",
        "فقط یک ضلع"
      ],
      "correctIndex": 2,
      "explanation": "برابری هر سه ضلع متناظر، حالت ض‌ض‌ض هم‌نهشتی را برقرار می‌کند."
    },
    {
      "id": "yaadestan-practice-ch3-l3-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l3",
      "difficulty": "easy",
      "mode": "concept",
      "question": "در دو مثلث، دو ضلع متناظر به طول‌های ۹ و ۱۱ و زاویهٔ بین آن‌ها برابرند. با کدام حالت هم‌نهشتی ثابت می‌شود؟",
      "options": [
        "ضلع، زاویه، ضلع",
        "زاویه، زاویه، زاویه",
        "ضلع، ضلع، ضلع (بدون دانستن ضلع سوم)",
        "فقط یک زاویه"
      ],
      "correctIndex": 0,
      "explanation": "اگر دو ضلع و زاویهٔ بین آن‌ها برابر باشند، حالت ض‌ز‌ض برقرار است."
    },
    {
      "id": "yaadestan-practice-ch3-l4-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در مثلث ABC که AB=AC=۱۸ و BC=۱۴ است، میانهٔ AM بر BC عمود است. BM چند است؟",
      "options": [
        "۸",
        "۹",
        "۶",
        "۷"
      ],
      "correctIndex": 3,
      "explanation": "میانه، ضلع مقابل را نصف می‌کند: ۱۴÷۲=۷."
    },
    {
      "id": "yaadestan-practice-ch3-l4-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در یک مثلث قائم‌الزاویه، دو ضلع عمود بر هم ۲۱ و ۲۸ سانتی‌مترند. وتر چند سانتی‌متر است؟",
      "options": [
        "۳۶",
        "۳۵",
        "۳۷",
        "۳۴"
      ],
      "correctIndex": 1,
      "explanation": "طبق فیثاغورس، مربع وتر = (۲۱)²+(۲۸)²؛ جذر حاصل ۳۵ است."
    },
    {
      "id": "yaadestan-practice-ch3-l4-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در مثلث ABC که AB=AC=۱۹ و BC=۱۶ است، میانهٔ AM بر BC عمود است. BM چند است؟",
      "options": [
        "۹",
        "۱۰",
        "۸",
        "۷"
      ],
      "correctIndex": 2,
      "explanation": "میانه، ضلع مقابل را نصف می‌کند: ۱۶÷۲=۸."
    },
    {
      "id": "yaadestan-practice-ch3-l4-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در یک مثلث قائم‌الزاویه، دو ضلع عمود بر هم ۲۴ و ۳۲ سانتی‌مترند. وتر چند سانتی‌متر است؟",
      "options": [
        "۴۰",
        "۴۱",
        "۴۲",
        "۳۹"
      ],
      "correctIndex": 0,
      "explanation": "طبق فیثاغورس، مربع وتر = (۲۴)²+(۳۲)²؛ جذر حاصل ۴۰ است."
    },
    {
      "id": "yaadestan-practice-ch3-l5-1-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l5",
      "difficulty": "medium",
      "mode": "practice",
      "question": "نسبت طول‌های مثلث کوچک به مثلث مشابه بزرگ ۲ به ۱۰ است. اگر ضلع متناظر در مثلث کوچک ۱۶ باشد، ضلع بزرگ چند است؟",
      "options": [
        "۸۱",
        "۸۲",
        "۷۹",
        "۸۰"
      ],
      "correctIndex": 3,
      "explanation": "ضریب تشابه از کوچک به بزرگ ۱۰/۲ است؛ ۱۶×۱۰÷۲=۸۰."
    },
    {
      "id": "yaadestan-practice-ch3-l5-1-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l5",
      "difficulty": "medium",
      "mode": "practice",
      "question": "دو شکل متشابه‌اند و نسبت طول‌های شکل بزرگ به کوچک ۷ است. نسبت مساحت بزرگ به کوچک چند است؟",
      "options": [
        "۷",
        "۴۹",
        "۱۴",
        "۵۰"
      ],
      "correctIndex": 1,
      "explanation": "نسبت مساحت‌ها مربع نسبت طول‌های متناظر است: ۷²=۴۹."
    },
    {
      "id": "yaadestan-practice-ch3-l5-2-1",
      "chapterId": "ch3",
      "lessonId": "ch3-l5",
      "difficulty": "medium",
      "mode": "practice",
      "question": "نسبت طول‌های مثلث کوچک به مثلث مشابه بزرگ ۲ به ۱۱ است. اگر ضلع متناظر در مثلث کوچک ۱۸ باشد، ضلع بزرگ چند است؟",
      "options": [
        "۱۰۰",
        "۱۰۱",
        "۹۹",
        "۹۸"
      ],
      "correctIndex": 2,
      "explanation": "ضریب تشابه از کوچک به بزرگ ۱۱/۲ است؛ ۱۸×۱۱÷۲=۹۹."
    },
    {
      "id": "yaadestan-practice-ch3-l5-2-2",
      "chapterId": "ch3",
      "lessonId": "ch3-l5",
      "difficulty": "medium",
      "mode": "practice",
      "question": "دو شکل متشابه‌اند و نسبت طول‌های شکل بزرگ به کوچک ۸ است. نسبت مساحت بزرگ به کوچک چند است؟",
      "options": [
        "۶۴",
        "۸",
        "۱۶",
        "۶۵"
      ],
      "correctIndex": 0,
      "explanation": "نسبت مساحت‌ها مربع نسبت طول‌های متناظر است: ۸²=۶۴."
    },
    {
      "id": "yaadestan-practice-ch4-l1-1-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "حاصل ۷⁻² × ۷³ چیست؟",
      "options": [
        "۸",
        "۹",
        "۶",
        "۷"
      ],
      "correctIndex": 3,
      "explanation": "در ضرب توان‌های با پایهٔ برابر، توان‌ها جمع می‌شوند؛ −۲+۳=۱، پس حاصل خود پایه است."
    },
    {
      "id": "yaadestan-practice-ch4-l1-1-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "حاصل تقسیم ۷⁵ بر ۷² چقدر است؟",
      "options": [
        "۴۹",
        "۳۴۳",
        "۲۴۰۱",
        "۱۶۸۰۷"
      ],
      "correctIndex": 1,
      "explanation": "توان‌ها را کم می‌کنیم: ۵−۲=۳، بنابراین ۷³=۳۴۳."
    },
    {
      "id": "yaadestan-practice-ch4-l1-2-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "حاصل ۸⁻² × ۸³ چیست؟",
      "options": [
        "۹",
        "۱۰",
        "۸",
        "۷"
      ],
      "correctIndex": 2,
      "explanation": "در ضرب توان‌های با پایهٔ برابر، توان‌ها جمع می‌شوند؛ −۲+۳=۱، پس حاصل خود پایه است."
    },
    {
      "id": "yaadestan-practice-ch4-l1-2-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "حاصل تقسیم ۸⁵ بر ۸² چقدر است؟",
      "options": [
        "۵۱۲",
        "۶۴",
        "۴۰۹۶",
        "۳۲۷۶۸"
      ],
      "correctIndex": 0,
      "explanation": "توان‌ها را کم می‌کنیم: ۵−۲=۳، بنابراین ۸³=۵۱۲."
    },
    {
      "id": "yaadestan-practice-ch4-l2-1-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "نمایش علمی عدد ۸۰۰۰۰۰۰۰۰ کدام است؟",
      "options": [
        "۸ × ۱۰^۷",
        "۸ × ۱۰^۱۰",
        "۸ × ۱۰^-۸",
        "۸ × ۱۰^۸"
      ],
      "correctIndex": 3,
      "explanation": "در نماد علمی ضریب باید دست‌کم ۱ و کمتر از ۱۰ باشد؛ تعداد جابه‌جایی ممیز، توان ۱۰ را تعیین می‌کند."
    },
    {
      "id": "yaadestan-practice-ch4-l2-1-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل (۲ × ۱۰^۷) × (۳ × ۱۰²) را به صورت ضریب ۶ ضرب در توانی از ۱۰ بنویسید. توان چند است؟",
      "options": [
        "۱۰",
        "۹",
        "۱۱",
        "۸"
      ],
      "correctIndex": 1,
      "explanation": "ضریب‌ها ۲×۳=۶ و توان‌های ۱۰ جمع می‌شوند: ۷+۲=۹."
    },
    {
      "id": "yaadestan-practice-ch4-l2-2-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "نمایش علمی عدد ۹۰۰۰۰۰۰۰۰۰ کدام است؟",
      "options": [
        "۹ × ۱۰^۸",
        "۹ × ۱۰^۱۱",
        "۹ × ۱۰^۹",
        "۹ × ۱۰^-۹"
      ],
      "correctIndex": 2,
      "explanation": "در نماد علمی ضریب باید دست‌کم ۱ و کمتر از ۱۰ باشد؛ تعداد جابه‌جایی ممیز، توان ۱۰ را تعیین می‌کند."
    },
    {
      "id": "yaadestan-practice-ch4-l2-2-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل (۲ × ۱۰^۸) × (۳ × ۱۰²) را به صورت ضریب ۶ ضرب در توانی از ۱۰ بنویسید. توان چند است؟",
      "options": [
        "۱۰",
        "۱۱",
        "۱۲",
        "۹"
      ],
      "correctIndex": 0,
      "explanation": "ضریب‌ها ۲×۳=۶ و توان‌های ۱۰ جمع می‌شوند: ۸+۲=۱۰."
    },
    {
      "id": "yaadestan-practice-ch4-l3-1-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "ساده‌ترین شکل √۱۹۲ چیست؟",
      "options": [
        "۲۴√۳",
        "۶۴√۳",
        "۸√۲",
        "۸√۳"
      ],
      "correctIndex": 3,
      "explanation": "عدد زیر رادیکال برابر ۶۴×۳ است. جذر مربع کامل ۸ خارج می‌شود."
    },
    {
      "id": "yaadestan-practice-ch4-l3-1-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "ریشهٔ سوم عدد -۵۱۲ چند است؟",
      "options": [
        "-۷",
        "-۸",
        "-۶",
        "-۹"
      ],
      "correctIndex": 1,
      "explanation": "چون (-۸)³=-۵۱۲، ریشهٔ سوم همان -۸ است."
    },
    {
      "id": "yaadestan-practice-ch4-l3-2-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "ساده‌ترین شکل √۲۴۳ چیست؟",
      "options": [
        "۲۷√۳",
        "۸۱√۳",
        "۹√۳",
        "۹√۲"
      ],
      "correctIndex": 2,
      "explanation": "عدد زیر رادیکال برابر ۸۱×۳ است. جذر مربع کامل ۹ خارج می‌شود."
    },
    {
      "id": "yaadestan-practice-ch4-l3-2-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "ریشهٔ سوم عدد -۷۲۹ چند است؟",
      "options": [
        "-۹",
        "-۸",
        "-۷",
        "-۱۰"
      ],
      "correctIndex": 0,
      "explanation": "چون (-۹)³=-۷۲۹، ریشهٔ سوم همان -۹ است."
    },
    {
      "id": "yaadestan-practice-ch4-l4-1-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل √۱۲۸ + √۲۰۰ کدام است؟",
      "options": [
        "۲√۲",
        "۸۰√۲",
        "۱۸√۴",
        "۱۸√۲"
      ],
      "correctIndex": 3,
      "explanation": "دو رادیکال به ۸√۲ و ۱۰√۲ ساده می‌شوند؛ ضرایب جمع می‌شوند."
    },
    {
      "id": "yaadestan-practice-ch4-l4-1-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل ۱۰√۵ − √۲۴۵ چیست؟",
      "options": [
        "۱۷√۵",
        "۳√۵",
        "۷۰√۵",
        "۳√۱۰"
      ],
      "correctIndex": 1,
      "explanation": "رادیکال دوم ۷√۵ است؛ تفاضل ضرایب ۱۰−۷=۳ است."
    },
    {
      "id": "yaadestan-practice-ch4-l4-2-1",
      "chapterId": "ch4",
      "lessonId": "ch4-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل √۱۶۲ + √۲۴۲ کدام است؟",
      "options": [
        "۲√۲",
        "۹۹√۲",
        "۲۰√۲",
        "۲۰√۴"
      ],
      "correctIndex": 2,
      "explanation": "دو رادیکال به ۹√۲ و ۱۱√۲ ساده می‌شوند؛ ضرایب جمع می‌شوند."
    },
    {
      "id": "yaadestan-practice-ch4-l4-2-2",
      "chapterId": "ch4",
      "lessonId": "ch4-l4",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل ۱۱√۵ − √۳۲۰ چیست؟",
      "options": [
        "۳√۵",
        "۱۹√۵",
        "۸۸√۵",
        "۳√۱۰"
      ],
      "correctIndex": 0,
      "explanation": "رادیکال دوم ۸√۵ است؛ تفاضل ضرایب ۱۱−۸=۳ است."
    },
    {
      "id": "yaadestan-practice-ch5-l1-1-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "بسط (x + ۸)² کدام است؟",
      "options": [
        "x² + ۶۴",
        "x² + ۸x + ۶۴",
        "x² − ۱۶x + ۶۴",
        "x² + ۱۶x + ۶۴"
      ],
      "correctIndex": 3,
      "explanation": "از اتحاد مربع مجموع استفاده می‌کنیم: مربع جملهٔ اول، دو برابر حاصل‌ضرب دو جمله و مربع جملهٔ دوم."
    },
    {
      "id": "yaadestan-practice-ch5-l1-1-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "اگر x=۷ باشد، مقدار عبارت ۳x²−۲x+۱ چند است؟",
      "options": [
        "۱۳۵",
        "۱۳۴",
        "۱۳۶",
        "۱۳۳"
      ],
      "correctIndex": 1,
      "explanation": "با جایگذاری: ۳×۴۹−۲×۷+۱=۱۳۴."
    },
    {
      "id": "yaadestan-practice-ch5-l1-2-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l1",
      "difficulty": "easy",
      "mode": "concept",
      "question": "بسط (x + ۹)² کدام است؟",
      "options": [
        "x² + ۸۱",
        "x² + ۹x + ۸۱",
        "x² + ۱۸x + ۸۱",
        "x² − ۱۸x + ۸۱"
      ],
      "correctIndex": 2,
      "explanation": "از اتحاد مربع مجموع استفاده می‌کنیم: مربع جملهٔ اول، دو برابر حاصل‌ضرب دو جمله و مربع جملهٔ دوم."
    },
    {
      "id": "yaadestan-practice-ch5-l1-2-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "اگر x=۸ باشد، مقدار عبارت ۳x²−۲x+۱ چند است؟",
      "options": [
        "۱۷۷",
        "۱۷۸",
        "۱۷۹",
        "۱۷۶"
      ],
      "correctIndex": 0,
      "explanation": "با جایگذاری: ۳×۶۴−۲×۸+۱=۱۷۷."
    },
    {
      "id": "yaadestan-practice-ch5-l2-1-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l2",
      "difficulty": "medium",
      "mode": "concept",
      "question": "تجزیهٔ x²−۶۴ کدام است؟",
      "options": [
        "(x−۸)²",
        "(x+۸)²",
        "x(x−۸)",
        "(x−۸)(x+۸)"
      ],
      "correctIndex": 3,
      "explanation": "تفاضل دو مربع با اتحاد مزدوج برابر حاصل‌ضرب مجموع و تفاضل دو پایه است."
    },
    {
      "id": "yaadestan-practice-ch5-l2-1-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "با اتحاد مزدوج، حاصل ۲۸×۲۶ را پیدا کنید.",
      "options": [
        "۷۲۹",
        "۷۲۸",
        "۷۳۰",
        "۷۲۷"
      ],
      "correctIndex": 1,
      "explanation": "اعداد دو طرف ۲۷ هستند؛ حاصل برابر ۲۷²−۱=۷۲۸."
    },
    {
      "id": "yaadestan-practice-ch5-l2-2-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l2",
      "difficulty": "medium",
      "mode": "concept",
      "question": "تجزیهٔ x²−۸۱ کدام است؟",
      "options": [
        "(x−۹)²",
        "(x+۹)²",
        "(x−۹)(x+۹)",
        "x(x−۹)"
      ],
      "correctIndex": 2,
      "explanation": "تفاضل دو مربع با اتحاد مزدوج برابر حاصل‌ضرب مجموع و تفاضل دو پایه است."
    },
    {
      "id": "yaadestan-practice-ch5-l2-2-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "با اتحاد مزدوج، حاصل ۲۹×۲۷ را پیدا کنید.",
      "options": [
        "۷۸۳",
        "۷۸۴",
        "۷۸۵",
        "۷۸۲"
      ],
      "correctIndex": 0,
      "explanation": "اعداد دو طرف ۲۸ هستند؛ حاصل برابر ۲۸²−۱=۷۸۳."
    },
    {
      "id": "yaadestan-practice-ch5-l3-1-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l3",
      "difficulty": "medium",
      "mode": "concept",
      "question": "مجموعهٔ جواب نامعادلهٔ −۲x > -۱۶ چیست؟",
      "options": [
        "x > ۸",
        "x ≤ ۸",
        "x ≥ ۸",
        "x < ۸"
      ],
      "correctIndex": 3,
      "explanation": "با تقسیم دو طرف بر عدد منفی −۲، جهت نامعادله عوض می‌شود؛ مرز نیز عضو جواب نیست."
    },
    {
      "id": "yaadestan-practice-ch5-l3-1-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l3",
      "difficulty": "medium",
      "mode": "concept",
      "question": "جواب نامعادلهٔ ۳x+۱۰ ≤ ۳۱ کدام است؟",
      "options": [
        "x ≥ ۷",
        "x ≤ ۷",
        "x < ۷",
        "x ≤ ۸"
      ],
      "correctIndex": 1,
      "explanation": "ابتدا ۱۰ را از دو طرف کم و سپس بر ۳ مثبت تقسیم می‌کنیم: x ≤ ۷."
    },
    {
      "id": "yaadestan-practice-ch5-l3-2-1",
      "chapterId": "ch5",
      "lessonId": "ch5-l3",
      "difficulty": "medium",
      "mode": "concept",
      "question": "مجموعهٔ جواب نامعادلهٔ −۲x > -۱۸ چیست؟",
      "options": [
        "x > ۹",
        "x ≤ ۹",
        "x < ۹",
        "x ≥ ۹"
      ],
      "correctIndex": 2,
      "explanation": "با تقسیم دو طرف بر عدد منفی −۲، جهت نامعادله عوض می‌شود؛ مرز نیز عضو جواب نیست."
    },
    {
      "id": "yaadestan-practice-ch5-l3-2-2",
      "chapterId": "ch5",
      "lessonId": "ch5-l3",
      "difficulty": "medium",
      "mode": "concept",
      "question": "جواب نامعادلهٔ ۳x+۱۱ ≤ ۳۵ کدام است؟",
      "options": [
        "x ≤ ۸",
        "x ≥ ۸",
        "x < ۸",
        "x ≤ ۹"
      ],
      "correctIndex": 0,
      "explanation": "ابتدا ۱۱ را از دو طرف کم و سپس بر ۳ مثبت تقسیم می‌کنیم: x ≤ ۸."
    },
    {
      "id": "yaadestan-practice-ch6-l1-1-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "در معادلهٔ خط y=۲x+۱۰، اگر x=۸ باشد، عرض نقطه چند است؟",
      "options": [
        "۲۷",
        "۲۸",
        "۲۵",
        "۲۶"
      ],
      "correctIndex": 3,
      "explanation": "با جایگذاری طول نقطه، y=۲×۸+۱۰=۲۶."
    },
    {
      "id": "yaadestan-practice-ch6-l1-1-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "کدام نقطه روی خط y=x−۸ قرار دارد؟",
      "options": [
        "(۱۰، ۳)",
        "(۱۰، ۲)",
        "(۱۰، ۱۸)",
        "(۱۰، -۲)"
      ],
      "correctIndex": 1,
      "explanation": "برای طول ۱۰، عرض باید ۱۰−۸=۲ باشد."
    },
    {
      "id": "yaadestan-practice-ch6-l1-2-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "در معادلهٔ خط y=۲x+۱۱، اگر x=۹ باشد، عرض نقطه چند است؟",
      "options": [
        "۳۰",
        "۳۱",
        "۲۹",
        "۲۸"
      ],
      "correctIndex": 2,
      "explanation": "با جایگذاری طول نقطه، y=۲×۹+۱۱=۲۹."
    },
    {
      "id": "yaadestan-practice-ch6-l1-2-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "کدام نقطه روی خط y=x−۹ قرار دارد؟",
      "options": [
        "(۱۱، ۲)",
        "(۱۱، ۳)",
        "(۱۱، ۲۰)",
        "(۱۱، -۲)"
      ],
      "correctIndex": 0,
      "explanation": "برای طول ۱۱، عرض باید ۱۱−۹=۲ باشد."
    },
    {
      "id": "yaadestan-practice-ch6-l2-1-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "شیب خطی که از نقاط (۱، ۸) و (۳، ۲۲) می‌گذرد چند است؟",
      "options": [
        "۸",
        "۹",
        "۶",
        "۷"
      ],
      "correctIndex": 3,
      "explanation": "شیب برابر تغییر عرض بر تغییر طول است: (۲۲−۸)÷(۳−۱)=۷."
    },
    {
      "id": "yaadestan-practice-ch6-l2-1-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "عرض از مبدأ خط y=۸x−۱۰ چند است؟",
      "options": [
        "-۹",
        "-۱۰",
        "-۸",
        "-۱۱"
      ],
      "correctIndex": 1,
      "explanation": "در محل برخورد با محور عرض‌ها x=۰ است، بنابراین y=-۱۰."
    },
    {
      "id": "yaadestan-practice-ch6-l2-2-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "شیب خطی که از نقاط (۱، ۹) و (۳، ۲۵) می‌گذرد چند است؟",
      "options": [
        "۹",
        "۱۰",
        "۸",
        "۷"
      ],
      "correctIndex": 2,
      "explanation": "شیب برابر تغییر عرض بر تغییر طول است: (۲۵−۹)÷(۳−۱)=۸."
    },
    {
      "id": "yaadestan-practice-ch6-l2-2-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "عرض از مبدأ خط y=۹x−۱۱ چند است؟",
      "options": [
        "-۱۱",
        "-۱۰",
        "-۹",
        "-۱۲"
      ],
      "correctIndex": 0,
      "explanation": "در محل برخورد با محور عرض‌ها x=۰ است، بنابراین y=-۱۱."
    },
    {
      "id": "yaadestan-practice-ch6-l3-1-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در دستگاه x+y=۱۸ و x−y=-۲، مقدار x چیست؟",
      "options": [
        "۹",
        "۱۰",
        "۷",
        "۸"
      ],
      "correctIndex": 3,
      "explanation": "با جمع دو معادله ۲x=۱۶؛ پس x=۸."
    },
    {
      "id": "yaadestan-practice-ch6-l3-1-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در دستگاه y=۲x+۱ و x+y=۲۲، مقدار y چند است؟",
      "options": [
        "۱۶",
        "۱۵",
        "۱۷",
        "۱۴"
      ],
      "correctIndex": 1,
      "explanation": "جایگذاری می‌دهد ۳x+۱=۲۲، پس x=۷ و y=۱۵."
    },
    {
      "id": "yaadestan-practice-ch6-l3-2-1",
      "chapterId": "ch6",
      "lessonId": "ch6-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در دستگاه x+y=۲۰ و x−y=-۲، مقدار x چیست؟",
      "options": [
        "۱۰",
        "۱۱",
        "۹",
        "۸"
      ],
      "correctIndex": 2,
      "explanation": "با جمع دو معادله ۲x=۱۸؛ پس x=۹."
    },
    {
      "id": "yaadestan-practice-ch6-l3-2-2",
      "chapterId": "ch6",
      "lessonId": "ch6-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در دستگاه y=۲x+۱ و x+y=۲۵، مقدار y چند است؟",
      "options": [
        "۱۷",
        "۱۸",
        "۱۹",
        "۱۶"
      ],
      "correctIndex": 0,
      "explanation": "جایگذاری می‌دهد ۳x+۱=۲۵، پس x=۸ و y=۱۷."
    },
    {
      "id": "yaadestan-practice-ch7-l1-1-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l1",
      "difficulty": "medium",
      "mode": "concept",
      "question": "کدام گزینه ساده‌شدهٔ (x²−۶۴)/(x−۸) را همراه با دامنهٔ درست نشان می‌دهد؟",
      "options": [
        "x−۸ ، x≠۸",
        "x+۸ برای همهٔ x",
        "x²+۸",
        "x+۸ ، x≠۸"
      ],
      "correctIndex": 3,
      "explanation": "صورت را به (x−۸)(x+۸) تجزیه می‌کنیم؛ عامل مشترک حذف می‌شود، اما x=۸ همچنان ممنوع است."
    },
    {
      "id": "yaadestan-practice-ch7-l1-1-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l1",
      "difficulty": "medium",
      "mode": "concept",
      "question": "دامنهٔ عبارت ۱/(x+۸) کدام است؟",
      "options": [
        "همهٔ اعداد به‌جز ۸",
        "همهٔ اعداد حقیقی به‌جز -۸",
        "همهٔ اعداد حقیقی",
        "فقط صفر"
      ],
      "correctIndex": 1,
      "explanation": "مخرج نمی‌تواند صفر باشد؛ x+۸=۰ در x=-۸ رخ می‌دهد."
    },
    {
      "id": "yaadestan-practice-ch7-l1-2-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l1",
      "difficulty": "medium",
      "mode": "concept",
      "question": "کدام گزینه ساده‌شدهٔ (x²−۸۱)/(x−۹) را همراه با دامنهٔ درست نشان می‌دهد؟",
      "options": [
        "x−۹ ، x≠۹",
        "x+۹ برای همهٔ x",
        "x+۹ ، x≠۹",
        "x²+۹"
      ],
      "correctIndex": 2,
      "explanation": "صورت را به (x−۹)(x+۹) تجزیه می‌کنیم؛ عامل مشترک حذف می‌شود، اما x=۹ همچنان ممنوع است."
    },
    {
      "id": "yaadestan-practice-ch7-l1-2-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l1",
      "difficulty": "medium",
      "mode": "concept",
      "question": "دامنهٔ عبارت ۱/(x+۹) کدام است؟",
      "options": [
        "همهٔ اعداد حقیقی به‌جز -۹",
        "همهٔ اعداد به‌جز ۹",
        "همهٔ اعداد حقیقی",
        "فقط صفر"
      ],
      "correctIndex": 0,
      "explanation": "مخرج نمی‌تواند صفر باشد؛ x+۹=۰ در x=-۹ رخ می‌دهد."
    },
    {
      "id": "yaadestan-practice-ch7-l2-1-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل ۸/x + ۱۰/x برای x≠۰ چیست؟",
      "options": [
        "۱۸/(۲x)",
        "۸۰/x",
        "۲/x",
        "۱۸/x"
      ],
      "correctIndex": 3,
      "explanation": "مخرج مشترک x است؛ صورت‌ها را جمع می‌کنیم و مخرج ثابت می‌ماند."
    },
    {
      "id": "yaadestan-practice-ch7-l2-1-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل (x/۸) ÷ (x/۱۰) برای x≠۰ چیست؟",
      "options": [
        "۴/۵",
        "۵/۴",
        "۹/۴",
        "۱/۸۰"
      ],
      "correctIndex": 1,
      "explanation": "تقسیم را به ضرب در معکوس تبدیل می‌کنیم: x/۸ × ۱۰/x = ۵/۴. "
    },
    {
      "id": "yaadestan-practice-ch7-l2-2-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل ۹/x + ۱۱/x برای x≠۰ چیست؟",
      "options": [
        "۲۰/(۲x)",
        "۹۹/x",
        "۲۰/x",
        "۲/x"
      ],
      "correctIndex": 2,
      "explanation": "مخرج مشترک x است؛ صورت‌ها را جمع می‌کنیم و مخرج ثابت می‌ماند."
    },
    {
      "id": "yaadestan-practice-ch7-l2-2-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حاصل (x/۹) ÷ (x/۱۱) برای x≠۰ چیست؟",
      "options": [
        "۱۱/۹",
        "۹/۱۱",
        "۲۰/۹",
        "۱/۹۹"
      ],
      "correctIndex": 0,
      "explanation": "تقسیم را به ضرب در معکوس تبدیل می‌کنیم: x/۹ × ۱۱/x = ۱۱/۹. "
    },
    {
      "id": "yaadestan-practice-ch7-l3-1-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "خارج قسمت تقسیم x²+۱۶x+۶۴ بر x+۸ چیست؟",
      "options": [
        "x−۸",
        "x+۱۶",
        "x²+۸",
        "x+۸"
      ],
      "correctIndex": 3,
      "explanation": "صورت مربع کامل (x+a)² است؛ با تقسیم یک عامل x+a، همان عامل باقی می‌ماند."
    },
    {
      "id": "yaadestan-practice-ch7-l3-1-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در تقسیم چندجمله‌ای x²+۸x+۱۰ بر x، باقی‌مانده چیست؟",
      "options": [
        "۱۱",
        "۱۰",
        "۱۲",
        "۹"
      ],
      "correctIndex": 1,
      "explanation": "x² و ۸x بر x بخش‌پذیرند؛ جملهٔ ثابت ۱۰ باقی می‌ماند."
    },
    {
      "id": "yaadestan-practice-ch7-l3-2-1",
      "chapterId": "ch7",
      "lessonId": "ch7-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "خارج قسمت تقسیم x²+۱۸x+۸۱ بر x+۹ چیست؟",
      "options": [
        "x−۹",
        "x+۱۸",
        "x+۹",
        "x²+۹"
      ],
      "correctIndex": 2,
      "explanation": "صورت مربع کامل (x+a)² است؛ با تقسیم یک عامل x+a، همان عامل باقی می‌ماند."
    },
    {
      "id": "yaadestan-practice-ch7-l3-2-2",
      "chapterId": "ch7",
      "lessonId": "ch7-l3",
      "difficulty": "medium",
      "mode": "practice",
      "question": "در تقسیم چندجمله‌ای x²+۹x+۱۱ بر x، باقی‌مانده چیست؟",
      "options": [
        "۱۱",
        "۱۲",
        "۱۳",
        "۱۰"
      ],
      "correctIndex": 0,
      "explanation": "x² و ۹x بر x بخش‌پذیرند؛ جملهٔ ثابت ۱۱ باقی می‌ماند."
    },
    {
      "id": "yaadestan-practice-ch8-l1-1-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مساحت کره‌ای به شعاع ۸ سانتی‌متر به صورت kπ است. k چند است؟",
      "options": [
        "۶۴",
        "۱۲۸",
        "۱۹۲",
        "۲۵۶"
      ],
      "correctIndex": 3,
      "explanation": "مساحت کره ۴πr² است؛ ۴×۸²=۲۵۶."
    },
    {
      "id": "yaadestan-practice-ch8-l1-1-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "شعاع کرهٔ دوم ۷ برابر کرهٔ اول است. حجم دوم چند برابر حجم اول است؟",
      "options": [
        "۷",
        "۳۴۳",
        "۴۹",
        "۳۴۴"
      ],
      "correctIndex": 1,
      "explanation": "حجم کره با مکعب شعاع متناسب است؛ نسبت حجم‌ها ۷³=۳۴۳."
    },
    {
      "id": "yaadestan-practice-ch8-l1-2-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مساحت کره‌ای به شعاع ۹ سانتی‌متر به صورت kπ است. k چند است؟",
      "options": [
        "۸۱",
        "۱۶۲",
        "۳۲۴",
        "۲۴۳"
      ],
      "correctIndex": 2,
      "explanation": "مساحت کره ۴πr² است؛ ۴×۹²=۳۲۴."
    },
    {
      "id": "yaadestan-practice-ch8-l1-2-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l1",
      "difficulty": "easy",
      "mode": "practice",
      "question": "شعاع کرهٔ دوم ۸ برابر کرهٔ اول است. حجم دوم چند برابر حجم اول است؟",
      "options": [
        "۵۱۲",
        "۸",
        "۶۴",
        "۵۱۳"
      ],
      "correctIndex": 0,
      "explanation": "حجم کره با مکعب شعاع متناسب است؛ نسبت حجم‌ها ۸³=۵۱۲."
    },
    {
      "id": "yaadestan-practice-ch8-l2-1-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حجم هرمی با مساحت قاعدهٔ ۲۴ سانتی‌متر مربع و ارتفاع ۱۰ سانتی‌متر چند سانتی‌متر مکعب است؟",
      "options": [
        "۸۱",
        "۸۲",
        "۷۹",
        "۸۰"
      ],
      "correctIndex": 3,
      "explanation": "حجم هرم برابر یک سوم مساحت قاعده ضرب در ارتفاع است: ۲۴×۱۰÷۳=۸۰."
    },
    {
      "id": "yaadestan-practice-ch8-l2-1-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "مخروطی شعاع قاعدهٔ ۸ و ارتفاع ۲۱ دارد. حجم به صورت kπ است. k چند است؟",
      "options": [
        "۴۴۹",
        "۴۴۸",
        "۴۵۰",
        "۴۴۷"
      ],
      "correctIndex": 1,
      "explanation": "حجم مخروط πr²h/۳ است؛ ضریب π برابر ۸²×۲۱÷۳=۴۴۸."
    },
    {
      "id": "yaadestan-practice-ch8-l2-2-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "حجم هرمی با مساحت قاعدهٔ ۲۷ سانتی‌متر مربع و ارتفاع ۱۱ سانتی‌متر چند سانتی‌متر مکعب است؟",
      "options": [
        "۱۰۰",
        "۱۰۱",
        "۹۹",
        "۹۸"
      ],
      "correctIndex": 2,
      "explanation": "حجم هرم برابر یک سوم مساحت قاعده ضرب در ارتفاع است: ۲۷×۱۱÷۳=۹۹."
    },
    {
      "id": "yaadestan-practice-ch8-l2-2-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l2",
      "difficulty": "medium",
      "mode": "practice",
      "question": "مخروطی شعاع قاعدهٔ ۹ و ارتفاع ۲۴ دارد. حجم به صورت kπ است. k چند است؟",
      "options": [
        "۶۴۸",
        "۶۴۹",
        "۶۵۰",
        "۶۴۷"
      ],
      "correctIndex": 0,
      "explanation": "حجم مخروط πr²h/۳ است؛ ضریب π برابر ۹²×۲۴÷۳=۶۴۸."
    },
    {
      "id": "yaadestan-practice-ch8-l3-1-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "استوانه‌ای به شعاع ۸ و ارتفاع ۱۰ داریم. حجم آن به صورت kπ است. k چند است؟",
      "options": [
        "۶۴۱",
        "۶۴۲",
        "۶۳۹",
        "۶۴۰"
      ],
      "correctIndex": 3,
      "explanation": "حجم استوانه مساحت قاعده ضرب در ارتفاع است: π×۸²×۱۰=۶۴۰π."
    },
    {
      "id": "yaadestan-practice-ch8-l3-1-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مساحت کل مکعبی با ضلع ۷ سانتی‌متر چند سانتی‌متر مربع است؟",
      "options": [
        "۴۹",
        "۲۹۴",
        "۱۹۶",
        "۳۹۲"
      ],
      "correctIndex": 1,
      "explanation": "مکعب شش وجه مربع هم‌اندازه دارد؛ ۶×۷²=۲۹۴."
    },
    {
      "id": "yaadestan-practice-ch8-l3-2-1",
      "chapterId": "ch8",
      "lessonId": "ch8-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "استوانه‌ای به شعاع ۹ و ارتفاع ۱۱ داریم. حجم آن به صورت kπ است. k چند است؟",
      "options": [
        "۸۹۲",
        "۸۹۳",
        "۸۹۱",
        "۸۹۰"
      ],
      "correctIndex": 2,
      "explanation": "حجم استوانه مساحت قاعده ضرب در ارتفاع است: π×۹²×۱۱=۸۹۱π."
    },
    {
      "id": "yaadestan-practice-ch8-l3-2-2",
      "chapterId": "ch8",
      "lessonId": "ch8-l3",
      "difficulty": "easy",
      "mode": "practice",
      "question": "مساحت کل مکعبی با ضلع ۸ سانتی‌متر چند سانتی‌متر مربع است؟",
      "options": [
        "۳۸۴",
        "۶۴",
        "۲۵۶",
        "۵۱۲"
      ],
      "correctIndex": 0,
      "explanation": "مکعب شش وجه مربع هم‌اندازه دارد؛ ۶×۸²=۳۸۴."
    }
  ]
};
