import { NextResponse } from 'next/server';

// Preview pages can stream a 200 not-found shell; reject before rendering.
export function proxy() {
  if (process.env.MARKETING_INTERNAL_PREVIEW !== '1') {
    return new NextResponse('Not Found', { status: 404, headers: { 'X-Robots-Tag': 'noindex, nofollow' } });
  }
  return NextResponse.next();
}

export const config = { matcher: ['/internal-preview/:path*', '/:locale/internal-preview/:path*'] };
