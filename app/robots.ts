import type { MetadataRoute } from 'next';
import { config } from '@/lib/config';
import { getSite } from '@/lib/content';

/** "Allow search engines" in LaunchKit → Settings → SEO decides. Never index preview / staging deploys. */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getSite();
  const allow = site.seo.allow_indexing && process.env.NODE_ENV === 'production' && process.env.NO_INDEX !== 'true';
  return allow
    ? { rules: [{ userAgent: '*', allow: '/', disallow: ['/account', '/api/'] }], sitemap: `${config.siteUrl}/sitemap.xml` }
    : { rules: [{ userAgent: '*', disallow: '/' }] };
}
