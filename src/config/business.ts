export type Locale = 'en' | 'ar';

export type MaterialSlug =
  | 'iron-scrap'
  | 'copper-scrap'
  | 'aluminum-scrap'
  | 'steel-scrap'
  | 'stainless-steel-scrap'
  | 'brass-scrap';

export type ScrapCategoryId = MaterialSlug | 'other-metal-scrap';

export type CityId = 'dammam' | 'jubail' | 'al-ahsa';

export interface ScrapCategoryConfig {
  id: ScrapCategoryId;
  hasDetailPage: boolean;
  featured?: boolean;
  image: string;
  symbol: string;
  name: Record<Locale, string>;
  shortName: Record<Locale, string>;
}

export interface ServiceAreaConfig {
  id: CityId;
  code: string;
  name: Record<Locale, string>;
  region: Record<Locale, string>;
}

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
).replace(/\/+$/, '');

export const BUSINESS_CONFIG = {
  businessName: {
    en: 'Scrap Buyer Dammam',
    ar: 'مشتري الخردة بالدمام',
  },
  shortName: {
    en: 'Scrap Buyer Dammam',
    ar: 'مشتري الخردة بالدمام',
  },
  businessType: {
    en: 'Scrap Metal Buyer and Dealer',
    ar: 'شراء وتجارة خردة المعادن',
  },
  country: {
    en: 'Saudi Arabia',
    ar: 'المملكة العربية السعودية',
  },
  basedIn: {
    en: 'Dammam, Saudi Arabia',
    ar: 'الدمام، المملكة العربية السعودية',
  },
  phoneNumber: '+966557615090',
  displayPhoneNumber: '+966 55 761 5090',
  telHref: 'tel:+966557615090',
  whatsappNumber: '966557615090',
  whatsappBaseUrl: 'https://wa.me/966557615090',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596990405202',
  developerCredit: {
    name: 'Tasken Lab',
    url: 'https://taskenlab.com/',
  },
  serviceAreas: [
    {
      id: 'dammam',
      code: '01',
      name: { en: 'Dammam', ar: 'الدمام' },
      region: { en: 'Eastern Province', ar: 'المنطقة الشرقية' },
    },
    {
      id: 'jubail',
      code: '02',
      name: { en: 'Jubail', ar: 'الجبيل' },
      region: { en: 'Eastern Province', ar: 'المنطقة الشرقية' },
    },
    {
      id: 'al-ahsa',
      code: '03',
      name: { en: 'Al Ahsa', ar: 'الأحساء' },
      region: { en: 'Eastern Province', ar: 'المنطقة الشرقية' },
    },
  ] as ServiceAreaConfig[],
  scrapCategories: [
    {
      id: 'copper-scrap',
      hasDetailPage: true,
      featured: true,
      image: '/images/material-copper.jpg',
      symbol: 'Cu',
      name: { en: 'Copper Scrap', ar: 'خردة النحاس' },
      shortName: { en: 'Copper', ar: 'النحاس' },
    },
    {
      id: 'iron-scrap',
      hasDetailPage: true,
      featured: true,
      image: '/images/material-iron.jpg',
      symbol: 'Fe',
      name: { en: 'Iron Scrap', ar: 'خردة الحديد' },
      shortName: { en: 'Iron', ar: 'الحديد' },
    },
    {
      id: 'aluminum-scrap',
      hasDetailPage: true,
      image: '/images/material-aluminum.jpg',
      symbol: 'Al',
      name: { en: 'Aluminum Scrap', ar: 'خردة الألمنيوم' },
      shortName: { en: 'Aluminum', ar: 'الألمنيوم' },
    },
    {
      id: 'steel-scrap',
      hasDetailPage: true,
      image: '/images/material-steel.jpg',
      symbol: 'St',
      name: { en: 'Steel Scrap', ar: 'خردة الفولاذ' },
      shortName: { en: 'Steel', ar: 'الفولاذ' },
    },
    {
      id: 'stainless-steel-scrap',
      hasDetailPage: true,
      image: '/images/material-stainless-steel.jpg',
      symbol: 'SS',
      name: { en: 'Stainless Steel Scrap', ar: 'خردة الستانلس ستيل' },
      shortName: { en: 'Stainless Steel', ar: 'الستانلس ستيل' },
    },
    {
      id: 'brass-scrap',
      hasDetailPage: true,
      image: '/images/material-brass.jpg',
      symbol: 'CuZn',
      name: { en: 'Brass Scrap', ar: 'خردة النحاس الأصفر' },
      shortName: { en: 'Brass', ar: 'النحاس الأصفر' },
    },
    {
      id: 'other-metal-scrap',
      hasDetailPage: false,
      image: '/images/material-other-metals.jpg',
      symbol: 'M+',
      name: { en: 'Other Metal Scrap', ar: 'خردة المعادن الأخرى' },
      shortName: { en: 'Other Metal Scrap', ar: 'خردة المعادن الأخرى' },
    },
  ] as ScrapCategoryConfig[],
} as const;

export const DETAIL_MATERIAL_SLUGS: MaterialSlug[] = [
  'iron-scrap',
  'copper-scrap',
  'aluminum-scrap',
  'steel-scrap',
  'stainless-steel-scrap',
  'brass-scrap',
];

export function getCategoryById(id: string): ScrapCategoryConfig | undefined {
  return BUSINESS_CONFIG.scrapCategories.find((item) => item.id === id);
}

export function getCityById(id: string): ServiceAreaConfig | undefined {
  return BUSINESS_CONFIG.serviceAreas.find((item) => item.id === id);
}
