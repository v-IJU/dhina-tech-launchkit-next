import { getCategories, getPosts, type PostFilters } from '@/lib/content';
import { BlogSidebar } from './BlogSidebar';
import { Pagination } from './Pagination';
import { PostCard } from './PostCard';

/** Blog index and category pages share this. */
export async function PostList({ title, intro, filters, basePath, activeCategory }: { title: string; intro?: string | null; filters: PostFilters; basePath: string; activeCategory?: string }) {
  const [posts, categories] = await Promise.all([getPosts(filters), getCategories()]);

  return (
    <div className="container-x section">
      <header className="mb-12 max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 text-lg text-zinc-600">{intro}</p>}
      </header>
      <div className="grid gap-12 lg:grid-cols-4">
        <div className="lg:col-span-3">
          {posts.data.length ? (
            <div className="grid gap-10 sm:grid-cols-2">
              {posts.data.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl bg-zinc-50 p-10 text-center text-zinc-600">{filters.q ? `No posts match “${filters.q}”.` : 'No posts yet.'}</p>
          )}
          <Pagination current={posts.meta.current_page} last={posts.meta.last_page} basePath={basePath} params={{ q: filters.q }} />
        </div>
        <BlogSidebar categories={categories} active={activeCategory} q={filters.q} />
      </div>
    </div>
  );
}
