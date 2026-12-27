'use client';

import { ArrowUp } from 'lucide-react';

interface ScrollToTopButtonProps {
  label: string;
}

export function ScrollToTopButton({ label }: ScrollToTopButtonProps) {
  const scrollToTop = () => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-industrial border border-white/20 bg-white/5 px-3.5 text-xs font-semibold text-white/85 transition-colors hover:border-brand-orange-soft hover:text-white"
    >
      <span>{label}</span>
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}
