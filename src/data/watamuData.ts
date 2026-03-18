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
  { 
    id: '1', 
    name: 'JC Kite School', 
    category: 'sports', 
    vibe: 'Professional Kiting', 
    actionLabel: 'Book Lesson', 
    description: 'Expert kitesurfing instruction for all levels. Located on the pristine Garoda Beach.', 
    priceRange: 'Mid', 
    whatsapp: '254700000001', 
    status: 'Verified', 
    isOpen: true, 
    image: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&q=80&w=800',
    features: ['IKO Certified', 'Equipment Rental', 'Rescue Boat'],
    weeklyEvents: [{ day: 'Daily', event: 'Morning Sessions', description: 'Best wind conditions between 9 AM and 12 PM.' }]
  },
  { 
    id: '4', 
    name: 'Lichthaus', 
    category: 'bars', 
    vibe: 'Sunset Lagoon Party', 
    actionLabel: 'Table Booking', 
    description: 'The ultimate sunset destination on Mida Creek. Famous for its hammocks over the water.', 
    priceRange: 'Premium', 
    whatsapp: '254700000004', 
    status: 'Verified', 
    isOpen: true, 
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800',
    isHiddenGem: true,
    features: ['Sunset Views', 'Cocktails', 'Hammocks'],
    weeklyEvents: [{ day: 'Friday', event: 'Lagoon Beats', description: 'Live DJ sets as the sun goes down.' }]
  },
  { 
    id: '7', 
    name: 'Papa Remo', 
    category: 'restaurants', 
    vibe: 'Beach Front Lounge', 
    actionLabel: 'Event News', 
    description: 'Iconic beach club with legendary parties and crystal clear swimming waters.', 
    priceRange: 'Premium', 
    whatsapp: '254700000007', 
    status: 'Verified', 
    isOpen: true, 
    image: 'https://images.unsplash.com/photo-1571900670723-a317a66e3fb7?auto=format&fit=crop&q=80&w=800',
    features: ['Beach Access', 'Italian Cuisine', 'Sunbeds'],
    weeklyEvents: [
      { day: 'Thursday', event: 'Beach Party', description: 'The biggest party in Watamu! Dance under the stars.' },
      { day: 'Sunday', event: 'Family Brunch', description: 'Relaxed vibes with special seafood platters.' }
    ]
  },
  { 
    id: '17', 
    name: 'The Crab Shack', 
    category: 'restaurants', 
    vibe: 'Mida Creek Dining', 
    actionLabel: 'Canoe Booking', 
    description: 'Community-run mangrove restaurant offering a unique dining experience over the water.', 
    priceRange: 'Mid', 
    whatsapp: '254700000017', 
    status: 'Verified', 
    isOpen: true, 
    image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=800',
    isHiddenGem: true,
    features: ['Eco-friendly', 'Local Seafood', 'Mangrove Tours']
  },
  { 
    id: '5', 
    name: 'Watamu Treehouse', 
    category: 'accommodation', 
    vibe: 'Yoga & 360° Views', 
    actionLabel: 'Retreat Info', 
    description: 'Unique architecture and spiritual wellness. No glass windows, just pure coastal breeze.', 
    priceRange: 'Premium', 
    whatsapp: '254700000005', 
    status: 'Verified', 
    isOpen: true, 
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    isHiddenGem: true,
    features: ['Yoga Studio', 'Vegetarian Food', '360 Degree Views'],
    weeklyEvents: [{ day: 'Saturday', event: 'Sunset Yoga', description: 'A magical session overlooking the ocean and the creek.' }]
  },
  { id: '2', name: 'Hemingways', category: 'accommodation', vibe: 'Iconic Ultra-Luxury', actionLabel: 'View Rooms', description: 'The pinnacle of coastal luxury and service.', priceRange: 'Premium', whatsapp: '254700000002', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800' },
  { id: '3', name: 'Medina Palms', category: 'accommodation', vibe: 'Arabian Nights Luxury', actionLabel: 'Book Spa', description: 'Exquisite suites and world-class spa treatments.', priceRange: 'Premium', whatsapp: '254700000003', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800' },
  { id: '6', name: 'Non Solo Gelato', category: 'restaurants', vibe: 'Authentic Italian', actionLabel: "Today's Flavors", description: 'The best gelato and Italian pastries in town.', priceRange: 'Mid', whatsapp: '254700000006', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
  { id: '8', name: 'UnReel Fishing', category: 'sports', vibe: 'Deep Sea Adventure', actionLabel: 'Charter Info', description: 'Professional deep sea fishing charters.', priceRange: 'Premium', whatsapp: '254700000008', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800' },
  { id: '9', name: 'Tribe Watersports', category: 'sports', vibe: 'Kite & Foil Hub', actionLabel: 'Rent Gear', description: 'Premier watersports center on Garoda Beach.', priceRange: 'Premium', whatsapp: '254700000009', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&q=80&w=800' },
  { 
    id: '10', 
    name: 'Blue Marmalade', 
    category: 'shops', 
    subCategory: 'Boutique',
    vibe: 'High-End Souvenirs', 
    actionLabel: 'View Catalog', 
    description: 'Curated coastal fashion and gifts.', 
    priceRange: 'Mid', 
    whatsapp: '254700000010', 
    status: 'Verified', 
    isOpen: true, 
    image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: '11', 
    name: 'Watamu Woodworks', 
    category: 'shops', 
    subCategory: 'Artisan',
    vibe: 'Local Craft', 
    actionLabel: 'Custom Order', 
    description: 'Hand-carved ornaments and furniture from local artisans.', 
    priceRange: 'Budget', 
    whatsapp: '254700000011', 
    status: 'Standard', 
    isOpen: true, 
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: '12', 
    name: 'Coast Hardware', 
    category: 'shops', 
    subCategory: 'Hardware',
    vibe: 'Industrial', 
    actionLabel: 'Price List', 
    description: 'Premium building materials and hardware for coastal homes.', 
    priceRange: 'Premium', 
    whatsapp: '254700000012', 
    status: 'Verified', 
    isOpen: true, 
    image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=800' 
  },
  { id: 's1', name: 'Tsavo East Adventure', category: 'safari', vibe: 'Wild & Untamed', actionLabel: 'Book Safari', description: 'Experience the red elephants of Tsavo on a premium 2-day safari from Watamu.', priceRange: 'Premium', whatsapp: '254700000051', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800' },
  { id: 's2', name: 'Marine Park Safari', category: 'safari', vibe: 'Underwater Wildlife', actionLabel: 'Join Tour', description: 'Snorkel with dolphins and explore the vibrant coral gardens of Watamu Marine Park.', priceRange: 'Mid', whatsapp: '254700000052', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800' },
  { id: 'r1', name: 'Ocean View Villa', category: 'realestate', vibe: 'Modern Luxury', actionLabel: 'Check Availability', description: 'Stunning 4-bedroom villa with private pool and direct beach access.', priceRange: 'Premium', whatsapp: '254700000053', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800' },
  { id: 'r2', name: 'Palm Studio Airbnb', category: 'realestate', vibe: 'Cozy & Central', actionLabel: 'Book Stay', description: 'Chic studio apartment in the heart of Watamu village. Perfect for digital nomads.', priceRange: 'Budget', whatsapp: '254700000054', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800' }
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
  {
    id: 'p1',
    title: 'Sunset Sessions',
    type: 'LIVE MUSIC',
    time: 'Starts at 5:00 PM',
    description: 'Live acoustic set at Lichthaus. Perfect vibes for the golden hour.',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p2',
    title: 'Beach Cleanup',
    type: 'COMMUNITY',
    time: 'Tomorrow 8:00 AM',
    description: 'Join the Watamu Marine Association for our weekly beach cleanup at Garoda.',
    image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800'
  }
];