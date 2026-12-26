import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = isValidLocale(locale) ? locale : 'en';
  const dict = getDictionary(resolvedLocale);

  return {
    title: dict.meta.notFoundTitle,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function CatchAllNotFound() {
  notFound();
}
