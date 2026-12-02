import { publicApiUrl } from './public-config';
import type { FormState } from './types';

/**
 * Forms that post straight from the visitor's browser to LaunchKit (contact, newsletter), so the
 * 5-per-minute limit counts per visitor. Needs CORS_ALLOWED_ORIGINS in LaunchKit to include this site.
 */
export async function postContent(path: string, body: Record<string, unknown>): Promise<FormState> {
  try {
    const res = await fetch(`${publicApiUrl}/api/v1/content${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok) return { ok: true, message: json.message };
    if (res.status === 429) return { message: 'Too many messages. Please wait a minute and try again.' };
    return { message: json.message ?? 'Something went wrong.', errors: json.errors };
  } catch {
    return { message: 'Could not send. Check your connection and try again.' };
  }
}
