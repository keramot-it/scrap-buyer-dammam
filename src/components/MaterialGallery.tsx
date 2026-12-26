'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { Locale } from '@/config/business';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { Reveal } from './MotionPrimitives';
import { cn } from '@/lib/utils';

interface MaterialGalleryProps {
  locale: Locale;
  dict: Dictionary;
}

export function MaterialGallery({ locale, dict }: MaterialGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const items = dict.gallery.items;
  const total = items.length;
  const isArabic = locale === 'ar';
  const isOpen = activeIndex !== null;

  const openLightbox = (idx: number, triggerEl: HTMLElement) => {
    triggerRef.current = triggerEl;
    setActiveIndex(idx);
  };

  const close = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
  }, [total]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  // Lifecycle effect: lock body scroll, focus close button ONLY on initial open, restore focus on close
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  // Keyboard navigation & focus trap effect
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        return;
      }

      if (e.key === 'ArrowRight') {
        if (isArabic) showPrev();
        else showNext();
        return;
      }

      if (e.key === 'ArrowLeft') {
        if (isArabic) showNext();
        else showPrev();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (!dialogRef.current.contains(active)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, close, isArabic, showNext, showPrev]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      aria-labelledby="gallery-heading"
      className="bg-brand-offwhite py-16 sm:py-20 lg:py-24"
    >
      <div className="container-site">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-green-mid">
                {dict.gallery.eyebrow}
              </p>
              <h2
                id="gallery-heading"
                className="section-heading mt-3 font-extrabold text-brand-charcoal"
              >
                {dict.gallery.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-brand-muted sm:text-lg">
                {dict.gallery.description}
              </p>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-brand-muted lg:text-end">
              {dict.gallery.disclaimer}
            </p>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {items.map((item, idx) => {
            const isWide = item.span === 'wide';
            return (
              <Reveal
                key={`${item.src}-${idx}`}
                delay={idx * 0.04}
                className={cn(
                  isWide ? 'sm:col-span-2 lg:col-span-6' : 'lg:col-span-3'
                )}
              >
                <button
                  type="button"
                  onClick={(e) => openLightbox(idx, e.currentTarget)}
                  aria-label={`${dict.gallery.openLightboxLabel}: ${item.title}`}
                  className="group relative block h-64 w-full overflow-hidden rounded-panel border border-brand-border bg-brand-charcoal text-start shadow-subtle sm:h-72"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={
                      isWide
                        ? '(max-width: 1024px) 100vw, 50vw'
                        : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
                    }
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/85 via-brand-charcoal/20 to-transparent"
                    aria-hidden="true"
                  />

                  <span className="absolute end-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-charcoal/70 text-white opacity-90 backdrop-blur-sm transition-colors group-hover:bg-brand-orange group-hover:text-brand-charcoal">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>

                  <div className="absolute inset-x-4 bottom-4">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-[0.14em] text-brand-orange-soft">
                      {dict.common.materialExampleBadge}
                    </span>
                    <p className="mt-0.5 text-base font-extrabold text-white">
                      {item.title}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal with Focus Trap & Restoration */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-charcoal/92 p-4 backdrop-blur-sm sm:p-8"
          onClick={close}
        >
          <div
            ref={dialogRef}
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-panel border border-white/15 bg-brand-charcoal text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) > 45) {
                if (delta > 0) {
                  if (isArabic) showNext();
                  else showPrev();
                } else {
                  if (isArabic) showPrev();
                  else showNext();
                }
              }
            }}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span
                  dir="ltr"
                  className="font-mono text-xs font-bold text-brand-orange-soft tabular-nums"
                >
                  {activeIndex + 1} / {total}
                </span>
                <span className="text-sm font-bold text-white">
                  {activeItem.title}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={close}
                aria-label={dict.gallery.closeLightbox}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-brand-orange-soft hover:text-brand-orange-soft"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative aspect-[4/3] w-full max-h-[68vh] bg-brand-charcoal">
              <Image
                key={activeItem.src}
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label={dict.gallery.previousImage}
                className="absolute start-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-industrial bg-brand-charcoal/80 text-white backdrop-blur-sm transition-colors hover:bg-brand-orange hover:text-brand-charcoal"
              >
                <ChevronLeft
                  className="h-5 w-5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label={dict.gallery.nextImage}
                className="absolute end-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-industrial bg-brand-charcoal/80 text-white backdrop-blur-sm transition-colors hover:bg-brand-orange hover:text-brand-charcoal"
              >
                <ChevronRight
                  className="h-5 w-5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Caption */}
            <div className="border-t border-white/10 px-5 py-4">
              <p className="text-sm text-white/85">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
