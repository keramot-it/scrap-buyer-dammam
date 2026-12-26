import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  ariaLabel: string;
  theme?: 'light' | 'dark';
}

export function Breadcrumbs({
  items,
  ariaLabel,
  theme = 'dark',
}: BreadcrumbsProps) {
  return (
    <nav aria-label={ariaLabel} className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={cn(
                    'h-3.5 w-3.5 rtl:rotate-180',
                    theme === 'dark' ? 'text-white/40' : 'text-brand-muted/60'
                  )}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={cn(
                    'font-semibold',
                    theme === 'dark' ? 'text-brand-orange' : 'text-brand-green'
                  )}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    'transition-colors',
                    theme === 'dark'
                      ? 'text-white/75 hover:text-white'
                      : 'text-brand-muted hover:text-brand-green'
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
