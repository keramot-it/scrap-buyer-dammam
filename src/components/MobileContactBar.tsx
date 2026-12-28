import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, type Locale } from '@/config/business';
import { getGeneralWhatsAppUrl } from '@/lib/whatsapp';

interface MobileContactBarProps {
  locale: Locale;
  callLabel: string;
  whatsappLabel: string;
  ariaLabel: string;
}

export function MobileContactBar({
  locale,
  callLabel,
  whatsappLabel,
  ariaLabel,
}: MobileContactBarProps) {
  const whatsappUrl = getGeneralWhatsAppUrl(locale);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-brand-border bg-white/95 px-3 pt-2.5 pb-safe shadow-[0_-6px_24px_rgba(16,28,25,0.1)] backdrop-blur-md lg:hidden"
      role="region"
      aria-label={ariaLabel}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={BUSINESS_CONFIG.telHref}
          data-track="phone"
          data-cta-location="mobile_sticky_bar"
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-industrial bg-brand-green px-3 text-sm font-bold text-white transition-colors active:bg-brand-green-mid"
        >
          <Phone className="h-4 w-4 shrink-0 text-brand-orange" aria-hidden="true" />
          <span>{callLabel}</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp"
          data-cta-location="mobile_sticky_bar"
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-industrial bg-brand-orange px-3 text-sm font-extrabold text-brand-charcoal transition-colors active:bg-brand-orange-hover"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{whatsappLabel}</span>
        </a>
      </div>
    </div>
  );
}
