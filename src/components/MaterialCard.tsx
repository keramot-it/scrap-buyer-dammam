import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { Locale, ScrapCategoryConfig } from '@/config/business';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { getMaterialWhatsAppUrl } from '@/lib/whatsapp';
import { normalizeScrapType } from '@/lib/gtm';
import { cn } from '@/lib/utils';

interface MaterialCardProps {
  category: ScrapCategoryConfig;
  locale: Locale;
  dict: Dictionary;
  featured?: boolean;
}

export function MaterialCard({
  category,
  locale,
  dict,
  featured = false,
}: MaterialCardProps) {
  const copy = dict.materials[category.id];
  const detailHref = category.hasDetailPage
    ? `/${locale}/what-we-buy/${category.id}`
    : undefined;
  const whatsappUrl = getMaterialWhatsAppUrl(locale, copy.name);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-panel border border-brand-border bg-white transition-all duration-300 hover:border-brand-green/45 hover:shadow-elevated">
      <div
        className={cn(
          'relative w-full overflow-hidden bg-brand-charcoal',
          featured ? 'aspect-[16/10]' : 'aspect-[4/3]'
        )}
      >
        <Image
          src={category.image}
          alt={copy.imageAlt}
          fill
          sizes={
            featured
              ? '(max-width: 768px) 100vw, 50vw'
              : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
          }
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/70 via-brand-charcoal/10 to-transparent transition-opacity duration-300 group-hover:opacity-80"
          aria-hidden="true"
        />

        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span
            dir="ltr"
            className="inline-flex h-8 min-w-[38px] items-center justify-center rounded-md bg-brand-charcoal/85 px-2 font-mono text-xs font-extrabold text-brand-orange-soft backdrop-blur-sm"
          >
            {category.symbol}
          </span>
          {featured && (
            <span className="rounded-md bg-brand-green/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              {dict.materialsSection.featuredBadge}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3
          className={cn(
            'font-extrabold text-brand-charcoal',
            featured ? 'text-xl sm:text-2xl' : 'text-lg'
          )}
        >
          {detailHref ? (
            <Link
              href={detailHref}
              className="transition-colors hover:text-brand-green"
            >
              {copy.name}
            </Link>
          ) : (
            copy.name
          )}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-muted">
          {copy.shortDesc}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-brand-border pt-4">
          {detailHref ? (
            <Link
              href={detailHref}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-brand-green transition-colors hover:text-brand-orange-deep"
            >
              <span>{dict.common.viewDetails}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <span className="text-xs font-semibold text-brand-muted">
              {dict.common.materialExampleBadge}
            </span>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-track="request_price"
            data-scrap-type={normalizeScrapType(category.id)}
            data-cta-location="material_section"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-industrial border border-brand-green/20 bg-brand-offwhite px-3.5 py-1.5 text-xs font-bold text-brand-green transition-colors hover:border-brand-green hover:bg-brand-green hover:text-white"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{dict.common.requestPrice}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
