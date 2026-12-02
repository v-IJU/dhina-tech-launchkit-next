'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import type { MenuItem } from '@/lib/types';

export function MobileMenu({ items, accountHref, accountLabel }: { items: MenuItem[]; accountHref: string | null; accountLabel: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const link = (item: MenuItem, nested = false) => {
    const cls = `block rounded-lg px-3 py-2.5 ${nested ? 'pl-6 text-sm text-zinc-600' : 'text-zinc-800'} hover:bg-zinc-50`;
    return item.external || item.new_tab ? (
      <a key={item.label} href={item.url} className={cls} target="_blank" rel="noopener noreferrer">
        {item.label}
      </a>
    ) : (
      <Link key={item.label} href={item.url} className={cls}>
        {item.label}
      </Link>
    );
  };

  return (
    <div className="md:hidden">
      <button onClick={() => setOpen(!open)} className="rounded-lg p-2 text-zinc-700 hover:bg-zinc-100" aria-expanded={open} aria-label="Menu">
        <Icon name={open ? 'close' : 'menu'} />
      </button>
      {open && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-zinc-200 bg-white p-4">
          <nav className="space-y-1" aria-label="Mobile">
            {items.map((item) => (
              <div key={item.label}>
                {link(item)}
                {item.children.map((child) => link(child, true))}
              </div>
            ))}
            {accountHref && (
              <Link href={accountHref} className="mt-4 block rounded-lg border border-zinc-200 px-3 py-2.5 text-center font-medium">
                {accountLabel}
              </Link>
            )}
          </nav>
        </div>
      )}
    </div>
  );
}
