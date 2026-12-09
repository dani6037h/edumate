# گزارش اتصال Agnes AI

## پیکربندی نهایی

- Provider: Agnes AI
- Model: `agnes-3.0-flash`
- Base URL: `https://apihub.agnes-ai.com/v1`
- Endpoint: `POST /chat/completions`
- Search provider: Brave LLM Context API (`/res/v1/llm/context`)
- Tool orchestration: OpenAI-compatible Function Calling implemented in `server.mjs`.

## چرا جست‌وجو سرویس جدا دارد؟

مستندات رسمی Agnes برای Chat Completions از `tools` و `tool_choice` و Function Calling پشتیبانی می‌کند، اما در صفحات مرورشده ابزار میزبانی‌شدهٔ آماده‌ای به نام `web_search` معرفی نشده است. برنامه تابع `search_educational_web` را به مدل معرفی می‌کند؛ سرور آن را اجرا می‌کند، نتایج LLM Context را دریافت می‌کند و passages را در پیام `tool` به Agnes بازمی‌گرداند.

## کنترل‌ها

- هر درخواست باید حداقل یک tool call جست‌وجو داشته باشد؛ اگر مدل ابزار را اجرا نکند، سرور پاسخ بی‌منبع را نمی‌پذیرد.
- حداکثر جست‌وجو برای هر پیام محدود است.
- query با پایه، رشته، درس و مبحث انتخاب‌شده مقید می‌شود.
- URLها فقط در صورت HTTP/HTTPS پذیرفته می‌شوند.
- منابع UI از نتیجهٔ جست‌وجو می‌آیند، نه از متن آزاد مدل.
- کلید Agnes و Brave از کلاینت مخفی هستند.

## وضعیت آزمون

تست واحد تابعی و تست انتهابه‌انتها با سرورهای mock برای ساختار tool call، اجرای جست‌وجو، بازگرداندن پیام tool، دریافت پاسخ نهایی، health و رد origin انجام می‌شود. اتصال زنده نیازمند کلیدهای واقعی است و با کلید قبلاً افشاشده آزمایش نمی‌شود.

## مفاهیم کلیدی مستندات مورد استفاده

- Agnes 3.0 Flash: مدل `agnes-3.0-flash`، Base URL `https://apihub.agnes-ai.com/v1`، Chat Completions و پارامترهای `tools` و `tool_choice`.
- Brave LLM Context: `GET https://api.search.brave.com/res/v1/llm/context?q=...`، هدر `X-Subscription-Token` و خروجی‌های `grounding.generic` و `sources`.
- کلید Agnes که قبلاً در گفتگو نمایش داده شده نباید دوباره استفاده شود؛ کلید جدید باید به‌صورت محلی در `.env` قرار گیرد.
