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
}

export const venues: Venue[] = [
  {
    id: '1',
    name: 'Non Solo Gelato',
    category: 'restaurants',
    subCategory: 'Gelateria',
    description: 'Authentic Italian gelato in the heart of Watamu.',
    priceRange: 'Mid',
    whatsapp: '254700000000',
    special: 'Pistachio & Sea Salt',
    status: 'Verified',
    isOpen: true
  },
  {
    id: '2',
    name: 'Papa Remo Beach',
    category: 'bars',
    vibe: 'Party',
    description: 'The ultimate beach club experience.',
    priceRange: 'Premium',
    whatsapp: '254711111111',
    status: 'Verified',
    isOpen: true
  },
  {
    id: '3',
    name: 'Gede Ruins Tour',
    category: 'directory',
    description: 'Historical Swahili settlement ruins.',
    priceRange: 'Budget',
    whatsapp: '254722222222',
    status: 'Verified',
    isOpen: true
  },
  {
    id: '4',
    name: 'Deep Sea Fishing Watamu',
    category: 'sports',
    subCategory: 'Fishing',
    description: 'World-class big game fishing excursions.',
    priceRange: 'Premium',
    whatsapp: '254733333333',
    status: 'Verified',
    isOpen: true
  }
];