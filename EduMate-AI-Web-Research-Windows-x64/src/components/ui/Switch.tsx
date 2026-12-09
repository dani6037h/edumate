import { Moon, Sun } from 'lucide-react';
import { cn } from '../../utils/classNames';

interface SwitchProps {
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
  disabled?: boolean;
  label: string;
}

export function Switch({ checked, onCheckedChange, className, disabled = false, label }: SwitchProps) {
  const isThemeSwitch = className?.split(/\s+/).includes('ui-theme-switch') ?? false;

  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={() => onCheckedChange?.(!checked)}
      className={cn(
        'ui-switch inline-flex min-h-11 min-w-16 shrink-0 items-center justify-center rounded-full p-1',
        'transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        checked ? 'is-checked' : 'is-unchecked',
        className,
      )}
      disabled={disabled}
    >
      {isThemeSwitch ? (
        <span className="ui-theme-switch__track" aria-hidden="true">
          <span className="ui-theme-switch__label">{checked ? 'تاریک' : 'روشن'}</span>
          <span className="ui-theme-switch__thumb">
            {checked ? <Moon size={21} strokeWidth={1.8} /> : <Sun size={21} strokeWidth={1.8} />}
          </span>
        </span>
      ) : (
        <span className="ui-switch__track relative block h-7 w-12 rounded-full transition-colors duration-200" aria-hidden="true">
          <span className={cn('ui-switch__thumb absolute top-1 grid h-5 w-5 place-items-center rounded-full bg-white shadow transition-transform duration-200', checked ? 'right-1' : 'right-6')} />
        </span>
      )}
    </button>
  );
}
