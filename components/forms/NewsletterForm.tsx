'use client';

import { useState } from 'react';
import { postContent } from '@/lib/browser-api';
import type { FormState } from '@/lib/types';

export function NewsletterForm() {
  const [state, setState] = useState<FormState>({});
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setState(await postContent('/newsletter', Object.fromEntries(new FormData(e.currentTarget))));
    setSending(false);
  }

  if (state.ok) return <p className="text-sm text-emerald-700">{state.message ?? 'Thanks for subscribing!'}</p>;

  return (
    <form onSubmit={onSubmit} className="space-y-2">
      <div className="flex gap-2">
        <input name="email" type="email" required placeholder="you@example.com" aria-label="Email" className="input" suppressHydrationWarning />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button disabled={sending} className="shrink-0 rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-60">
          {sending ? '…' : 'Join'}
        </button>
      </div>
      {state.message && <p className="text-sm text-red-600">{state.errors?.email?.[0] ?? state.message}</p>}
    </form>
  );
}
