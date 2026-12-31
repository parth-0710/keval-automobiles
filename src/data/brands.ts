import type { Brand, BrandSlug } from '@/types/brand';

/**
 * Verified brand portfolio supplied by Keval Automobiles for four-wheeler (car)
 * wholesale spare parts. All logos are authentic official files stored in
 * /public/images/brands/ with zero AI-generated logo approximations.
 */
export const brands: Brand[] = [
  {
    id: 'monroe',
    slug: 'monroe',
    name: 'Monroe',
    logoPath: '/images/brands/monroe.png',
    logoContainerTone: 'dark',
    shortTagline: 'Shock Absorbers',
    description:
      'Wholesale four-wheeler shock absorbers from Monroe for passenger cars and utility vehicles. Contact Keval Automobiles with your vehicle details for wholesale availability.',
    productFocus: ['Shock Absorbers'],
    officialWebsite: 'https://www.monroe.com/',
  },
  {
    id: 'qh-suspension',
    slug: 'qh-suspension',
    name: 'QH Suspension',
    logoPath: '/images/brands/qh-suspension.png',
    logoContainerTone: 'light',
    shortTagline: 'Suspension Parts',
    description:
      'Four-wheeler suspension components from QH Suspension (QH Talbros Ltd.) supplied for garages, workshops, and spare parts retailers.',
    productFocus: ['Suspension Parts'],
    officialWebsite: 'https://www.qhtalbros.com/',
  },
  {
    id: 'uno-minda',
    slug: 'uno-minda',
    name: 'Uno Minda',
    logoPath: '/images/brands/uno-minda.png',
    logoContainerTone: 'light',
    shortTagline: 'Filters, Lighting & Braking',
    description:
      'Multi-category four-wheeler spare parts from Uno Minda including filters, headlights, tail lights, brake pads, and brake shoes.',
    productFocus: ['Filters', 'Headlights', 'Tail Lights', 'Brake Pads', 'Brake Shoes'],
    officialWebsite: 'https://www.unominda.com/',
  },
  {
    id: 'continental',
    slug: 'continental',
    name: 'Continental',
    logoPath: '/images/brands/continental.svg',
    logoContainerTone: 'light',
    shortTagline: 'Automotive Belts',
    description:
      'Continental automotive belts for four-wheeler engine and accessory drive applications. Enquire with vehicle model details to confirm belt sizing.',
    productFocus: ['Automotive Belts'],
    officialWebsite: 'https://www.continental.com/',
  },
  {
    id: 'valeo',
    slug: 'valeo',
    name: 'Valeo',
    logoPath: '/images/brands/valeo.svg',
    logoContainerTone: 'light',
    shortTagline: 'Clutch Sets',
    description:
      'Valeo clutch sets for manual-transmission passenger cars supplied in wholesale quantities to workshops and retailers.',
    productFocus: ['Clutch Sets'],
    officialWebsite: 'https://www.valeo.com/',
  },
  {
    id: 'gates',
    slug: 'gates',
    name: 'Gates',
    logoPath: '/images/brands/gates.svg',
    logoContainerTone: 'light',
    shortTagline: 'Water Pumps',
    description:
      'Gates automotive water pumps for four-wheeler engine cooling systems. Contact our wholesale desk for exact model fitment.',
    productFocus: ['Water Pumps'],
    officialWebsite: 'https://www.gates.com/',
  },
  {
    id: 'fag',
    slug: 'fag',
    name: 'FAG',
    logoPath: '/images/brands/fag.svg',
    logoContainerTone: 'light',
    shortTagline: 'Wheel Bearings',
    description:
      'FAG wheel bearings for four-wheeler hub and drivetrain applications. Share your car model or sample bearing details on WhatsApp.',
    productFocus: ['Wheel Bearings'],
    officialWebsite: 'https://www.schaeffler.com/',
  },
  {
    id: 'spark-minda',
    slug: 'spark-minda',
    name: 'Spark Minda',
    logoPath: '/images/brands/spark-minda.png',
    logoContainerTone: 'light',
    shortTagline: 'Wiper Blades',
    description:
      'Spark Minda wiper blades for clear all-weather four-wheeler visibility, available for wholesale counter and workshop orders.',
    productFocus: ['Wiper Blades'],
    officialWebsite: 'https://www.sparkminda.com/',
  },
  {
    id: 'ngk',
    slug: 'ngk',
    name: 'NGK',
    logoPath: '/images/brands/ngk.svg',
    logoContainerTone: 'light',
    shortTagline: 'Spark Plugs & Ignition Coils',
    description:
      'NGK spark plugs and ignition coils for passenger car ignition systems. Reach out to confirm plug type and wholesale availability.',
    productFocus: ['Spark Plugs', 'Ignition Coils'],
    officialWebsite: 'https://www.ngkntk.com/',
  },
  {
    id: 'champion',
    slug: 'champion',
    name: 'Champion',
    logoPath: '/images/brands/champion.png',
    logoContainerTone: 'light',
    shortTagline: 'Spark Plugs & Ignition Coils',
    description:
      'Champion spark plugs and ignition coils supplied in wholesale for four-wheeler ignition maintenance and repair.',
    productFocus: ['Spark Plugs', 'Ignition Coils'],
    officialWebsite: 'https://www.championautoparts.com/',
  },
  {
    id: 'kbx',
    slug: 'kbx',
    name: 'KBX',
    logoPath: '/images/brands/kbx.png',
    logoContainerTone: 'light',
    shortTagline: 'Brake Oil',
    description:
      'KBX brake oil supplied for four-wheeler hydraulic braking systems. Contact Keval Automobiles for available grades and pack sizes.',
    productFocus: ['Brake Oil'],
  },
  {
    id: 'rane',
    slug: 'rane',
    name: 'Rane',
    logoPath: '/images/brands/rane.png',
    logoContainerTone: 'light',
    shortTagline: 'Steering Assemblies',
    description:
      'Rane steering assemblies for four-wheelers supplied to automotive spare parts dealers, garages, and repair workshops.',
    productFocus: ['Steering Assemblies'],
    officialWebsite: 'https://ranegroup.com/',
  },
];

export const brandsById: Record<BrandSlug, Brand> = brands.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<BrandSlug, Brand>
);

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}

/** Backwards-compatible alias used across existing imports */
export const verifiedBrands = brands;

/**
 * Potential Indian four-wheeler manufacturers served at a general wholesale level.
 * NOTE: Individual product compatibility is NOT claimed unless verified per product.
 */
export const vehicleManufacturersCovered: string[] = [
  'Maruti Suzuki',
  'Hyundai',
  'Tata Motors',
  'Mahindra',
  'Honda',
  'Toyota',
  'Kia',
  'Volkswagen',
  'Skoda',
  'Renault',
  'Nissan',
  'MG Motor',
];
