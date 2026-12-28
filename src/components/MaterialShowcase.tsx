import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG, type Locale } from '@/config/business';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { getMaterialWhatsAppUrl } from '@/lib/whatsapp';
import { MaterialCard } from './MaterialCard';
import { Reveal } from './MotionPrimitives';

interface MaterialShowcaseProps {
  locale: Locale;
  dict: Dictionary;
  showHeaderLink?: boolean;
}

export function MaterialShowcase({
  locale,
  dict,
  showHeaderLink = true,
}: MaterialShowcaseProps) {
  const featuredCategories = BUSINESS_CONFIG.scrapCategories.filter(
    (c) => c.featured
  );
  const standardCategories = BUSINESS_CONFIG.scrapCategories.filter(
    (c) => !c.featured && c.id !== 'other-metal-scrap'
  );
  const otherCategory = BUSINESS_CONFIG.scrapCategories.find(
    (c) => c.id === 'other-metal-scrap'
  );

  const otherWhatsAppUrl = getMaterialWhatsAppUrl(
    locale,
    dict.materials['other-metal-scrap'].name
  );

  return (
    <section
      id="materials"
      aria-labelledby="materials-heading"
      className="scroll-mt-24 bg-brand-offwhite py-16 sm:py-20 lg:scroll-mt-32 lg:py-24"
    >
      <div className="container-site">
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-green-mid">
                {dict.materialsSection.eyebrow}
              </p>
              <h2
                id="materials-heading"
                className="section-heading mt-3 font-extrabold text-brand-charcoal"
              >
                {dict.materialsSection.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-muted sm:text-lg">
                {dict.materialsSection.description}
              </p>
            </div>

            {showHeaderLink && (
              <Link
                href={`/${locale}/what-we-buy`}
                className="group inline-flex min-h-[46px] shrink-0 items-center gap-2 self-start rounded-industrial border border-brand-green/25 bg-white px-5 py-2.5 text-sm font-bold text-brand-green transition-colors hover:border-brand-green hover:bg-brand-green hover:text-white lg:self-end"
              >
                <span>{dict.materialsSection.exploreAll}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </Reveal>

        {/* Featured Editorial Row: Copper & Iron */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12">
          {featuredCategories.map((cat, idx) => (
            <Reveal key={cat.id} delay={idx * 0.06}>
              <MaterialCard
                category={cat}
                locale={locale}
                dict={dict}
                featured
              />
            </Reveal>
          ))}
        </div>

        {/* Structured Secondary Grid: Aluminum, Steel, Stainless Steel, Brass */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {standardCategories.map((cat, idx) => (
            <Reveal key={cat.id} delay={idx * 0.05}>
              <MaterialCard category={cat} locale={locale} dict={dict} />
            </Reveal>
          ))}
        </div>

        {/* Other Metal Scrap Inquiry Block */}
        {otherCategory && (
          <Reveal delay={0.1}>
            <div
              id="other-metals"
              className="mt-8 scroll-mt-24 overflow-hidden rounded-panel border border-brand-green bg-brand-green text-white shadow-subtle lg:scroll-mt-32"
            >
              <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                <div className="relative h-56 w-full lg:col-span-5 lg:h-full lg:min-h-[240px]">
                  <Image
                    src={otherCategory.image}
                    alt={dict.materials['other-metal-scrap'].imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-brand-green/80 via-brand-green/20 to-transparent lg:bg-gradient-to-l rtl:lg:bg-gradient-to-r"
                    aria-hidden="true"
                  />
                  <span className="absolute start-4 top-4 rounded-md bg-brand-charcoal/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-orange-soft backdrop-blur-sm">
                    {dict.materials['other-metal-scrap'].name}
                  </span>
                </div>

                <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7 lg:flex-row lg:items-center lg:p-10">
                  <div className="max-w-xl">
                    <h3 className="text-2xl font-extrabold text-white sm:text-[26px]">
                      {dict.materialsSection.otherBlockTitle}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
                      {dict.materialsSection.otherBlockBody}
                    </p>
                  </div>

                  <a
                    href={otherWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="request_price"
                    data-scrap-type="other_metal"
                    data-cta-location="material_section_other"
                    className="group inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-industrial bg-brand-orange px-6 py-3 text-sm font-extrabold text-brand-charcoal transition-colors hover:bg-brand-orange-hover"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{dict.materialsSection.otherBlockCta}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
