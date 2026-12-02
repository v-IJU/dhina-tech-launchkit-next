import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PostCard } from '@/components/blog/PostCard';
import { config } from '@/lib/config';
import { getPost, getSite } from '@/lib/content';
import { formatDate } from '@/lib/utils';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.seo?.title ?? post.title,
    description: post.seo?.description ?? post.excerpt,
    alternates: { canonical: post.path },
    openGraph: { type: 'article', publishedTime: post.published_at ?? undefined, images: post.image ? [post.image] : [] },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const [post, site] = await Promise.all([getPost(slug), getSite()]);
  if (!post) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    image: post.image ?? undefined,
    datePublished: post.published_at ?? undefined,
    author: post.author ? { '@type': 'Person', name: post.author } : undefined,
    publisher: { '@type': 'Organization', name: site.name },
    mainEntityOfPage: `${config.siteUrl}${post.path}`,
  };

  return (
    <article className="section">
      <header className="container-x max-w-3xl">
        <Link href="/blog" className="text-sm text-zinc-500 hover:text-zinc-900">
          ← Blog
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-zinc-500">
          {post.category && (
            <Link href={post.category.path} className="font-medium text-brand hover:underline">
              {post.category.name}
            </Link>
          )}
          <span aria-hidden>·</span>
          <time dateTime={post.published_at ?? undefined}>{formatDate(post.published_at, post.locale)}</time>
          <span aria-hidden>·</span>
          <span>{post.reading_minutes} min read</span>
        </div>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance text-zinc-900 sm:text-5xl">{post.title}</h1>
        {post.author && <p className="mt-4 text-zinc-600">By {post.author}</p>}
      </header>

      {post.image && (
        <div className="container-x mt-10 max-w-5xl">
          <img src={post.image} alt="" className="aspect-[2/1] w-full rounded-2xl object-cover" fetchPriority="high" />
        </div>
      )}

      {/* Article HTML from LaunchKit, sanitised there. */}
      <div className="container-x mt-12 max-w-3xl">
        <div className="cms prose-lg" dangerouslySetInnerHTML={{ __html: post.content ?? '' }} />
        {post.tags.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`} className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-700 hover:bg-zinc-200">
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </div>

      {!!post.related?.length && (
        <aside className="container-x mt-20 border-t border-zinc-200 pt-14">
          <h2 className="mb-8 text-2xl font-semibold text-zinc-900">Related posts</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {post.related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </aside>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </article>
  );
}
