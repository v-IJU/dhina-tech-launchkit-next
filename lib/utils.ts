import { publicApiUrl } from './public-config';

/** Join class names, skipping empty ones. */
export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ');

/**
 * Links typed by staff can be full URLs to the old website domain (https://api.client.com/about):
 * turn those into paths of this site. External links stay as they are.
 */
export function href(url: string | null | undefined): string {
  if (!url) return '#';
  if (url.startsWith(publicApiUrl)) return url.slice(publicApiUrl.length) || '/';
  return url;
}

export const isExternal = (url: string) => /^https?:\/\//i.test(url) || url.startsWith('mailto:') || url.startsWith('tel:');

export function formatDate(iso: string | null | undefined, locale = 'en'): string {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export const str = (value: unknown): string => (typeof value === 'string' ? value : value == null ? '' : String(value));
