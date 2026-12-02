'use client';

import { useActionState, useRef } from 'react';
import { changePassword } from '@/actions/account';
import { Field } from '@/components/forms/Field';
import { FormMessage } from '@/components/forms/FormMessage';
import { SubmitButton } from '@/components/forms/SubmitButton';

export function PasswordForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [state, action] = useActionState(async (prev: Parameters<typeof changePassword>[0], form: FormData) => {
    const result = await changePassword(prev, form);
    if (result.ok) ref.current?.reset();
    return result;
  }, {});

  return (
    <form ref={ref} action={action} className="card space-y-5 p-6 sm:p-8">
      <h2 className="font-semibold text-zinc-900">Change password</h2>
      {!state.errors && <FormMessage state={state} />}
      <Field label="Current password" name="current_password" type="password" autoComplete="current-password" required errors={state.errors} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="New password" name="password" type="password" autoComplete="new-password" required errors={state.errors} />
        <Field label="Confirm new password" name="password_confirmation" type="password" autoComplete="new-password" required />
      </div>
      <SubmitButton pendingText="Saving…">Change password</SubmitButton>
    </form>
  );
}
