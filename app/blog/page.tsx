import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PostList } from '@/components/blog/PostList';
import { getSite } from '@/lib/content';

export const metadata: Metadata = { title: 'Blog', alternates: { canonical: '/blog' } };

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ page?: string; q?: string; tag?: string }> }) {
  if (!(await getSite()).features.blog) notFound();
  const { page, q, tag } = await searchParams;
  return <PostList title={tag ? `Tagged “${tag}”` : 'Blog'} intro="News, guides and updates." filters={{ page: Number(page) || 1, q, tag }} basePath="/blog" />;
}
