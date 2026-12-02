import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PostList } from '@/components/blog/PostList';
import { getCategories } from '@/lib/content';

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ page?: string }> };

async function category(slug: string) {
  return (await getCategories()).find((c) => c.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await category((await params).slug);
  return c ? { title: c.name, description: c.description ?? undefined, alternates: { canonical: c.path } } : {};
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const c = await category(slug);
  if (!c) notFound();
  const { page } = await searchParams;
  return <PostList title={c.name} intro={c.description} filters={{ category: slug, page: Number(page) || 1 }} basePath={c.path} activeCategory={slug} />;
}
