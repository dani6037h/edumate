import { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from 'react';
import { cn } from '../../utils/classNames';

interface FieldProps {
  label?: string;
  error?: string;
  helperText?: string;
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement>, FieldProps {}

function useFieldIds(prefix: string, providedId?: string, error?: string, helperText?: string) {
  const generatedId = useId();
  const fieldId = providedId || `${prefix}-${generatedId.replace(/:/g, '')}`;
  return {
    fieldId,
    errorId: error ? `${fieldId}-error` : undefined,
    helperId: helperText && !error ? `${fieldId}-helper` : undefined,
  };
}

export function Input({ label, error, helperText, className, id, 'aria-describedby': describedBy, ...props }: InputProps) {
  const { fieldId, errorId, helperId } = useFieldIds('input', id, error, helperText);
  const ariaDescribedBy = [describedBy, errorId, helperId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="ui-field w-full min-w-0">
      {label && <label htmlFor={fieldId} className="ui-field__label mb-1.5 block text-sm font-semibold text-neutral-700">{label}</label>}
      <input
        {...props}
        id={fieldId}
        className={cn(
          'ui-field-control min-h-11 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-base text-neutral-900 shadow-sm outline-none',
          'placeholder:text-neutral-400 transition-[border-color,box-shadow,background-color] duration-150',
          'hover:border-neutral-400 focus:border-primary-500 focus:ring-4 focus:ring-primary-100',
          'disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500 disabled:hover:border-neutral-300',
          'aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus:ring-red-100',
          className,
        )}
        aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={ariaDescribedBy}
      />
      {error && <p id={errorId} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700" role="alert">{error}</p>}
      {helperText && !error && <p id={helperId} className="mt-1.5 text-sm text-neutral-500">{helperText}</p>}
    </div>
  );
}

interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>, FieldProps {}

export function Textarea({ label, error, helperText, className, id, 'aria-describedby': describedBy, ...props }: TextareaProps) {
  const { fieldId, errorId, helperId } = useFieldIds('textarea', id, error, helperText);
  const ariaDescribedBy = [describedBy, errorId, helperId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="ui-field w-full min-w-0">
      {label && <label htmlFor={fieldId} className="ui-field__label mb-1.5 block text-sm font-semibold text-neutral-700">{label}</label>}
      <textarea
        {...props}
        id={fieldId}
        className={cn(
          'ui-field-control min-h-28 w-full resize-y rounded-xl border border-neutral-300 bg-white px-3.5 py-3 text-base leading-7 text-neutral-900 shadow-sm outline-none',
          'placeholder:text-neutral-400 transition-[border-color,box-shadow,background-color] duration-150',
          'hover:border-neutral-400 focus:border-primary-500 focus:ring-4 focus:ring-primary-100',
          'disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500',
          'aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus:ring-red-100',
          className,
        )}
        aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={ariaDescribedBy}
      />
      {error && <p id={errorId} className="mt-1.5 text-sm font-medium text-red-700" role="alert">{error}</p>}
      {helperText && !error && <p id={helperId} className="mt-1.5 text-sm text-neutral-500">{helperText}</p>}
    </div>
  );
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'>, FieldProps {
  options: { value: string; label: string }[];
  placeholder?: string;
}

export function Select({ label, error, helperText, options, className, placeholder, id, 'aria-describedby': describedBy, ...props }: SelectProps) {
  const { fieldId, errorId, helperId } = useFieldIds('select', id, error, helperText);
  const ariaDescribedBy = [describedBy, errorId, helperId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="ui-field w-full min-w-0">
      {label && <label htmlFor={fieldId} className="ui-field__label mb-1.5 block text-sm font-semibold text-neutral-700">{label}</label>}
      <div className="ui-field__select relative">
        <select
          {...props}
          id={fieldId}
          className={cn(
            'ui-field-control min-h-11 w-full appearance-none rounded-xl border border-neutral-300 bg-white py-2.5 pe-3.5 ps-10 text-base text-neutral-900 shadow-sm outline-none',
            'transition-[border-color,box-shadow,background-color] duration-150 hover:border-neutral-400',
            'focus:border-primary-500 focus:ring-4 focus:ring-primary-100',
            'disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500',
            'aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus:ring-red-100',
            className,
          )}
          aria-invalid={error ? true : props['aria-invalid']}
          aria-describedby={ariaDescribedBy}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={17} aria-hidden="true" />
      </div>
      {error && <p id={errorId} className="mt-1.5 text-sm font-medium text-red-700" role="alert">{error}</p>}
      {helperText && !error && <p id={helperId} className="mt-1.5 text-sm text-neutral-500">{helperText}</p>}
    </div>
  );
}
