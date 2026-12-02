import Link from 'next/link';
import type { ReactNode } from 'react';
import { href as toHref, isExternal } from '@/lib/utils';

/** Internal links use Next.js navigation; external ones open as normal links. */
export function SmartLink({ href, newTab, className, children }: { href: string; newTab?: boolean; className?: string; children: ReactNode }) {
  const url = toHref(href);
  if (isExternal(url) || newTab) {
    return (
      <a href={url} className={className} target={newTab || url.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={url} className={className}>
      {children}
    </Link>
  );
}
