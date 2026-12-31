import type { StaticImageData } from 'next/image';
import type { BrandSlug } from './brand';

export type CategorySlug =
  | 'suspension-steering'
  | 'engine-cooling'
  | 'clutch-transmission'
  | 'brake-system'
  | 'electrical-ignition'
  | 'wheel-bearings'
  | 'wiper-visibility';

export interface ProductCategory {
  id: CategorySlug;
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: StaticImageData;
  brands: BrandSlug[];
}

/**
 * Extensible vehicle compatibility interface for future verified fitment records.
 * Populate ONLY when verified product-level compatibility is available.
 */
export interface VehicleCompatibility {
  manufacturer: string;
  model: string;
  yearRange?: string;
  engineVariant?: string;
  partNumber?: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  brandId: BrandSlug;
  category: CategorySlug;
  shortDescription: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  /** Flag set true when a neutral illustrative studio image is used (no branded packaging). */
  isIllustrativeImage?: boolean;
  /** Optional verified part number — leave undefined unless verified by supplier. */
  partNumber?: string;
  /** Optional verified vehicle fitment list — leave empty/undefined unless verified. */
  vehicleCompatibility?: VehicleCompatibility[];
  /** Application scope (general factual four-wheeler wholesale scope). */
  applicationScope: string;
  isFeatured?: boolean;
}
