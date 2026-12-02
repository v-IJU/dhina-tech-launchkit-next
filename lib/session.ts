import 'server-only';
import { cookies } from 'next/headers';
import { TOKEN_COOKIE } from './config';

/** The customer's API token lives in an httpOnly cookie: JavaScript in the browser can never read it. */
export async function getToken(): Promise<string | null> {
  return (await cookies()).get(TOKEN_COOKIE)?.value ?? null;
}

export async function setToken(token: string, expiresAt?: string | null) {
  (await cookies()).set(TOKEN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    // No expiry from LaunchKit = keep for 30 days (the token itself is checked on every request).
    expires: expiresAt ? new Date(expiresAt) : new Date(Date.now() + 30 * 24 * 3600 * 1000),
  });
}

export async function clearToken() {
  (await cookies()).delete(TOKEN_COOKIE);
}

/** The visitor's IP as the hosting platform (Amplify, Vercel, nginx) passed it on. */
export async function visitorIp(): Promise<string | null> {
  const { headers } = await import('next/headers');
  const h = await headers();
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || null;
}
