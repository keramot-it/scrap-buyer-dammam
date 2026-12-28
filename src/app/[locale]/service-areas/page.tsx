import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Camera,
  Check,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  DETAIL_MATERIAL_SLUGS,
  SITE_URL,
  getCategoryById,
} from '@/config/business';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';
import { getCityWhatsAppUrl } from '@/lib/whatsapp';
import { normalizeCity } from '@/lib/gtm';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ServiceAreas } from '@/components/ServiceAreas';
import { QuoteSteps } from '@/components/QuoteSteps';
import { WhatsAppQuoteForm } from '@/components/WhatsAppQuoteForm';
import { FAQ } from '@/components/FAQ';
import { ContactCTA } from '@/components/ContactCTA';
import { Reveal } from '@/components/MotionPrimitives';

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

const CHECKLIST_ICONS = [MapPin, Camera, Layers, Scale] as const;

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

      {/* Page Header Band */}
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

      {/* Dark Green Map + Corridor Overview */}
      <ServiceAreas locale={locale} dict={dict} />

      {/* City-by-City Detailed Breakdown */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-green-mid">
                {page.detailsEyebrow}
              </p>
              <h2 className="section-heading mt-3 font-extrabold text-brand-charcoal">
                {page.detailsHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-muted sm:text-lg">
                {page.detailsSubtitle}
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {BUSINESS_CONFIG.serviceAreas.map((area, idx) => {
              const baseCity = dict.serviceAreas.cities[area.id];
              const details = page.cityDetails[area.id];
              const whatsappUrl = getCityWhatsAppUrl(locale, area.name[locale]);

              return (
                <Reveal key={area.id} delay={idx * 0.06}>
                  <article className="flex h-full flex-col justify-between rounded-panel border border-brand-border bg-brand-offwhite p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-green/10 px-2.5 py-1 text-xs font-bold text-brand-green">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{baseCity.tag}</span>
                        </span>
                        <span
                          dir="ltr"
                          aria-hidden="true"
                          className="font-mono text-xl font-extrabold text-brand-green/30"
                        >
                          {area.code}
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-extrabold text-brand-charcoal">
                        {baseCity.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                        {details.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-brand-border pt-5">
                        {details.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-brand-charcoal sm:text-sm"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-brand-green"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5 border-t border-brand-border pt-5">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track="whatsapp"
                        data-service-city={normalizeCity(area.id)}
                        data-cta-location="service_areas_detail"
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-industrial bg-brand-orange px-4 py-2.5 text-sm font-extrabold text-brand-charcoal transition-colors hover:bg-brand-orange-hover"
                      >
                        <MessageCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{details.ctaLabel}</span>
                      </a>
                      <a
                        href={BUSINESS_CONFIG.telHref}
                        data-track="phone"
                        data-service-city={normalizeCity(area.id)}
                        data-cta-location="service_areas_detail"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-industrial border border-brand-border bg-white px-4 py-2 text-xs font-bold text-brand-green transition-colors hover:border-brand-green hover:bg-brand-green hover:text-white"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span dir="ltr" className="tabular-nums">
                          {BUSINESS_CONFIG.displayPhoneNumber}
                        </span>
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Helpful Details to Share Checklist */}
      <section className="border-y border-brand-border bg-brand-offwhite py-16 sm:py-20">
        <div className="container-site">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-green-mid">
                {page.checklistEyebrow}
              </p>
              <h2 className="section-heading mt-3 font-extrabold text-brand-charcoal">
                {page.checklistHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-muted sm:text-lg">
                {page.checklistSubtitle}
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {page.checklistItems.map((item, idx) => {
              const Icon = CHECKLIST_ICONS[idx] ?? MapPin;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="flex h-full flex-col rounded-panel border border-brand-border bg-white p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-extrabold text-brand-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Internal Links to All Scrap Metal Categories */}
          <div className="mt-12 rounded-panel border border-brand-border bg-white p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h3 className="text-xl font-extrabold text-brand-charcoal sm:text-2xl">
                  {page.metalsHeading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {page.metalsBody}
                </p>
              </div>
              <Link
                href={`/${locale}/what-we-buy`}
                className="group inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-bold text-brand-green hover:text-brand-orange-deep"
              >
                <span>{page.metalsCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {DETAIL_MATERIAL_SLUGS.map((slug) => {
                const cat = getCategoryById(slug);
                return (
                  <Link
                    key={slug}
                    href={`/${locale}/what-we-buy/${slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-industrial border border-brand-border bg-brand-offwhite px-4 py-2 text-sm font-semibold text-brand-charcoal transition-colors hover:border-brand-green hover:bg-white hover:text-brand-green"
                  >
                    {cat && (
                      <span
                        dir="ltr"
                        className="font-mono text-xs font-extrabold text-brand-green-mid"
                      >
                        {cat.symbol}
                      </span>
                    )}
                    <span>{dict.materials[slug].name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <QuoteSteps dict={dict} />
      <WhatsAppQuoteForm locale={locale} dict={dict} idPrefix="areas-quote" />
      <FAQ dict={dict} />
      <ContactCTA locale={locale} dict={dict} />
    </>
  );
}
