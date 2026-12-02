import Link from 'next/link';
import { cn } from '@/lib/utils';

/** Keeps the other query parameters (category, q) when changing page. */
export function Pagination({ current, last, basePath, params = {} }: { current: number; last: number; basePath: string; params?: Record<string, string | undefined> }) {
  if (last <= 1) return null;
  const url = (page: number) => {
    const qs = new URLSearchParams(Object.entries({ ...params, page: page > 1 ? String(page) : undefined }).filter(([, v]) => v) as [string, string][]);
    return `${basePath}${qs.size ? `?${qs}` : ''}`;
  };
  const pages = Array.from({ length: last }, (_, i) => i + 1).filter((p) => p === 1 || p === last || Math.abs(p - current) <= 1);

  return (
    <nav className="mt-14 flex items-center justify-center gap-1" aria-label="Pagination">
      {current > 1 && (
        <Link href={url(current - 1)} className="rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100">
          ← Prev
        </Link>
      )}
      {pages.map((p, i) => (
        <span key={p} className="flex items-center">
          {i > 0 && p - pages[i - 1] > 1 && <span className="px-2 text-zinc-400">…</span>}
          <Link href={url(p)} aria-current={p === current ? 'page' : undefined} className={cn('min-w-9 rounded-lg px-3 py-2 text-center text-sm', p === current ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:bg-zinc-100')}>
            {p}
          </Link>
        </span>
      ))}
      {current < last && (
        <Link href={url(current + 1)} className="rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100">
          Next →
        </Link>
      )}
    </nav>
  );
}
