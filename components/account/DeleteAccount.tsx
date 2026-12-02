'use client';

import { useActionState, useState } from 'react';
import { deleteAccount } from '@/actions/account';
import { Field } from '@/components/forms/Field';
import { SubmitButton } from '@/components/forms/SubmitButton';

export function DeleteAccount() {
  const [open, setOpen] = useState(false);
  const [state, action] = useActionState(deleteAccount, {});

  return (
    <section className="card border-red-200 p-6 sm:p-8">
      <h2 className="font-semibold text-zinc-900">Delete account</h2>
      <p className="mt-2 text-sm text-zinc-600">Removes your account, saved addresses and sign-ins. This cannot be undone.</p>
      {open ? (
        <form action={action} className="mt-5 max-w-sm space-y-4">
          <Field label="Your password" name="password" type="password" autoComplete="current-password" required errors={state.errors ?? (state.message ? { password: [state.message] } : undefined)} />
          <div className="flex gap-3">
            <SubmitButton variant="danger" pendingText="Deleting…">Delete my account</SubmitButton>
            <button type="button" onClick={() => setOpen(false)} className="text-sm text-zinc-600 hover:text-zinc-900">Cancel</button>
          </div>
        </form>
      ) : (
        <button onClick={() => setOpen(true)} className="mt-5 text-sm font-medium text-red-600 hover:underline">I want to delete my account</button>
      )}
    </section>
  );
}
