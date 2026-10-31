import { forwardRef, useId, type ComponentProps, type ReactNode } from 'react';
import { CaretDown } from '@phosphor-icons/react';
import { cn } from '../../lib/cn';

const control =
  'w-full rounded-[0.875rem] border border-line bg-white px-4 text-[0.95rem] text-ink placeholder:text-muted/80 transition-[border-color,box-shadow] duration-300 hover:border-navy-200 focus:border-navy-700 focus:ring-4 focus:ring-navy-700/10 focus:outline-none aria-[invalid=true]:border-red-700 aria-[invalid=true]:focus:ring-red-700/10';

type FieldShellProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

function FieldShell({ id, label, required, hint, error, className, children }: FieldShellProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-[0.8125rem] font-semibold text-navy-900">
        {label}
        {required ? <span className="ml-0.5 text-gold-700" aria-hidden>*</span> : <span className="ml-1.5 font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-[0.8125rem] font-medium text-red-700" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[0.8125rem] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type Base = { label: string; hint?: string; error?: string; wrapperClassName?: string };

export const Input = forwardRef<HTMLInputElement, Base & ComponentProps<'input'>>(function Input(
  { label, hint, error, required, wrapperClassName, className, ...rest },
  ref,
) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={wrapperClassName}>
      <input
        ref={ref}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        aria-required={required || undefined}
        className={cn(control, 'h-12', className)}
        {...rest}
      />
    </FieldShell>
  );
});

export const Textarea = forwardRef<HTMLTextAreaElement, Base & ComponentProps<'textarea'>>(function Textarea(
  { label, hint, error, required, wrapperClassName, className, rows = 4, ...rest },
  ref,
) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={wrapperClassName}>
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        aria-required={required || undefined}
        className={cn(control, 'resize-y py-3 leading-relaxed', className)}
        {...rest}
      />
    </FieldShell>
  );
});

export const Select = forwardRef<
  HTMLSelectElement,
  Base & ComponentProps<'select'> & { options: Array<{ value: string; label: string } | string>; placeholder?: string }
>(function Select({ label, hint, error, required, wrapperClassName, className, options, placeholder, ...rest }, ref) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={wrapperClassName}>
      <div className="relative">
        <select
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          aria-required={required || undefined}
          className={cn(control, 'h-12 appearance-none pr-11', className)}
          {...rest}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((o) => {
            const opt = typeof o === 'string' ? { value: o, label: o } : o;
            return (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            );
          })}
        </select>
        <CaretDown size={16} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted" />
      </div>
    </FieldShell>
  );
});

export const Checkbox = forwardRef<HTMLInputElement, { label: ReactNode } & ComponentProps<'input'>>(function Checkbox(
  { label, className, ...rest },
  ref,
) {
  const id = useId();
  return (
    <label htmlFor={id} className={cn('flex cursor-pointer items-start gap-3 text-sm text-ink/85', className)}>
      <input
        ref={ref}
        id={id}
        type="checkbox"
        className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-md border-line accent-navy-900"
        {...rest}
      />
      <span>{label}</span>
    </label>
  );
});
