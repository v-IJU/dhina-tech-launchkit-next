'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { authed, toFormState } from '@/lib/shop';
import { clearToken } from '@/lib/session';
import type { FormState } from '@/lib/types';

const field = (form: FormData, name: string) => String(form.get(name) ?? '').trim();
const nullable = (value: string) => (value === '' ? null : value);

export async function updateProfile(_: FormState, form: FormData): Promise<FormState> {
  const body = {
    name: field(form, 'name'),
    email: field(form, 'email'),
    phone: nullable(field(form, 'phone')),
    date_of_birth: nullable(field(form, 'date_of_birth')),
    gender: nullable(field(form, 'gender')),
    marketing_opt_in: form.get('marketing_opt_in') === 'on',
    current_password: nullable(String(form.get('current_password') ?? '')),
  };
  try {
    await authed('/me', { method: 'PUT', body });
  } catch (error) {
    return toFormState(error);
  }
  revalidatePath('/account', 'layout');
  return { ok: true, message: 'Your details are saved.' };
}

export async function changePassword(_: FormState, form: FormData): Promise<FormState> {
  try {
    const res = await authed<{ message: string }>('/me/password', {
      method: 'PUT',
      body: {
        current_password: String(form.get('current_password') ?? ''),
        password: String(form.get('password') ?? ''),
        password_confirmation: String(form.get('password_confirmation') ?? ''),
      },
    });
    return { ok: true, message: res.message };
  } catch (error) {
    return toFormState(error);
  }
}

export async function resendVerification(): Promise<FormState> {
  try {
    const res = await authed<{ message: string }>('/email/verification-notification', { method: 'POST' });
    return { ok: true, message: res.message };
  } catch (error) {
    return toFormState(error);
  }
}

export async function saveAddress(_: FormState, form: FormData): Promise<FormState> {
  const id = field(form, 'id');
  const body = {
    label: nullable(field(form, 'label')),
    name: field(form, 'name'),
    phone: nullable(field(form, 'phone')),
    line1: field(form, 'line1'),
    line2: nullable(field(form, 'line2')),
    city: field(form, 'city'),
    state: nullable(field(form, 'state')),
    postal_code: nullable(field(form, 'postal_code')),
    country: field(form, 'country'),
    is_default: form.get('is_default') === 'on',
  };
  try {
    await authed(id ? `/addresses/${id}` : '/addresses', { method: id ? 'PUT' : 'POST', body });
  } catch (error) {
    return toFormState(error, Object.fromEntries(Object.entries(body).map(([k, v]) => [k, String(v ?? '')])));
  }
  revalidatePath('/account/addresses');
  return { ok: true, message: id ? 'Address updated.' : 'Address added.' };
}

export async function deleteAddress(form: FormData) {
  await authed(`/addresses/${field(form, 'id')}`, { method: 'DELETE' });
  revalidatePath('/account/addresses');
}

export async function makeDefaultAddress(form: FormData) {
  await authed(`/addresses/${field(form, 'id')}/default`, { method: 'POST' });
  revalidatePath('/account/addresses');
}

export async function deleteAccount(_: FormState, form: FormData): Promise<FormState> {
  try {
    await authed('/me', { method: 'DELETE', body: { password: String(form.get('password') ?? '') } });
  } catch (error) {
    return toFormState(error);
  }
  await clearToken();
  redirect('/?account_deleted=1');
}

/* Two-factor sign-in (authenticator app). Steps: start (password) → scan QR → confirm (code) → recovery codes. */
export type TwoFactorState = FormState & { step?: 'scan' | 'codes'; qrSvg?: string; secret?: string; recoveryCodes?: string[] };

export async function twoFactorStart(_: TwoFactorState, form: FormData): Promise<TwoFactorState> {
  try {
    const res = await authed<{ secret: string; qr_svg: string }>('/two-factor', { method: 'POST', body: { password: String(form.get('password') ?? '') } });
    return { step: 'scan', qrSvg: res.qr_svg, secret: res.secret };
  } catch (error) {
    return toFormState(error);
  }
}

export async function twoFactorConfirm(prev: TwoFactorState, form: FormData): Promise<TwoFactorState> {
  try {
    const res = await authed<{ message: string; recovery_codes: string[] }>('/two-factor/confirm', { method: 'POST', body: { code: field(form, 'code') } });
    revalidatePath('/account', 'layout');
    return { ok: true, step: 'codes', message: res.message, recoveryCodes: res.recovery_codes };
  } catch (error) {
    return { ...prev, ...toFormState(error) };
  }
}

export async function twoFactorRecoveryCodes(_: TwoFactorState, form: FormData): Promise<TwoFactorState> {
  try {
    const res = await authed<{ recovery_codes: string[] }>('/two-factor/recovery-codes', { method: 'POST', body: { password: String(form.get('password') ?? '') } });
    return { ok: true, step: 'codes', recoveryCodes: res.recovery_codes };
  } catch (error) {
    return toFormState(error);
  }
}

export async function twoFactorDisable(_: FormState, form: FormData): Promise<FormState> {
  try {
    const res = await authed<{ message: string }>('/two-factor', { method: 'DELETE', body: { password: String(form.get('password') ?? '') } });
    revalidatePath('/account', 'layout');
    return { ok: true, message: res.message };
  } catch (error) {
    return toFormState(error);
  }
}
