import type { ProductItem } from '../types';
import { categoriesById } from './categories';

/**
 * REPRESENTATIVE SAMPLE CATALOGUE DATA
 * These entries illustrate common car spare part categories supplied in wholesale trade.
 * Pricing, brand options, exact OEM part numbers, and live stock availability must be
 * confirmed directly with Keval Automobiles via WhatsApp or phone call.
 */
export const products: ProductItem[] = [
  // Engine Parts
  {
    id: 'engine-piston-ring-set',
    sku: 'KA-ENG-001',
    name: 'Engine Piston & Ring Kit',
    category: 'engine-parts',
    shortDescription:
      'Precision-machined aluminum alloy piston and ring kit for passenger car engine overhaul.',
    description:
      'Representative sample entry for engine overhaul piston and ring kits across popular hatchback, sedan, and compact SUV platforms. Confirm bore size, engine code, and brand preference via WhatsApp.',
    image: categoriesById['engine-parts'].image,
    vehicleCompatibility: ['Multi-brand Petrol Cars', 'Multi-brand Diesel Cars', 'Confirm by Engine / Chassis No.'],
    specifications: {
      'Component Type': 'Piston, Gudgeon Pin & Ring Set',
      'Application': 'Engine Overhaul / Rebuild',
      'Material Grade': 'Aluminum Alloy / Hardened Steel Rings',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Set / Wholesale',
    isFeatured: true,
    isSampleData: true,
  },
  {
    id: 'engine-timing-gasket-kit',
    sku: 'KA-ENG-002',
    name: 'Full Engine Gasket & Timing Kit',
    category: 'engine-parts',
    shortDescription:
      'Multi-layer steel cylinder head gasket and timing drive components for reliable sealing.',
    description:
      'Representative sample entry for cylinder head gaskets, overhaul gasket kits, and timing gear/belt assemblies. Share vehicle make, model, and fuel variant for wholesale quotes.',
    image: categoriesById['engine-parts'].image,
    vehicleCompatibility: ['Hatchbacks & Sedans', 'MPVs & Utility Vehicles', 'Confirm by Model Year'],
    specifications: {
      'Component Type': 'Head Gasket & Timing Assembly',
      'Sealing Type': 'MLS / Composite Options',
      'Order Type': 'Single Kit or Bulk Workshop Supply',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Kit / Wholesale',
    isSampleData: true,
  },

  // Brake System Parts
  {
    id: 'brake-ventilated-disc-rotor',
    sku: 'KA-BRK-001',
    name: 'Ventilated Front Brake Disc Rotor',
    category: 'brake-system',
    shortDescription:
      'High-carbon ventilated brake disc rotor designed for consistent heat dissipation and stopping power.',
    description:
      'Representative sample entry for solid and ventilated front/rear brake disc rotors supplied to workshops and spare parts retailers. Verify rotor diameter and PCD before ordering.',
    image: categoriesById['brake-system'].image,
    vehicleCompatibility: ['Popular Indian Hatchbacks', 'Sedans & Compact SUVs', 'Confirm by Variant'],
    specifications: {
      'Component Type': 'Ventilated Disc Rotor',
      'Position': 'Front / Rear Options',
      'Order Format': 'Supplied in Axle Pairs',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Pair / Wholesale',
    isFeatured: true,
    isSampleData: true,
  },
  {
    id: 'brake-ceramic-pad-set',
    sku: 'KA-BRK-002',
    name: 'Front & Rear Brake Pad Set',
    category: 'brake-system',
    shortDescription:
      'Low-noise disc brake pads engineered for smooth pedal feel and workshop replacement intervals.',
    description:
      'Representative sample entry for disc brake pad sets and rear brake shoes for everyday passenger cars and commercial utility vehicles. Ask for current brand options and bulk rates.',
    image: categoriesById['brake-system'].image,
    vehicleCompatibility: ['All Major Car Segments', 'ABS & Non-ABS Models', 'Confirm by Part Reference'],
    specifications: {
      'Component Type': 'Disc Brake Pad Set',
      'Packaging': 'Axle Set (4 Pads)',
      'Supply Type': 'Retailer & Garage Bulk Packs',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Set / Wholesale',
    isFeatured: true,
    isSampleData: true,
  },

  // Clutch & Transmission
  {
    id: 'clutch-complete-assembly-kit',
    sku: 'KA-CLT-001',
    name: 'Complete Clutch Plate & Cover Assembly',
    category: 'clutch-transmission',
    shortDescription:
      'Matched friction clutch disc, pressure plate, and release bearing kit for smooth gear shifts.',
    description:
      'Representative sample entry for complete clutch replacement kits (plate, cover, and bearing options) for manual-transmission passenger cars and taxis.',
    image: categoriesById['clutch-transmission'].image,
    vehicleCompatibility: ['Manual Petrol Cars', 'Manual Diesel Cars', 'Confirm by Engine Capacity'],
    specifications: {
      'Component Type': '2-Piece / 3-Piece Clutch Kit',
      'Transmission': 'Manual Gearbox',
      'Availability': 'Confirm Live Stock on WhatsApp',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Kit / Wholesale',
    isFeatured: true,
    isSampleData: true,
  },
  {
    id: 'clutch-release-bearing',
    sku: 'KA-CLT-002',
    name: 'Clutch Release Bearing & Cable',
    category: 'clutch-transmission',
    shortDescription:
      'Precision-sealed throw-out bearing and concentric slave cylinder options for smooth actuation.',
    description:
      'Representative sample entry for clutch release bearings, clutch cables, master cylinders, and slave cylinders. Confirm hydraulic vs. cable setup before ordering.',
    image: categoriesById['clutch-transmission'].image,
    vehicleCompatibility: ['Hydraulic Clutch Models', 'Cable Clutch Models', 'Confirm by Chassis No.'],
    specifications: {
      'Component Type': 'Release Bearing / Actuation',
      'Bearing Type': 'Mechanical / CSC Options',
      'Wholesale Supply': 'Individual or Box Quantities',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Unit / Wholesale',
    isSampleData: true,
  },

  // Suspension & Steering
  {
    id: 'suspension-shock-absorber-set',
    sku: 'KA-SUS-001',
    name: 'Front & Rear Shock Absorber Struts',
    category: 'suspension-steering',
    shortDescription:
      'Gas-filled and hydraulic shock absorber struts for balanced ride comfort and road stability.',
    description:
      'Representative sample entry for front MacPherson strut assemblies, rear shock absorbers, and coil spring pairings for city and highway driving conditions.',
    image: categoriesById['suspension-steering'].image,
    vehicleCompatibility: ['Hatchbacks', 'Sedans & SUVs', 'Confirm Left/Right Part'],
    specifications: {
      'Component Type': 'Shock Absorber / Strut',
      'Mounting': 'Front & Rear Options',
      'Supply Format': 'Single Side or Matched Pair',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Pair / Wholesale',
    isFeatured: true,
    isSampleData: true,
  },
  {
    id: 'suspension-control-arm-tie-rod',
    sku: 'KA-SUS-002',
    name: 'Lower Control Arm & Tie Rod End Set',
    category: 'suspension-steering',
    shortDescription:
      'Forged lower arms with integrated ball joints, tie rod ends, and rack ends for steering precision.',
    description:
      'Representative sample entry for complete front suspension overhaul components including wishbone arms, tie rod ends, stabilizer links, and rubber mounting bushes.',
    image: categoriesById['suspension-steering'].image,
    vehicleCompatibility: ['Multi-brand Car Platforms', 'Confirm LH / RH Orientation'],
    specifications: {
      'Component Type': 'Control Arm, Ball Joint & Tie Rod',
      'Position': 'Left-Hand & Right-Hand',
      'Application': 'Steering & Alignment Repair',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Piece / Set',
    isSampleData: true,
  },

  // Electrical Components
  {
    id: 'electrical-alternator-assembly',
    sku: 'KA-ELC-001',
    name: 'Alternator & Starter Motor Assembly',
    category: 'electrical-components',
    shortDescription:
      '12V charging alternators and starter motors built for dependable daily cranking and output.',
    description:
      'Representative sample entry for complete alternator assemblies, starter motors, voltage regulators, and solenoid switches. Share existing part number or vehicle specs to verify amperage.',
    image: categoriesById['electrical-components'].image,
    vehicleCompatibility: ['12V Passenger Cars', 'Petrol & Diesel Variants', 'Confirm Amperage Rating'],
    specifications: {
      'Voltage': '12V Automotive System',
      'Component Type': 'Charging & Starting Assemblies',
      'Verification': 'Match Mounting & Connector Type',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Unit / Wholesale',
    isFeatured: true,
    isSampleData: true,
  },
  {
    id: 'electrical-ignition-spark-plugs',
    sku: 'KA-ELC-002',
    name: 'Ignition Coil Pack & Spark Plug Set',
    category: 'electrical-components',
    shortDescription:
      'High-voltage ignition coils and precision spark plugs for smooth starting and clean combustion.',
    description:
      'Representative sample entry for pencil coils, distributor coil packs, standard/iridium spark plugs, and glow plugs for diesel engines.',
    image: categoriesById['electrical-components'].image,
    vehicleCompatibility: ['Petrol Ignition Systems', 'CNG Compatible Variants', 'Diesel Glow Plug Options'],
    specifications: {
      'Component Type': 'Ignition Coils & Spark Plugs',
      'Packaging': 'Single Piece / Set of 3 or 4',
      'Supply Type': 'Garage & Retailer Wholesale',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Set / Wholesale',
    isSampleData: true,
  },

  // Filters & Lubricants
  {
    id: 'filters-periodic-service-kit',
    sku: 'KA-FLT-001',
    name: 'Periodic Service Filter Kit (Oil, Air & Cabin)',
    category: 'filters-lubricants',
    shortDescription:
      'All-in-one replacement filter set covering spin-on/cartridge oil, engine air, and cabin AC filters.',
    description:
      'Representative sample entry for regular car maintenance filter kits supplied in workshop-ready sets or individual bulk cartons.',
    image: categoriesById['filters-lubricants'].image,
    vehicleCompatibility: ['All Passenger Car Models', 'Petrol, Diesel & CNG'],
    specifications: {
      'Included Items': 'Oil, Air & Cabin Filter Options',
      'Media Type': 'Pleated Cellulose / Synthetic Blend',
      'Order Type': 'Carton or Service-Kit Lots',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Kit / Carton',
    isFeatured: true,
    isSampleData: true,
  },
  {
    id: 'lubricants-engine-oil-fluids',
    sku: 'KA-FLT-002',
    name: 'Automotive Engine Oils & Service Fluids',
    category: 'filters-lubricants',
    shortDescription:
      'Engine oil, gear oil, brake fluid, and coolant supply enquiry for workshops and retailers.',
    description:
      'Representative sample entry for standard viscosity grades (0W-20, 5W-30, 5W-40, 15W-40) and automotive service fluids. Confirm available viscosity grades and pack sizes via WhatsApp.',
    image: categoriesById['filters-lubricants'].image,
    vehicleCompatibility: ['Petrol & Diesel Passenger Cars', 'Manual & Automatic Gearboxes'],
    specifications: {
      'Product Range': 'Engine Oil, Coolant & Brake Fluid',
      'Pack Sizes': 'Confirm Retail & Workshop Packs',
      'Pricing': 'Wholesale Rate on Direct Enquiry',
      'Catalogue Note': 'Sample Listing — Confirm Available Grades',
    },
    unitLabel: 'Per Bottle / Case',
    isSampleData: true,
  },

  // Cooling System
  {
    id: 'cooling-radiator-water-pump',
    sku: 'KA-COL-001',
    name: 'Aluminum Radiator & Water Pump Assembly',
    category: 'cooling-system',
    shortDescription:
      'High-efficiency aluminum radiator cores and precision water pumps for reliable engine cooling.',
    description:
      'Representative sample entry for complete radiator assemblies, AC condensers, cooling fan motors, and belt-driven water pumps across major passenger car models.',
    image: categoriesById['cooling-system'].image,
    vehicleCompatibility: ['Manual & Automatic Radiators', 'Petrol & Diesel Cooling Systems'],
    specifications: {
      'Component Type': 'Radiator Core / Water Pump',
      'Construction': 'Aluminum Core / Molded Tanks',
      'Verification': 'Confirm Transmission Cooler Lines',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Unit / Wholesale',
    isFeatured: true,
    isSampleData: true,
  },
  {
    id: 'cooling-thermostat-hose-kit',
    sku: 'KA-COL-002',
    name: 'Thermostat Housing & Coolant Hose Set',
    category: 'cooling-system',
    shortDescription:
      'Temperature-rated thermostat valves, housings, and reinforced rubber upper/lower radiator hoses.',
    description:
      'Representative sample entry for coolant thermostat assemblies, flange housings, radiator caps, and molded EPDM rubber coolant hoses.',
    image: categoriesById['cooling-system'].image,
    vehicleCompatibility: ['Multi-brand Car Cooling Loops', 'Confirm Engine Code'],
    specifications: {
      'Component Type': 'Thermostat, Flange & Hose Kit',
      'Material': 'Heat-Resistant EPDM / Alloy / Polymer',
      'Order Format': 'Individual or Workshop Sets',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Piece / Set',
    isSampleData: true,
  },

  // Body Parts
  {
    id: 'body-headlamp-side-mirror',
    sku: 'KA-BDY-001',
    name: 'Headlamp Assembly & Wing Mirror Housing',
    category: 'body-parts',
    shortDescription:
      'Replacement projector/halogen headlamp assemblies, tail lamps, and left/right side-view mirrors.',
    description:
      'Representative sample entry for exterior lighting assemblies and power/manual ORVM side mirrors for accident repair and body shop requirements.',
    image: categoriesById['body-parts'].image,
    vehicleCompatibility: ['Body Shop & Accident Repairs', 'Confirm Side (LH/RH) & Model Year'],
    specifications: {
      'Component Type': 'Headlamp, Tail Lamp & ORVM',
      'Orientation': 'Driver Side / Co-Driver Side',
      'Packaging': 'Protective Corrugated Boxing',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Piece / Pair',
    isSampleData: true,
  },
  {
    id: 'body-front-grille-panels',
    sku: 'KA-BDY-002',
    name: 'Front Grille & Exterior Trim Panels',
    category: 'body-parts',
    shortDescription:
      'Direct-fit front radiator grilles, fog lamp covers, bumper brackets, and exterior body trims.',
    description:
      'Representative sample entry for replacement front grilles, bumper support brackets, moldings, and exterior sheet-metal/plastic body components.',
    image: categoriesById['body-parts'].image,
    vehicleCompatibility: ['Multi-brand Passenger Cars', 'Confirm Pre-Facelift / Facelift'],
    specifications: {
      'Component Type': 'Exterior Body Trim & Grilles',
      'Finish': 'Unpainted / Primed / Matte Black',
      'Wholesale Note': 'Bulk Enquiry for Body Shops',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Piece / Wholesale',
    isSampleData: true,
  },

  // Accessories
  {
    id: 'acc-wiper-blades-set',
    sku: 'KA-ACC-001',
    name: 'Frameless Silicone Wiper Blade Pair',
    category: 'accessories',
    shortDescription:
      'Streak-free all-weather windshield wiper blades available in standard hook and multi-fit lengths.',
    description:
      'Representative sample entry for frameless and conventional front/rear wiper blade pairs stocked in standard automotive inch sizes for retail counters.',
    image: categoriesById['accessories'].image,
    vehicleCompatibility: ['Universal & Vehicle-Specific Sizes', '12" to 26" Standard Lengths'],
    specifications: {
      'Component Type': 'Windshield Wiper Blades',
      'Blade Style': 'Frameless / Hybrid / Frame',
      'Wholesale Format': 'Size-Assorted Counter Packs',
      'Catalogue Note': 'Sample Listing — Confirm Available Sizes',
    },
    unitLabel: 'Per Pair / Pack',
    isSampleData: true,
  },
  {
    id: 'acc-interior-trim-essentials',
    sku: 'KA-ACC-002',
    name: 'Interior Utility & Protection Accessories',
    category: 'accessories',
    shortDescription:
      'Steering covers, pedal pads, floor mat sets, and everyday interior/exterior car accessories.',
    description:
      'Representative sample entry for interior cabin accessories and practical exterior add-ons suitable for auto accessory shops and multi-brand garages.',
    image: categoriesById['accessories'].image,
    vehicleCompatibility: ['Universal Fit Options', 'Model-Specific Trim Sets'],
    specifications: {
      'Component Type': 'Cabin & Exterior Accessories',
      'Supply Type': 'Retailer & Workshop Bulk Orders',
      'Availability': 'Confirm Models on WhatsApp',
      'Catalogue Note': 'Sample Listing — Confirm Exact Fitment',
    },
    unitLabel: 'Per Set / Pack',
    isSampleData: true,
  },
];

export const featuredProducts = products.filter((p) => p.isFeatured);

export function getProductById(id: string): ProductItem | undefined {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(product: ProductItem, limit = 3): ProductItem[] {
  const sameCategory = products.filter((p) => p.category === product.category && p.id !== product.id);
  const others = products.filter((p) => p.category !== product.category && p.isFeatured);
  return [...sameCategory, ...others].slice(0, limit);
}
