import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthCard } from '@/components/auth/AuthCard';
import { LoginForm } from '@/components/auth/LoginForm';
import { Notice } from '@/components/forms/FormMessage';
import { getSite } from '@/lib/content';

export const metadata: Metadata = { title: 'Sign in', robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; reset?: string; expired?: string }> }) {
  const [{ next, reset, expired }, site] = await Promise.all([searchParams, getSite()]);
  return (
    <AuthCard
      title="Sign in"
      subtitle={`Welcome back to ${site.name}.`}
      footer={
        site.features.customer_registration && (
          <>
            New here?{' '}
            <Link href="/register" className="font-medium text-brand hover:underline">
              Create an account
            </Link>
          </>
        )
      }
    >
      <div className="space-y-4">
        {reset && <Notice tone="success">Password changed. Sign in with your new password.</Notice>}
        {expired && <Notice tone="warning">Your session has ended. Please sign in again.</Notice>}
        <LoginForm next={next} />
      </div>
    </AuthCard>
  );
}
