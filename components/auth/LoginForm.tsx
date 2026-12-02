'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { login } from '@/actions/auth';
import { Field } from '@/components/forms/Field';
import { FormMessage } from '@/components/forms/FormMessage';
import { SubmitButton } from '@/components/forms/SubmitButton';

export function LoginForm({ next }: { next?: string }) {
  const [state, action] = useActionState(login, {});
  // Two-factor on: LaunchKit answers the first try with two_factor=true → ask for the code as well.
  const twoFactor = state.twoFactor;

  return (
    <form action={action} className="space-y-4">
      {!state.errors && <FormMessage state={state} />}
      <input type="hidden" name="next" value={next ?? '/account'} />
      {twoFactor ? (
        <>
          <input type="hidden" name="email" value={state.values?.email ?? ''} />
          <p className="text-sm text-zinc-600">
            Two-factor sign-in is on for <strong>{state.values?.email}</strong>. Enter your password again and the 6-digit code from your authenticator app (or a recovery code).
          </p>
        </>
      ) : (
        <Field label="Email" name="email" type="email" autoComplete="email" required defaultValue={state.values?.email} errors={state.errors} />
      )}
      <div>
        <Field label="Password" name="password" type="password" autoComplete="current-password" required errors={state.errors} />
        {!twoFactor && (
          <Link href="/forgot-password" className="mt-2 inline-block text-sm text-brand hover:underline">
            Forgot password?
          </Link>
        )}
      </div>
      {twoFactor && <Field label="Authentication code" name="code" inputMode="numeric" autoComplete="one-time-code" required errors={state.errors} />}
      <SubmitButton className="w-full" pendingText="Signing in…">
        Sign in
      </SubmitButton>
    </form>
  );
}
