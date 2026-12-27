import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE_URL } from '@/config/business';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ServiceAreas } from '@/components/ServiceAreas';
import { QuoteSteps } from '@/components/QuoteSteps';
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
    path: '/service-areas',
    title: dict.meta.serviceAreasTitle,
    description: dict.meta.serviceAreasDescription,
    keywords: dict.meta.keywords,
  });
}

export default async function ServiceAreasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.serviceAreas;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: dict.common.breadcrumbHome, url: `${SITE_URL}/${locale}` },
    {
      name: dict.header.navServiceAreas,
      url: `${SITE_URL}/${locale}/service-areas`,
    },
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
              { label: dict.header.navServiceAreas },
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
        </div>
      </section>

      <ServiceAreas locale={locale} dict={dict} />
      <QuoteSteps dict={dict} />
      <WhatsAppQuoteForm locale={locale} dict={dict} idPrefix="areas-quote" />
      <ContactCTA locale={locale} dict={dict} />
    </>
  );
}
