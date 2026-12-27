import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Manrope, Tajawal } from 'next/font/google';
import { notFound } from 'next/navigation';
import { getDirection, i18n, isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildOrganizationJsonLd, serializeJsonLd } from '@/lib/seo';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { MobileContactBar } from '@/components/MobileContactBar';
import '../globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-tajawal',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0B3D32',
  width: 'device-width',
  initialScale: 1,
};

export function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: {
      default: dict.meta.homeTitle,
      template: `%s`,
    },
    description: dict.meta.homeDescription,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dir = getDirection(locale);
  const dict = getDictionary(locale);
  const jsonLd = buildOrganizationJsonLd(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${manrope.variable} ${tajawal.variable}`}
    >
      <body
        className={
          locale === 'ar'
            ? 'font-arabic min-h-screen flex flex-col'
            : 'font-sans min-h-screen flex flex-col'
        }
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-industrial focus:bg-brand-orange focus:px-4 focus:py-2.5 focus:text-sm focus:font-extrabold focus:text-brand-charcoal focus:shadow-lg"
        >
          {dict.common.skipToContent}
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />

        <Header locale={locale} dict={dict} />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer locale={locale} dict={dict} />

        <FloatingWhatsApp locale={locale} label={dict.common.chatOnWhatsApp} />

        <MobileContactBar
          locale={locale}
          callLabel={dict.common.callNow}
          whatsappLabel={dict.common.whatsappNow}
          ariaLabel={dict.aria.quickContactBar}
        />
      </body>
    </html>
  );
}
