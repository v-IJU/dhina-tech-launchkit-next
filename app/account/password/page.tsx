import type { Metadata } from 'next';
import { DeleteAccount } from '@/components/account/DeleteAccount';
import { PasswordForm } from '@/components/account/PasswordForm';
import { TwoFactor } from '@/components/account/TwoFactor';
import { getMe } from '@/lib/shop';

export const metadata: Metadata = { title: 'Password & security' };

export default async function PasswordPage() {
  const me = await getMe();
  return (
    <>
      <PasswordForm />
      <TwoFactor enabled={me.two_factor} />
      <DeleteAccount />
    </>
  );
}
