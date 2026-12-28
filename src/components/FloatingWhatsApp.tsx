'use client';

import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type { Locale } from '@/config/business';
import { getGeneralWhatsAppUrl } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';

interface FloatingWhatsAppProps {
  locale: Locale;
  label: string;
}

export function FloatingWhatsApp({ locale, label }: FloatingWhatsAppProps) {
  const [visible, setVisible] = useState(false);
  const whatsappUrl = getGeneralWhatsAppUrl(locale);

  useEffect(() => {
    let footerInView = false;

    const updateVisibility = () => {
      const scrolledEnough = window.scrollY > 360;
      setVisible(scrolledEnough && !footerInView);
    };

    const footerEl = document.querySelector('footer');
    let observer: IntersectionObserver | null = null;

    if (footerEl && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          footerInView = entries[0]?.isIntersecting ?? false;
          updateVisibility();
        },
        { threshold: 0.05 }
      );
      observer.observe(footerEl);
    }

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', updateVisibility);
    };
  }, []);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp"
      data-cta-location="floating_whatsapp"
      aria-label={label}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        'fixed bottom-5 end-5 z-30 hidden items-center gap-2.5 rounded-industrial border border-white/15 bg-brand-green px-3.5 py-2.5 text-sm font-bold text-white shadow-elevated transition-all duration-300 hover:bg-brand-green-mid lg:inline-flex',
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      )}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-orange text-brand-charcoal">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </span>
      <span>{label}</span>
    </a>
  );
}
