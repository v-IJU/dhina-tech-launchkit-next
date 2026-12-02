'use client';

import { useState } from 'react';
import { deleteAddress, makeDefaultAddress } from '@/actions/account';
import { Button } from '@/components/ui/Button';
import type { Address } from '@/lib/types';
import { AddressForm } from './AddressForm';

export function AddressBook({ addresses }: { addresses: Address[] }) {
  const [editing, setEditing] = useState<number | 'new' | null>(addresses.length ? null : 'new');
  const done = () => setEditing(null);

  return (
    <div className="space-y-4">
      {addresses.map((a) =>
        editing === a.id ? (
          <div key={a.id} className="card p-6">
            <AddressForm address={a} onDone={done} />
          </div>
        ) : (
          <div key={a.id} className="card flex flex-wrap items-start justify-between gap-4 p-6">
            <div className="text-sm">
              <p className="font-medium text-zinc-900">
                {a.label || a.name}
                {a.is_default && <span className="ml-2 rounded-full bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand">Default</span>}
              </p>
              <p className="mt-1 text-zinc-600">{a.name}{a.phone ? ` · ${a.phone}` : ''}</p>
              <p className="mt-1 text-zinc-600">{a.one_line}</p>
            </div>
            <div className="flex items-center gap-3 text-sm">
              {!a.is_default && (
                <form action={makeDefaultAddress}>
                  <input type="hidden" name="id" value={a.id} />
                  <button className="text-zinc-600 hover:text-zinc-900">Make default</button>
                </form>
              )}
              <button onClick={() => setEditing(a.id)} className="text-zinc-600 hover:text-zinc-900">Edit</button>
              <form action={deleteAddress} onSubmit={(e) => !confirm('Delete this address?') && e.preventDefault()}>
                <input type="hidden" name="id" value={a.id} />
                <button className="text-red-600 hover:underline">Delete</button>
              </form>
            </div>
          </div>
        ),
      )}
      {editing === 'new' ? (
        <div className="card p-6">
          <h2 className="mb-5 font-semibold text-zinc-900">New address</h2>
          <AddressForm onDone={addresses.length ? done : undefined} />
        </div>
      ) : (
        <Button variant="secondary" onClick={() => setEditing('new')}>+ Add an address</Button>
      )}
    </div>
  );
}
