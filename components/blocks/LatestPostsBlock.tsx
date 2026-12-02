import Link from 'next/link';
import { PostCard } from '@/components/blog/PostCard';
import type { Block } from '@/lib/types';
import { str } from '@/lib/utils';

export function LatestPostsBlock({ block }: { block: Block }) {
  const posts = block.posts ?? [];
  if (!posts.length) return null;
  return (
    <section className="section bg-zinc-50">
      <div className="container-x">
        <div className="mb-10 flex items-end justify-between gap-4">
          <h2 className="h2">{str(block.data.heading) || 'Latest posts'}</h2>
          <Link href="/blog" className="text-sm font-medium text-brand hover:underline">
            All posts →
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
