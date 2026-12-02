import { revalidateTag } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { timingSafeEqual } from 'node:crypto';

/**
 * LaunchKit calls this after staff save content: POST {"tags": ["pages", "page:about", "content"]}
 * with header X-Revalidate-Secret. Only the responses with those tags are fetched again.
 * LaunchKit .env: FRONTEND_REVALIDATE_URL=https://your-site.com/api/revalidate
 */
function validSecret(given: string | null) {
  const expected = process.env.LAUNCHKIT_KEY ?? '';
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  if (!validSecret(request.headers.get('x-revalidate-secret'))) {
    return NextResponse.json({ message: 'Invalid secret' }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as { tags?: unknown };
  const tags = Array.isArray(body.tags) ? body.tags.filter((t): t is string => typeof t === 'string').slice(0, 100) : [];
  if (!tags.length) return NextResponse.json({ message: 'No tags' }, { status: 422 });

  // expire: 0 = the next visitor gets fresh content (not a stale copy).
  tags.forEach((tag) => revalidateTag(tag, { expire: 0 }));

  return NextResponse.json({ revalidated: tags, at: new Date().toISOString() });
}
