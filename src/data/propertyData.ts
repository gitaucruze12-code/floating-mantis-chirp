import { withAdminListings } from '@/cms/content';
export type PropertyPurpose = 'Rent' | 'Sale';
export type PropertyType = 'Villa' | 'Apartment';

export interface PropertyListing {
  id: string;
  name: string;
  purpose: PropertyPurpose;
  type: PropertyType;
  area: string;
  bedrooms: number;
  guests: number;
  pool: boolean;
  seaView: boolean;
  price: string;
  description: string;
  amenities: string[];
  photos: string[];
}

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=84&w=1600`;

export const propertyListings = withAdminListings<PropertyListing>('property', 'id', [
  {
    id: 'white-house', name: 'White House', purpose: 'Rent', type: 'Villa', area: 'Watamu', bedrooms: 3, guests: 6,
    pool: true, seaView: true, price: 'Price on request',
    description: 'A private three-bedroom coastal villa near the beach. Availability and final details require confirmation with Claris African Experience.',
    amenities: ['Private pool', 'Near the beach', 'Three bedrooms', 'Outdoor living', 'Parking'],
    photos: [photo('photo-1613490493576-7fde63acd811'), photo('photo-1600607687939-ce8a6c25118c'), photo('photo-1600607687920-4e2a09cf159d'), photo('photo-1600566753190-17f0baa2a6c3')]
  },
  {
    id: 'twiga-house', name: 'Twiga House', purpose: 'Rent', type: 'Villa', area: 'Watamu', bedrooms: 5, guests: 10,
    pool: true, seaView: false, price: 'Price on request',
    description: 'A spacious villa planned for larger groups, with five bedrooms and generous indoor-outdoor living. Availability must be confirmed.',
    amenities: ['Five bedrooms', 'Up to 10 guests', 'Private pool', 'Garden', 'Family living'],
    photos: [photo('photo-1600047509807-ba8f99d2cdde'), photo('photo-1600607688066-890987f18a86'), photo('photo-1600566753086-00f18fb6b3ea'), photo('photo-1600210492486-724fe5c67fb0')]
  },
  {
    id: 'white-lotus-1', name: 'White Lotus 1', purpose: 'Rent', type: 'Villa', area: 'Watamu', bedrooms: 3, guests: 6,
    pool: true, seaView: false, price: 'Price on request',
    description: 'A three-bedroom villa for relaxed coastal stays, subject to current availability and owner approval.',
    amenities: ['Three bedrooms', 'Private pool', 'Up to 6 guests', 'Outdoor terrace', 'Secure parking'],
    photos: [photo('photo-1600585154340-be6161a56a0c'), photo('photo-1600607688969-a5bfcd646154'), photo('photo-1600566753051-f0b89df2dd90'), photo('photo-1600210491369-e753d80a41f3')]
  },
  {
    id: 'lakeside-house', name: 'LakeSide House', purpose: 'Rent', type: 'Villa', area: 'Watamu', bedrooms: 2, guests: 4,
    pool: true, seaView: false, price: 'Price on request',
    description: 'A compact two-bedroom coastal house designed for couples or a small family. Final property details and availability are pending confirmation.',
    amenities: ['Two bedrooms', 'Up to 4 guests', 'Pool', 'Garden', 'Outdoor dining'],
    photos: [photo('photo-1600607687920-4e2a09cf159d'), photo('photo-1600566753190-17f0baa2a6c3'), photo('photo-1600210492486-724fe5c67fb0'), photo('photo-1600607688969-a5bfcd646154')]
  },
  {
    id: 'nyumba-gabula', name: 'Nyumba Gabula', purpose: 'Sale', type: 'Villa', area: 'Watamu', bedrooms: 3, guests: 6,
    pool: false, seaView: true, price: 'EUR 250,000, ask if still available',
    description: 'A proposed three-bedroom residence approximately 100 metres from the beach. Sale status and ownership documents require verification before publication.',
    amenities: ['Near the beach', 'Coastal location', 'Three bedrooms', 'Garden'],
    photos: [photo('photo-1600047509807-ba8f99d2cdde'), photo('photo-1600585154340-be6161a56a0c'), photo('photo-1600566753086-00f18fb6b3ea')]
  },
  {
    id: 'studio-apartment', name: 'Studio apartment', purpose: 'Sale', type: 'Apartment', area: 'Central Watamu', bedrooms: 1, guests: 2,
    pool: false, seaView: false, price: 'EUR 55,000, ask if still available',
    description: 'A compact central Watamu apartment in a secure compound. Sale status and ownership details require verification.',
    amenities: ['Central Watamu', 'Secure compound', 'Studio layout'],
    photos: [photo('photo-1522708323590-d24dbb6b0267'), photo('photo-1493809842364-78817add7ffb'), photo('photo-1502672260266-1c1ef2d93688')]
  }
]);

export const getPropertyListing = (id: string) => propertyListings.find((listing) => listing.id === id);
