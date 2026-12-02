import type { FormState } from '@/lib/types';
import { cn } from '@/lib/utils';

/** Success / error banner for a form. Field errors are shown next to each field instead. */
export function FormMessage({ state }: { state: FormState }) {
  if (!state.message) return null;
  return (
    <div role="status" className={cn('rounded-lg px-4 py-3 text-sm', state.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700')}>
      {state.message}
    </div>
  );
}

export function Notice({ children, tone = 'info' }: { children: React.ReactNode; tone?: 'info' | 'success' | 'warning' }) {
  const tones = { info: 'bg-zinc-100 text-zinc-700', success: 'bg-emerald-50 text-emerald-800', warning: 'bg-amber-50 text-amber-900' };
  return <div className={cn('rounded-lg px-4 py-3 text-sm', tones[tone])}>{children}</div>;
}
