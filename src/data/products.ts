import type { BrandSlug } from '@/types/brand';
import type { CategorySlug, ProductItem } from '@/types/product';

import prodShockAbsorbers from '@/assets/prod-shock-absorbers.jpg';
import prodSuspensionParts from '@/assets/prod-suspension-parts.jpg';
import prodSteering from '@/assets/prod-steering.jpg';
import prodWaterPump from '@/assets/prod-water-pump.jpg';
import prodBelts from '@/assets/prod-belts.jpg';
import catFilters from '@/assets/cat-filters.jpg';
import catClutch from '@/assets/cat-clutch.jpg';
import catBrakes from '@/assets/cat-brakes.jpg';
import prodBrakeShoes from '@/assets/prod-brake-shoes.jpg';
import prodBrakeOil from '@/assets/prod-brake-oil.jpg';
import prodSparkPlugs from '@/assets/prod-spark-plugs.jpg';
import prodIgnitionCoils from '@/assets/prod-ignition-coils.jpg';
import prodHeadlight from '@/assets/prod-headlight.jpg';
import prodTailLight from '@/assets/prod-tail-light.jpg';
import prodWheelBearing from '@/assets/prod-wheel-bearing.jpg';
import prodWiperBlades from '@/assets/prod-wiper-blades.jpg';

/**
 * Actual wholesale product range supplied by Keval Automobiles for
 * four-wheelers (cars). Zero fabricated prices, stock levels, part numbers,
 * or unverified vehicle-specific compatibility claims.
 */
