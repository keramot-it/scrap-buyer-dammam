import { Camera, MapPin, MessageSquare } from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { Reveal } from './MotionPrimitives';

interface QuoteStepsProps {
  dict: Dictionary;
}

const STEP_ICONS = [Camera, MapPin, MessageSquare] as const;

export function QuoteSteps({ dict }: QuoteStepsProps) {
  return (
    <section
      aria-labelledby="quote-steps-heading"
      className="relative bg-brand-offwhite bg-industrial-grid py-16 sm:py-20 lg:py-24"
    >
      <div className="container-site">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-green-mid">
              {dict.quoteSteps.eyebrow}
            </p>
            <h2
              id="quote-steps-heading"
              className="section-heading mt-3 font-extrabold text-brand-charcoal"
            >
              {dict.quoteSteps.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-muted sm:text-lg">
              {dict.quoteSteps.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="relative mt-12">
          {/* Subtle connecting rail on desktop */}
          <div
            className="pointer-events-none absolute inset-x-12 top-7 hidden h-px bg-brand-border lg:block"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {dict.quoteSteps.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx] ?? MessageSquare;
              return (
                <Reveal
                  key={step.number}
                  as="li"
                  delay={idx * 0.08}
                  className="relative flex flex-col border-t-2 border-brand-green/20 pt-6 lg:border-t-0 lg:pt-0"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-industrial border border-brand-border bg-white text-brand-green shadow-subtle">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span
                      dir="ltr"
                      aria-hidden="true"
                      className="font-mono text-4xl font-extrabold tracking-tight text-brand-green/25 sm:text-5xl"
                    >
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-extrabold text-brand-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted sm:text-base">
                    {step.description}
                  </p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
