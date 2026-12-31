import type { Brand } from '@/types/brand';

interface BrandLogoBadgeProps {
  brand: Brand;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const containerStyles: Record<NonNullable<BrandLogoBadgeProps['size']>, string> = {
  xs: 'h-7 w-[68px] px-2 py-1',
  sm: 'h-9 w-[96px] px-2.5 py-1.5',
  md: 'h-16 w-full max-w-[180px] px-4 py-2.5',
  lg: 'h-20 w-full max-w-[240px] px-6 py-3',
};

const intrinsicDimensions: Record<
  NonNullable<BrandLogoBadgeProps['size']>,
  { width: number; height: number }
> = {
  xs: { width: 52, height: 20 },
  sm: { width: 76, height: 24 },
  md: { width: 148, height: 44 },
  lg: { width: 192, height: 56 },
};

/**
 * Renders the authentic official manufacturer logo preserving exact aspect ratio
 * and original brand colors. Dark logos sit on crisp white plates; bright yellow
 * logos (e.g. Monroe) sit on dark navy plates for reliable legibility in both themes.
 */
export function BrandLogoBadge({ brand, size = 'md', className = '' }: BrandLogoBadgeProps) {
  const isDarkPlate = brand.logoContainerTone === 'dark';
  const dims = intrinsicDimensions[size];

  return (
    <div
      className={`inline-flex items-center justify-center rounded-lg border shrink-0 overflow-hidden ${
        isDarkPlate
          ? 'bg-navy-900 border-slate-700'
          : 'bg-white border-slate-200/90 dark:border-slate-700'
      } ${containerStyles[size]} ${className}`}
    >
      {/* Official local SVG/PNG brand logos with explicit dimensions to prevent collapse and CLS */}
      <img
        src={brand.logoPath}
        alt={`${brand.name} official logo`}
        width={dims.width}
        height={dims.height}
        className="w-full h-full object-contain select-none"
      />
    </div>
  );
}
