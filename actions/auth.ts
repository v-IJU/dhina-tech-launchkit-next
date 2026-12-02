'use server';

import { redirect } from 'next/navigation';
import { shop, toFormState } from '@/lib/shop';
import { clearToken, getToken, setToken, visitorIp } from '@/lib/session';
import type { Customer, FormState } from '@/lib/types';

type TokenResponse = { token: string; expires_at: string | null; customer: Customer };

const field = (form: FormData, name: string) => String(form.get(name) ?? '').trim();
const device = 'Website';

/** Only redirect to paths on this site after sign-in (never to another domain). */
const safeNext = (value: string) => (value.startsWith('/') && !value.startsWith('//') ? value : '/account');

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const values = { email: field(form, 'email') };
  try {
    const res = await shop<TokenResponse>('/auth/token', {
      method: 'POST',
      ip: await visitorIp(),
      body: { email: values.email, password: String(form.get('password') ?? ''), code: field(form, 'code') || undefined, device_name: device },
    });
    await setToken(res.token, res.expires_at);
  } catch (error) {
    return toFormState(error, values);
  }
  redirect(safeNext(field(form, 'next')));
}

export async function register(_: FormState, form: FormData): Promise<FormState> {
  const values = { name: field(form, 'name'), email: field(form, 'email'), phone: field(form, 'phone') };
  try {
    const res = await shop<TokenResponse>('/auth/register', {
      method: 'POST',
      ip: await visitorIp(),
      body: {
        ...values,
        phone: values.phone || null,
        password: String(form.get('password') ?? ''),
        password_confirmation: String(form.get('password_confirmation') ?? ''),
        marketing_opt_in: form.get('marketing_opt_in') === 'on',
        device_name: device,
      },
    });
    await setToken(res.token, res.expires_at);
  } catch (error) {
    return toFormState(error, values);
  }
  redirect('/account?welcome=1');
}

export async function forgotPassword(_: FormState, form: FormData): Promise<FormState> {
  const values = { email: field(form, 'email') };
  try {
    const res = await shop<{ message: string }>('/auth/forgot-password', { method: 'POST', ip: await visitorIp(), body: values });
    return { ok: true, message: res.message };
  } catch (error) {
    return toFormState(error, values);
  }
}

export async function resetPassword(_: FormState, form: FormData): Promise<FormState> {
  try {
    await shop('/auth/reset-password', {
      method: 'POST',
      ip: await visitorIp(),
      body: {
        token: field(form, 'token'),
        email: field(form, 'email'),
        password: String(form.get('password') ?? ''),
        password_confirmation: String(form.get('password_confirmation') ?? ''),
      },
    });
  } catch (error) {
    return toFormState(error);
  }
  redirect('/login?reset=1');
}

export async function logout() {
  const token = await getToken();
  if (token) {
    await shop('/auth/token', { method: 'DELETE', token }).catch(() => undefined); // already expired: fine
  }
  await clearToken();
  redirect('/');
}
