import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import type { Locale } from '@/config/business';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { Reveal } from './MotionPrimitives';

interface AboutSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export function AboutSection({ locale, dict }: AboutSectionProps) {
  return (
    <section
      aria-labelledby="about-heading"
      className="border-y border-brand-border bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Framed Photography */}
          <Reveal className="lg:col-span-5">
            <div className="relative">
              {/* Restrained architectural offset frame */}
              <div
                className="pointer-events-none absolute -bottom-3 -end-3 hidden h-full w-full rounded-panel border border-brand-green/25 sm:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-panel border border-brand-border bg-brand-charcoal shadow-subtle">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/about-industrial-metals.jpg"
                    alt={dict.aboutSection.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-white/10 bg-brand-charcoal px-4 py-3 text-xs text-white/80">
                  <span>{dict.aboutSection.caption}</span>
                  <span className="h-2 w-2 rounded-full bg-brand-orange shrink-0" aria-hidden="true" />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Content Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-green-mid">
              {dict.aboutSection.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="section-heading mt-3 font-extrabold text-brand-charcoal"
            >
              {dict.aboutSection.heading}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-brand-muted sm:text-lg">
              <p>{dict.aboutSection.paragraph1}</p>
              <p>{dict.aboutSection.paragraph2}</p>
            </div>

            <ul className="mt-7 grid grid-cols-1 gap-3 border-y border-brand-border py-6 sm:grid-cols-2 sm:gap-4">
              {dict.aboutSection.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-semibold text-brand-charcoal sm:text-[15px]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-brand-green text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <Link
                href={`/${locale}/about`}
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-industrial bg-brand-green px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-green-mid"
              >
                <span>{dict.aboutSection.cta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
