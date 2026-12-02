'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const links = [
  { href: '/account', label: 'Overview' },
  { href: '/account/profile', label: 'My details' },
  { href: '/account/addresses', label: 'Addresses' },
  { href: '/account/password', label: 'Password & security' },
];

export function AccountNav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto lg:flex-col" aria-label="Account">
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={cn('rounded-lg px-3 py-2 text-sm whitespace-nowrap', pathname === l.href ? 'bg-zinc-100 font-medium text-zinc-900' : 'text-zinc-600 hover:bg-zinc-50')}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
