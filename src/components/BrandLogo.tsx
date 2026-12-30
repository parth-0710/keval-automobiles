interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Faithful vector reconstruction of the geometric KA monogram
 * from the verified Keval Automobiles visiting card.
 */
export function BrandLogo({ variant = 'light', compact = false, className = '' }: BrandLogoProps) {
  const isDarkBg = variant === 'dark';

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 select-none min-w-0 ${className}`}>
      <svg
        viewBox="0 0 112 76"
        className={compact ? 'h-7 w-auto shrink-0' : 'h-7 sm:h-9 lg:h-10 w-auto shrink-0'}
        fill="none"
        aria-hidden="true"
      >
        {/* Left upper diagonal stroke of K */}
        <path d="M40 8L11 40L24 44.5L51 15L40 8Z" fill={isDarkBg ? '#6C8FE8' : '#4E73D6'} />
        {/* Left lower diagonal accent of K */}
        <path d="M9 43.5L28 68L42.5 62L21.5 36.5L9 43.5Z" fill="#E07842" />
        {/* Stylized A chevron */}
        <path d="M60 8L37 68H51L66.5 23.5L74.5 50L88 46.5L71 8H60Z" fill={isDarkBg ? '#6C8FE8' : '#4E73D6'} />
        {/* Right lower orange accent foot of A */}
        <path d="M77.5 54L82 68H96.5L90.5 51L77.5 54Z" fill="#E07842" />
      </svg>

      <div className="flex flex-col leading-none min-w-0">
        <span
          className={`font-display font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-[14px]' : 'text-[14px] sm:text-base lg:text-[18px]'
          } ${isDarkBg ? 'text-white' : 'text-royal-700'}`}
        >
          KEVAL <span className={isDarkBg ? 'text-accent-400' : 'text-accent-600'}>AUTOMOBILES</span>
        </span>
        {!compact && (
          <span
            className={`hidden sm:block mt-1 text-[10px] lg:text-[11px] font-medium tracking-[0.05em] uppercase whitespace-nowrap ${
              isDarkBg ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Wholesaler For All Car&apos;s Spare Parts
          </span>
        )}
      </div>
    </div>
  );
}
