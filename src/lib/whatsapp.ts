import { BUSINESS_CONFIG, type Locale } from '@/config/business';

export interface QuoteMessageInput {
  locale: Locale;
  name?: string;
  scrapType: string;
  quantity?: string;
  unit?: 'kg' | 'ton' | 'unsure';
  city: string;
  message?: string;
}

export function buildWhatsAppUrl(text: string): string {
  return `${BUSINESS_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

export function getGeneralWhatsAppUrl(locale: Locale): string {
  const text =
    locale === 'ar'
      ? 'السلام عليكم مشتري الخردة بالدمام، أرغب في الاستفسار عن بيع خردة معادن ومعرفة السعر المتاح.'
      : 'Hello Scrap Buyer Dammam, I would like to inquire about selling scrap metal and request a quote.';
  return buildWhatsAppUrl(text);
}

export function getMaterialWhatsAppUrl(
  locale: Locale,
  materialName: string
): string {
  const text =
    locale === 'ar'
      ? `السلام عليكم مشتري الخردة بالدمام، لدي ${materialName} وأرغب في الاستفسار عن السعر المتاح.`
      : `Hello Scrap Buyer Dammam, I have ${materialName} to sell and would like to request a quote.`;
  return buildWhatsAppUrl(text);
}

export function getCityWhatsAppUrl(locale: Locale, cityName: string): string {
  const text =
    locale === 'ar'
      ? `السلام عليكم، أنا متواجد في ${cityName} وأرغب في بيع خردة معادن.`
      : `Hello, I am located in ${cityName} and would like to sell scrap metal.`;
  return buildWhatsAppUrl(text);
}

export function buildQuoteWhatsAppMessage(input: QuoteMessageInput): string {
  const cleanName = input.name?.trim();
  const cleanQuantity = input.quantity?.trim();
  const cleanMessage = input.message?.trim();

  if (input.locale === 'ar') {
    const unitLabel =
      input.unit === 'kg'
        ? 'كجم'
        : input.unit === 'ton'
          ? 'طن'
          : input.unit === 'unsure'
            ? 'غير متأكد من الكمية'
            : '';

    const lines: string[] = [
      'السلام عليكم مشتري الخردة بالدمام،',
      '',
      'أرغب في الحصول على تسعيرة لخردة المعادن لدي.',
      '',
    ];

    if (cleanName) lines.push(`الاسم: ${cleanName}`);
    lines.push(`نوع الخردة: ${input.scrapType}`);

    if (cleanQuantity) {
      const qtyString =
        input.unit === 'kg' || input.unit === 'ton'
          ? `${cleanQuantity} ${unitLabel}`
          : cleanQuantity;
      lines.push(`الكمية التقريبية: ${qtyString}`);
    } else if (input.unit === 'unsure') {
      lines.push(`الكمية التقريبية: ${unitLabel}`);
    }

    lines.push(`المدينة: ${input.city}`);
    if (cleanMessage) lines.push(`ملاحظات إضافية: ${cleanMessage}`);

    lines.push('', 'يرجى إفادتي بالسعر المتاح والخطوات التالية.');
    return lines.join('\n');
  }

  const unitLabel =
    input.unit === 'kg'
      ? 'kg'
      : input.unit === 'ton'
        ? 'ton'
        : input.unit === 'unsure'
          ? 'Unsure'
          : '';

  const lines: string[] = [
    'Hello Scrap Buyer Dammam,',
    '',
    'I would like to get a quote for my scrap metal.',
    '',
  ];

  if (cleanName) lines.push(`Name: ${cleanName}`);
  lines.push(`Scrap Type: ${input.scrapType}`);

  if (cleanQuantity) {
    const qtyString =
      input.unit === 'kg' || input.unit === 'ton'
        ? `${cleanQuantity} ${unitLabel}`
        : cleanQuantity;
    lines.push(`Quantity: ${qtyString}`);
  } else if (input.unit === 'unsure') {
    lines.push(`Quantity: ${unitLabel}`);
  }

  lines.push(`Location: ${input.city}`);
  if (cleanMessage) lines.push(`Message: ${cleanMessage}`);

  lines.push('', 'Please let me know the available price.');
  return lines.join('\n');
}
