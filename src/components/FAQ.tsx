'use client';

import { Fragment, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { Reveal } from './MotionPrimitives';
import { cn } from '@/lib/utils';

interface FAQProps {
  dict: Dictionary;
}

const WHATSAPP_DISPLAY_HOST = BUSINESS_CONFIG.whatsappBaseUrl.replace(
  /^https?:\/\//,
  ''
);

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const CONTACT_TOKEN_REGEX = new RegExp(
  `(${escapeRegex(BUSINESS_CONFIG.displayPhoneNumber)}|${escapeRegex(WHATSAPP_DISPLAY_HOST)})`,
  'g'
);

function renderAnswerWithLtrContacts(answer: string) {
  const parts = answer.split(CONTACT_TOKEN_REGEX);
  return parts.map((part, i) => {
    if (part === BUSINESS_CONFIG.displayPhoneNumber) {
      return (
        <a
          key={i}
          href={BUSINESS_CONFIG.telHref}
          dir="ltr"
          data-track="phone"
          data-cta-location="faq"
          className="inline-block font-bold text-brand-green underline underline-offset-2 tabular-nums hover:text-brand-orange-deep"
        >
          {part}
        </a>
      );
    }
    if (part === WHATSAPP_DISPLAY_HOST) {
      return (
        <a
          key={i}
          href={BUSINESS_CONFIG.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
          data-track="whatsapp"
          data-cta-location="faq"
          className="inline-block font-bold text-brand-green underline underline-offset-2 hover:text-brand-orange-deep"
        >
          {part}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function FAQ({ dict }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 border-t border-brand-border bg-white py-16 sm:py-20 lg:scroll-mt-32 lg:py-24"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-green-mid">
              {dict.faq.eyebrow}
            </p>
            <h2
              id="faq-heading"
              className="section-heading mt-3 font-extrabold text-brand-charcoal"
            >
              {dict.faq.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">
              {dict.faq.subtitle}
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="divide-y divide-brand-border border-y border-brand-border">
              {dict.faq.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${idx}`;
                const buttonId = `faq-button-${idx}`;

                return (
                  <div key={item.question}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-start transition-colors hover:text-brand-green"
                      >
                        <span className="text-base font-bold text-brand-charcoal sm:text-lg">
                          {item.question}
                        </span>
                        <span
                          className={cn(
                            'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200',
                            isOpen
                              ? 'border-brand-green bg-brand-green text-white'
                              : 'border-brand-border bg-brand-offwhite text-brand-charcoal'
                          )}
                        >
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 transition-transform duration-200',
                              isOpen && 'rotate-180'
                            )}
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="pb-6 pe-8 text-sm leading-relaxed text-brand-muted sm:text-base"
                    >
                      {renderAnswerWithLtrContacts(item.answer)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
