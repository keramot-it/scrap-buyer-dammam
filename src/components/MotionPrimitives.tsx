'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li';
}

/**
 * Progressive-enhancement scroll reveal:
 * - SSR HTML ALWAYS renders at opacity: 1 so content remains 100% visible if JS fails or is disabled.
 * - On the client, only elements strictly below the initial viewport animate softly into place on scroll.
 * - Automatically disabled when the user prefers reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
}: RevealProps) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) return;

    setHidden(true);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHidden(false);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const sharedClassName = cn(
    'transition-[opacity,transform] duration-500 ease-out',
    hidden
      ? 'opacity-0 translate-y-4 will-change-[opacity,transform]'
      : 'opacity-100 translate-y-0',
    className
  );

  const style =
    delay > 0 ? { transitionDelay: `${Math.round(delay * 1000)}ms` } : undefined;

  if (as === 'li') {
    return (
      <li ref={ref} className={sharedClassName} style={style}>
        {children}
      </li>
    );
  }

  return (
    <div ref={ref} className={sharedClassName} style={style}>
      {children}
    </div>
  );
}
