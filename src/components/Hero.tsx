import Image from 'next/image';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, type Locale } from '@/config/business';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { getGeneralWhatsAppUrl } from '@/lib/whatsapp';

interface HeroProps {
  locale: Locale;
  dict: Dictionary;
}

export function Hero({ locale, dict }: HeroProps) {
  const whatsappUrl = getGeneralWhatsAppUrl(locale);
  const isArabic = locale === 'ar';

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-brand-charcoal text-white"
    >
      {/* Full-bleed Industrial Photography */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-scrap-yard.jpg"
          alt={dict.hero.imageAlt}
          fill
          priority
          quality={88}
          sizes="100vw"
          className={`object-cover object-center ${
            isArabic ? '-scale-x-100' : ''
          }`}
        />
        {/* Directional dark green/charcoal gradient scrim for crisp contrast */}
        <div
          className={`absolute inset-0 ${
            isArabic
              ? 'bg-gradient-to-l from-[#071D18]/95 via-[#0B3D32]/84 to-[#101C19]/35'
              : 'bg-gradient-to-r from-[#071D18]/95 via-[#0B3D32]/84 to-[#101C19]/35'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071D18]/80 via-transparent to-[#071D18]/45" />
      </div>

      {/* Subtle Technical Grid & Fabrication Alignment Lines */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-industrial-grid-dark opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 start-[max(1rem,calc((100%-1320px)/2))] hidden w-px bg-white/10 xl:block"
        aria-hidden="true"
      />

      <div className="container-site relative flex min-h-[540px] flex-col justify-center py-14 sm:min-h-[590px] sm:py-20 lg:min-h-[630px] lg:py-24">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2.5 border-s-2 border-brand-orange ps-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-orange-soft sm:text-[13px]">
            <span>{dict.hero.eyebrow}</span>
          </div>

          <h1
            id="hero-heading"
            className="hero-display font-extrabold text-white"
          >
            <span className="block">{dict.hero.headingLine1}</span>
            <span className="mt-1 block text-brand-orange-soft">
              {dict.hero.headingLine2}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            {dict.hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp"
              data-cta-location="hero"
              className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-industrial bg-brand-orange px-6 py-3.5 text-base font-extrabold text-brand-charcoal shadow-elevated transition-all duration-200 hover:bg-brand-orange-hover"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{dict.hero.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href={BUSINESS_CONFIG.telHref}
              data-track="phone"
              data-cta-location="hero"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-industrial border border-white/30 bg-brand-charcoal/55 px-6 py-3.5 text-base font-bold text-white backdrop-blur-sm transition-colors duration-200 hover:border-white hover:bg-white hover:text-brand-charcoal"
            >
              <Phone
                className="h-4 w-4 shrink-0 text-brand-orange-soft"
                aria-hidden="true"
              />
              <span>{dict.hero.secondaryCta}</span>
            </a>
          </div>

          {/* Verified Direct Phone & Cities Strip */}
          <div className="mt-9 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:gap-8">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
                {dict.hero.directPhoneLabel}
              </span>
              <a
                href={BUSINESS_CONFIG.telHref}
                dir="ltr"
                data-track="phone"
                data-cta-location="hero_phone_strip"
                className="mt-0.5 inline-block text-lg font-extrabold tabular-nums text-white transition-colors hover:text-brand-orange-soft sm:text-xl"
              >
                {BUSINESS_CONFIG.displayPhoneNumber}
              </a>
            </div>

            <span
              className="hidden h-9 w-px bg-white/15 sm:block"
              aria-hidden="true"
            />

            <div className="flex items-center gap-2 text-sm font-semibold text-white/90">
              <MapPin
                className="h-4 w-4 shrink-0 text-brand-orange-soft"
                aria-hidden="true"
              />
              <span>{dict.hero.coverageTag}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom crisp architectural accent border (mirrored for RTL) */}
      <div
        className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r rtl:bg-gradient-to-l from-brand-orange via-brand-green-mid to-brand-green"
        aria-hidden="true"
      />
    </section>
  );
}
