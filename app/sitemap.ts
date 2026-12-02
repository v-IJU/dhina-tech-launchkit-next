import type { MetadataRoute } from 'next';
import { config } from '@/lib/config';
import { getSitemap } from '@/lib/content';

// Rendered on request (the data is still cached by tag), so building never needs LaunchKit online.
export const dynamic = 'force-dynamic';

/** /sitemap.xml: every published page, post and category from LaunchKit. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const items = await getSitemap();
  return items.map((item) => ({ url: `${config.siteUrl}${item.path}`, lastModified: item.updated_at ?? undefined, priority: item.priority }));
}
