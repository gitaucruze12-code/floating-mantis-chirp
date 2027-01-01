import { withAdminListings } from '@/cms/content';
import { convertPrices } from '@/lib/money';
import type { Listing } from '@/components/site/ListingCard';
export type PropertyPurpose = 'Rent' | 'Sale';
export type PropertyType = 'Villa' | 'Apartment' | 'Airbnb' | 'Studio';
export type PropertyStatus = 'Open' | 'Booked' | 'Sold';
export type Budget = 'Budget' | 'Mid' | 'Premium';
export const budgetNames: Record<Budget, string> = { Budget: 'Budget', Mid: 'Mid-range', Premium: 'High' };

export interface PropertyListing {
  id: string;
  name: string;
  purpose: PropertyPurpose;
  type: PropertyType;
  area: string;
  bedrooms?: number;
  guests?: number;
  pool: boolean;
  seaView: boolean;
  price: string;
  priceRange?: Budget;
  status?: PropertyStatus;
  onOffer?: boolean;
  offerText?: string;
  description: string;
  amenities: string[];
  photos: string[];
}

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=84&w=1600`;

const listed = withAdminListings<PropertyListing>('property', 'id', [
  {
    id: 'white-house', name: 'White House', purpose: 'Rent', type: 'Villa', area: 'Watamu', bedrooms: 3, guests: 6,
    pool: true, seaView: true, price: 'Price on request', priceRange: 'Premium',
    description: 'A private three-bedroom coastal villa near the beach. Availability and final details require confirmation with Claris African Experience.',
    amenities: ['Private pool', 'Near the beach', 'Sea view', 'Terrace', 'Parking'],
    photos: [photo('photo-1613490493576-7fde63acd811'), photo('photo-1600607687939-ce8a6c25118c'), photo('photo-1600607687920-4e2a09cf159d'), photo('photo-1600566753190-17f0baa2a6c3')]
  },
  {
    id: 'twiga-house', name: 'Twiga House', purpose: 'Rent', type: 'Villa', area: 'Watamu', bedrooms: 5, guests: 10,
    pool: true, seaView: false, price: 'Price on request', priceRange: 'Premium',
    description: 'A spacious villa planned for larger groups, with five bedrooms and generous indoor-outdoor living. Availability must be confirmed.',
    amenities: ['Private pool', 'Garden', 'Family friendly'],
    photos: [photo('photo-1600047509807-ba8f99d2cdde'), photo('photo-1600607688066-890987f18a86'), photo('photo-1600566753086-00f18fb6b3ea'), photo('photo-1600210492486-724fe5c67fb0')]
  },
  {
    id: 'white-lotus-1', name: 'White Lotus 1', purpose: 'Rent', type: 'Villa', area: 'Watamu', bedrooms: 3, guests: 6,
    pool: true, seaView: false, price: 'Price on request', priceRange: 'Mid',
    description: 'A three-bedroom villa for relaxed coastal stays, subject to current availability and owner approval.',
    amenities: ['Private pool', 'Terrace', 'Parking', 'Security'],
    photos: [photo('photo-1600585154340-be6161a56a0c'), photo('photo-1600607688969-a5bfcd646154'), photo('photo-1600566753051-f0b89df2dd90'), photo('photo-1600210491369-e753d80a41f3')]
  },
  {
    id: 'lakeside-house', name: 'LakeSide House', purpose: 'Rent', type: 'Villa', area: 'Watamu', bedrooms: 2, guests: 4,
    pool: true, seaView: false, price: 'Price on request', priceRange: 'Mid',
    description: 'A compact two-bedroom coastal house designed for couples or a small family. Final property details and availability are pending confirmation.',
    amenities: ['Private pool', 'Garden', 'Outdoor dining'],
    photos: [photo('photo-1600607687920-4e2a09cf159d'), photo('photo-1600566753190-17f0baa2a6c3'), photo('photo-1600210492486-724fe5c67fb0'), photo('photo-1600607688969-a5bfcd646154')]
  },
  {
    id: 'nyumba-gabula', name: 'Nyumba Gabula', purpose: 'Sale', type: 'Villa', area: 'Watamu', bedrooms: 3, guests: 6,
    pool: false, seaView: true, price: 'EUR 250,000, ask if still available', priceRange: 'Premium',
    description: 'A proposed three-bedroom residence approximately 100 metres from the beach. Sale status and ownership documents require verification before publication.',
    amenities: ['Near the beach', 'Sea view', 'Garden'],
    photos: [photo('photo-1600047509807-ba8f99d2cdde'), photo('photo-1600585154340-be6161a56a0c'), photo('photo-1600566753086-00f18fb6b3ea')]
  },
  {
    id: 'studio-apartment', name: 'Studio apartment', purpose: 'Sale', type: 'Apartment', area: 'Central Watamu', bedrooms: 1, guests: 2,
    pool: false, seaView: false, price: 'EUR 55,000, ask if still available', priceRange: 'Budget',
    description: 'A compact central Watamu apartment in a secure compound. Sale status and ownership details require verification.',
    amenities: ['Security'],
    photos: [photo('photo-1522708323590-d24dbb6b0267'), photo('photo-1493809842364-78817add7ffb'), photo('photo-1502672260266-1c1ef2d93688')]
  },
  {
    id: 'w1', name: 'Ocean View Villa', purpose: 'Rent', type: 'Villa', area: 'Watamu', bedrooms: 4, pool: true, seaView: false,
    price: 'Price on request', priceRange: 'Premium',
    description: 'Stunning 4-bedroom villa with private pool.',
    amenities: ['Private pool'],
    photos: [photo('photo-1613490493576-7fde63acd811')]
  },
  {
    id: 'w2', name: 'Creek Side Apartment', purpose: 'Rent', type: 'Apartment', area: 'Watamu', pool: false, seaView: false,
    price: 'Price on request', priceRange: 'Mid',
    description: 'Modern living overlooking Mida Creek.',
    amenities: [],
    photos: [photo('photo-1522708323590-d24dbb6b0267')]
  },
  {
    id: 'w3', name: 'The Palms Airbnb', purpose: 'Rent', type: 'Airbnb', area: 'Watamu', bedrooms: 1, pool: false, seaView: false,
    price: 'Price on request', priceRange: 'Budget',
    description: 'Charming garden cottage for solo travelers.',
    amenities: ['Garden'],
    photos: [photo('photo-1493809842364-78817add7ffb')]
  },
  {
    id: 'w4', name: 'Village Studio', purpose: 'Rent', type: 'Studio', area: 'Watamu', bedrooms: 1, pool: false, seaView: false,
    price: 'Price on request', priceRange: 'Budget',
    description: 'Compact and stylish studio in the heart of Watamu.',
    amenities: [],
    photos: [photo('photo-1522708323590-d24dbb6b0267')]
  }
]);

// Pool and sea view follow the ticked amenities.
export const propertyListings: PropertyListing[] = listed.map((item) => ({
  ...item,
  pool: item.pool || (item.amenities ?? []).includes('Private pool'),
  seaView: item.seaView || (item.amenities ?? []).includes('Sea view'),
}));

export const getPropertyListing = (id: string) => propertyListings.find((listing) => listing.id === id);

export const rooms = (count: number) => `${count} ${count === 1 ? 'bedroom' : 'bedrooms'}`;

// What a visitor is told about a home right now. A home with no status set is open.
export const statusLabel = (item: PropertyListing) =>
  item.status === 'Sold' ? 'Sold' : item.status === 'Booked' ? 'Booked' : item.purpose === 'Rent' ? 'Open for booking' : 'Available';
export const hasOffer = (item: PropertyListing) => Boolean(item.onOffer) && item.status !== 'Sold';

export const toPropertyCard = (item: PropertyListing): Listing => ({
  title: item.name,
  label: item.purpose === 'Rent' ? `${item.type} to rent` : `${item.type} for sale`,
  detail: [budgetNames[item.priceRange ?? 'Mid'], item.bedrooms ? rooms(item.bedrooms) : '', item.pool && 'Pool', item.seaView && 'Sea view'].filter(Boolean).join(' · '),
  note: convertPrices((hasOffer(item) && item.offerText) || item.price),
  image: (item.photos[0] ?? '').replace(/w=\d+/, 'w=640'),
  path: `/category/accommodation/${item.id}`,
  badges: [hasOffer(item) ? 'On offer' : '', statusLabel(item)].filter(Boolean),
});
