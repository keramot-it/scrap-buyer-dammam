'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe } from 'lucide-react';
import type { Locale } from '@/config/business';
import { LOCALE_COOKIE } from '@/i18n/config';
import { trackEvent } from '@/lib/gtm';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  ariaLabel: string;
  variant?: 'light' | 'dark' | 'subtle';
  className?: string;
}

export function LanguageSwitcher({
  locale,
  label,
  ariaLabel,
  variant = 'light',
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}`;
  const targetLocale: Locale = locale === 'en' ? 'ar' : 'en';

  const segments = pathname.split('/').filter(Boolean);
  if (segments[0] === 'en' || segments[0] === 'ar') {
    segments[0] = targetLocale;
  } else {
    segments.unshift(targetLocale);
  }
  const targetHref = `/${segments.join('/')}`;

  const handleClick = () => {
    document.cookie = `${LOCALE_COOKIE}=${targetLocale}; path=/; max-age=31536000; SameSite=Lax`;
    trackEvent('language_switch', {
      language_from: locale,
      language_to: targetLocale,
    });
  };

  return (
    <Link
      href={targetHref}
      hrefLang={targetLocale}
      onClick={handleClick}
      aria-label={ariaLabel}
      className={cn(
        'inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-industrial px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 sm:text-sm',
        variant === 'light' &&
          'border border-brand-border bg-white text-brand-text hover:border-brand-green hover:bg-brand-offwhite',
        variant === 'dark' &&
          'border border-white/20 bg-white/5 text-white hover:border-brand-orange hover:bg-white/10',
        variant === 'subtle' &&
          'border border-brand-border/80 bg-brand-offwhite text-brand-text hover:border-brand-green',
        className
      )}
    >
      <Globe
        className={cn(
          'hidden h-4 w-4 shrink-0 sm:block',
          variant === 'dark' ? 'text-brand-orange-soft' : 'text-brand-green-mid'
        )}
        aria-hidden="true"
      />
      <span lang={targetLocale}>{label}</span>
    </Link>
  );
}
