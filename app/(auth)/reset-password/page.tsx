import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthCard } from '@/components/auth/AuthCard';
import { ResetForm } from '@/components/auth/ResetForm';

export const metadata: Metadata = { title: 'Choose a new password', robots: { index: false } };

/** LaunchKit's reset email links here: /reset-password?token=…&email=… (FRONTEND_URL in LaunchKit). */
export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string; email?: string }> }) {
  const { token, email } = await searchParams;
  if (!token || !email) {
    return (
      <AuthCard title="Link not valid" subtitle="This reset link is incomplete. Request a new one.">
        <Link href="/forgot-password" className="font-medium text-brand hover:underline">
          Request a new link
        </Link>
      </AuthCard>
    );
  }
  return (
    <AuthCard title="Choose a new password">
      <ResetForm token={token} email={email} />
    </AuthCard>
  );
}
