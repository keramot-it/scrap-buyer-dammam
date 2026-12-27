import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react';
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
    path: '/about',
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
    keywords: dict.meta.keywords,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.about;
  const whatsappUrl = getGeneralWhatsAppUrl(locale);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: dict.common.breadcrumbHome, url: `${SITE_URL}/${locale}` },
    { name: dict.header.navAbout, url: `${SITE_URL}/${locale}/about` },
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
              { label: dict.header.navAbout },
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

      {/* Main Story & Image */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <h2 className="text-2xl font-extrabold text-brand-charcoal sm:text-3xl">
                {page.storyHeading}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-brand-muted sm:text-lg">
                <p>{page.storyBody1}</p>
                <p>{page.storyBody2}</p>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-brand-border bg-brand-offwhite px-3.5 py-2 text-xs font-bold text-brand-charcoal">
                <MapPin
                  className="h-4 w-4 text-brand-green shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {dict.common.basedInLabel}: {BUSINESS_CONFIG.basedIn[locale]}
                </span>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-industrial bg-brand-orange px-6 py-3 text-sm font-extrabold text-brand-charcoal transition-colors hover:bg-brand-orange-hover"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{dict.common.getQuoteWhatsApp}</span>
                </a>
                <a
                  href={BUSINESS_CONFIG.telHref}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-industrial border border-brand-green bg-white px-6 py-3 text-sm font-bold text-brand-green transition-colors hover:bg-brand-green hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">
                    {BUSINESS_CONFIG.displayPhoneNumber}
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="overflow-hidden rounded-panel border border-brand-border bg-brand-charcoal shadow-subtle">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/about-industrial-metals.jpg"
                    alt={dict.aboutSection.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between bg-brand-charcoal px-5 py-3 text-xs text-white/80">
                  <span>{dict.aboutSection.caption}</span>
                  <span
                    className="h-2 w-2 rounded-full bg-brand-orange shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Four Verified Focus Pillars */}
      <section className="border-y border-brand-border bg-brand-offwhite py-16 sm:py-20">
        <div className="container-site">
          <h2 className="section-heading max-w-2xl font-extrabold text-brand-charcoal">
            {page.focusHeading}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {page.focusItems.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-panel border border-brand-border bg-white p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-extrabold text-brand-charcoal">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Link to Materials */}
      <section className="bg-white py-14 sm:py-16">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-6 rounded-panel border border-brand-border bg-brand-offwhite p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="max-w-xl">
              <h2 className="text-2xl font-extrabold text-brand-charcoal">
                {page.materialsHeading}
              </h2>
              <p className="mt-2 text-sm text-brand-muted sm:text-base">
                {page.materialsBody}
              </p>
            </div>
            <Link
              href={`/${locale}/what-we-buy`}
              className="group inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-industrial bg-brand-green px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-green-mid"
            >
              <span>{page.viewMaterialsCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      <ContactCTA locale={locale} dict={dict} />
    </>
  );
}
