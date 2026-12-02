'use client';

import { useActionState, useState } from 'react';
import { updateProfile } from '@/actions/account';
import { Field, FieldError } from '@/components/forms/Field';
import { FormMessage } from '@/components/forms/FormMessage';
import { SubmitButton } from '@/components/forms/SubmitButton';
import type { Customer } from '@/lib/types';

export function ProfileForm({ me }: { me: Customer }) {
  const [state, action] = useActionState(updateProfile, {});
  const [email, setEmail] = useState(me.email);
  const emailChanged = email.trim().toLowerCase() !== me.email.toLowerCase();

  return (
    <form action={action} className="card space-y-5 p-6 sm:p-8">
      {!state.errors && <FormMessage state={state} />}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" defaultValue={me.name} required autoComplete="name" errors={state.errors} />
        <Field label="Email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" errors={state.errors} />
        {emailChanged && (
          <Field label="Current password (to change your email)" name="current_password" type="password" autoComplete="current-password" required errors={state.errors} className="sm:col-span-2" />
        )}
        <Field label="Phone" name="phone" type="tel" defaultValue={me.phone ?? ''} autoComplete="tel" errors={state.errors} />
        <Field label="Date of birth" name="date_of_birth" type="date" defaultValue={me.date_of_birth ?? ''} errors={state.errors} />
        <div>
          <label htmlFor="gender" className="label">Gender</label>
          <select id="gender" name="gender" defaultValue={me.gender ?? ''} className="input">
            <option value="">Prefer not to say</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
          <FieldError errors={state.errors} name="gender" />
        </div>
      </div>
      <label className="flex items-center gap-2.5 text-sm text-zinc-700">
        <input type="checkbox" name="marketing_opt_in" defaultChecked={me.marketing_opt_in} className="size-4 rounded border-zinc-300 accent-brand" />
        Send me news and offers by email
      </label>
      <SubmitButton pendingText="Saving…">Save changes</SubmitButton>
    </form>
  );
}
