import { withAdminListings } from '@/cms/content';
export type Category = 'accommodation' | 'sports' | 'bars' | 'restaurants' | 'shops' | 'local' | 'pulse' | 'safari' | 'realestate';

export interface Venue {
  id: string;
  name: string;
  category: Category;
  subCategory?: string;
  description: string;
  priceRange: 'Budget' | 'Mid' | 'Premium';
  whatsapp: string;
  vibe?: string;
  special?: string;
  actionLabel?: string;
  status: 'Verified' | 'Standard';
  isOpen: boolean;
  image?: string;
  gallery?: string[];
  isHiddenGem?: boolean;
  website?: string;
  features?: string[];
  weeklyEvents?: { day: string; event: string; description: string }[];
}

const builtInVenues: Venue[] = [
  // STAY - High-End Luxury Hotels Only
  { id: 'h1', name: 'Hemingways Watamu', category: 'accommodation', subCategory: 'Luxury Hotel', description: 'The iconic 5-star luxury hotel on the beach.', priceRange: 'Premium', whatsapp: '254700000001', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800' },
  { id: 'h2', name: 'Medina Palms', category: 'accommodation', subCategory: 'Luxury Hotel', description: 'Arabian-inspired luxury suites and villas.', priceRange: 'Premium', whatsapp: '254700000002', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800' },
  { id: 'h3', name: 'Ocean Sports Resort', category: 'accommodation', subCategory: 'Luxury Hotel', description: 'The heart of Watamu social life and classic coastal luxury.', priceRange: 'Premium', whatsapp: '254700000003', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1571900670723-a317a66e3fb7?auto=format&fit=crop&q=80&w=800' },
  { id: 'h4', name: 'Watamu Treehouse', category: 'accommodation', subCategory: 'Luxury Hotel', description: 'Unique architecture and spiritual wellness with 360° views.', priceRange: 'Premium', whatsapp: '254700000004', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800', isHiddenGem: true },

  // WAGENI - Villas, Apartments, AirBNBs, Studios
  { id: 'w1', name: 'Ocean View Villa', category: 'realestate', subCategory: 'Villas', description: 'Stunning 4-bedroom villa with private pool.', priceRange: 'Premium', whatsapp: '254700000005', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800' },
  { id: 'w2', name: 'Creek Side Apartment', category: 'realestate', subCategory: 'Apartments', description: 'Modern living overlooking Mida Creek.', priceRange: 'Mid', whatsapp: '254700000006', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800' },
  { id: 'w3', name: 'The Palms Airbnb', category: 'realestate', subCategory: 'AirBNBs', description: 'Charming garden cottage for solo travelers.', priceRange: 'Budget', whatsapp: '254700000007', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800' },
  { id: 'w4', name: 'Village Studio', category: 'realestate', subCategory: 'Studios', description: 'Compact and stylish studio in the heart of Watamu.', priceRange: 'Budget', whatsapp: '254700000008', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800' },

  // SOUK - Online Store Style (Amazon/Jumia)
  { id: 'sh1', name: 'Watamu Woodworks', category: 'shops', subCategory: 'Artisan', description: 'Hand-carved mahogany ornaments.', priceRange: 'Budget', whatsapp: '254700000011', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800' },
  { id: 'sh2', name: 'Coast Hardware', category: 'shops', subCategory: 'Hardware', description: 'Premium building materials.', priceRange: 'Premium', whatsapp: '254700000012', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=800' },
  { id: 'sh3', name: 'Blue Marmalade', category: 'shops', subCategory: 'Boutique', description: 'High-end coastal fashion.', priceRange: 'Premium', whatsapp: '254700000013', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' },
  { id: 'sh4', name: 'Watamu Electricians', category: 'shops', subCategory: 'Services', description: 'Certified electrical repairs.', priceRange: 'Mid', whatsapp: '254700000014', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800' },
  { id: 'sh5', name: 'Coastal Car Rental', category: 'shops', subCategory: 'Services', description: 'Reliable 4x4s and scooters.', priceRange: 'Mid', whatsapp: '254700000015', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800' },
  { id: 'sh6', name: 'Mida Plumbers', category: 'shops', subCategory: 'Services', description: 'Emergency plumbing maintenance.', priceRange: 'Budget', whatsapp: '254700000016', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&q=80&w=800' },
  { id: 'sh7', name: 'Watamu Gas Delivery', category: 'shops', subCategory: 'Services', description: 'Fast cooking gas delivery to your door.', priceRange: 'Budget', whatsapp: '254700000017', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&q=80&w=800' },
  { id: 'sh8', name: 'Coastal Cleaners', category: 'shops', subCategory: 'Services', description: 'Professional laundry and house cleaning.', priceRange: 'Mid', whatsapp: '254700000018', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800' },

  // OTHERS
  { id: 'b1', name: 'Lichthaus', category: 'bars', vibe: 'Sunset Lagoon Party', description: 'The ultimate sunset destination.', priceRange: 'Premium', whatsapp: '254700000004', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800', isHiddenGem: true },
  { id: 'r1', name: 'Papa Remo', category: 'restaurants', vibe: 'Beach Front Lounge', description: 'Iconic beach club with legendary parties.', priceRange: 'Premium', whatsapp: '254700000007', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1571900670723-a317a66e3fb7?auto=format&fit=crop&q=80&w=800' }
];

const venuesIn = (category: Category) => builtInVenues.filter((venue) => venue.category === category);

export const venues: Venue[] = [
  ...withAdminListings('stay', 'id', venuesIn('realestate')),
  ...withAdminListings('bars', 'id', venuesIn('bars')),
  ...builtInVenues.filter((venue) => venue.category !== 'realestate' && venue.category !== 'bars'),
];

export const blogPosts = [
  { id: 'b1', title: 'Kitesurfing Season is Here!', author: 'Tribe Watersports', date: 'Oct 12, 2023', excerpt: 'The Kaskazi wind has arrived.', image: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&q=80&w=800' }
];

export const pulseEvents = [
  { id: 'p1', title: 'Sunset Sessions', type: 'LIVE MUSIC', time: 'Starts at 5:00 PM', description: 'Live acoustic set at Lichthaus.', image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800' }
];