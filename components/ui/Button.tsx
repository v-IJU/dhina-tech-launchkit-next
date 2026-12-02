import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { cn, href as toHref, isExternal } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

const styles: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:opacity-90',
  secondary: 'border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50',
  ghost: 'text-zinc-700 hover:bg-zinc-100',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60';

export function buttonClass(variant: Variant = 'primary', className?: string) {
  return cn(base, styles[variant], className);
}

export function Button({ variant = 'primary', className, ...props }: ComponentProps<'button'> & { variant?: Variant }) {
  return <button className={buttonClass(variant, className)} {...props} />;
}

/** A link styled as a button. Accepts CMS links (paths, full URLs, mailto:). */
export function ButtonLink({ href, variant = 'primary', className, children }: { href: string; variant?: Variant; className?: string; children: ReactNode }) {
  const url = toHref(href);
  return isExternal(url) ? (
    <a href={url} className={buttonClass(variant, className)} target={url.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link href={url} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}
