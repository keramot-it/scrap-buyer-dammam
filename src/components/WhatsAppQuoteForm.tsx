'use client';

import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Camera,
  ChevronDown,
  ExternalLink,
  Info,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  type CityId,
  type Locale,
  type ScrapCategoryId,
} from '@/config/business';
import type { Dictionary } from '@/i18n/dictionaries/en';
import {
  buildQuoteWhatsAppMessage,
  buildWhatsAppUrl,
} from '@/lib/whatsapp';
import {
  normalizeCity,
  normalizeScrapType,
  trackEvent,
} from '@/lib/gtm';
import { cn } from '@/lib/utils';

interface WhatsAppQuoteFormProps {
  locale: Locale;
  dict: Dictionary;
  defaultScrapType?: ScrapCategoryId;
  defaultCity?: CityId;
  idPrefix?: string;
}

export function WhatsAppQuoteForm({
  locale,
  dict,
  defaultScrapType,
  defaultCity,
  idPrefix = 'quote',
}: WhatsAppQuoteFormProps) {
  const [name, setName] = useState('');
  const [scrapType, setScrapType] = useState<string>(defaultScrapType ?? '');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState<'kg' | 'ton' | 'unsure'>('kg');
  const [city, setCity] = useState<string>(defaultCity ?? '');
  const [message, setMessage] = useState('');
  const [readyUrl, setReadyUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<{
    scrapType?: string;
    city?: string;
  }>({});

  const scrapTypeRef = useRef<HTMLSelectElement>(null);
  const cityRef = useRef<HTMLSelectElement>(null);
  const hasStartedRef = useRef(false);
  const lastTrackedQtyRef = useRef<string>('');

  const markFormStarted = () => {
    if (!hasStartedRef.current) {
      hasStartedRef.current = true;
      trackEvent('quote_form_start', {
        form_id: 'quote_form',
      });
    }
  };

  const trackQuantityUpdate = (
    rawQty: string,
    qtyUnit: 'kg' | 'ton' | 'unsure'
  ) => {
    const trimmed = rawQty.trim();
    const numericQty =
      qtyUnit === 'unsure' || !trimmed ? undefined : Number(trimmed);
    if (numericQty !== undefined && Number.isNaN(numericQty)) return;
    if (qtyUnit !== 'unsure' && numericQty === undefined) return;

    const signature = `${numericQty ?? 'unsure'}|${qtyUnit}`;
    if (lastTrackedQtyRef.current === signature) return;
    lastTrackedQtyRef.current = signature;

    trackEvent('quote_quantity_change', {
      ...(numericQty !== undefined ? { quantity: numericQty } : {}),
      quantity_unit: qtyUnit,
      form_id: 'quote_form',
    });
  };

  const f = dict.quoteForm;

  const selectedCategoryObj = BUSINESS_CONFIG.scrapCategories.find(
    (c) => c.id === scrapType
  );
  const selectedCityObj = BUSINESS_CONFIG.serviceAreas.find(
    (c) => c.id === city
  );
  const previewScrap = selectedCategoryObj
    ? dict.materials[selectedCategoryObj.id].name
    : null;
  const previewCity = selectedCityObj ? selectedCityObj.name[locale] : null;
  const previewQty =
    unit === 'unsure'
      ? f.units.unsure
      : quantity.trim()
        ? `${quantity.trim()} ${f.units[unit]}`
        : null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: { scrapType?: string; city?: string } = {};
    if (!scrapType) {
      nextErrors.scrapType = f.errors.scrapTypeRequired;
    }
    if (!city) {
      nextErrors.city = f.errors.cityRequired;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setReadyUrl(null);
      if (nextErrors.scrapType) {
        scrapTypeRef.current?.focus();
      } else if (nextErrors.city) {
        cityRef.current?.focus();
      }
      return;
    }

    setErrors({});

    const selectedCategory = BUSINESS_CONFIG.scrapCategories.find(
      (c) => c.id === scrapType
    );
    const selectedCity = BUSINESS_CONFIG.serviceAreas.find(
      (c) => c.id === city
    );

    const scrapLabel = selectedCategory
      ? dict.materials[selectedCategory.id].name
      : scrapType;
    const cityLabel = selectedCity ? selectedCity.name[locale] : city;

    const formattedMessage = buildQuoteWhatsAppMessage({
      locale,
      name,
      scrapType: scrapLabel,
      quantity,
      unit,
      city: cityLabel,
      message,
    });

    const url = buildWhatsAppUrl(formattedMessage);

    const normalizedScrapType = normalizeScrapType(scrapType);
    const normalizedCity = normalizeCity(city);
    const trimmedQty = quantity.trim();
    const parsedQuantity =
      unit === 'unsure' || !trimmedQty ? undefined : Number(trimmedQty);
    const validQuantity =
      parsedQuantity !== undefined && !Number.isNaN(parsedQuantity)
        ? parsedQuantity
        : undefined;

    trackEvent('quote_form_submit', {
      form_id: 'quote_form',
      scrap_type: normalizedScrapType,
      service_city: normalizedCity,
      ...(validQuantity !== undefined ? { quantity: validQuantity } : {}),
      quantity_unit: unit,
    });

    trackEvent('generate_lead', {
      form_id: 'quote_form',
      lead_method: 'whatsapp',
      scrap_type: normalizedScrapType,
      service_city: normalizedCity,
      ...(validQuantity !== undefined ? { quantity: validQuantity } : {}),
      quantity_unit: unit,
    });

    setReadyUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="quote-form"
      aria-labelledby={`${idPrefix}-heading`}
      className="scroll-mt-24 border-t border-brand-border bg-white py-16 sm:py-20 lg:scroll-mt-32 lg:py-24"
    >
      <div className="container-site">
        <div className="overflow-hidden rounded-panel border border-brand-border bg-white shadow-elevated">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left / Start Info Panel */}
            <div className="flex flex-col justify-between bg-brand-green p-7 text-white sm:p-10 lg:col-span-5">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-orange-soft">
                  {f.eyebrow}
                </p>
                <h2
                  id={`${idPrefix}-heading`}
                  className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl"
                >
                  {f.heading}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                  {f.subtitle}
                </p>

                {/* Confirmed Coverage & Photo Attachment Summary */}
                <div className="mt-6 space-y-3 rounded-industrial border border-white/15 bg-brand-charcoal/35 p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <Layers
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange-soft"
                      aria-hidden="true"
                    />
                    <div className="text-xs leading-relaxed sm:text-sm">
                      <p className="font-bold text-white">
                        {f.summaryMetalsLabel}
                      </p>
                      <p className="mt-0.5 text-white/80">
                        {f.summaryMetalsValue}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-3 flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange-soft"
                      aria-hidden="true"
                    />
                    <div className="text-xs leading-relaxed sm:text-sm">
                      <p className="font-bold text-white">
                        {f.summaryAreasLabel}
                      </p>
                      <p className="mt-0.5 text-white/80">
                        {f.summaryAreasValue}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-3 flex items-start gap-3">
                    <Camera
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange-soft"
                      aria-hidden="true"
                    />
                    <p className="text-xs leading-relaxed text-white/85 sm:text-sm">
                      {f.photoTip}
                    </p>
                  </div>
                </div>

                {/* Live Prepared WhatsApp Inquiry Preview */}
                <div className="mt-5 rounded-industrial border border-white/15 bg-brand-charcoal/55 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange-soft">
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{f.livePreviewLabel}</span>
                    </span>
                    <span className="text-[11px] font-semibold text-white/75">
                      {dict.common.whatsappLabel}
                    </span>
                  </div>

                  <dl className="mt-3 space-y-2 text-xs sm:text-sm">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-white/65 shrink-0">
                        {f.scrapTypeLabel}:
                      </dt>
                      <dd
                        className={cn(
                          'text-end font-semibold',
                          previewScrap ? 'text-white' : 'text-white/70'
                        )}
                      >
                        {previewScrap ?? f.livePreviewEmptyScrap}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-white/65 shrink-0">{f.cityLabel}:</dt>
                      <dd
                        className={cn(
                          'text-end font-semibold',
                          previewCity ? 'text-white' : 'text-white/70'
                        )}
                      >
                        {previewCity ?? f.livePreviewEmptyCity}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-white/65 shrink-0">
                        {f.quantityLabel}:
                      </dt>
                      <dd
                        className={cn(
                          'text-end font-semibold',
                          previewQty ? 'text-white' : 'text-white/70'
                        )}
                      >
                        {previewQty ?? f.livePreviewEmptyQty}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Direct Call Alternative */}
              <div className="mt-8 border-t border-white/15 pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange-soft">
                  {f.directCallHeading}
                </p>
                <p className="mt-1 text-sm text-white/80">{f.directCallSub}</p>
                <a
                  href={BUSINESS_CONFIG.telHref}
                  data-track="phone"
                  data-cta-location="quote_form"
                  className="mt-3 inline-flex items-center gap-2.5 text-lg font-extrabold text-white transition-colors hover:text-brand-orange-soft"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-brand-orange-soft"
                    aria-hidden="true"
                  />
                  <span dir="ltr" className="tabular-nums">
                    {BUSINESS_CONFIG.displayPhoneNumber}
                  </span>
                </a>
              </div>
            </div>

            {/* Right / End Interactive Form */}
            <div className="p-6 sm:p-10 lg:col-span-7">
              <form
                data-track-form="quote"
                onSubmit={handleSubmit}
                onFocusCapture={markFormStarted}
                noValidate
                className="space-y-5"
              >
                {/* Name (Optional) */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={`${idPrefix}-name`}
                      className="text-sm font-bold text-brand-charcoal"
                    >
                      {f.nameLabel}
                    </label>
                    <span className="text-xs text-brand-muted">
                      {f.optionalTag}
                    </span>
                  </div>
                  <input
                    id={`${idPrefix}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (readyUrl) setReadyUrl(null);
                    }}
                    placeholder={f.namePlaceholder}
                    className="mt-1.5 block min-h-[48px] w-full rounded-industrial border border-brand-input-border bg-brand-offwhite/60 px-4 text-sm text-brand-charcoal placeholder:text-brand-muted transition-colors focus:border-brand-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                  />
                </div>

                {/* Scrap Type + City Row */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Scrap Type (Required) */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor={`${idPrefix}-scrap-type`}
                        className="text-sm font-bold text-brand-charcoal"
                      >
                        {f.scrapTypeLabel}{' '}
                        <span className="text-brand-orange-deep" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <span className="text-xs font-medium text-brand-green-mid">
                        {f.requiredTag}
                      </span>
                    </div>
                    <div className="relative mt-1.5">
                      <select
                        ref={scrapTypeRef}
                        id={`${idPrefix}-scrap-type`}
                        name="scrap_type"
                        required
                        value={scrapType}
                        onChange={(e) => {
                          const nextValue = e.target.value;
                          markFormStarted();
                          setScrapType(nextValue);
                          if (nextValue) {
                            trackEvent('scrap_type_select', {
                              scrap_type: normalizeScrapType(nextValue),
                              form_id: 'quote_form',
                            });
                          }
                          if (readyUrl) setReadyUrl(null);
                          if (errors.scrapType) {
                            setErrors((prev) => ({ ...prev, scrapType: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.scrapType)}
                        aria-describedby={
                          errors.scrapType ? `${idPrefix}-scrap-error` : undefined
                        }
                        className={cn(
                          'h-12 w-full appearance-none rounded-industrial border bg-brand-offwhite/60 ps-4 pe-10 text-sm text-brand-charcoal transition-colors focus:bg-white focus:outline-none focus:ring-2',
                          errors.scrapType
                            ? 'border-red-600 focus:border-red-600 focus:ring-red-600/20'
                            : 'border-brand-input-border focus:border-brand-green focus:ring-brand-green/20'
                        )}
                      >
                        <option value="">{f.scrapTypePlaceholder}</option>
                        {BUSINESS_CONFIG.scrapCategories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {dict.materials[cat.id].name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute end-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted"
                        aria-hidden="true"
                      />
                    </div>
                    {errors.scrapType && (
                      <p
                        id={`${idPrefix}-scrap-error`}
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.scrapType}</span>
                      </p>
                    )}
                  </div>

                  {/* City (Required) */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor={`${idPrefix}-city`}
                        className="text-sm font-bold text-brand-charcoal"
                      >
                        {f.cityLabel}{' '}
                        <span className="text-brand-orange-deep" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <span className="text-xs font-medium text-brand-green-mid">
                        {f.requiredTag}
                      </span>
                    </div>
                    <div className="relative mt-1.5">
                      <select
                        ref={cityRef}
                        id={`${idPrefix}-city`}
                        name="service_city"
                        required
                        value={city}
                        onChange={(e) => {
                          const nextValue = e.target.value;
                          markFormStarted();
                          setCity(nextValue);
                          if (nextValue) {
                            trackEvent('city_select', {
                              service_city: normalizeCity(nextValue),
                              form_id: 'quote_form',
                            });
                          }
                          if (readyUrl) setReadyUrl(null);
                          if (errors.city) {
                            setErrors((prev) => ({ ...prev, city: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.city)}
                        aria-describedby={
                          errors.city ? `${idPrefix}-city-error` : undefined
                        }
                        className={cn(
                          'h-12 w-full appearance-none rounded-industrial border bg-brand-offwhite/60 ps-4 pe-10 text-sm text-brand-charcoal transition-colors focus:bg-white focus:outline-none focus:ring-2',
                          errors.city
                            ? 'border-red-600 focus:border-red-600 focus:ring-red-600/20'
                            : 'border-brand-input-border focus:border-brand-green focus:ring-brand-green/20'
                        )}
                      >
                        <option value="">{f.cityPlaceholder}</option>
                        {BUSINESS_CONFIG.serviceAreas.map((area) => (
                          <option key={area.id} value={area.id}>
                            {area.name[locale]}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute end-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted"
                        aria-hidden="true"
                      />
                    </div>
                    {errors.city && (
                      <p
                        id={`${idPrefix}-city-error`}
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.city}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Quantity + Unit Row */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
                  <div className="sm:col-span-7">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor={`${idPrefix}-quantity`}
                        className="text-sm font-bold text-brand-charcoal"
                      >
                        {f.quantityLabel}
                      </label>
                      <span className="text-xs text-brand-muted">
                        {f.optionalTag}
                      </span>
                    </div>
                    <input
                      id={`${idPrefix}-quantity`}
                      name="quantity"
                      type="number"
                      min="0"
                      step="any"
                      inputMode="decimal"
                      value={quantity}
                      onChange={(e) => {
                        markFormStarted();
                        setQuantity(e.target.value);
                        if (readyUrl) setReadyUrl(null);
                      }}
                      onBlur={(e) => {
                        trackQuantityUpdate(e.target.value, unit);
                      }}
                      placeholder={f.quantityPlaceholder}
                      disabled={unit === 'unsure'}
                      className="mt-1.5 block min-h-[48px] w-full rounded-industrial border border-brand-input-border bg-brand-offwhite/60 px-4 text-sm text-brand-charcoal placeholder:text-brand-muted transition-colors focus:border-brand-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20 disabled:cursor-not-allowed disabled:opacity-55"
                    />
                  </div>

                  <div className="sm:col-span-5">
                    <label
                      htmlFor={`${idPrefix}-unit`}
                      className="block text-sm font-bold text-brand-charcoal"
                    >
                      {f.unitLabel}
                    </label>
                    <div className="relative mt-1.5">
                      <select
                        id={`${idPrefix}-unit`}
                        name="unit"
                        value={unit}
                        onChange={(e) => {
                          const next = e.target.value as 'kg' | 'ton' | 'unsure';
                          markFormStarted();
                          setUnit(next);
                          const nextQty = next === 'unsure' ? '' : quantity;
                          if (next === 'unsure') setQuantity('');
                          trackQuantityUpdate(nextQty, next);
                          if (readyUrl) setReadyUrl(null);
                        }}
                        className="h-12 w-full appearance-none rounded-industrial border border-brand-input-border bg-brand-offwhite/60 ps-4 pe-10 text-sm text-brand-charcoal transition-colors focus:border-brand-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                      >
                        <option value="kg">{f.units.kg}</option>
                        <option value="ton">{f.units.ton}</option>
                        <option value="unsure">{f.units.unsure}</option>
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute end-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>

                {/* Additional Message (Optional) */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={`${idPrefix}-message`}
                      className="text-sm font-bold text-brand-charcoal"
                    >
                      {f.messageLabel}
                    </label>
                    <span className="text-xs text-brand-muted">
                      {f.optionalTag}
                    </span>
                  </div>
                  <textarea
                    id={`${idPrefix}-message`}
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (readyUrl) setReadyUrl(null);
                    }}
                    placeholder={f.messagePlaceholder}
                    className="mt-1.5 block w-full rounded-industrial border border-brand-input-border bg-brand-offwhite/60 px-4 py-3 text-sm text-brand-charcoal placeholder:text-brand-muted transition-colors focus:border-brand-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                  />
                </div>

                {/* Clear Transparent Notice (No Fake "Sent" Claim) */}
                <div className="rounded-industrial border border-brand-border bg-brand-offwhite px-4 py-3.5">
                  <div className="flex items-start gap-2.5">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-mid"
                      aria-hidden="true"
                    />
                    <div className="text-xs leading-relaxed text-brand-muted">
                      <p className="font-bold text-brand-charcoal">
                        {f.whatsappNoticeTitle}
                      </p>
                      <p className="mt-0.5">{f.whatsappNoticeBody}</p>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-industrial bg-brand-orange px-6 py-3.5 text-base font-extrabold text-brand-charcoal shadow-subtle transition-colors hover:bg-brand-orange-hover"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{f.submitButton}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                {/* Honest Fallback Link if Popup Blocker Prevents Automatic Window Open */}
                {readyUrl && (
                  <div
                    role="status"
                    className="rounded-industrial border border-brand-green/30 bg-brand-green/5 p-4"
                  >
                    <p className="text-xs font-extrabold text-brand-green">
                      {f.whatsappReadyTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                      {f.whatsappReadyBody}
                    </p>
                    <a
                      href={readyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="whatsapp"
                      data-cta-location="quote_form_fallback"
                      className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-industrial bg-brand-green px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-green-mid"
                    >
                      <span>{f.whatsappReadyCta}</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
