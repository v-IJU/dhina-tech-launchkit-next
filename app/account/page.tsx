import Link from 'next/link';
import { ResendVerification } from '@/components/account/ResendVerification';
import { Notice } from '@/components/forms/FormMessage';
import { getMe } from '@/lib/shop';
import { formatDate } from '@/lib/utils';

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ welcome?: string; verified?: string }> }) {
  const [me, { welcome, verified }] = await Promise.all([getMe(), searchParams]);

  return (
    <>
      {welcome && <Notice tone="success">Welcome! Your account is ready.</Notice>}
      {verified && <Notice tone="success">Thanks, your email address is confirmed.</Notice>}
      {!me.email_verified && <ResendVerification email={me.email} />}

      <div className="grid gap-6 sm:grid-cols-2">
        <section className="card p-6">
          <h2 className="font-semibold text-zinc-900">My details</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-zinc-500">Name</dt><dd>{me.name}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-zinc-500">Email</dt><dd className="truncate">{me.email}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-zinc-500">Phone</dt><dd>{me.phone ?? '—'}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-zinc-500">Member since</dt><dd>{formatDate(me.created_at)}</dd></div>
          </dl>
          <Link href="/account/profile" className="mt-5 inline-block text-sm font-medium text-brand hover:underline">Edit details →</Link>
        </section>

        <section className="card p-6">
          <h2 className="font-semibold text-zinc-900">Default address</h2>
          <p className="mt-4 text-sm text-zinc-600">{me.default_address?.one_line ?? 'No address saved yet.'}</p>
          <Link href="/account/addresses" className="mt-5 inline-block text-sm font-medium text-brand hover:underline">Manage addresses →</Link>
        </section>

        <section className="card p-6 sm:col-span-2">
          <h2 className="font-semibold text-zinc-900">Security</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Two-factor sign-in is <strong>{me.two_factor ? 'on' : 'off'}</strong>.{' '}
            {me.marketing_opt_in ? 'You receive our newsletter emails.' : 'You do not receive marketing emails.'}
          </p>
          <Link href="/account/password" className="mt-5 inline-block text-sm font-medium text-brand hover:underline">Password & security →</Link>
        </section>
      </div>
    </>
  );
}
