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

export const venues: Venue[] = [
  // Stay - Subcategories
  { id: 'v1', name: 'Ocean Breeze Villa', category: 'accommodation', subCategory: 'Villas', description: 'Luxury 5-bedroom villa with private infinity pool.', priceRange: 'Premium', whatsapp: '254700000001', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800', features: ['Private Pool', 'Chef Included', 'Beachfront'] },
  { id: 'a1', name: 'Creek View Apartment', category: 'accommodation', subCategory: 'Apartments', description: 'Modern 2-bedroom apartment overlooking Mida Creek.', priceRange: 'Mid', whatsapp: '254700000002', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800', features: ['WiFi', 'AC', 'Balcony'] },
  { id: 'ab1', name: 'The Palms Airbnb', category: 'accommodation', subCategory: 'AirBNBs', description: 'Charming garden cottage perfect for solo travelers.', priceRange: 'Budget', whatsapp: '254700000003', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800' },
  { id: 's1', name: 'Village Studio', category: 'accommodation', subCategory: 'Studios', description: 'Compact and stylish studio in the heart of Watamu.', priceRange: 'Budget', whatsapp: '254700000004', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1536376074432-a228d0677e4f?auto=format&fit=crop&q=80&w=800' },

  // Souk - Marketplace
  { id: 'sh1', name: 'Watamu Woodworks', category: 'shops', subCategory: 'Artisan', description: 'Hand-carved mahogany ornaments and coastal decor.', priceRange: 'Budget', whatsapp: '254700000005', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800' },
  { id: 'sh2', name: 'Coast Hardware', category: 'shops', subCategory: 'Hardware', description: 'Premium building materials and home improvement tools.', priceRange: 'Premium', whatsapp: '254700000006', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=800' },
  { id: 'sh3', name: 'Blue Marmalade', category: 'shops', subCategory: 'Boutique', description: 'High-end coastal fashion and designer swimwear.', priceRange: 'Premium', whatsapp: '254700000007', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' },
  
  // Others
  { id: '4', name: 'Lichthaus', category: 'bars', vibe: 'Sunset Lagoon Party', description: 'The ultimate sunset destination on Mida Creek.', priceRange: 'Premium', whatsapp: '254700000004', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800', isHiddenGem: true },
  { id: '7', name: 'Papa Remo', category: 'restaurants', vibe: 'Beach Front Lounge', description: 'Iconic beach club with legendary parties.', priceRange: 'Premium', whatsapp: '254700000007', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1571900670723-a317a66e3fb7?auto=format&fit=crop&q=80&w=800' }
];

export const blogPosts = [
  {
    id: 'b1',
    title: 'Kitesurfing Season is Here!',
    author: 'Tribe Watersports',
    date: 'Oct 12, 2023',
    excerpt: 'The Kaskazi wind has arrived. Here is what you need to know for the best sessions.',
    image: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b2',
    title: 'New Flavor Alert at Non Solo',
    author: 'Non Solo Gelato',
    date: 'Oct 10, 2023',
    excerpt: 'Introducing our new Mango-Chili sorbet, inspired by the coastal sun.',
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800'
  }
];

export const pulseEvents = [
  { id: 'p1', title: 'Sunset Sessions', type: 'LIVE MUSIC', time: 'Starts at 5:00 PM', description: 'Live acoustic set at Lichthaus.', image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800' },
  { id: 'p2', title: 'Beach Cleanup', type: 'COMMUNITY', time: 'Tomorrow 8:00 AM', description: 'Join the Watamu Marine Association.', image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' }
];