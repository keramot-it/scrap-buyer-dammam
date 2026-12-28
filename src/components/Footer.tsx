import Link from 'next/link';
import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, DETAIL_MATERIAL_SLUGS, type Locale } from '@/config/business';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { getGeneralWhatsAppUrl } from '@/lib/whatsapp';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ScrollToTopButton } from './ScrollToTopButton';

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const base = `/${locale}`;
  const whatsappUrl = getGeneralWhatsAppUrl(locale);
  const currentYear = Math.max(2027, new Date().getUTCFullYear());

  return (
    <footer className="bg-brand-charcoal text-white border-t border-white/10 pb-24 lg:pb-0">
      <div className="container-site pt-16 pb-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href={base}
              aria-label={BUSINESS_CONFIG.businessName[locale]}
              className="inline-block"
            >
              <Logo locale={locale} variant="light" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              {dict.footer.description}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {BUSINESS_CONFIG.serviceAreas.map((area) => (
                <span
                  key={area.id}
                  className="inline-flex items-center rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold text-white/85"
                >
                  {area.name[locale]}
                </span>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange-soft">
              {dict.footer.navHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href={base}
                  className="text-white/80 transition-colors hover:text-white"
                >
                  {dict.header.navHome}
                </Link>
              </li>
              <li>
                <Link
                  href={`${base}/about`}
                  className="text-white/80 transition-colors hover:text-white"
                >
                  {dict.header.navAbout}
                </Link>
              </li>
              <li>
                <Link
                  href={`${base}/what-we-buy`}
                  className="text-white/80 transition-colors hover:text-white"
                >
                  {dict.header.navWhatWeBuy}
                </Link>
              </li>
              <li>
                <Link
                  href={`${base}/service-areas`}
                  className="text-white/80 transition-colors hover:text-white"
                >
                  {dict.header.navServiceAreas}
                </Link>
              </li>
              <li>
                <Link
                  href={`${base}/contact`}
                  className="text-white/80 transition-colors hover:text-white"
                >
                  {dict.header.navContact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: What We Buy */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange-soft">
              {dict.footer.materialsHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {DETAIL_MATERIAL_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`${base}/what-we-buy/${slug}`}
                    className="text-white/80 transition-colors hover:text-white"
                  >
                    {dict.materials[slug].name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Coverage */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange-soft">
              {dict.footer.contactHeading}
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={BUSINESS_CONFIG.telHref}
                  data-track="phone"
                  data-cta-location="footer"
                  className="group flex items-start gap-3 text-white/85 transition-colors hover:text-white"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange-soft"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-xs text-white/60">
                      {dict.common.phoneLabel}
                    </span>
                    <span
                      dir="ltr"
                      className="inline-block font-bold tabular-nums text-white group-hover:text-brand-orange-soft"
                    >
                      {BUSINESS_CONFIG.displayPhoneNumber}
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp"
                  data-cta-location="footer"
                  className="group flex items-start gap-3 text-white/85 transition-colors hover:text-white"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange-soft"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-xs text-white/60">
                      {dict.common.whatsappLabel}
                    </span>
                    <span className="font-semibold text-white group-hover:text-brand-orange-soft">
                      {dict.common.chatOnWhatsApp}
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={BUSINESS_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="facebook"
                  data-cta-location="footer"
                  className="group flex items-start gap-3 text-white/85 transition-colors hover:text-white"
                >
                  <ExternalLink
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange-soft rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-xs text-white/60">
                      {dict.common.facebookLabel}
                    </span>
                    <span className="font-semibold text-white group-hover:text-brand-orange-soft">
                      {dict.common.visitFacebook}
                    </span>
                  </span>
                </a>
              </li>

              <li className="flex items-start gap-3 text-white/85">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange-soft"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-xs text-white/60">
                    {dict.common.basedInLabel}
                  </span>
                  <span className="font-medium text-white">
                    {BUSINESS_CONFIG.basedIn[locale]}
                  </span>
                  <span className="mt-1 block text-xs text-white/65">
                    {dict.footer.serviceAreasLabel}: {dict.hero.coverageTag}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3.5 sm:gap-y-1">
            <p className="text-xs text-white/65">
              © {currentYear} {BUSINESS_CONFIG.businessName[locale]}.{' '}
              {dict.footer.rightsReserved}
            </p>
            <span
              className="hidden text-white/25 sm:inline"
              aria-hidden="true"
            >
              |
            </span>
            <p className="text-xs text-white/65">
              {dict.footer.developedBy}{' '}
              <a
                href={BUSINESS_CONFIG.developerCredit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-white/90 underline decoration-white/25 underline-offset-4 transition-colors hover:text-brand-orange-soft hover:decoration-brand-orange-soft"
              >
                <span dir="ltr">{BUSINESS_CONFIG.developerCredit.name}</span>
                <ExternalLink
                  className="h-3 w-3 shrink-0 opacity-75 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LanguageSwitcher
              locale={locale}
              label={dict.common.otherLanguageLabel}
              ariaLabel={dict.common.switchLanguage}
              variant="dark"
            />
            <ScrollToTopButton label={dict.common.backToTop} />
          </div>
        </div>
      </div>
    </footer>
  );
}
