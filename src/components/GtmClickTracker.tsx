'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/gtm';

const TRACK_EVENT_MAP: Record<string, string> = {
  whatsapp: 'whatsapp_click',
  phone: 'phone_click',
  quote_cta: 'quote_cta_click',
  request_price: 'request_price_click',
  facebook: 'facebook_click',
  email: 'email_click',
};

export function GtmClickTracker() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const rawTarget = e.target;
      const target =
        rawTarget instanceof Element
          ? rawTarget
          : rawTarget instanceof Node
            ? rawTarget.parentElement
            : null;

      const el = target?.closest<HTMLElement>('[data-track]');
      if (!el) return;

      const type = el.dataset.track;
      if (!type) return;

      const eventName = TRACK_EVENT_MAP[type];
      if (!eventName) return;

      const contactMethod =
        type === 'whatsapp'
          ? 'whatsapp'
          : type === 'phone'
            ? 'phone'
            : type === 'email'
              ? 'email'
              : undefined;

      trackEvent(eventName, {
        cta_location: el.dataset.ctaLocation || 'unknown',
        contact_method: contactMethod,
        scrap_type: el.dataset.scrapType || undefined,
        service_city: el.dataset.serviceCity || undefined,
      });
    };

    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
    };
  }, []);

  return null;
}

export default GtmClickTracker;
