import type { Metadata } from 'next';
import { BUSINESS_CONFIG, SITE_URL, type Locale } from '@/config/business';

interface PageMetadataOptions {
  locale: Locale;
  path: string; // e.g. '', '/about', '/what-we-buy/copper-scrap'
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  keywords,
  image = '/images/hero-scrap-yard.jpg',
  imageWidth = 1344,
  imageHeight = 756,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === '/' ? '' : path;
  const canonicalUrl = `${SITE_URL}/${locale}${normalizedPath}`;
  const enUrl = `${SITE_URL}/en${normalizedPath}`;
  const arUrl = `${SITE_URL}/ar${normalizedPath}`;
  const ogImageUrl = `${SITE_URL}${image}`;

  return {
    title,
    description,
    keywords,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        ar: arUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: BUSINESS_CONFIG.businessName[locale],
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      alternateLocale: locale === 'ar' ? 'en_US' : 'ar_SA',
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: imageWidth,
          height: imageHeight,
          alt: BUSINESS_CONFIG.businessName[locale],
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function buildOrganizationJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BUSINESS_CONFIG.businessName[locale],
    alternateName:
      locale === 'en'
        ? BUSINESS_CONFIG.businessName.ar
        : BUSINESS_CONFIG.businessName.en,
    description:
      locale === 'ar'
        ? 'مشتري الخردة بالدمام شركة متخصصة في شراء خردة المعادن تشمل الحديد والنحاس والألمنيوم والفولاذ والستانلس ستيل والنحاس الأصفر في الدمام والجبيل والأحساء بأسعار تنافسية وخدمة موثوقة.'
        : 'Scrap Buyer Dammam is a scrap metal buying business based in Dammam, Saudi Arabia, purchasing iron, copper, aluminum, steel, stainless steel, brass, and other scrap metals across Dammam, Jubail, and Al Ahsa.',
    url: `${SITE_URL}/${locale}`,
    telephone: BUSINESS_CONFIG.phoneNumber,
    image: `${SITE_URL}/images/hero-scrap-yard.jpg`,
    sameAs: [BUSINESS_CONFIG.facebookUrl],
    address: {
      '@type': 'PostalAddress',
      addressLocality: locale === 'ar' ? 'الدمام' : 'Dammam',
      addressCountry: 'SA',
    },
    areaServed: BUSINESS_CONFIG.serviceAreas.map((area) => ({
      '@type': 'City',
      name: area.name[locale],
    })),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BUSINESS_CONFIG.phoneNumber,
      contactType: 'customer service',
      availableLanguage: ['English', 'Arabic'],
      areaServed: 'SA',
    },
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildBreadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
