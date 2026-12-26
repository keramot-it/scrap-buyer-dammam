import type { Locale } from '@/config/business';

export const i18n = {
  defaultLocale: 'en' as Locale,
  locales: ['en', 'ar'] as const,
};

export const LOCALE_COOKIE = 'SBD_LOCALE';

export function isValidLocale(value: string): value is Locale {
  return value === 'en' || value === 'ar';
}

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}
