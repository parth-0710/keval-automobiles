export type BrandSlug =
  | 'monroe'
  | 'qh-suspension'
  | 'uno-minda'
  | 'continental'
  | 'valeo'
  | 'gates'
  | 'fag'
  | 'spark-minda'
  | 'ngk'
  | 'champion'
  | 'kbx'
  | 'rane';

export interface Brand {
  id: BrandSlug;
  slug: BrandSlug;
  name: string;
  /** Official logo file served from /public/images/brands/ */
  logoPath: string;
  /** Optional dark background container for very light/yellow official logos (e.g. Monroe) */
  logoContainerTone?: 'light' | 'dark';
  shortTagline: string;
  description: string;
  productFocus: string[];
  officialWebsite?: string;
}

/** Backwards-compatible alias */
export type VerifiedBrand = Brand;
