import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

type Props = ComponentProps<'input'> & { label: string; name: string; errors?: Record<string, string[]>; hint?: string };

/** Label + input + the API's validation message for this field. */
export function Field({ label, name, errors, hint, className, ...props }: Props) {
  const error = errors?.[name]?.[0];
  return (
    <div className={className}>
      <label htmlFor={props.id ?? name} className="label">
        {label}
      </label>
      <input id={props.id ?? name} name={name} className={cn('input', error && 'border-red-400')} aria-invalid={!!error} suppressHydrationWarning {...props} />
      {error ? <p className="mt-1.5 text-sm text-red-600">{error}</p> : hint && <p className="mt-1.5 text-xs text-zinc-500">{hint}</p>}
    </div>
  );
}

export function FieldError({ errors, name }: { errors?: Record<string, string[]>; name: string }) {
  const error = errors?.[name]?.[0];
  return error ? <p className="mt-1.5 text-sm text-red-600">{error}</p> : null;
}
