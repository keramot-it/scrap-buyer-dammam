import Image from 'next/image';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, type Locale } from '@/config/business';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { getGeneralWhatsAppUrl } from '@/lib/whatsapp';
import { Reveal } from './MotionPrimitives';

interface ContactCTAProps {
  locale: Locale;
  dict: Dictionary;
  whatsappHref?: string;
  customHeading?: string;
  customDescription?: string;
  ctaLocation?: string;
  scrapType?: string;
}

export function ContactCTA({
  locale,
  dict,
  whatsappHref,
  customHeading,
  customDescription,
  ctaLocation = 'final_cta',
  scrapType,
}: ContactCTAProps) {
  const url = whatsappHref ?? getGeneralWhatsAppUrl(locale);

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative isolate overflow-hidden bg-brand-charcoal py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/cta-metal-texture.jpg"
          alt={dict.finalCta.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071F19]/95 via-[#0B3D32]/88 to-[#101C19]/85" />
      </div>

      <div className="container-site">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange-soft">
              {dict.finalCta.eyebrow}
            </p>
            <h2
              id="final-cta-heading"
              className="section-heading mt-3 font-extrabold text-white"
            >
              {customHeading ?? dict.finalCta.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {customDescription ?? dict.finalCta.description}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp"
                data-cta-location={ctaLocation}
                data-scrap-type={scrapType}
                className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-industrial bg-brand-orange px-7 py-3.5 text-base font-extrabold text-brand-charcoal shadow-elevated transition-colors hover:bg-brand-orange-hover sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{dict.finalCta.whatsappCta}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href={BUSINESS_CONFIG.telHref}
                data-track="phone"
                data-cta-location={ctaLocation}
                data-scrap-type={scrapType}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-industrial border border-white/30 bg-brand-charcoal/50 px-7 py-3.5 text-base font-bold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-brand-charcoal sm:w-auto"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-orange-soft" aria-hidden="true" />
                <span>{dict.finalCta.callCtaPrefix}</span>
                <span dir="ltr" className="tabular-nums font-extrabold">
                  {BUSINESS_CONFIG.displayPhoneNumber}
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
