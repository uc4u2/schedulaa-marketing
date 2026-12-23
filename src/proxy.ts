import { NextResponse, type NextRequest } from 'next/server';
import { middleware } from '../middleware';

// Preview pages can stream a 200 not-found shell; reject before rendering.
export function proxy(request: NextRequest) {
  const parts = request.nextUrl.pathname.split('/').filter(Boolean);
  const isPreview = parts[0] === 'internal-preview' || parts[1] === 'internal-preview';
  if (isPreview && process.env.MARKETING_INTERNAL_PREVIEW !== '1') {
    return new NextResponse('Not Found', { status: 404, headers: { 'X-Robots-Tag': 'noindex, nofollow' } });
  }
  return middleware(request);
}

export const config = { matcher: ['/((?!_next|.*\\..*).*)'] };
