import { NextRequest, NextResponse } from 'next/server';
import { HOME, isStyle } from './lib/styles';

const VISIT = 60 * 30; // a visit ends after 30 quiet minutes

/** Every visit starts in the Home universe. After a jump (?style=), the visit stays in that design. */
export function middleware(request: NextRequest) {
  const asked = request.nextUrl.searchParams.get('style');
  const current = request.cookies.get('style')?.value;
  const style = isStyle(asked) ? asked : isStyle(current) ? current : HOME;

  const url = request.nextUrl.clone();
  url.pathname = `/${style}${url.pathname === '/' ? '' : url.pathname}`;
  const response = NextResponse.rewrite(url);
  response.cookies.set('style', style, { maxAge: VISIT, path: '/', sameSite: 'lax' });
  return response;
}

export const config = { matcher: ['/', '/((?!_next|.*\\..*).*)'] };
