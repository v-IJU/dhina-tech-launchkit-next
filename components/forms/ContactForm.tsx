'use client';

import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { postContent } from '@/lib/browser-api';
import type { FormState } from '@/lib/types';
import { Field, FieldError } from './Field';
import { FormMessage } from './FormMessage';

/** Saves to LaunchKit → Inbox and emails the team. */
export function ContactForm() {
  const pathname = usePathname();
  const [state, setState] = useState<FormState>({});
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    const result = await postContent('/contact', { ...Object.fromEntries(new FormData(form)), page: pathname });
    setSending(false);
    setState(result);
    if (result.ok) form.reset();
  }

  if (state.ok) {
    return (
      <div className="card p-8 text-center">
        <p className="text-lg font-medium text-zinc-900">{state.message ?? "Thanks! We'll get back to you soon."}</p>
        <button onClick={() => setState({})} className="mt-4 text-sm text-brand hover:underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6 sm:p-8" noValidate>
      <FormMessage state={state} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" required autoComplete="name" errors={state.errors} />
        <Field label="Email" name="email" type="email" required autoComplete="email" errors={state.errors} />
        <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" errors={state.errors} />
        <Field label="Subject (optional)" name="subject" errors={state.errors} />
      </div>
      <div>
        <label htmlFor="message" className="label">
          Message
        </label>
        <textarea id="message" name="message" rows={5} required minLength={10} className="input" />
        <FieldError errors={state.errors} name="message" />
      </div>
      {/* Honeypot: hidden from people, bots fill it and are ignored. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <Button type="submit" disabled={sending} className="w-full sm:w-auto">
        {sending ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  );
}
