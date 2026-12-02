import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Blocks } from '@/components/blocks';
import { getHomePage, getPage } from '@/lib/content';

/**
 * Every page built in LaunchKit → Pages (page builder): "/" is the home page, "/about" the page with
 * slug "about". Pages you build in code (app/pricing/page.tsx…) take priority over this catch-all.
 */
type Props = { params: Promise<{ slug?: string[] }> };

async function load(slug?: string[]) {
  return slug?.length ? getPage(slug.join('/')) : getHomePage();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await load(slug);
  if (!page) return {};
  return {
    title: page.is_home ? { absolute: page.seo.title ?? page.title } : page.seo.title ?? page.title,
    description: page.seo.description ?? undefined,
    alternates: { canonical: page.path },
    openGraph: { title: page.seo.title ?? page.title, description: page.seo.description ?? undefined, images: page.seo.image ? [page.seo.image] : [] },
  };
}

export default async function CmsPage({ params }: Props) {
  const { slug } = await params;
  const page = await load(slug);
  if (!page) notFound();

  if (!page.blocks.length) {
    return (
      <div className="container-x section">
        <h1 className="h2">{page.title}</h1>
      </div>
    );
  }

  return <Blocks blocks={page.blocks} />;
}
