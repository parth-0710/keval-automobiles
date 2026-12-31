import type { Metadata } from 'next';
import { businessInfo } from '@/data/business';

const fallbackSiteUrl = 'https://keval-automobiles.vercel.app';

export function getSiteUrl(): string {
  const configured = (process.env.NEXT_PUBLIC_SITE_URL ?? '').trim().replace(/\/+$/, '');
  if (!configured) return fallbackSiteUrl;
  try {
    const parsed = new URL(configured);
    return parsed.origin;
  } catch {
    return fallbackSiteUrl;
  }
}

export const SITE_URL = getSiteUrl();

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImage,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = `${SITE_URL}${path === '/' ? '' : path}`;
  const resolvedOgImage = ogImage ? `${SITE_URL}${ogImage}` : undefined;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: canonicalUrl,
      siteName: businessInfo.name,
      title,
      description,
      ...(resolvedOgImage
        ? {
            images: [
              {
                url: resolvedOgImage,
                width: 1200,
                height: 675,
                alt: `${businessInfo.name} — ${businessInfo.tagline}`,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(resolvedOgImage ? { images: [resolvedOgImage] } : {}),
    },
  };
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: businessInfo.name,
    url: SITE_URL,
    description: businessInfo.businessType,
    telephone: businessInfo.contacts.flatMap((c) => c.phones.map((p) => `+91${p}`)),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${businessInfo.address.shop}, ${businessInfo.address.floor}, ${businessInfo.address.building}, ${businessInfo.address.street}`,
      addressLocality: businessInfo.address.city,
      addressRegion: businessInfo.address.state,
      postalCode: businessInfo.address.postalCode.replace(/\s+/g, ''),
      addressCountry: 'IN',
    },
    sameAs: [businessInfo.googleBusinessUrl],
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: businessInfo.name,
    url: SITE_URL,
    inLanguage: 'en-IN',
    description: `${businessInfo.name} — ${businessInfo.tagline} in Rajkot, Gujarat.`,
  };
}

export function getAutoPartsStoreSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['AutoPartsStore', 'LocalBusiness'],
    name: businessInfo.name,
    url: SITE_URL,
    description: `${businessInfo.businessType} located on Gondal Road, Rajkot, Gujarat.`,
    telephone: businessInfo.contacts.flatMap((c) => c.phones.map((p) => `+91${p}`)),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${businessInfo.address.shop}, ${businessInfo.address.floor}, ${businessInfo.address.building}, ${businessInfo.address.street}`,
      addressLocality: businessInfo.address.city,
      addressRegion: businessInfo.address.state,
      postalCode: businessInfo.address.postalCode.replace(/\s+/g, ''),
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: businessInfo.coordinates.latitude,
      longitude: businessInfo.coordinates.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    ...(typeof businessInfo.googleRating === 'number' && typeof businessInfo.googleReviewCount === 'number'
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: businessInfo.googleRating.toFixed(1),
            reviewCount: String(businessInfo.googleReviewCount),
          },
        }
      : {}),
    sameAs: [businessInfo.googleBusinessUrl],
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}
