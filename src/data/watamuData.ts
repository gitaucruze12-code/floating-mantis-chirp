export type Category = 'accommodation' | 'sports' | 'bars' | 'restaurants' | 'shops' | 'local' | 'directory' | 'pulse';

export interface Venue {
  id: string;
  name: string;
  category: Category;
  subCategory?: string;
  description: string;
  priceRange: 'Budget' | 'Mid' | 'Premium';
  whatsapp: string;
  vibe?: 'Chill' | 'Party' | 'Sunset';
  special?: string;
  status: 'Verified' | 'Standard';
  isOpen: boolean;
  image?: string;
  location?: string;
  phone?: string;
}

export const venues: Venue[] = [
  {
    id: '1',
    name: 'Non Solo Gelato',
    category: 'restaurants',
    subCategory: 'Gelateria',
    description: 'Authentic Italian gelato and pastries. The heart of Watamu village.',
    priceRange: 'Mid',
    whatsapp: '254700000000',
    special: 'Pistachio & Sea Salt Gelato',
    status: 'Verified',
    isOpen: true,
    image: 'pasted-image-2026-03-15T17-50-40-197Z-9.jpeg'
  },
  {
    id: 'r2',
    name: 'Lichthaus',
    category: 'restaurants',
    vibe: 'Sunset',
    description: 'The ultimate sunset spot on Mida Creek. Hammocks and cocktails.',
    priceRange: 'Premium',
    whatsapp: '254744444444',
    special: 'Signature Gin Cocktails',
    status: 'Verified',
    isOpen: true,
    image: 'pasted-image-2026-03-15T17-50-40-197Z-5.jpeg'
  },
  {
    id: '2',
    name: 'Papa Remo Beach',
    category: 'bars',
    vibe: 'Party',
    description: 'The ultimate beach club experience with weekly beach parties.',
    priceRange: 'Premium',
    whatsapp: '254711111111',
    status: 'Verified',
    isOpen: true,
    image: 'pasted-image-2026-03-15T17-50-40-197Z-5.jpeg'
  },
  {
    id: '4',
    name: 'Deep Sea Fishing Watamu',
    category: 'sports',
    subCategory: 'Fishing',
    description: 'World-class big game fishing excursions with experienced crews.',
    priceRange: 'Premium',
    whatsapp: '254733333333',
    status: 'Verified',
    isOpen: true,
    image: 'pasted-image-2026-03-15T17-50-40-197Z-6.jpeg'
  },
  {
    id: 's2',
    name: 'Watamu Marine Park Snorkeling',
    category: 'sports',
    subCategory: 'Excursion',
    description: 'Glass bottom boat tours to the coral gardens and turtle reef.',
    priceRange: 'Mid',
    whatsapp: '254755555555',
    status: 'Verified',
    isOpen: true,
    image: 'pasted-image-2026-03-15T17-50-40-197Z-7.jpeg'
  },
  {
    id: 'a1',
    name: 'Medina Palms',
    category: 'accommodation',
    subCategory: 'Resort',
    description: 'Luxury beachfront suites and villas with world-class amenities.',
    priceRange: 'Premium',
    whatsapp: '254799999999',
    status: 'Verified',
    isOpen: true,
    image: 'pasted-image-2026-03-15T17-50-40-197Z-4.jpeg'
  },
  {
    id: 'sh1',
    name: 'Watamu Art Souk',
    category: 'shops',
    subCategory: 'Crafts',
    description: 'Handmade jewelry, wood carvings, and local Swahili fashion.',
    priceRange: 'Mid',
    whatsapp: '254712345678',
    status: 'Verified',
    isOpen: true,
    image: 'pasted-image-2026-03-15T17-50-40-197Z-10.jpeg'
  },
  {
    id: 'l1',
    name: 'Watamu Wellness Center',
    category: 'local',
    subCategory: 'Wellness',
    description: 'Yoga, meditation, and holistic healing overlooking the ocean.',
    priceRange: 'Mid',
    whatsapp: '254766666666',
    status: 'Verified',
    isOpen: true,
    image: 'pasted-image-2026-03-15T17-50-40-197Z-1.jpeg'
  }
];

export const pulseEvents = [
  {
    id: 'p1',
    title: 'Sunset Session at Lichthaus',
    time: 'Starting at 4:30 PM',
    description: 'DJ set and 2-for-1 cocktails as the sun dips over Mida Creek.',
    type: 'Vibe',
    image: 'pasted-image-2026-03-15T17-50-40-197Z-5.jpeg'
  },
  {
    id: 'p2',
    title: 'Turtle Hatching Alert',
    time: 'Happening Now',
    description: 'Local conservationists are monitoring a nest at Watamu Beach.',
    type: 'Nature',
    image: 'pasted-image-2026-03-15T17-50-40-197Z-2.jpeg'
  }
];