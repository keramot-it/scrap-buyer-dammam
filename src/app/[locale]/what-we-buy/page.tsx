import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Info } from 'lucide-react';
import { SITE_URL } from '@/config/business';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { MaterialShowcase } from '@/components/MaterialShowcase';
import { WhatsAppQuoteForm } from '@/components/WhatsAppQuoteForm';
import { ContactCTA } from '@/components/ContactCTA';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);

  return buildPageMetadata({
    locale,
    path: '/what-we-buy',
    title: dict.meta.whatWeBuyTitle,
    description: dict.meta.whatWeBuyDescription,
    keywords: dict.meta.keywords,
  });
}

export default async function WhatWeBuyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.whatWeBuy;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: dict.common.breadcrumbHome, url: `${SITE_URL}/${locale}` },
    { name: dict.header.navWhatWeBuy, url: `${SITE_URL}/${locale}/what-we-buy` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <section className="bg-brand-charcoal bg-industrial-grid-dark py-14 text-white sm:py-20">
        <div className="container-site">
          <Breadcrumbs
            ariaLabel={dict.aria.breadcrumb}
            items={[
              { label: dict.common.breadcrumbHome, href: `/${locale}` },
              { label: dict.header.navWhatWeBuy },
            ]}
          />
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-orange-soft">
            {page.eyebrow}
          </p>
          <h1 className="section-heading mt-3 max-w-3xl font-extrabold text-white">
            {page.heading}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {page.lead}
          </p>
          <p className="mt-4 text-xs text-white/60">{page.overviewNote}</p>
        </div>
      </section>

      <MaterialShowcase locale={locale} dict={dict} showHeaderLink={false} />

      <section className="border-t border-brand-border bg-white py-12">
        <div className="container-site">
          <div className="flex items-start gap-4 rounded-panel border border-brand-border bg-brand-offwhite p-6 sm:p-8">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-green text-white">
              <Info className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-brand-charcoal">
                {page.pricingNoteHeading}
              </h2>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-brand-muted sm:text-base">
                {page.pricingNoteBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppQuoteForm locale={locale} dict={dict} idPrefix="materials-quote" />
      <ContactCTA locale={locale} dict={dict} />
    </>
  );
}
