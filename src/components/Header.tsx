'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS_CONFIG, type Locale } from '@/config/business';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { getGeneralWhatsAppUrl } from '@/lib/whatsapp';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';
import { cn } from '@/lib/utils';

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownToggleRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    window.setTimeout(() => {
      menuButtonRef.current?.focus();
    }, 20);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handleOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        dropdownToggleRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [dropdownOpen]);

  const base = `/${locale}`;
  const whatsappUrl = getGeneralWhatsAppUrl(locale);

  const isActive = (href: string, exact = false) => {
    if (!pathname) return false;
    return exact ? pathname === href : pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full">
        {/* Compact Top Utility Bar (Desktop) */}
        <div className="hidden bg-brand-charcoal text-white/85 lg:block border-b border-white/10">
          <div className="container-site flex h-10 items-center justify-between text-xs font-medium">
            <div className="flex items-center gap-2">
              <MapPin
                className="h-3.5 w-3.5 text-brand-orange-soft shrink-0"
                aria-hidden="true"
              />
              <span>{dict.header.utilityServing}</span>
            </div>
            <div className="flex items-center gap-5">
              <a
                href={BUSINESS_CONFIG.telHref}
                data-track="phone"
                data-cta-location="header_top_bar"
                className="inline-flex items-center gap-1.5 text-white/90 transition-colors hover:text-brand-orange-soft"
              >
                <Phone
                  className="h-3.5 w-3.5 text-brand-orange-soft"
                  aria-hidden="true"
                />
                <span dir="ltr" className="tabular-nums font-semibold">
                  {BUSINESS_CONFIG.displayPhoneNumber}
                </span>
              </a>
              <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp"
                data-cta-location="header"
                className="inline-flex items-center gap-1.5 text-white/90 transition-colors hover:text-brand-orange-soft"
              >
                <MessageCircle
                  className="h-3.5 w-3.5 text-brand-orange-soft"
                  aria-hidden="true"
                />
                <span>{dict.common.whatsappNow}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div
          className={cn(
            'w-full border-b transition-all duration-300',
            scrolled
              ? 'border-brand-border bg-white/95 shadow-header backdrop-blur-md'
              : 'border-brand-border/80 bg-white'
          )}
        >
          <div
            className={cn(
              'container-site flex items-center justify-between gap-2 transition-[height] duration-300 sm:gap-3',
              scrolled ? 'h-16' : 'h-[72px]'
            )}
          >
            {/* Brand Logo */}
            <Link
              href={base}
              className="min-w-0 flex-1 sm:flex-none rounded-lg"
              aria-label={BUSINESS_CONFIG.businessName[locale]}
            >
              <Logo
                locale={locale}
                variant="dark"
                compact={scrolled}
                hideSubtitleOnMobile
              />
            </Link>

            {/* Desktop Center Navigation */}
            <nav
              aria-label={dict.aria.mainNav}
              className="hidden items-center gap-1 lg:flex"
            >
              <Link
                href={base}
                aria-current={isActive(base, true) ? 'page' : undefined}
                className={cn(
                  'rounded-industrial px-3.5 py-2 text-sm font-semibold transition-colors',
                  isActive(base, true)
                    ? 'bg-brand-green/10 text-brand-green'
                    : 'text-brand-text hover:bg-brand-offwhite hover:text-brand-green'
                )}
              >
                {dict.header.navHome}
              </Link>

              <Link
                href={`${base}/about`}
                aria-current={isActive(`${base}/about`) ? 'page' : undefined}
                className={cn(
                  'rounded-industrial px-3.5 py-2 text-sm font-semibold transition-colors',
                  isActive(`${base}/about`)
                    ? 'bg-brand-green/10 text-brand-green'
                    : 'text-brand-text hover:bg-brand-offwhite hover:text-brand-green'
                )}
              >
                {dict.header.navAbout}
              </Link>

              {/* What We Buy Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
                onBlur={(e) => {
                  if (
                    dropdownRef.current &&
                    !dropdownRef.current.contains(e.relatedTarget as Node | null)
                  ) {
                    setDropdownOpen(false);
                  }
                }}
              >
                <div className="inline-flex items-center">
                  <Link
                    href={`${base}/what-we-buy`}
                    aria-current={
                      pathname === `${base}/what-we-buy` ? 'page' : undefined
                    }
                    className={cn(
                      'inline-flex items-center gap-1 rounded-industrial px-3.5 py-2 text-sm font-semibold transition-colors',
                      isActive(`${base}/what-we-buy`)
                        ? 'bg-brand-green/10 text-brand-green'
                        : 'text-brand-text hover:bg-brand-offwhite hover:text-brand-green'
                    )}
                  >
                    <span>{dict.header.navWhatWeBuy}</span>
                  </Link>
                  <button
                    ref={dropdownToggleRef}
                    type="button"
                    onClick={() => setDropdownOpen((o) => !o)}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    aria-controls="desktop-materials-menu"
                    aria-label={dict.aria.whatWeBuySubmenu}
                    className="inline-flex h-9 w-8 items-center justify-center rounded-md text-brand-muted hover:text-brand-green"
                  >
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-200',
                        dropdownOpen && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {dropdownOpen && (
                  <div
                    id="desktop-materials-menu"
                    className="absolute start-0 top-full pt-2"
                  >
                    <div className="w-[420px] rounded-panel border border-brand-border bg-white p-4 shadow-elevated">
                      <div className="mb-3 flex items-center justify-between border-b border-brand-border pb-2.5">
                        <p className="text-xs font-semibold text-brand-muted">
                          {dict.header.dropdownSubtitle}
                        </p>
                      </div>
                      <ul className="grid grid-cols-2 gap-1.5">
                        {BUSINESS_CONFIG.scrapCategories.map((cat) => {
                          const target = cat.hasDetailPage
                            ? `${base}/what-we-buy/${cat.id}`
                            : `${base}/what-we-buy#other-metals`;
                          return (
                            <li key={cat.id}>
                              <Link
                                href={target}
                                onClick={() => setDropdownOpen(false)}
                                className="group flex items-center gap-2.5 rounded-industrial p-2.5 transition-colors hover:bg-brand-offwhite"
                              >
                                <span
                                  dir="ltr"
                                  className="flex h-8 min-w-[34px] shrink-0 items-center justify-center rounded-lg bg-brand-green/10 px-1.5 font-mono text-[11px] font-extrabold text-brand-green transition-colors group-hover:bg-brand-green group-hover:text-white"
                                >
                                  {cat.symbol}
                                </span>
                                <span className="text-sm font-semibold text-brand-text group-hover:text-brand-green">
                                  {dict.materials[cat.id].name}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="mt-3 border-t border-brand-border pt-3">
                        <Link
                          href={`${base}/what-we-buy`}
                          onClick={() => setDropdownOpen(false)}
                          className="group inline-flex items-center gap-1.5 text-xs font-bold text-brand-green hover:text-brand-orange-deep"
                        >
                          <span>{dict.header.allMaterialsLink}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href={`${base}/service-areas`}
                aria-current={
                  isActive(`${base}/service-areas`) ? 'page' : undefined
                }
                className={cn(
                  'rounded-industrial px-3.5 py-2 text-sm font-semibold transition-colors',
                  isActive(`${base}/service-areas`)
                    ? 'bg-brand-green/10 text-brand-green'
                    : 'text-brand-text hover:bg-brand-offwhite hover:text-brand-green'
                )}
              >
                {dict.header.navServiceAreas}
              </Link>

              <Link
                href={`${base}/contact`}
                aria-current={isActive(`${base}/contact`) ? 'page' : undefined}
                className={cn(
                  'rounded-industrial px-3.5 py-2 text-sm font-semibold transition-colors',
                  isActive(`${base}/contact`)
                    ? 'bg-brand-green/10 text-brand-green'
                    : 'text-brand-text hover:bg-brand-offwhite hover:text-brand-green'
                )}
              >
                {dict.header.navContact}
              </Link>
            </nav>

            {/* Right / End Controls */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
              <LanguageSwitcher
                locale={locale}
                label={dict.common.otherLanguageLabel}
                ariaLabel={dict.common.switchLanguage}
                variant="light"
              />

              <a
                href={BUSINESS_CONFIG.telHref}
                data-track="phone"
                data-cta-location="header"
                className="hidden min-h-[44px] items-center gap-2 rounded-industrial bg-brand-green px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-green-mid lg:inline-flex"
              >
                <Phone
                  className="h-4 w-4 text-brand-orange-soft shrink-0"
                  aria-hidden="true"
                />
                <span>{dict.common.callNow}</span>
              </a>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label={dict.common.menu}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-industrial border border-brand-border bg-white text-brand-text transition-colors hover:bg-brand-offwhite lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        id="mobile-navigation-drawer"
        isOpen={mobileOpen}
        onClose={closeMobile}
        locale={locale}
        dict={dict}
      />
    </>
  );
}
