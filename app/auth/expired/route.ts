import { NextResponse } from 'next/server';
import { TOKEN_COOKIE } from '@/lib/config';

/** Token expired or revoked in LaunchKit: forget it and open the sign-in page. */
export function GET(request: Request) {
  const response = NextResponse.redirect(new URL('/login?expired=1', request.url));
  response.cookies.delete(TOKEN_COOKIE);
  return response;
}
