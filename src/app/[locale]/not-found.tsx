'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { getDictionary } from '@/i18n/get-dictionary';
import { getGeneralWhatsAppUrl } from '@/lib/whatsapp';

export default function LocaleNotFound() {
  const pathname = usePathname() || '/en';
  const locale = pathname.startsWith('/ar') ? 'ar' : 'en';
  const dict = getDictionary(locale);
  const nf = dict.pages.notFound;
  const whatsappUrl = getGeneralWhatsAppUrl(locale);

  useEffect(() => {
    document.title = dict.meta.notFoundTitle;
  }, [dict.meta.notFoundTitle]);

  return (
    <>
      <title>{dict.meta.notFoundTitle}</title>
      <meta name="robots" content="noindex, nofollow" />
      <section className="flex min-h-[65vh] items-center justify-center bg-brand-offwhite py-20">
        <div className="container-site max-w-xl text-center">
          <p className="font-mono text-6xl font-extrabold text-brand-orange-deep sm:text-7xl">
            {nf.code}
          </p>
          <h1 className="mt-4 text-3xl font-extrabold text-brand-charcoal sm:text-4xl">
            {nf.heading}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-brand-muted">
            {nf.description}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={`/${locale}`}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-industrial bg-brand-green px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-green-mid sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              <span>{nf.backHome}</span>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-industrial bg-brand-orange px-6 py-3 text-sm font-extrabold text-brand-charcoal transition-colors hover:bg-brand-orange-hover sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{nf.contactCta}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
