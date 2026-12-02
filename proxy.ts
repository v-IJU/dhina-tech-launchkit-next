import { NextResponse, type NextRequest } from 'next/server';

/**
 * Runs before /account and the sign-in pages. Only checks that the token cookie exists (fast); the
 * account pages check the token with LaunchKit and send expired ones to /auth/expired.
 */
const TOKEN_COOKIE = 'lk_token';
const guestOnly = ['/login', '/register', '/forgot-password'];

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const signedIn = request.cookies.has(TOKEN_COOKIE);

  if (pathname.startsWith('/account') && !signedIn) {
    const url = new URL('/login', request.url);
    url.searchParams.set('next', pathname + search);
    return NextResponse.redirect(url);
  }
  if (signedIn && guestOnly.includes(pathname)) {
    return NextResponse.redirect(new URL('/account', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/account/:path*', '/login', '/register', '/forgot-password', '/reset-password'],
};
