import { BadgeDollarSign, Layers, MapPin, ShieldCheck } from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { cn } from '@/lib/utils';

interface BenefitsStripProps {
  dict: Dictionary;
}

const ICONS = {
  price: BadgeDollarSign,
  layers: Layers,
  shield: ShieldCheck,
  map: MapPin,
} as const;

export function BenefitsStrip({ dict }: BenefitsStripProps) {
  return (
    <section
      aria-label={dict.aria.benefitsRegion}
      className="border-b border-brand-border bg-white"
    >
      <div className="container-site">
        <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x rtl:lg:divide-x-reverse lg:divide-brand-border">
          {dict.benefits.items.map((item, idx) => {
            const Icon = ICONS[item.icon];
            return (
              <div
                key={item.title}
                className={cn(
                  'flex flex-col gap-2.5 py-5 sm:py-6',
                  idx >= 2 && 'border-t border-brand-border lg:border-t-0',
                  idx % 2 === 0
                    ? 'pe-4 sm:pe-6'
                    : 'ps-4 sm:ps-6 border-s border-brand-border lg:border-s-0',
                  'lg:px-6 lg:first:ps-0 lg:last:pe-0'
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <h2 className="text-sm font-extrabold text-brand-charcoal sm:text-[15px]">
                    {item.title}
                  </h2>
                </div>
                <p className="text-xs leading-relaxed text-brand-muted sm:text-sm">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
