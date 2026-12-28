import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG, type Locale } from '@/config/business';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { getCityWhatsAppUrl } from '@/lib/whatsapp';
import { normalizeCity } from '@/lib/gtm';
import { Reveal } from './MotionPrimitives';

interface ServiceAreasProps {
  locale: Locale;
  dict: Dictionary;
}

export function ServiceAreas({ locale, dict }: ServiceAreasProps) {
  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="relative scroll-mt-24 overflow-hidden bg-brand-green bg-industrial-grid-dark py-16 text-white sm:py-20 lg:scroll-mt-32 lg:py-24"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Header + Original Eastern Province Geographic Schematic */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-orange-soft">
                {dict.serviceAreas.eyebrow}
              </p>
              <h2
                id="service-areas-heading"
                className="section-heading mt-3 font-extrabold text-white"
              >
                {dict.serviceAreas.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
                {dict.serviceAreas.description}
              </p>
            </div>

            {/* Clean Architectural Eastern Province Schematic Map */}
            <div className="mt-8 rounded-panel border border-white/15 bg-brand-charcoal/55 p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-white/90">
                  {dict.serviceAreas.mapTitle}
                </span>
                <span className="text-[11px] font-bold text-brand-orange-soft">
                  {dict.serviceAreas.mapBadge}
                </span>
              </div>

              <div className="relative mt-4" dir="ltr">
                <svg
                  viewBox="0 0 360 250"
                  fill="none"
                  style={{ direction: 'ltr' }}
                  className="h-auto w-full"
                  role="img"
                  aria-label={dict.serviceAreas.mapSubtitle}
                >
                  {/* Subtle coordinate grid */}
                  <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                    <line x1="0" y1="62" x2="360" y2="62" />
                    <line x1="0" y1="125" x2="360" y2="125" />
                    <line x1="0" y1="188" x2="360" y2="188" />
                    <line x1="90" y1="0" x2="90" y2="250" />
                    <line x1="180" y1="0" x2="180" y2="250" />
                    <line x1="270" y1="0" x2="270" y2="250" />
                  </g>

                  {/* Stylized Eastern Province Landmass & Arabian Gulf Coastline */}
                  <path
                    d="M 16 14 L 180 14 C 192 38, 212 62, 238 88 C 254 106, 270 124, 276 142 C 282 158, 268 176, 274 198 C 278 214, 290 226, 302 238 L 16 238 Z"
                    fill="#0E4A3D"
                    fillOpacity="0.65"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1.5"
                  />

                  {/* Arabian Gulf subtle wave marks */}
                  <path
                    d="M 294 68 Q 314 63 334 68 M 300 84 Q 320 79 340 84"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />

                  {/* Corridor Routes connecting Jubail -> Dammam -> Al Ahsa */}
                  <path
                    d="M 204 58 L 248 126 L 194 198"
                    stroke="#F97316"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />

                  {/* 02 Jubail Marker (North coast) */}
                  <g transform="translate(204, 58)">
                    <circle r="10" fill="#101C19" stroke="#FFFFFF" strokeWidth="1.8" />
                    <circle r="4" fill="#F97316" />
                  </g>
                  <rect
                    x="36"
                    y="44"
                    width="148"
                    height="28"
                    rx="6"
                    fill="#101C19"
                    fillOpacity="0.88"
                    stroke="rgba(255,255,255,0.16)"
                  />
                  <text
                    x="110"
                    y="62"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="12"
                    fontWeight="700"
                  >
                    {locale === 'ar'
                      ? `${dict.serviceAreas.cities.jubail.name} · 02`
                      : `02 · ${dict.serviceAreas.cities.jubail.name}`}
                  </text>

                  {/* 01 Dammam Marker (Central Coast - Home Base) */}
                  <g transform="translate(248, 126)">
                    <circle
                      r="16"
                      fill="#F97316"
                      fillOpacity="0.22"
                      stroke="#F97316"
                      strokeWidth="1.5"
                    />
                    <circle r="7" fill="#F97316" />
                    <circle r="2.5" fill="#101C19" />
                  </g>
                  <rect
                    x="60"
                    y="111"
                    width="160"
                    height="30"
                    rx="6"
                    fill="#101C19"
                    fillOpacity="0.92"
                    stroke="#F97316"
                    strokeOpacity="0.7"
                  />
                  <text
                    x="140"
                    y="130"
                    textAnchor="middle"
                    fill="#F97316"
                    fontSize="13"
                    fontWeight="800"
                  >
                    {locale === 'ar'
                      ? `${dict.serviceAreas.cities.dammam.name} · 01`
                      : `01 · ${dict.serviceAreas.cities.dammam.name}`}
                  </text>

                  {/* 03 Al Ahsa Marker (Inland South-Southwest) */}
                  <g transform="translate(194, 198)">
                    <circle r="10" fill="#101C19" stroke="#FFFFFF" strokeWidth="1.8" />
                    <circle r="4" fill="#F97316" />
                  </g>
                  <rect
                    x="26"
                    y="184"
                    width="148"
                    height="28"
                    rx="6"
                    fill="#101C19"
                    fillOpacity="0.88"
                    stroke="rgba(255,255,255,0.16)"
                  />
                  <text
                    x="100"
                    y="202"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="12"
                    fontWeight="700"
                  >
                    {locale === 'ar'
                      ? `${dict.serviceAreas.cities['al-ahsa'].name} · 03`
                      : `03 · ${dict.serviceAreas.cities['al-ahsa'].name}`}
                  </text>
                </svg>
              </div>
              <p className="mt-2 text-[11px] text-white/60">
                {dict.serviceAreas.mapSubtitle}
              </p>
            </div>
          </Reveal>

          {/* 3 Numbered Location Panels */}
          <div className="flex flex-col justify-center gap-5 lg:col-span-7">
            {BUSINESS_CONFIG.serviceAreas.map((area, idx) => {
              const cityCopy = dict.serviceAreas.cities[area.id];
              const whatsappUrl = getCityWhatsAppUrl(locale, area.name[locale]);

              return (
                <Reveal key={area.id} delay={idx * 0.08}>
                  <article className="group rounded-panel border border-white/15 bg-brand-charcoal/45 p-6 transition-colors duration-200 hover:border-brand-orange/60 sm:p-7">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="max-w-lg">
                        <div className="flex flex-wrap items-center gap-3">
                          <span
                            dir="ltr"
                            className="font-mono text-sm font-extrabold text-brand-orange-soft"
                          >
                            {area.code}.
                          </span>
                          <h3 className="text-2xl font-extrabold text-white">
                            {cityCopy.name}
                          </h3>
                          <span className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-white/90">
                            <MapPin className="h-3 w-3 text-brand-orange" aria-hidden="true" />
                            <span>{cityCopy.tag}</span>
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                          {cityCopy.description}
                        </p>
                      </div>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track="whatsapp"
                        data-service-city={normalizeCity(area.id)}
                        data-cta-location="service_areas"
                        className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 self-start rounded-industrial bg-brand-orange px-5 py-2.5 text-sm font-extrabold text-brand-charcoal transition-colors hover:bg-brand-orange-hover sm:self-center"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{dict.serviceAreas.inquireCta}</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
