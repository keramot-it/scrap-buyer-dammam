'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
  MessageCircle,
  Phone,
  X,
  MapPin,
} from 'lucide-react';
import { BUSINESS_CONFIG, type Locale } from '@/config/business';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { getGeneralWhatsAppUrl } from '@/lib/whatsapp';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { cn } from '@/lib/utils';

interface MobileMenuProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  locale: Locale;
  dict: Dictionary;
}

export function MobileMenu({
  id,
  isOpen,
  onClose,
  locale,
  dict,
}: MobileMenuProps) {
  const pathname = usePathname();
  const [materialsExpanded, setMaterialsExpanded] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (!drawerRef.current.contains(active)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const whatsappUrl = getGeneralWhatsAppUrl(locale);
  const base = `/${locale}`;

  const navLinks = [
    { href: base, label: dict.header.navHome, exact: true },
    { href: `${base}/about`, label: dict.header.navAbout },
    { href: `${base}/service-areas`, label: dict.header.navServiceAreas },
    { href: `${base}/contact`, label: dict.header.navContact },
  ];

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname?.startsWith(href);
  };

  return (
    <div
      id={id}
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={dict.aria.mobileDialog}
    >
      <div
        className="fixed inset-0 bg-brand-charcoal/70 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={drawerRef}
        className="fixed inset-y-0 end-0 flex w-full max-w-[360px] flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-brand-border px-5 py-4">
          <Link
            href={base}
            onClick={onClose}
            aria-label={BUSINESS_CONFIG.businessName[locale]}
          >
            <Logo locale={locale} variant="dark" compact />
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={dict.common.closeMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-industrial border border-brand-border text-brand-text hover:bg-brand-offwhite"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav
          className="flex-1 overflow-y-auto px-5 py-5"
          aria-label={dict.aria.mobileNav}
        >
          <ul className="space-y-1">
            {navLinks.slice(0, 2).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={
                    isActive(item.href, item.exact) ? 'page' : undefined
                  }
                  className={cn(
                    'flex min-h-[48px] items-center rounded-industrial px-3.5 text-base font-semibold transition-colors',
                    isActive(item.href, item.exact)
                      ? 'bg-brand-green/10 text-brand-green'
                      : 'text-brand-text hover:bg-brand-offwhite'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}

            <li>
              <div className="rounded-industrial border border-brand-border/80 bg-brand-offwhite/60">
                <div className="flex items-center">
                  <Link
                    href={`${base}/what-we-buy`}
                    onClick={onClose}
                    aria-current={
                      pathname === `${base}/what-we-buy` ? 'page' : undefined
                    }
                    className={cn(
                      'flex min-h-[48px] flex-1 items-center px-3.5 text-base font-semibold',
                      pathname?.startsWith(`${base}/what-we-buy`)
                        ? 'text-brand-green'
                        : 'text-brand-text'
                    )}
                  >
                    {dict.header.navWhatWeBuy}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMaterialsExpanded((prev) => !prev)}
                    aria-expanded={materialsExpanded}
                    aria-controls="mobile-materials-submenu"
                    aria-label={dict.aria.whatWeBuySubmenu}
                    className="inline-flex h-12 w-12 items-center justify-center text-brand-muted hover:text-brand-green"
                  >
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 transition-transform duration-200',
                        materialsExpanded && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {materialsExpanded && (
                  <ul
                    id="mobile-materials-submenu"
                    className="border-t border-brand-border px-2 py-2 space-y-0.5"
                  >
                    {BUSINESS_CONFIG.scrapCategories.map((cat) => {
                      const target = cat.hasDetailPage
                        ? `${base}/what-we-buy/${cat.id}`
                        : `${base}/what-we-buy#other-metals`;
                      return (
                        <li key={cat.id}>
                          <Link
                            href={target}
                            onClick={onClose}
                            className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium text-brand-text hover:bg-white hover:text-brand-green"
                          >
                            <span>{dict.materials[cat.id].name}</span>
                            <span
                              dir="ltr"
                              className="font-mono text-xs font-bold text-brand-green-mid"
                            >
                              {cat.symbol}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </li>

            {navLinks.slice(2).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={
                    isActive(item.href, item.exact) ? 'page' : undefined
                  }
                  className={cn(
                    'flex min-h-[48px] items-center rounded-industrial px-3.5 text-base font-semibold transition-colors',
                    isActive(item.href, item.exact)
                      ? 'bg-brand-green/10 text-brand-green'
                      : 'text-brand-text hover:bg-brand-offwhite'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between border-t border-brand-border pt-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-muted">
              <MapPin className="h-4 w-4 text-brand-orange-deep" aria-hidden="true" />
              {dict.hero.coverageTag}
            </span>
            <LanguageSwitcher
              locale={locale}
              label={dict.common.otherLanguageLabel}
              ariaLabel={dict.common.switchLanguage}
              variant="subtle"
            />
          </div>
        </nav>

        <div className="border-t border-brand-border bg-brand-offwhite p-4 space-y-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp"
            data-cta-location="mobile_menu"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-industrial bg-brand-orange px-4 text-sm font-extrabold text-brand-charcoal transition-colors hover:bg-brand-orange-hover"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{dict.common.getQuoteWhatsApp}</span>
          </a>
          <a
            href={BUSINESS_CONFIG.telHref}
            data-track="phone"
            data-cta-location="mobile_menu"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-industrial bg-brand-green px-4 text-sm font-bold text-white transition-colors hover:bg-brand-green-mid"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{dict.common.callNow}</span>
            <span dir="ltr" className="tabular-nums opacity-90">
              {BUSINESS_CONFIG.displayPhoneNumber}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
