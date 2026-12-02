import 'server-only';
import { cookies } from 'next/headers';
import { CACHE_SECONDS, LANG_COOKIE, config } from './config';
import type { Category, Faq, Menus, Page, Paginated, Post, Service, Site, SitemapItem, Slide, Testimonial } from './types';

/**
 * Content API (LaunchKit /api/v1/content): cached by Next.js with tags. When staff save something,
 * LaunchKit calls /api/revalidate with the changed tags and only those responses are fetched again.
 */
async function content<T>(path: string, tags: string[], opts: { lang?: boolean } = { lang: true }): Promise<T | null> {
  const url = new URL(`${config.apiUrl}/api/v1/content${path}`);
  if (opts.lang !== false) {
    const lang = (await cookies()).get(LANG_COOKIE)?.value;
    if (lang) url.searchParams.set('lang', lang);
  }

  let res: Response;
  try {
    res = await fetch(url, {
      headers: { Accept: 'application/json', 'X-Frontend-Key': config.key },
      cache: 'force-cache',
      next: { tags: ['content', ...tags], revalidate: CACHE_SECONDS },
    });
  } catch (error) {
    console.error(`[launchkit] ${url} unreachable`, error);
    throw new Error('The content server is not reachable. Check LAUNCHKIT_URL.');
  }

  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`LaunchKit answered ${res.status} for ${path}`);

  return (await res.json()) as T;
}

const data = async <T>(path: string, tags: string[]) => (await content<{ data: T }>(path, tags))?.data ?? null;

export const getSite = async () => (await data<Site>('/site', ['site']))!;
export const getMenus = async () => (await data<Menus>('/menus', ['menus'])) ?? { header: [], footer: [] };
export const getSitemap = async () => (await content<{ data: SitemapItem[] }>('/sitemap', [], { lang: false }))?.data ?? [];

export const getHomePage = () => data<Page>('/pages/home', ['home']);
export const getPage = (slug: string) => data<Page>(`/pages/${slug}`, [`page:${slug}`]);
export const getPages = async () => (await data<Pick<Page, 'title' | 'slug' | 'path' | 'is_home'>[]>('/pages', ['pages'])) ?? [];

export type PostFilters = { page?: number; category?: string; tag?: string; q?: string; featured?: boolean; per_page?: number };

export async function getPosts(filters: PostFilters = {}): Promise<Paginated<Post>> {
  const query = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== '' && value !== false) query.set(key, String(value === true ? 1 : value));
  });
  const qs = query.toString();

  return (await content<Paginated<Post>>(`/blog/posts${qs ? `?${qs}` : ''}`, ['blog'])) ?? { data: [], meta: { current_page: 1, last_page: 1, per_page: 12, total: 0 } };
}

export const getPost = (slug: string) => data<Post>(`/blog/posts/${encodeURIComponent(slug)}`, [`post:${slug}`]);
export const getCategories = async () => (await data<Category[]>('/blog/categories', ['blog'])) ?? [];

export const getSliders = async () => (await data<Slide[]>('/sliders', ['sliders'])) ?? [];
export const getServices = async () => (await data<Service[]>('/services', ['services'])) ?? [];
export const getTestimonials = async () => (await data<Testimonial[]>('/testimonials', ['testimonials'])) ?? [];
export const getFaqs = async (group?: string) => (await data<Faq[]>(`/faqs${group ? `?group=${encodeURIComponent(group)}` : ''}`, ['faqs'])) ?? [];
