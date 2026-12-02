import Link from 'next/link';
import type { Post } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group flex flex-col">
      <Link href={post.path} className="block overflow-hidden rounded-2xl bg-zinc-100">
        {post.image ? (
          <img src={post.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="aspect-[16/10] w-full bg-gradient-to-br from-brand/15 to-zinc-100" />
        )}
      </Link>
      <div className="mt-5 flex items-center gap-2 text-xs text-zinc-500">
        {post.category && (
          <Link href={post.category.path} className="font-medium text-brand hover:underline">
            {post.category.name}
          </Link>
        )}
        {post.category && <span aria-hidden>·</span>}
        <time dateTime={post.published_at ?? undefined}>{formatDate(post.published_at, post.locale)}</time>
        <span aria-hidden>·</span>
        <span>{post.reading_minutes} min read</span>
      </div>
      <h3 className="mt-2 text-lg font-semibold text-zinc-900 group-hover:text-brand">
        <Link href={post.path}>{post.title}</Link>
      </h3>
      {post.excerpt && <p className="mt-2 line-clamp-3 text-sm text-zinc-600">{post.excerpt}</p>}
    </article>
  );
}
