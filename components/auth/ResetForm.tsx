'use client';

import { useActionState } from 'react';
import { resetPassword } from '@/actions/auth';
import { Field } from '@/components/forms/Field';
import { FormMessage } from '@/components/forms/FormMessage';
import { SubmitButton } from '@/components/forms/SubmitButton';

export function ResetForm({ token, email }: { token: string; email: string }) {
  const [state, action] = useActionState(resetPassword, {});
  return (
    <form action={action} className="space-y-4">
      <FormMessage state={state.errors?.email ? { message: state.errors.email[0] } : state} />
      <input type="hidden" name="token" value={token} />
      <Field label="Email" name="email" type="email" defaultValue={email} readOnly />
      <Field label="New password" name="password" type="password" autoComplete="new-password" required autoFocus errors={state.errors} />
      <Field label="Confirm new password" name="password_confirmation" type="password" autoComplete="new-password" required />
      <SubmitButton className="w-full" pendingText="Saving…">
        Set new password
      </SubmitButton>
    </form>
  );
}
