import type { CategorySlug, ProductCategory } from '../types';
import catEngine from '../assets/cat-engine.jpg';
import catBrakes from '../assets/cat-brakes.jpg';
import catClutch from '../assets/cat-clutch.jpg';
import catSuspension from '../assets/cat-suspension.jpg';
import catElectrical from '../assets/cat-electrical.jpg';
import catFilters from '../assets/cat-filters.jpg';
import catCooling from '../assets/cat-cooling.jpg';
import catBody from '../assets/cat-body.jpg';
import catAccessories from '../assets/cat-accessories.jpg';

export const categories: ProductCategory[] = [
  {
    id: 'engine-parts',
    name: 'Engine Parts',
    shortName: 'Engine',
    description:
      'Pistons, piston rings, timing gears, gasket sets, valves, mounts, and internal overhaul components.',
    image: catEngine,
    iconName: 'Cog',
    typicalItems: ['Piston & Ring Sets', 'Cylinder Head Gaskets', 'Timing Kits & Belts', 'Engine Mountings'],
  },
  {
    id: 'brake-system',
    name: 'Brake System Parts',
    shortName: 'Brakes',
    description:
      'Ventilated brake discs, ceramic & semi-metallic brake pads, shoes, calipers, and master cylinders.',
    image: catBrakes,
    iconName: 'Disc3',
    typicalItems: ['Front & Rear Brake Pads', 'Ventilated Disc Rotors', 'Brake Shoes & Drums', 'Master Cylinders'],
  },
  {
    id: 'clutch-transmission',
    name: 'Clutch & Transmission Parts',
    shortName: 'Clutch',
    description:
      'Clutch plates, pressure plates, release bearings, flywheels, cables, and drivetrain service kits.',
    image: catClutch,
    iconName: 'Settings2',
    typicalItems: ['Complete Clutch Kits', 'Release Bearings', 'Clutch Cables & Cylinders', 'Drive Shafts & CV Boots'],
  },
  {
    id: 'suspension-steering',
    name: 'Suspension & Steering Parts',
    shortName: 'Suspension',
    description:
      'Shock absorbers, struts, lower control arms, ball joints, tie rod ends, stabilizer links, and bushes.',
    image: catSuspension,
    iconName: 'SlidersHorizontal',
    typicalItems: ['Shock Absorbers & Struts', 'Control Arms', 'Tie Rod Ends', 'Link Rods & Bushes'],
  },
  {
    id: 'electrical-components',
    name: 'Electrical Components',
    shortName: 'Electrical',
    description:
      'Alternators, starter motors, ignition coils, spark plugs, sensors, relays, and charging parts.',
    image: catElectrical,
    iconName: 'Zap',
    typicalItems: ['Alternator Assemblies', 'Starter Motors', 'Ignition Coils & Plugs', 'Switches & Sensors'],
  },
  {
    id: 'filters-lubricants',
    name: 'Filters & Lubricants',
    shortName: 'Filters',
    description:
      'Spin-on oil filters, engine air filters, cabin AC filters, fuel filters, engine oils, and coolants.',
    image: catFilters,
    iconName: 'Droplets',
    typicalItems: ['Oil & Fuel Filters', 'Engine Air Filters', 'Cabin AC Filters', 'Engine Oils & Fluids'],
  },
  {
    id: 'cooling-system',
    name: 'Cooling System Parts',
    shortName: 'Cooling',
    description:
      'Aluminum radiators, water pumps, thermostat housings, cooling fan assemblies, and coolant hoses.',
    image: catCooling,
    iconName: 'Thermometer',
    typicalItems: ['Radiators & Condensers', 'Water Pumps', 'Thermostat Assemblies', 'Coolant Hoses & Caps'],
  },
  {
    id: 'body-parts',
    name: 'Body Parts',
    shortName: 'Body Parts',
    description:
      'Headlight and tail lamp assemblies, side mirrors, front grilles, bumpers, fenders, and trim panels.',
    image: catBody,
    iconName: 'Car',
    typicalItems: ['Headlamp & Tail Lamps', 'Side-View Mirrors', 'Front Grilles', 'Bumpers & Hinges'],
  },
  {
    id: 'accessories',
    name: 'Interior & Exterior Accessories',
    shortName: 'Accessories',
    description:
      'Wiper blades, steering covers, pedal pads, floor mats, bulbs, and everyday car care essentials.',
    image: catAccessories,
    iconName: 'Sparkles',
    typicalItems: ['Frameless Wiper Blades', 'Steering & Pedal Trim', 'Floor Mats & Liners', 'Exterior Mirrors & Clips'],
  },
];

export const categoriesById: Record<CategorySlug, ProductCategory> = categories.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CategorySlug, ProductCategory>
);
