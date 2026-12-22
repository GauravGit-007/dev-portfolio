import { NextRequest, NextResponse } from 'next/server';
import { isStyle, styles } from './lib/styles';

const VISIT = 60 * 30; // a visit ends after 30 quiet minutes
const YEAR = 60 * 60 * 24 * 365;

/**
 * Gives each visit one design. Order: ?style= in the link, then the design this
 * visit already has, then a random one that differs from last time.
 */
export function middleware(request: NextRequest) {
  const asked = request.nextUrl.searchParams.get('style');
  const current = request.cookies.get('style')?.value;
  const last = request.cookies.get('last-style')?.value;

  const fresh = styles.filter((s) => s.id !== last);
  const style = isStyle(asked) ? asked : isStyle(current) ? current : fresh[Math.floor(Math.random() * fresh.length)].id;

  const url = request.nextUrl.clone();
  url.pathname = `/${style}${url.pathname === '/' ? '' : url.pathname}`;
  const response = NextResponse.rewrite(url);
  response.cookies.set('style', style, { maxAge: VISIT, path: '/', sameSite: 'lax' });
  response.cookies.set('last-style', style, { maxAge: YEAR, path: '/', sameSite: 'lax' });
  return response;
}

export const config = { matcher: ['/', '/((?!_next|.*\\..*).*)'] };
