import type { Metadata } from 'next';
import { AddressBook } from '@/components/account/AddressBook';
import { ResendVerification } from '@/components/account/ResendVerification';
import { getAddresses, getMe } from '@/lib/shop';

export const metadata: Metadata = { title: 'Addresses' };

export default async function AddressesPage() {
  const me = await getMe();
  // LaunchKit can require a confirmed email before addresses (Settings → Customers).
  if (me.needs_verification) return <ResendVerification email={me.email} />;
  return <AddressBook addresses={await getAddresses()} />;
}
