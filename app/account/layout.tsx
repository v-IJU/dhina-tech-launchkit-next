import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { logout } from '@/actions/auth';
import { AccountNav } from '@/components/account/AccountNav';
import { getSite } from '@/lib/content';
import { getMe } from '@/lib/shop';

export const metadata: Metadata = { title: { default: 'My account', template: '%s · My account' }, robots: { index: false } };

/** Signed-in area. proxy.ts sends visitors without a token to /login first. */
export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  if (!(await getSite()).features.customer_accounts) notFound();
  const me = await getMe();

  return (
    <div className="container-x section">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-zinc-500">Signed in as {me.email}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900">Hi, {me.name.split(' ')[0]}</h1>
        </div>
        <form action={logout}>
          <button className="text-sm text-zinc-600 hover:text-zinc-900">Sign out</button>
        </form>
      </div>
      <div className="grid gap-10 lg:grid-cols-4">
        <aside>
          <AccountNav />
        </aside>
        <div className="space-y-8 lg:col-span-3">{children}</div>
      </div>
    </div>
  );
}
