import { notFound } from 'next/navigation';
import { getSite } from '@/lib/content';

/** Sign-in pages. Hidden when customer accounts are off in LaunchKit (Settings → Customers). */
export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  if (!(await getSite()).features.customer_accounts) notFound();
  return (
    <div className="container-x flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
