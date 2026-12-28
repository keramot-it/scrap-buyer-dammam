import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Check,
  MessageCircle,
  Phone,
  Scale,
  Sparkles,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  DETAIL_MATERIAL_SLUGS,
  SITE_URL,
  getCategoryById,
  type MaterialSlug,
} from '@/config/business';
import { i18n, isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';
import { getMaterialWhatsAppUrl } from '@/lib/whatsapp';
import { normalizeScrapType } from '@/lib/gtm';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { WhatsAppQuoteForm } from '@/components/WhatsAppQuoteForm';
import { ContactCTA } from '@/components/ContactCTA';

function isMaterialSlug(slug: string): slug is MaterialSlug {
  return (DETAIL_MATERIAL_SLUGS as string[]).includes(slug);
}

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of i18n.locales) {
    for (const slug of DETAIL_MATERIAL_SLUGS) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  if (!isMaterialSlug(slug)) {
    return {
      title: dict.meta.notFoundTitle,
      robots: { index: false, follow: false },
    };
  }
  const detail = dict.materialDetails[slug];
  const category = getCategoryById(slug);

  return buildPageMetadata({
    locale,
    path: `/what-we-buy/${slug}`,
    title: detail.seoTitle,
    description: detail.seoDescription,
    keywords: dict.meta.keywords,
    image: category?.image,
    imageWidth: 1152,
    imageHeight: 864,
  });
}

export default async function MaterialDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale) || !isMaterialSlug(slug)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const detail = dict.materialDetails[slug];
  const category = getCategoryById(slug);
  if (!category) notFound();

  const whatsappUrl = getMaterialWhatsAppUrl(locale, detail.title);
  const normalizedScrapType = normalizeScrapType(slug);
  const otherMaterials = DETAIL_MATERIAL_SLUGS.filter((s) => s !== slug);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: dict.common.breadcrumbHome, url: `${SITE_URL}/${locale}` },
    { name: dict.header.navWhatWeBuy, url: `${SITE_URL}/${locale}/what-we-buy` },
    {
      name: detail.title,
      url: `${SITE_URL}/${locale}/what-we-buy/${slug}`,
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      {/* Material Hero Header */}
      <section className="bg-brand-charcoal bg-industrial-grid-dark py-14 text-white sm:py-20">
        <div className="container-site">
          <Breadcrumbs
            ariaLabel={dict.aria.breadcrumb}
            items={[
              { label: dict.common.breadcrumbHome, href: `/${locale}` },
              {
                label: dict.header.navWhatWeBuy,
                href: `/${locale}/what-we-buy`,
              },
              { label: detail.title },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5">
                <span
                  dir="ltr"
                  className="inline-flex h-8 min-w-[38px] items-center justify-center rounded-md bg-brand-orange px-2.5 font-mono text-xs font-extrabold text-brand-charcoal"
                >
                  {category.symbol}
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-orange-soft">
                  {dict.hero.coverageTag}
                </span>
              </div>

              <h1 className="section-heading mt-4 font-extrabold text-white">
                {detail.title}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                {detail.intro}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="request_price"
                  data-scrap-type={normalizedScrapType}
                  data-cta-location="material_detail_hero"
                  className="group inline-flex min-h-[50px] items-center gap-2 rounded-industrial bg-brand-orange px-6 py-3 text-sm font-extrabold text-brand-charcoal transition-colors hover:bg-brand-orange-hover"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{dict.common.getQuoteWhatsApp}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={BUSINESS_CONFIG.telHref}
                  data-track="phone"
                  data-scrap-type={normalizedScrapType}
                  data-cta-location="material_detail_hero"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-industrial border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-brand-charcoal"
                >
                  <Phone className="h-4 w-4 text-brand-orange shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">
                    {BUSINESS_CONFIG.displayPhoneNumber}
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-panel border border-white/15 bg-black shadow-elevated">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={category.image}
                    alt={detail.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-white/10 bg-brand-charcoal px-4 py-2.5 text-xs text-white/70">
                  {dict.common.materialExampleBadge}: {detail.title}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Material Guide */}
      <section className="bg-brand-offwhite py-16 sm:py-20">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Common Forms */}
            <div className="rounded-panel border border-brand-border bg-white p-6 sm:p-7">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-brand-charcoal">
                {detail.acceptedHeading}
              </h2>
              <ul className="mt-4 space-y-3">
                {detail.acceptedExamples.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-muted"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-brand-green"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing Factors */}
            <div className="rounded-panel border border-brand-border bg-white p-6 sm:p-7">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-brand-charcoal">
                {detail.pricingHeading}
              </h2>
              <ul className="mt-4 space-y-3">
                {detail.pricingFactors.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-muted"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-brand-orange-deep"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Helpful Steps */}
            <div className="rounded-panel border border-brand-green/20 bg-brand-green p-6 text-white sm:p-7">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange text-brand-charcoal">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-white">
                {detail.prepHeading}
              </h2>
              <ol className="mt-4 space-y-3.5">
                {detail.prepTips.map((tip, i) => (
                  <li
                    key={tip}
                    className="flex items-start gap-3 text-sm leading-relaxed text-white/85"
                  >
                    <span
                      dir="ltr"
                      className="font-mono text-xs font-extrabold text-brand-orange-soft pt-0.5"
                    >
                      0{i + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Internal Links to Other Scrap Categories */}
          <div className="mt-12 border-t border-brand-border pt-10">
            <h2 className="text-lg font-extrabold text-brand-charcoal">
              {dict.footer.materialsHeading}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {otherMaterials.map((otherSlug) => {
                const otherCat = getCategoryById(otherSlug);
                return (
                  <Link
                    key={otherSlug}
                    href={`/${locale}/what-we-buy/${otherSlug}`}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-industrial border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-brand-charcoal transition-colors hover:border-brand-green hover:text-brand-green"
                  >
                    {otherCat && (
                      <span
                        dir="ltr"
                        className="font-mono text-xs font-extrabold text-brand-green-mid"
                      >
                        {otherCat.symbol}
                      </span>
                    )}
                    <span>{dict.materials[otherSlug].name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <WhatsAppQuoteForm
        locale={locale}
        dict={dict}
        defaultScrapType={slug}
        idPrefix={`detail-${slug}`}
      />

      <ContactCTA
        locale={locale}
        dict={dict}
        whatsappHref={whatsappUrl}
        customHeading={detail.ctaHeading}
        customDescription={detail.ctaBody}
        ctaLocation="material_detail_cta"
        scrapType={normalizedScrapType}
      />
    </>
  );
}
