import { NextResponse, type NextRequest } from 'next/server';
import { middleware } from '../middleware';

// Preview pages can stream a 200 not-found shell; reject before rendering.
export function proxy(request: NextRequest) {
  const parts = request.nextUrl.pathname.split('/').filter(Boolean);
  const isPreview = parts[0] === 'internal-preview' || parts[1] === 'internal-preview';
  const host = (request.headers.get('host') || request.nextUrl.hostname).split(':')[0].toLowerCase();
  const isProduction = host === 'www.schedulaa.com' || host === 'schedulaa-marketing.onrender.com' ||
    process.env.RENDER_SERVICE_NAME === 'schedulaa-marketing';
  const previewBuildAllowed = process.env.NODE_ENV !== 'production' ||
    process.env.NEXT_PUBLIC_MARKETING_PREVIEW_BUILD_ALLOWED === '1';
  if (isPreview && (isProduction || !previewBuildAllowed || process.env.MARKETING_INTERNAL_PREVIEW !== '1')) {
    return new NextResponse('Not Found', { status: 404, headers: { 'X-Robots-Tag': 'noindex, nofollow' } });
  }
  const response = middleware(request);
  // The dedicated staging host must never become a search result or canonical.
  if (host === 'schedulaa-marketing-staging.onrender.com') {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return response;
}

export const config = { matcher: ['/((?!_next|.*\\..*).*)'] };
