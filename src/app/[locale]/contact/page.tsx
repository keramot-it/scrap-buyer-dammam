import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, SITE_URL } from '@/config/business';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';
import { getGeneralWhatsAppUrl } from '@/lib/whatsapp';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { WhatsAppQuoteForm } from '@/components/WhatsAppQuoteForm';
import { FAQ } from '@/components/FAQ';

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
    path: '/contact',
    title: dict.meta.contactTitle,
    description: dict.meta.contactDescription,
    keywords: dict.meta.keywords,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.contact;
  const whatsappUrl = getGeneralWhatsAppUrl(locale);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: dict.common.breadcrumbHome, url: `${SITE_URL}/${locale}` },
    { name: dict.header.navContact, url: `${SITE_URL}/${locale}/contact` },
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
              { label: dict.header.navContact },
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

      {/* Direct Contact Cards */}
      <section className="bg-brand-offwhite py-14 sm:py-16">
        <div className="container-site">
          <h2 className="sr-only">{page.directChannelsHeading}</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Phone Card */}
            <div className="flex flex-col justify-between rounded-panel border border-brand-border bg-white p-6 sm:p-7">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-industrial bg-brand-green/10 text-brand-green">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-brand-charcoal">
                  {page.phoneCardTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {page.phoneCardBody}
                </p>
              </div>
              <a
                href={BUSINESS_CONFIG.telHref}
                data-track="phone"
                data-cta-location="contact_page"
                className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-industrial bg-brand-green px-4 text-sm font-bold text-white transition-colors hover:bg-brand-green-mid"
              >
                <Phone className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums font-extrabold">
                  {BUSINESS_CONFIG.displayPhoneNumber}
                </span>
              </a>
            </div>

            {/* WhatsApp Card */}
            <div className="flex flex-col justify-between rounded-panel border border-brand-border bg-white p-6 sm:p-7">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-industrial bg-brand-orange/15 text-brand-orange-deep">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-brand-charcoal">
                  {page.whatsappCardTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {page.whatsappCardBody}
                </p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp"
                data-cta-location="contact_page"
                className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-industrial bg-brand-orange px-4 text-sm font-extrabold text-brand-charcoal transition-colors hover:bg-brand-orange-hover"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{dict.common.chatOnWhatsApp}</span>
              </a>
            </div>

            {/* Location & Service Areas Card */}
            <div className="flex flex-col justify-between rounded-panel border border-brand-border bg-white p-6 sm:p-7">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-industrial bg-brand-green/10 text-brand-green">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-brand-charcoal">
                  {page.areasCardTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {page.areasCardBody}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {BUSINESS_CONFIG.serviceAreas.map((area) => (
                  <span
                    key={area.id}
                    className="rounded-md border border-brand-border bg-brand-offwhite px-3 py-1.5 text-xs font-bold text-brand-charcoal"
                  >
                    {area.name[locale]}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 text-center">
            <p className="text-xs text-brand-muted sm:text-sm">
              {page.noteText}
            </p>
            <a
              href={BUSINESS_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track="facebook"
              data-cta-location="contact_page"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-industrial border border-brand-border bg-white px-4 py-2 text-xs font-bold text-brand-green transition-colors hover:border-brand-green hover:bg-brand-green hover:text-white sm:text-sm"
            >
              <span>{dict.common.visitFacebook}</span>
              <ExternalLink
                className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      <WhatsAppQuoteForm locale={locale} dict={dict} idPrefix="contact-quote" />
      <FAQ dict={dict} />
    </>
  );
}
