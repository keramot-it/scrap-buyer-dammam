export const GTM_CONTAINER_ID = 'GTM-PR6CT887';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

const SCRAP_TYPE_MAP: Record<string, string> = {
  'copper-scrap': 'copper',
  'iron-scrap': 'iron',
  'aluminum-scrap': 'aluminum',
  'steel-scrap': 'steel',
  'stainless-steel-scrap': 'stainless_steel',
  'brass-scrap': 'brass',
  'other-metal-scrap': 'other_metal',
};

const CITY_MAP: Record<string, string> = {
  dammam: 'dammam',
  jubail: 'jubail',
  'al-ahsa': 'al_ahsa',
  al_ahsa: 'al_ahsa',
};

export function normalizeScrapType(value: string): string {
  const key = value.trim().toLowerCase();
  return SCRAP_TYPE_MAP[key] ?? key.replace(/-/g, '_');
}

export function normalizeCity(value: string): string {
  const key = value.trim().toLowerCase();
  return CITY_MAP[key] ?? key.replace(/-/g, '_');
}

export function trackEvent(
  eventName: string,
  params: Record<string, unknown> = {}
): void {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];

  const language = window.location.pathname.startsWith('/ar') ? 'ar' : 'en';

  const cleanParams: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      cleanParams[key] = value;
    }
  }

  window.dataLayer.push({
    ...cleanParams,
    event: eventName,
    page_language: language,
    page_path: window.location.pathname,
  });
}
