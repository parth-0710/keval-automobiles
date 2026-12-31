import type { StaticImageData } from 'next/image';

export interface ContactPerson {
  name: string;
  role: string;
  phones: string[];
}

export interface BusinessReview {
  author: string;
  rating: number;
  text: string;
  date?: string;
}

export interface BusinessHoursEntry {
  day: string;
  hours: string;
}

export interface BusinessInfo {
  name: string;
  legalName: string;
  tagline: string;
  businessType: string;
  primaryWhatsApp: string;
  primaryPhone: string;
  contacts: ContactPerson[];
  address: {
    shop: string;
    floor: string;
    building: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    full: string;
  };
  coordinates: {
    latitude: number;
    longitude: number;
  };
  googleBusinessUrl: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  email?: string;
  hours?: BusinessHoursEntry[];
  googleRating?: number;
  googleReviewCount?: number;
  verifiedReviews?: BusinessReview[];
}

export type CategorySlug =
  | 'engine-parts'
  | 'brake-system'
  | 'clutch-transmission'
  | 'suspension-steering'
  | 'electrical-components'
  | 'filters-lubricants'
  | 'cooling-system'
  | 'body-parts'
  | 'accessories';

export interface ProductCategory {
  id: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: StaticImageData;
  iconName: string;
  typicalItems: string[];
}

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  category: CategorySlug;
  shortDescription: string;
  description: string;
  image: StaticImageData;
  vehicleCompatibility: string[];
  specifications: Record<string, string>;
  unitLabel: string;
  isFeatured?: boolean;
  isSampleData: true;
}

export interface VerifiedBrand {
  id: string;
  name: string;
  category: string;
  description?: string;
  logoUrl?: string;
}
