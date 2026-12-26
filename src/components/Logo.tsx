import { BUSINESS_CONFIG, type Locale } from '@/config/business';
import { cn } from '@/lib/utils';

interface LogoProps {
  locale: Locale;
  variant?: 'dark' | 'light';
  compact?: boolean;
  hideSubtitleOnMobile?: boolean;
  className?: string;
}

export function Logo({
  locale,
  variant = 'dark',
  compact = false,
  hideSubtitleOnMobile = false,
  className,
}: LogoProps) {
  const isLight = variant === 'light';
  const isArabic = locale === 'ar';

  return (
    <span
      className={cn(
        'inline-flex min-w-0 items-center gap-2 sm:gap-3 select-none',
        className
      )}
    >
      <svg
        width={compact ? 36 : 42}
        height={compact ? 36 : 42}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={cn(
          'shrink-0',
          hideSubtitleOnMobile && 'h-8 w-8 sm:h-10 sm:w-10'
        )}
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={isLight ? '#14604B' : '#0B3D32'}
        />
        <path
          d="M32 10L51 21V43L32 54L13 43V21L32 10Z"
          stroke={isLight ? '#2D8F74' : '#1E7B61'}
          strokeWidth="2.2"
        />
        <path
          d="M20.5 25.5L32 18.8L43.5 25.5V31.2L32 24.5L20.5 31.2V25.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M43.5 38.5L32 45.2L20.5 38.5V32.8L32 39.5L43.5 32.8V38.5Z"
          fill="#F97316"
        />
        <rect
          x="28.8"
          y="28.8"
          width="6.4"
          height="6.4"
          transform="rotate(45 32 32)"
          fill="#FFFFFF"
        />
      </svg>

      <span className="flex min-w-0 flex-col leading-none">
        {isArabic ? (
          <>
            <span
              className={cn(
                'truncate font-extrabold tracking-normal',
                hideSubtitleOnMobile
                  ? 'text-[12px] min-[360px]:text-[13.5px] sm:text-base lg:text-lg'
                  : compact
                    ? 'text-[15px] sm:text-base'
                    : 'text-base sm:text-lg',
                isLight ? 'text-white' : 'text-brand-charcoal'
              )}
            >
              {BUSINESS_CONFIG.businessName.ar}
            </span>
            <span
              className={cn(
                'mt-1 truncate text-[11px] font-semibold',
                hideSubtitleOnMobile && 'hidden sm:block',
                isLight ? 'text-brand-orange-soft' : 'text-brand-green-mid'
              )}
            >
              الدمام · الجبيل · الأحساء
            </span>
          </>
        ) : (
          <>
            {hideSubtitleOnMobile ? (
              <>
                <span
                  className={cn(
                    'truncate font-extrabold tracking-tight text-[12px] min-[360px]:text-[13.5px] sm:hidden',
                    isLight ? 'text-white' : 'text-brand-charcoal'
                  )}
                >
                  {BUSINESS_CONFIG.businessName.en}
                </span>
                <span
                  className={cn(
                    'hidden truncate font-extrabold tracking-tight uppercase sm:block sm:text-[15px]',
                    isLight ? 'text-white' : 'text-brand-charcoal'
                  )}
                >
                  Scrap Buyer
                </span>
                <span
                  className={cn(
                    'mt-0.5 hidden truncate text-[11px] font-bold tracking-[0.16em] uppercase sm:block',
                    isLight ? 'text-brand-orange-soft' : 'text-brand-green'
                  )}
                >
                  Dammam · KSA
                </span>
              </>
            ) : (
              <>
                <span
                  className={cn(
                    'truncate font-extrabold tracking-tight uppercase',
                    compact ? 'text-[13px] sm:text-sm' : 'text-[15px] sm:text-base',
                    isLight ? 'text-white' : 'text-brand-charcoal'
                  )}
                >
                  Scrap Buyer
                </span>
                <span
                  className={cn(
                    'mt-0.5 truncate text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase',
                    isLight ? 'text-brand-orange-soft' : 'text-brand-green'
                  )}
                >
                  Dammam · KSA
                </span>
              </>
            )}
          </>
        )}
      </span>
    </span>
  );
}
