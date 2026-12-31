import type { BusinessInfo } from '@/types';

/**
 * SINGLE SOURCE OF TRUTH for Keval Automobiles verified business information.
 * Sources:
 *  1. Owner-uploaded business visiting card (Keval Trivedi & Jitendra Trivedi)
 *  2. Verified Google Business Profile (https://share.google/Q7MNQIHdjFHF9tYfX)
 *
 * Strict rule: Do NOT add unverified email addresses, brand claims, or reviews.
 */
export const businessInfo: BusinessInfo = {
  name: 'Keval Automobiles',
  legalName: 'Keval Automobiles',
  tagline: "Wholesaler For All Car's Spare Parts",
  businessType: 'Wholesaler For All Car Mechanical Spare Parts',
  primaryWhatsApp: '7228072281',
  primaryPhone: '7228072281',
  contacts: [
    {
      name: 'Keval Trivedi',
      role: 'Contact / Wholesale Enquiries',
      phones: ['7228072281', '9898558644'],
    },
    {
      name: 'Jitendra Trivedi',
      role: 'Contact / Wholesale Enquiries',
      phones: ['7698004124'],
    },
  ],
  address: {
    shop: 'Shop-118',
    floor: 'First Floor',
    building: 'Atul Commercial Complex',
    street: 'Gondal Road, Opp. Bombay Hotel, Vijay Plot, Bhakti Nagar',
    city: 'Rajkot',
    state: 'Gujarat',
    postalCode: '360 002',
    country: 'India',
    full: 'Shop-118, First Floor, Atul Commercial Complex, Gondal Road, Opp. Bombay Hotel, Vijay Plot, Bhakti Nagar, Rajkot - 360 002.',
  },
  coordinates: {
    latitude: 22.2848417,
    longitude: 70.799437,
  },
  googleBusinessUrl: 'https://share.google/Q7MNQIHdjFHF9tYfX',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=22.2848417,70.799437&t=&z=17&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=22.2848417,70.799437',
  hours: [
    { day: 'Monday – Saturday', hours: '9:00 AM – 7:00 PM' },
    { day: 'Sunday', hours: '9:00 AM – 1:00 AM*' },
  ],
  googleRating: 5.0,
  googleReviewCount: 1,
  verifiedReviews: [
    {
      author: 'Parag Vaghela',
      rating: 5,
      text: 'Excellent service',
      date: 'Verified Google Review',
    },
  ],
};
