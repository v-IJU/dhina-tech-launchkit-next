'use client';

import { useActionState } from 'react';
import { resendVerification } from '@/actions/account';
import { SubmitButton } from '@/components/forms/SubmitButton';

export function ResendVerification({ email }: { email: string }) {
  const [state, action] = useActionState(resendVerification, {});
  return (
    <div className="rounded-xl bg-amber-50 p-5 text-sm text-amber-900">
      <p className="font-medium">Please confirm your email address</p>
      <p className="mt-1">We sent a link to {email}. Some features (like saving addresses) need a confirmed email.</p>
      {state.message ? (
        <p className="mt-3 font-medium">{state.message}</p>
      ) : (
        <form action={action} className="mt-3">
          <SubmitButton variant="secondary" pendingText="Sending…">
            Send the link again
          </SubmitButton>
        </form>
      )}
    </div>
  );
}
