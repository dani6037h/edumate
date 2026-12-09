import { BookOpen, ExternalLink } from 'lucide-react';
import { MATH_WEB_RESOURCES } from '../../data/grade9MathCatalog';

export function MathResourceLibrary() {
  return (
    <details className="math-resource-library rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
      <summary className="cursor-pointer text-sm font-bold text-neutral-900"><span className="mr-1 inline-flex items-center gap-2 align-middle"><BookOpen size={18} className="text-violet-600" />نمونه‌سؤال‌های اصلی و منابع مطالعه ({MATH_WEB_RESOURCES.length})</span></summary>
      <p className="mb-4 mt-3 text-xs leading-6 text-neutral-600">پیوند مستقیم به صفحهٔ ناشر و پاسخ‌ها. دسترسی به منابع وب به اینترنت نیاز دارد؛ شرایط و محتوای آن‌ها در اختیار ناشر است.</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {MATH_WEB_RESOURCES.map(resource => (
          <a key={resource.id} href={resource.url} target="_blank" rel="noopener noreferrer" className="math-resource-link flex items-start gap-3 rounded-xl border border-neutral-200 p-3 text-neutral-800 transition-colors hover:border-violet-300 hover:bg-violet-50/60 focus-visible:outline-2 focus-visible:outline-violet-500">
            <span className="min-w-0 flex-1"><span className="block text-sm font-extrabold">{resource.name}</span><span className="mt-1 block text-xs leading-6 text-neutral-600">{resource.description}</span><span className="mt-1 block text-xs font-semibold text-violet-700">{resource.access}</span></span>
            <ExternalLink size={15} className="mt-1 shrink-0 text-violet-600" aria-hidden="true" />
          </a>
        ))}
      </div>
    </details>
  );
}
