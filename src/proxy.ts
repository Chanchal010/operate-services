import { NextResponse, type NextRequest } from 'next/server';

const RETIRED_EXACT_PATHS = new Set([
  '/lp/industrial-security',
  '/procurement/psara-license-verification-checklist',
  '/insights/jan-vishwas-act-impact-on-psara',
  '/insights/gem-4-public-procurement-security-guidelines',
  '/insights/warehouse-industrial-security-sop-weighbridge-protocol',
  '/sectors/hotels',
  '/sectors/residential',
  '/sectors/defence-establishments',
  '/sectors/airports',
  '/sectors/educational-institutions',
  '/sectors/malls',
]);

const RETIRED_PREFIXES = [
  '/services/security-guard',
  '/services/armed-guard',
  '/services/night-patrol',
  '/services/surveillance-cctv',
  '/services/executive-protection',
  '/services/fire-fighting',
  '/services/event-security',
  '/services/industrial-security',
  '/services/security-safety',
  '/services/corporate-office-security',
  '/hire-workers/security',
  '/careers/psara-',
  '/careers/armed-',
  '/solutions/psara-',
];

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname.toLowerCase();

  const isRetired =
    RETIRED_EXACT_PATHS.has(pathname) ||
    RETIRED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`) || pathname.startsWith(prefix));

  if (isRetired) {
    return new NextResponse(
      '410 Gone — OperateServices supplies B2B Industrial, Fabrication, Shutdown, IFM & Blue-Collar Manpower.',
      {
        status: 410,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
          'Cache-Control': 'public, max-age=86400',
        },
      }
    );
  }

  if (pathname === '/admin' || pathname.startsWith('/admin/') || pathname.startsWith('/api/admin/')) {
    const response = NextResponse.next();
    response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private, max-age=0');
    response.headers.set('Pragma', 'no-cache');
    response.headers.set('Expires', '0');
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('Referrer-Policy', 'same-origin');
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin',
    '/admin/:path*',
    '/api/admin/:path*',
    '/services/:path*',
    '/lp/:path*',
    '/procurement/:path*',
    '/hire-workers/:path*',
    '/careers/:path*',
    '/solutions/:path*',
    '/insights/:path*',
    '/sectors/:path*',
  ],
};
