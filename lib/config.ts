import 'server-only';

/** Server-side settings, from .env (see .env.example). */
export const config = {
  apiUrl: (process.env.LAUNCHKIT_URL ?? 'http://localhost:8080').replace(/\/$/, ''),
  key: process.env.LAUNCHKIT_KEY ?? '',
  siteUrl: (process.env.SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
};

/** Seconds a cached response is used before Next.js checks again (the webhook refreshes sooner). */
export const CACHE_SECONDS = 3600;

/** httpOnly cookie that holds the customer's API token. */
export const TOKEN_COOKIE = 'lk_token';
export const LANG_COOKIE = 'lang';