export const products: ProductItem[] = [
  // =========================================================================
  // 1. SUSPENSION AND STEERING
  // =========================================================================
  {
    id: 'monroe-shock-absorbers',
    slug: 'monroe-shock-absorbers',
    name: 'Monroe Shock Absorbers',
    brandId: 'monroe',
    category: 'suspension-steering',
    shortDescription:
      'Wholesale Monroe shock absorbers for four-wheeler ride control, damping stability, and suspension replacement.',
    description:
      'Keval Automobiles supplies Monroe shock absorbers for four-wheeler (car) wholesale requirements across retailers, garages, and workshops. Share your vehicle make, model, and front/rear requirement on WhatsApp to confirm availability and wholesale pricing.',
    image: prodShockAbsorbers,
    imageAlt: 'Illustrative automotive gas shock absorbers — Monroe Shock Absorbers',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm specific model on enquiry',
    isFeatured: true,
  },
  {
    id: 'qh-suspension-parts',
    slug: 'qh-suspension-parts',
    name: 'QH Suspension Parts',
    brandId: 'qh-suspension',
    category: 'suspension-steering',
    shortDescription:
      'Four-wheeler suspension components from QH Suspension (QH Talbros) for steering and chassis repair.',
    description:
      'Wholesale QH Suspension components supplied by Keval Automobiles for four-wheeler garages, mechanics, and spare parts dealers. Contact us with your required component type and car details for wholesale rates.',
    image: prodSuspensionParts,
    imageAlt: 'Illustrative automotive suspension control arm, ball joints, and tie rod ends — QH Suspension Parts',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm specific model on enquiry',
    isFeatured: true,
  },
  {
    id: 'rane-steering-assemblies',
    slug: 'rane-steering-assemblies',
    name: 'Rane Steering Assemblies',
    brandId: 'rane',
    category: 'suspension-steering',
    shortDescription:
      'Rane four-wheeler steering assemblies for dependable steering response and workshop replacement.',
    description:
      'Keval Automobiles deals in Rane steering assemblies for four-wheelers on a wholesale enquiry basis. Share your car model and manual/power steering details via WhatsApp or phone to check availability.',
    image: prodSteering,
    imageAlt: 'Illustrative automotive rack-and-pinion steering assembly — Rane Steering Assemblies',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm specific model on enquiry',
    isFeatured: true,
  },

  // =========================================================================
  // 2. ENGINE AND COOLING SYSTEM
  // =========================================================================
  {
    id: 'gates-water-pumps',
    slug: 'gates-water-pumps',
    name: 'Gates Water Pumps',
    brandId: 'gates',
    category: 'engine-cooling',
    shortDescription:
      'Gates automotive water pumps designed for dependable four-wheeler engine coolant circulation.',
    description:
      'Wholesale Gates water pumps for four-wheeler engine cooling systems supplied to workshops and spare parts dealers. Reach out with vehicle details to confirm fitment and wholesale pricing.',
    image: prodWaterPump,
    imageAlt: 'Illustrative automotive aluminum water pump with impeller — Gates Water Pumps',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm specific model on enquiry',
    isFeatured: true,
  },
  {
    id: 'continental-automotive-belts',
    slug: 'continental-automotive-belts',
    name: 'Continental Automotive Belts',
    brandId: 'continental',
    category: 'engine-cooling',
    shortDescription:
      'Continental automotive belts for four-wheeler engine timing and accessory drive systems.',
    description:
      'Keval Automobiles supplies Continental automotive belts in wholesale for four-wheelers. Share your belt specification or car model on WhatsApp to confirm availability and wholesale pricing.',
    image: prodBelts,
    imageAlt: 'Illustrative automotive serpentine and timing rubber belts — Continental Automotive Belts',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm specific model on enquiry',
    isFeatured: true,
  },
  {
    id: 'uno-minda-filters',
    slug: 'uno-minda-filters',
    name: 'Uno Minda Filters',
    brandId: 'uno-minda',
    category: 'engine-cooling',
    shortDescription:
      'Wholesale Uno Minda automotive filters for four-wheeler periodic maintenance and servicing.',
    description:
      'Uno Minda automotive filters supplied by Keval Automobiles for four-wheeler garages, mechanics, and spare parts retailers. Contact us directly with your car model and filter type for wholesale rates.',
    image: catFilters,
    imageAlt: 'Illustrative automotive oil, air, and cabin filters — Uno Minda Filters',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm specific model on enquiry',
    isFeatured: true,
  },

  // =========================================================================
  // 3. CLUTCH AND TRANSMISSION
  // =========================================================================
  {
    id: 'valeo-clutch-sets',
    slug: 'valeo-clutch-sets',
    name: 'Valeo Clutch Sets',
    brandId: 'valeo',
    category: 'clutch-transmission',
    shortDescription:
      'Valeo clutch sets for smooth engagement and reliable four-wheeler drivetrain performance.',
    description:
      'Wholesale Valeo clutch sets supplied by Keval Automobiles for passenger cars and four-wheelers. Enquire via WhatsApp or call with your vehicle make, model, and fuel type to check availability.',
    image: catClutch,
    imageAlt: 'Illustrative automotive clutch pressure plate, disc, and release bearing — Valeo Clutch Sets',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm specific model on enquiry',
    isFeatured: true,
  },

  // =========================================================================
  // 4. BRAKING SYSTEM
  // =========================================================================
  {
    id: 'uno-minda-brake-pads',
    slug: 'uno-minda-brake-pads',
    name: 'Uno Minda Brake Pads',
    brandId: 'uno-minda',
    category: 'brake-system',
    shortDescription:
      'Uno Minda four-wheeler disc brake pads supplied in wholesale for routine braking maintenance.',
    description:
      'Keval Automobiles supplies Uno Minda brake pads for four-wheelers on wholesale enquiry. Share your vehicle details and axle position (front/rear) to confirm availability and pricing.',
    image: catBrakes,
    imageAlt: 'Illustrative automotive disc brake pads and rotor — Uno Minda Brake Pads',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm specific model on enquiry',
    isFeatured: true,
  },
  {
    id: 'uno-minda-brake-shoes',
    slug: 'uno-minda-brake-shoes',
    name: 'Uno Minda Brake Shoes',
    brandId: 'uno-minda',
    category: 'brake-system',
    shortDescription:
      'Uno Minda drum brake shoes for reliable four-wheeler rear braking system replacement.',
    description:
      'Wholesale Uno Minda brake shoes supplied to garages, mechanics, and spare parts shops across Rajkot and nearby regions. Enquire on WhatsApp with car model details for pricing.',
    image: prodBrakeShoes,
    imageAlt: 'Illustrative automotive rear drum brake shoes — Uno Minda Brake Shoes',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm specific model on enquiry',
  },
  {
    id: 'kbx-brake-oil',
    slug: 'kbx-brake-oil',
    name: 'KBX Brake Oil',
    brandId: 'kbx',
    category: 'brake-system',
    shortDescription:
      'KBX brake oil for four-wheeler hydraulic braking systems, available on wholesale enquiry.',
    description:
      'Keval Automobiles supplies KBX brake oil for automotive workshops and spare parts counters. Contact us directly to confirm available specifications and pack sizes.',
    image: prodBrakeOil,
    imageAlt: 'Illustrative automotive brake fluid container and oil — KBX Brake Oil',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm grade and pack size on enquiry',
  },

  // =========================================================================
  // 5. ELECTRICAL AND IGNITION
  // =========================================================================
  {
    id: 'ngk-spark-plugs',
    slug: 'ngk-spark-plugs',
    name: 'NGK Spark Plugs',
    brandId: 'ngk',
    category: 'electrical-ignition',
    shortDescription:
      'NGK spark plugs supplied in wholesale for reliable four-wheeler petrol ignition performance.',
    description:
      'Keval Automobiles supplies NGK spark plugs for four-wheeler workshops and retailers. Share your vehicle model or plug reference on WhatsApp to confirm availability and wholesale pricing.',
    image: prodSparkPlugs,
    imageAlt: 'Illustrative automotive spark plugs — NGK Spark Plugs',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm specific model on enquiry',
    isFeatured: true,
  },
  {
    id: 'ngk-ignition-coils',
    slug: 'ngk-ignition-coils',
    name: 'NGK Ignition Coils',
    brandId: 'ngk',
    category: 'electrical-ignition',
    shortDescription:
      'Wholesale NGK ignition coils for consistent spark energy and dependable engine ignition.',
    description:
      'NGK ignition coils supplied on wholesale enquiry for four-wheeler garages and spare parts dealers. Contact us with your vehicle details to confirm exact fitment.',
    image: prodIgnitionCoils,
    imageAlt: 'Illustrative automotive ignition coil packs — NGK Ignition Coils',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm specific model on enquiry',
  },
  {
    id: 'champion-spark-plugs',
    slug: 'champion-spark-plugs',
    name: 'Champion Spark Plugs',
    brandId: 'champion',
    category: 'electrical-ignition',
    shortDescription:
      'Champion spark plugs for four-wheeler ignition maintenance and wholesale workshop supply.',
    description:
      'Keval Automobiles deals in Champion spark plugs for four-wheelers on a wholesale enquiry basis. Reach out directly on WhatsApp or call for current availability and rates.',
    image: prodSparkPlugs,
    imageAlt: 'Illustrative automotive spark plugs — Champion Spark Plugs',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm specific model on enquiry',
  },
  {
    id: 'champion-ignition-coils',
    slug: 'champion-ignition-coils',
    name: 'Champion Ignition Coils',
    brandId: 'champion',
    category: 'electrical-ignition',
    shortDescription:
      'Champion ignition coils supplied in wholesale for four-wheeler ignition system servicing.',
    description:
      'Wholesale Champion ignition coils available for enquiry through Keval Automobiles. Share your car make and model to confirm pricing and availability.',
    image: prodIgnitionCoils,
    imageAlt: 'Illustrative automotive ignition coil packs — Champion Ignition Coils',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm specific model on enquiry',
  },
  {
    id: 'uno-minda-headlights',
    slug: 'uno-minda-headlights',
    name: 'Uno Minda Headlights',
    brandId: 'uno-minda',
    category: 'electrical-ignition',
    shortDescription:
      'Uno Minda four-wheeler headlight assemblies for body shops, garages, and spare parts dealers.',
    description:
      'Keval Automobiles supplies Uno Minda headlights for four-wheelers on wholesale enquiry. Specify car model, model year, and left/right side when enquiring on WhatsApp.',
    image: prodHeadlight,
    imageAlt: 'Illustrative automotive LED projector headlight assembly — Uno Minda Headlights',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm side and model year on enquiry',
  },
  {
    id: 'uno-minda-tail-lights',
    slug: 'uno-minda-tail-lights',
    name: 'Uno Minda Tail Lights',
    brandId: 'uno-minda',
    category: 'electrical-ignition',
    shortDescription:
      'Uno Minda four-wheeler tail light assemblies supplied on wholesale enquiry.',
    description:
      'Wholesale Uno Minda tail light assemblies for four-wheelers. Contact Keval Automobiles with vehicle model, year, and LH/RH side to confirm availability and pricing.',
    image: prodTailLight,
    imageAlt: 'Illustrative automotive LED tail light assembly — Uno Minda Tail Lights',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm side and model year on enquiry',
  },

  // =========================================================================
  // 6. WHEEL AND BEARING COMPONENTS
  // =========================================================================
  {
    id: 'fag-wheel-bearings',
    slug: 'fag-wheel-bearings',
    name: 'FAG Wheel Bearings',
    brandId: 'fag',
    category: 'wheel-bearings',
    shortDescription:
      'Precision FAG wheel bearings supplied in wholesale for four-wheeler hub and axle repair.',
    description:
      'Keval Automobiles supplies FAG wheel bearings for four-wheelers across dealers, garages, and workshops. Enquire on WhatsApp with your vehicle model or bearing dimensions for wholesale rates.',
    image: prodWheelBearing,
    imageAlt: 'Illustrative automotive wheel hub bearing assembly — FAG Wheel Bearings',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm front/rear hub on enquiry',
    isFeatured: true,
  },

  // =========================================================================
  // 7. WIPER AND VISIBILITY
  // =========================================================================
  {
    id: 'spark-minda-wiper-blades',
    slug: 'spark-minda-wiper-blades',
    name: 'Spark Minda Wiper Blades',
    brandId: 'spark-minda',
    category: 'wiper-visibility',
    shortDescription:
      'Spark Minda windshield wiper blades for clear all-weather four-wheeler visibility.',
    description:
      'Wholesale Spark Minda wiper blades supplied by Keval Automobiles for spare parts counters and workshops. Share required blade lengths or vehicle model on WhatsApp for wholesale pricing.',
    image: prodWiperBlades,
    imageAlt: 'Illustrative automotive windshield wiper blades — Spark Minda Wiper Blades',
    isIllustrativeImage: true,
    applicationScope: 'Four-wheelers (Cars) — confirm blade size on enquiry',
    isFeatured: true,
  },
];

export const featuredProducts = products.filter((p) => p.isFeatured);

export function getProductById(id: string): ProductItem | undefined {
  return products.find((p) => p.id === id || p.slug === id);
}

export function getProductsByBrand(brandId: BrandSlug): ProductItem[] {
  return products.filter((p) => p.brandId === brandId);
}

export function getProductsByCategory(categoryId: CategorySlug): ProductItem[] {
  return products.filter((p) => p.category === categoryId);
}

export function getRelatedProducts(product: ProductItem, limit = 4): ProductItem[] {
  const sameCategory = products.filter((p) => p.category === product.category && p.id !== product.id);
  const sameBrand = products.filter(
    (p) => p.brandId === product.brandId && p.id !== product.id && p.category !== product.category
  );
  const others = products.filter(
    (p) => p.id !== product.id && p.category !== product.category && p.brandId !== product.brandId
  );
  return [...sameCategory, ...sameBrand, ...others].slice(0, limit);
}
