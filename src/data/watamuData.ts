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
}

export const venues: Venue[] = [
  { 
    id: '1', 
    name: 'JC Kite School', 
    category: 'sports', 
    vibe: 'Professional Kiting', 
    actionLabel: 'Book Lesson', 
    description: 'Expert kitesurfing instruction for all levels.', 
    priceRange: 'Mid', 
    whatsapp: '254700000001', 
    status: 'Verified', 
    isOpen: true, 
    image: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=800'
    ]
  },
  { 
    id: '4', 
    name: 'Lichthaus', 
    category: 'bars', 
    vibe: 'Sunset Lagoon Party', 
    actionLabel: 'Table Booking', 
    description: 'The ultimate sunset destination on Mida Creek.', 
    priceRange: 'Premium', 
    whatsapp: '254700000004', 
    status: 'Verified', 
    isOpen: true, 
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800',
    isHiddenGem: true,
    gallery: [
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1571900670723-a317a66e3fb7?auto=format&fit=crop&q=80&w=800'
    ]
  },
  { 
    id: '17', 
    name: 'The Crab Shack', 
    category: 'restaurants', 
    vibe: 'Mida Creek Dining', 
    actionLabel: 'Canoe Booking', 
    description: 'Community-run mangrove restaurant.', 
    priceRange: 'Mid', 
    whatsapp: '254700000017', 
    status: 'Verified', 
    isOpen: true, 
    image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=800',
    isHiddenGem: true
  },
  { 
    id: '5', 
    name: 'Watamu Treehouse', 
    category: 'accommodation', 
    vibe: 'Yoga & 360° Views', 
    actionLabel: 'Retreat Info', 
    description: 'Unique architecture and spiritual wellness.', 
    priceRange: 'Premium', 
    whatsapp: '254700000005', 
    status: 'Verified', 
    isOpen: true, 
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    isHiddenGem: true
  },
  { id: '2', name: 'Hemingways', category: 'accommodation', vibe: 'Iconic Ultra-Luxury', actionLabel: 'View Rooms', description: 'The pinnacle of coastal luxury and service.', priceRange: 'Premium', whatsapp: '254700000002', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800' },
  { id: '3', name: 'Medina Palms', category: 'accommodation', vibe: 'Arabian Nights Luxury', actionLabel: 'Book Spa', description: 'Exquisite suites and world-class spa treatments.', priceRange: 'Premium', whatsapp: '254700000003', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800' },
  { id: '6', name: 'Non Solo Gelato', category: 'restaurants', vibe: 'Authentic Italian', actionLabel: "Today's Flavors", description: 'The best gelato and Italian pastries in town.', priceRange: 'Mid', whatsapp: '254700000006', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
  { id: '7', name: 'Papa Remo', category: 'restaurants', vibe: 'Beach Front Lounge', actionLabel: 'Event News', description: 'Iconic beach club with legendary parties.', priceRange: 'Premium', whatsapp: '254700000007', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1571900670723-a317a66e3fb7?auto=format&fit=crop&q=80&w=800' },
  { id: '8', name: 'UnReel Fishing', category: 'sports', vibe: 'Deep Sea Adventure', actionLabel: 'Charter Info', description: 'Professional deep sea fishing charters.', priceRange: 'Premium', whatsapp: '254700000008', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800' },
  { id: '9', name: 'Tribe Watersports', category: 'sports', vibe: 'Kite & Foil Hub', actionLabel: 'Rent Gear', description: 'Premier watersports center on Garoda Beach.', priceRange: 'Premium', whatsapp: '254700000009', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&q=80&w=800' },
  { id: '10', name: 'Blue Marmalade', category: 'shops', vibe: 'High-End Souvenirs', actionLabel: 'View Catalog', description: 'Curated coastal fashion and gifts.', priceRange: 'Mid', whatsapp: '254700000010', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' },
  { id: 's1', name: 'Tsavo East Adventure', category: 'safari', vibe: 'Wild & Untamed', actionLabel: 'Book Safari', description: 'Experience the red elephants of Tsavo on a premium 2-day safari from Watamu.', priceRange: 'Premium', whatsapp: '254700000051', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800' },
  { id: 's2', name: 'Marine Park Safari', category: 'safari', vibe: 'Underwater Wildlife', actionLabel: 'Join Tour', description: 'Snorkel with dolphins and explore the vibrant coral gardens of Watamu Marine Park.', priceRange: 'Mid', whatsapp: '254700000052', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800' },
  { id: 'r1', name: 'Ocean View Villa', category: 'realestate', vibe: 'Modern Luxury', actionLabel: 'Check Availability', description: 'Stunning 4-bedroom villa with private pool and direct beach access.', priceRange: 'Premium', whatsapp: '254700000053', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800' },
  { id: 'r2', name: 'Palm Studio Airbnb', category: 'realestate', vibe: 'Cozy & Central', actionLabel: 'Book Stay', description: 'Chic studio apartment in the heart of Watamu village. Perfect for digital nomads.', priceRange: 'Budget', whatsapp: '254700000054', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800' },
  { id: '11', name: 'Kobe Suite Resort', category: 'accommodation', vibe: 'Italian Chic', actionLabel: 'Reserve Dinner', description: 'Elegant suites with a touch of Italian style.', priceRange: 'Premium', whatsapp: '254700000011', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800' },
  { id: '12', name: 'Pilipan', category: 'restaurants', vibe: 'Asian Fusion Sunset', actionLabel: 'Cocktail List', description: 'Delicious fusion food with creek views.', priceRange: 'Mid', whatsapp: '254700000012', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800' },
  { id: '13', name: 'Temple Point', category: 'accommodation', vibe: 'Sports & Exploration', actionLabel: 'Activity Map', description: 'Adventure-focused resort on the creek.', priceRange: 'Mid', whatsapp: '254700000013', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800' },
  { id: '14', name: 'Ocean Sports', category: 'bars', vibe: 'Expats & Rugby Vibe', actionLabel: 'Menu', description: 'A Watamu classic for drinks and dining.', priceRange: 'Mid', whatsapp: '254700000014', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800' },
  { id: '15', name: 'Vuma Lever', category: 'bars', vibe: 'Late Night Dancing', actionLabel: 'DJ Schedule', description: 'The heart of Watamu nightlife.', priceRange: 'Budget', whatsapp: '254700000015', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1571900670723-a317a66e3fb7?auto=format&fit=crop&q=80&w=800' },
  { id: '16', name: 'Come Back', category: 'restaurants', vibe: 'Local Heart of Village', actionLabel: 'Order Pickup', description: 'Authentic local and international dishes.', priceRange: 'Budget', whatsapp: '254700000016', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
  { id: '18', name: 'Seven Islands', category: 'accommodation', vibe: 'Family Beach Resort', actionLabel: 'Room Inquiry', description: 'Great for families with stunning views.', priceRange: 'Mid', whatsapp: '254700000018', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800' },
  { id: '19', name: 'Crystal Bay', category: 'accommodation', vibe: 'Golf & Beach', actionLabel: 'Tee Time', description: 'Relaxing resort with golf facilities.', priceRange: 'Mid', whatsapp: '254700000019', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800' },
  { id: '20', name: 'Garoda Resort', category: 'accommodation', vibe: 'The Sandy Spit View', actionLabel: 'Day Pass', description: 'Located on the most beautiful beach stretch.', priceRange: 'Mid', whatsapp: '254700000020', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800' },
  { id: '21', name: 'Blue Sky Supermarket', category: 'shops', vibe: 'Local Essentials', actionLabel: 'Store Info', description: 'Your one-stop shop for everything.', priceRange: 'Budget', whatsapp: '254700000021', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' },
  { id: '22', name: 'Watamu Scuba', category: 'sports', vibe: 'Diving & Certification', actionLabel: 'Dive Calendar', description: 'Professional PADI dive center.', priceRange: 'Mid', whatsapp: '254700000022', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=800' },
  { id: '23', name: 'Ocean Breeze', category: 'accommodation', vibe: 'Budget Friendly', actionLabel: 'Rates', description: 'Comfortable and affordable stay.', priceRange: 'Budget', whatsapp: '254700000023', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800' },
  { id: '24', name: 'Mida Creek Nature', category: 'local', vibe: 'Eco-Tourism / Mangrove', actionLabel: 'Tour Guide', description: 'Explore the rich biodiversity of the creek.', priceRange: 'Budget', whatsapp: '254700000024', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=800' },
  { id: '25', name: 'Gede Ruins', category: 'local', vibe: 'Historical Site', actionLabel: 'Entry Prices', description: 'Ancient Swahili city ruins.', priceRange: 'Budget', whatsapp: '254700000025', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800' },
  { id: '26', name: 'Turtle Bay Resort', category: 'accommodation', vibe: 'All-Inclusive Family', actionLabel: 'Booking', description: 'Eco-friendly all-inclusive resort.', priceRange: 'Mid', whatsapp: '254700000026', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800' },
  { id: '27', name: 'Suluet Beach Bar', category: 'bars', vibe: 'Hidden Gem Vibe', actionLabel: 'Location', description: 'Quiet spot for a drink by the sea.', priceRange: 'Budget', whatsapp: '254700000027', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800' },
  { id: '28', name: 'Lily Palm Resort', category: 'accommodation', vibe: 'Village Accessibility', actionLabel: 'View Pool', description: 'Conveniently located near the village.', priceRange: 'Mid', whatsapp: '254700000028', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800' },
  { id: '29', name: 'Swahili Cafe', category: 'restaurants', vibe: 'Authentic Local Food', actionLabel: 'Breakfast Menu', description: 'Best mahamri and mshakiki in town.', priceRange: 'Budget', whatsapp: '254700000029', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
  { id: '30', name: 'Bio-Ken Snake Farm', category: 'local', vibe: 'Education & Nature', actionLabel: 'Tour Times', description: 'World-renowned research center.', priceRange: 'Budget', whatsapp: '254700000030', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' },
  { id: '31', name: 'Watamu Pharmacy', category: 'local', vibe: 'Medical Utility', actionLabel: 'Contact', description: 'Essential health services.', priceRange: 'Budget', whatsapp: '254700000031', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
  { id: '32', name: 'KWS Marine Park', category: 'sports', vibe: 'Snorkeling & Park Fee', actionLabel: 'Pay Fee (Link)', description: 'Protecting our beautiful coral reefs.', priceRange: 'Budget', whatsapp: '254700000032', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=800' },
  { id: '33', name: 'Winston\'s Bar', category: 'bars', vibe: 'Local Village Vibe', actionLabel: 'Drink Specials', description: 'Friendly local hangout.', priceRange: 'Budget', whatsapp: '254700000033', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1571900670723-a317a66e3fb7?auto=format&fit=crop&q=80&w=800' },
  { id: '34', name: 'Golden Boutique', category: 'shops', vibe: 'Local Tailoring', actionLabel: 'Request Design', description: 'Custom coastal fashion.', priceRange: 'Mid', whatsapp: '254700000034', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' },
  { id: '35', name: 'Siyaya Tours', category: 'sports', vibe: 'Local Boat Captains', actionLabel: 'Book Boat', description: 'Authentic marine excursions.', priceRange: 'Budget', whatsapp: '254700000035', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800' },
  { id: '36', name: 'Località Watamu', category: 'restaurants', vibe: 'Italian Pizza/Pasta', actionLabel: 'Menu PDF', description: 'Classic Italian dining.', priceRange: 'Mid', whatsapp: '254700000036', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
  { id: '37', name: 'Sun Palm Beach', category: 'accommodation', vibe: 'Classic Coastal Resort', actionLabel: 'Day Pass', description: 'Traditional hospitality.', priceRange: 'Mid', whatsapp: '254700000037', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800' },
  { id: '38', name: 'Aqua-Ventures', category: 'sports', vibe: 'Expert Dive/Marine', actionLabel: 'Trip Schedule', description: 'Deep sea exploration experts.', priceRange: 'Mid', whatsapp: '254700000038', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=800' },
  { id: '39', name: 'Kira-Kira Boutique', category: 'shops', vibe: 'Coastal Fashion', actionLabel: 'New Arrivals', description: 'Trendy beachwear and accessories.', priceRange: 'Mid', whatsapp: '254700000039', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' },
  { id: '40', name: 'Local Artisans Market', category: 'shops', vibe: 'Curios & Crafts', actionLabel: 'Map Location', description: 'Support local craftsmanship.', priceRange: 'Budget', whatsapp: '254700000040', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' },
  { id: '41', name: 'Breezes Restaurant', category: 'restaurants', vibe: 'Sunset Seafood', actionLabel: 'Reserve Table', description: 'Fresh catch with a view.', priceRange: 'Mid', whatsapp: '254700000041', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800' },
  { id: '42', name: 'Mapango', category: 'restaurants', vibe: 'Cliffside Pizza', actionLabel: 'Daily Deals', description: 'Pizza with a stunning ocean view.', priceRange: 'Mid', whatsapp: '254700000042', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
  { id: '43', name: 'Watamu Hospital', category: 'local', vibe: 'Emergency Care', actionLabel: 'Call Now', description: '24/7 medical assistance.', priceRange: 'Budget', whatsapp: '254700000043', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
  { id: '44', name: 'Watamu Police Post', category: 'local', vibe: 'Public Safety', actionLabel: 'Emergency Contact', description: 'Local law enforcement.', priceRange: 'Budget', whatsapp: '254700000044', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
  { id: '45', name: 'Kariwani Gallery', category: 'shops', vibe: 'African Modern Art', actionLabel: 'View Collection', description: 'Contemporary African art.', priceRange: 'Mid', whatsapp: '254700000045', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' },
  { id: '46', name: 'Local TukTuk Hub', category: 'local', vibe: 'Village Transport', actionLabel: 'Request Ride', description: 'Get around Watamu easily.', priceRange: 'Budget', whatsapp: '254700000046', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
  { id: '47', name: 'The Jungle Bar', category: 'bars', vibe: 'Tropical/Reggae Vibe', actionLabel: 'Event Dates', description: 'Good music and cold drinks.', priceRange: 'Budget', whatsapp: '254700000047', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1571900670723-a317a66e3fb7?auto=format&fit=crop&q=80&w=800' },
  { id: '48', name: 'Lonno Lodge', category: 'accommodation', vibe: 'Exclusive Seclusion', actionLabel: 'Inquiry', description: 'Private and peaceful retreat.', priceRange: 'Premium', whatsapp: '254700000048', status: 'Verified', isOpen: true, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800' },
  { id: '49', name: 'Short Beach Bar', category: 'bars', vibe: 'Low-tide Cocktails', actionLabel: 'Vibe Check', description: 'Unique spot during low tide.', priceRange: 'Budget', whatsapp: '254700000049', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800' },
  { id: '50', name: 'Watamu Welding', category: 'shops', vibe: 'Metal & Tech Services', actionLabel: 'Request Quote', description: 'Local technical services.', priceRange: 'Budget', whatsapp: '254700000050', status: 'Standard', isOpen: true, image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' }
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