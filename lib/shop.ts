import 'server-only';
import { redirect, unstable_rethrow } from 'next/navigation';
import { config } from './config';
import { getToken } from './session';
import type { Address, Customer, FormState } from './types';

/**
 * Customer API (LaunchKit /api/v1/shop). Called only from the server (server actions / server
 * components) with the token from the httpOnly cookie. Never cached.
 */
export class ApiError extends Error {
  constructor(
    public status: number,
    public body: { message?: string; errors?: Record<string, string[]>; two_factor?: boolean },
  ) {
    super(body.message ?? `API error ${status}`);
  }
}

type Options = { method?: string; body?: unknown; token?: string | null; ip?: string | null };

export async function shop<T>(path: string, { method = 'GET', body, token, ip }: Options = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  // Sign-in attempts are limited per IP in LaunchKit: pass the visitor's IP, not this server's.
  if (ip) headers['X-Forwarded-For'] = ip;

  const res = await fetch(`${config.apiUrl}/api/v1/shop${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store',
  });

  const json = res.status === 204 ? {} : await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, json);

  return json as T;
}

/**
 * Same as shop(), with the signed-in customer's token. A missing or expired token sends the visitor
 * to /auth/expired, which clears the cookie and opens the sign-in page.
 */
export async function authed<T>(path: string, options: Omit<Options, 'token'> = {}): Promise<T> {
  const token = await getToken();
  if (!token) redirect('/login');
  try {
    return await shop<T>(path, { ...options, token });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) redirect('/auth/expired');
    throw error;
  }
}

export const getMe = async () => (await authed<{ data: Customer }>('/me')).data;
export const getAddresses = async () => (await authed<{ data: Address[] }>('/addresses')).data;

/** The signed-in customer, or null (for the header). Never redirects. */
export async function currentCustomer(): Promise<Customer | null> {
  const token = await getToken();
  if (!token) return null;
  try {
    return (await shop<{ data: Customer }>('/me', { token })).data;
  } catch {
    return null;
  }
}

/** Turn an API error into what a form shows. */
export function toFormState(error: unknown, values?: Record<string, string>): FormState {
  unstable_rethrow(error); // let redirect() (e.g. expired sign-in) through
  if (error instanceof ApiError) {
    if (error.status === 429) return { message: 'Too many attempts. Please wait a minute and try again.', values };
    return { message: error.body.message, errors: error.body.errors, twoFactor: error.body.two_factor, values };
  }
  console.error(error);
  return { message: 'Something went wrong. Please try again.', values };
}
