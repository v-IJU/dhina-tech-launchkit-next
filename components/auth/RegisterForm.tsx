'use client';

import { useActionState } from 'react';
import { register } from '@/actions/auth';
import { Field } from '@/components/forms/Field';
import { FormMessage } from '@/components/forms/FormMessage';
import { SubmitButton } from '@/components/forms/SubmitButton';

export function RegisterForm() {
  const [state, action] = useActionState(register, {});
  return (
    <form action={action} className="space-y-4">
      {!state.errors && <FormMessage state={state} />}
      <Field label="Name" name="name" autoComplete="name" required defaultValue={state.values?.name} errors={state.errors} />
      <Field label="Email" name="email" type="email" autoComplete="email" required defaultValue={state.values?.email} errors={state.errors} />
      <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" defaultValue={state.values?.phone} errors={state.errors} />
      <Field label="Password" name="password" type="password" autoComplete="new-password" required errors={state.errors} hint="At least 8 characters." />
      <Field label="Confirm password" name="password_confirmation" type="password" autoComplete="new-password" required />
      <label className="flex items-start gap-2.5 text-sm text-zinc-600">
        <input type="checkbox" name="marketing_opt_in" className="mt-0.5 size-4 rounded border-zinc-300 accent-brand" />
        Send me news and offers by email
      </label>
      <SubmitButton className="w-full" pendingText="Creating account…">
        Create account
      </SubmitButton>
    </form>
  );
}
