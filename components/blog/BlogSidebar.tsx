import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import type { Category } from '@/lib/types';
import { cn } from '@/lib/utils';

export function BlogSidebar({ categories, active, q }: { categories: Category[]; active?: string; q?: string }) {
  return (
    <aside className="space-y-8">
      <form action="/blog" role="search">
        <label htmlFor="q" className="sr-only">
          Search posts
        </label>
        <div className="relative">
          <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400" />
          <input id="q" name="q" defaultValue={q} placeholder="Search posts" className="input pl-9" />
        </div>
      </form>
      {categories.length > 0 && (
        <div>
          <h2 className="mb-3 text-sm font-semibold text-zinc-900">Categories</h2>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href="/blog" className={cn('flex justify-between rounded-lg px-3 py-2 hover:bg-zinc-50', !active && 'bg-zinc-100 font-medium')}>
                All posts
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={c.path} className={cn('flex justify-between rounded-lg px-3 py-2 hover:bg-zinc-50', active === c.slug && 'bg-zinc-100 font-medium')}>
                  {c.name}
                  <span className="text-zinc-400">{c.posts}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
