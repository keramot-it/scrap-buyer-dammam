import { NextResponse, type NextRequest } from 'next/server';
import { i18n, isValidLocale, LOCALE_COOKIE } from '@/i18n/config';
import type { Locale } from '@/config/business';

const STATIC_ASSET_EXT =
  /\.(?:png|jpe?g|gif|webp|avif|svg|ico|css|js|mjs|map|txt|xml|woff2?|ttf|eot|json|webmanifest)$/i;

function detectPreferredLocale(acceptLanguageHeader: string): Locale {
  if (!acceptLanguageHeader) return i18n.defaultLocale;

  const parsed = acceptLanguageHeader
    .split(',')
    .map((entry) => {
      const [rawTag, ...params] = entry.trim().split(';');
      const primarySubtag = rawTag.trim().toLowerCase().split('-')[0];
      let q = 1;
      for (const param of params) {
        const match = param.trim().match(/^q=([0-9.]+)$/i);
        if (match) {
          const parsedQ = Number.parseFloat(match[1]);
          if (!Number.isNaN(parsedQ)) q = parsedQ;
        }
      }
      return { lang: primarySubtag, q };
    })
    .filter((item) => item.lang && item.q > 0)
    .sort((a, b) => b.q - a.q);

  for (const item of parsed) {
    if (item.lang === 'ar') return 'ar';
    if (item.lang === 'en') return 'en';
  }

  return i18n.defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname === '/sitemap.xml' ||
    pathname === '/robots.txt' ||
    pathname === '/icon.svg' ||
    STATIC_ASSET_EXT.test(pathname)
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split('/').filter(Boolean);
  const firstSegment = segments[0];

  if (firstSegment && isValidLocale(firstSegment)) {
    const response = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== firstSegment) {
      response.cookies.set(LOCALE_COOKIE, firstSegment, {
        path: '/',
        maxAge: 60 * 60 * 24 * 365,
        sameSite: 'lax',
      });
    }
    return response;
  }

  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  let targetLocale: Locale = i18n.defaultLocale;

  if (cookieLocale && isValidLocale(cookieLocale)) {
    targetLocale = cookieLocale;
  } else {
    targetLocale = detectPreferredLocale(
      request.headers.get('accept-language') || ''
    );
  }

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname =
    pathname === '/' ? `/${targetLocale}` : `/${targetLocale}${pathname}`;
  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images/|brand/).*)'],
};
