export type Category = 'accommodation' | 'sports' | 'bars' | 'restaurants' | 'shops' | 'local' | 'directory' | 'pulse';

export interface Venue {
  id: string;
  name: string;
  category: Category;
  subCategory?: string;
  description: string;
  priceRange: 'Budget' | 'Mid' | 'Premium';
  whatsapp: string;
  vibe?: 'Chill' | 'Party' | 'Sunset' | 'Family';
  special?: string;
  status: 'Verified' | 'Standard';
  isOpen: boolean;
  image?: string;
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
    id: 's1',
    name: 'Tribe Watersports',
    category: 'sports',
    subCategory: 'Kitesurfing',
    description: 'Premier kitesurfing and wing-foiling school on Garoda Beach.',
    priceRange: 'Premium',
    whatsapp: '254712345678',
    vibe: 'Chill',
    status: 'Verified',
    isOpen: true,
    image: 'pasted-image-2026-03-15T17-50-40-197Z-7.jpeg'
  },
  {
    id: 'b1',
    name: 'Papa Remo Beach',
    category: 'bars',
    vibe: 'Party',
    description: 'Iconic beach club known for its white sand and legendary parties.',
    priceRange: 'Premium',
    whatsapp: '254711111111',
    status: 'Verified',
    isOpen: true,
    image: 'pasted-image-2026-03-15T17-50-40-197Z-5.jpeg'
  },
  {
    id: 'sh1',
    name: 'Watamu Art Souk',
    category: 'shops',
    subCategory: 'Crafts',
    description: 'Curated collection of local Kenyan art and handmade jewelry.',
    priceRange: 'Mid',
    whatsapp: '254722222222',
    status: 'Verified',
    isOpen: true,
    image: 'pasted-image-2026-03-15T17-50-40-197Z-10.jpeg'
  },
  {
    id: 'l1',
    name: 'Local Fish Market',
    category: 'local',
    subCategory: 'Market',
    description: 'Fresh catch of the day directly from the local fishermen.',
    priceRange: 'Budget',
    whatsapp: '254733333333',
    status: 'Standard',
    isOpen: true,
    image: 'pasted-image-2026-03-15T17-50-40-197Z-1.jpeg'
  }
];

export const blogPosts = [
  {
    id: 'b1',
    title: 'Kitesurfing Season is Here!',
    author: 'Tribe Watersports',
    date: 'Oct 12, 2023',
    excerpt: 'The Kaskazi wind has arrived. Here is what you need to know for the best sessions.',
    image: 'pasted-image-2026-03-15T17-50-40-197Z-7.jpeg'
  },
  {
    id: 'b2',
    title: 'New Flavor Alert at Non Solo',
    author: 'Non Solo Gelato',
    date: 'Oct 10, 2023',
    excerpt: 'Introducing our new Mango-Chili sorbet, inspired by the coastal sun.',
    image: 'pasted-image-2026-03-15T17-50-40-197Z-9.jpeg'
  }
];