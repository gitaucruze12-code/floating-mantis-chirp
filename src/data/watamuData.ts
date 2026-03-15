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
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800'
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
    image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'r3',
    name: 'Crab Shack Dabaso',
    category: 'restaurants',
    vibe: 'Chill',
    description: 'Community-run restaurant on stilts in the mangroves. Famous for crab samosas.',
    priceRange: 'Mid',
    whatsapp: '254711223344',
    special: 'Crab Samosas',
    status: 'Verified',
    isOpen: true,
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800'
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
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'a2',
    name: 'Ocean Sports Resort',
    category: 'accommodation',
    subCategory: 'Hotel',
    description: 'A Watamu classic. Great bar, deck, and friendly atmosphere.',
    priceRange: 'Mid',
    whatsapp: '254722334455',
    vibe: 'Family',
    status: 'Verified',
    isOpen: true,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'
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
    image: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's2',
    name: 'Watamu Marine Park',
    category: 'sports',
    subCategory: 'Snorkeling',
    description: 'Explore the coral gardens and see dolphins in their natural habitat.',
    priceRange: 'Budget',
    whatsapp: '254700112233',
    status: 'Standard',
    isOpen: true,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800'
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
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=800'
  }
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
  },
  {
    id: 'b3',
    title: 'Dolphin Spotting Tips',
    author: 'Marine Rescue',
    date: 'Oct 08, 2023',
    excerpt: 'The best times and spots to see our resident dolphins this month.',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800'
  }
];

export const pulseEvents = [
  {
    id: 'p1',
    title: 'Sunset Sessions',
    type: 'LIVE MUSIC',
    time: 'Starts at 5:00 PM',
    description: 'Live acoustic set at Lichthaus. Perfect vibes for the golden hour.',
    image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p2',
    title: 'Beach Cleanup',
    type: 'COMMUNITY',
    time: 'Tomorrow 8:00 AM',
    description: 'Join the Watamu Marine Association for our weekly beach cleanup at Garoda.',
    image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&q=80&w=800'
  }
];