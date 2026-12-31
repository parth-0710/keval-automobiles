import type { CategorySlug, ProductCategory } from '@/types/product';
import prodSuspensionParts from '@/assets/prod-suspension-parts.jpg';
import catCooling from '@/assets/cat-cooling.jpg';
import catClutch from '@/assets/cat-clutch.jpg';
import catBrakes from '@/assets/cat-brakes.jpg';
import catElectrical from '@/assets/cat-electrical.jpg';
import prodWheelBearing from '@/assets/prod-wheel-bearing.jpg';
import prodWiperBlades from '@/assets/prod-wiper-blades.jpg';

export const categories: ProductCategory[] = [
  {
    id: 'suspension-steering',
    slug: 'suspension-steering',
    name: 'Suspension and Steering',
    shortName: 'Suspension & Steering',
    description:
      'Monroe shock absorbers, QH Suspension parts, and Rane steering assemblies for four-wheeler ride stability and handling.',
    image: prodSuspensionParts,
    brands: ['monroe', 'qh-suspension', 'rane'],
  },
  {
    id: 'engine-cooling',
    slug: 'engine-cooling',
    name: 'Engine and Cooling System',
    shortName: 'Engine & Cooling',
    description:
      'Gates water pumps, Continental automotive belts, and Uno Minda filters for reliable four-wheeler engine protection and cooling.',
    image: catCooling,
    brands: ['gates', 'continental', 'uno-minda'],
  },
  {
    id: 'clutch-transmission',
    slug: 'clutch-transmission',
    name: 'Clutch and Transmission',
    shortName: 'Clutch & Transmission',
    description:
      'Valeo clutch sets for smooth engagement and dependable manual-transmission four-wheeler performance.',
    image: catClutch,
    brands: ['valeo'],
  },
  {
    id: 'brake-system',
    slug: 'brake-system',
    name: 'Braking System',
    shortName: 'Braking System',
    description:
      'Uno Minda brake pads and brake shoes alongside KBX brake oil for four-wheeler stopping safety.',
    image: catBrakes,
    brands: ['uno-minda', 'kbx'],
  },
  {
    id: 'electrical-ignition',
    slug: 'electrical-ignition',
    name: 'Electrical and Ignition',
    shortName: 'Electrical & Ignition',
    description:
      'NGK and Champion spark plugs and ignition coils, plus Uno Minda headlights and tail lights for four-wheelers.',
    image: catElectrical,
    brands: ['ngk', 'champion', 'uno-minda'],
  },
  {
    id: 'wheel-bearings',
    slug: 'wheel-bearings',
    name: 'Wheel and Bearing Components',
    shortName: 'Wheel Bearings',
    description:
      'Precision FAG wheel bearings supplied in wholesale for four-wheeler wheel hub and axle service.',
    image: prodWheelBearing,
    brands: ['fag'],
  },
  {
    id: 'wiper-visibility',
    slug: 'wiper-visibility',
    name: 'Wiper and Visibility',
    shortName: 'Wiper & Visibility',
    description:
      'Spark Minda windshield wiper blades engineered for clear all-weather four-wheeler visibility.',
    image: prodWiperBlades,
    brands: ['spark-minda'],
  },
];

export const categoriesById: Record<CategorySlug, ProductCategory> = categories.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CategorySlug, ProductCategory>
);

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return categories.find((c) => c.slug === slug);
}
