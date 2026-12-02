'use client';

import { useActionState, useEffect } from 'react';
import { saveAddress } from '@/actions/account';
import { Field } from '@/components/forms/Field';
import { FormMessage } from '@/components/forms/FormMessage';
import { SubmitButton } from '@/components/forms/SubmitButton';
import type { Address } from '@/lib/types';

export function AddressForm({ address, onDone }: { address?: Address; onDone?: () => void }) {
  const [state, action] = useActionState(saveAddress, {});
  const v = (key: keyof Address) => state.values?.[key] ?? String(address?.[key] ?? '');

  useEffect(() => {
    if (state.ok) onDone?.();
  }, [state, onDone]);

  return (
    <form action={action} className="space-y-4">
      {!state.errors && !state.ok && <FormMessage state={state} />}
      {address && <input type="hidden" name="id" value={address.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Label (optional)" name="label" placeholder="Home, Office…" defaultValue={v('label')} errors={state.errors} />
        <Field label="Full name" name="name" required autoComplete="name" defaultValue={v('name')} errors={state.errors} />
        <Field label="Address line 1" name="line1" required autoComplete="address-line1" defaultValue={v('line1')} errors={state.errors} className="sm:col-span-2" />
        <Field label="Address line 2 (optional)" name="line2" autoComplete="address-line2" defaultValue={v('line2')} errors={state.errors} className="sm:col-span-2" />
        <Field label="City" name="city" required autoComplete="address-level2" defaultValue={v('city')} errors={state.errors} />
        <Field label="State" name="state" autoComplete="address-level1" defaultValue={v('state')} errors={state.errors} />
        <Field label="Postal code" name="postal_code" autoComplete="postal-code" defaultValue={v('postal_code')} errors={state.errors} />
        <Field label="Country" name="country" required autoComplete="country-name" defaultValue={v('country') || 'India'} errors={state.errors} />
        <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" defaultValue={v('phone')} errors={state.errors} />
      </div>
      <label className="flex items-center gap-2.5 text-sm text-zinc-700">
        <input type="checkbox" name="is_default" defaultChecked={address?.is_default} className="size-4 rounded border-zinc-300 accent-brand" />
        Use as my default address
      </label>
      <div className="flex items-center gap-3">
        <SubmitButton pendingText="Saving…">{address ? 'Save address' : 'Add address'}</SubmitButton>
        {onDone && (
          <button type="button" onClick={onDone} className="text-sm text-zinc-600 hover:text-zinc-900">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
