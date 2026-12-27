import type { MetadataRoute } from 'next';
import { DETAIL_MATERIAL_SLUGS, SITE_URL } from '@/config/business';
import { i18n } from '@/i18n/config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ['', '/about', '/what-we-buy', '/service-areas', '/contact'];
  const materialPaths = DETAIL_MATERIAL_SLUGS.map(
    (slug) => `/what-we-buy/${slug}`
  );
  const allPaths = [...staticPaths, ...materialPaths];
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const path of allPaths) {
    const enUrl = `${SITE_URL}/en${path}`;
    const arUrl = `${SITE_URL}/ar${path}`;

    for (const locale of i18n.locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified,
        changeFrequency: path === '' ? 'weekly' : 'monthly',
        priority: path === '' ? 1.0 : path.startsWith('/what-we-buy/') ? 0.85 : 0.8,
        alternates: {
          languages: {
            en: enUrl,
            ar: arUrl,
            'x-default': enUrl,
          },
        },
      });
    }
  }

  return entries;
}
