export type { Brand, BrandSlug, VerifiedBrand } from './brand';
export type {
  CategorySlug,
  ProductCategory,
  ProductItem,
  VehicleCompatibility,
} from './product';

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
