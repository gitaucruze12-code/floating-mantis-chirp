import { type SectionId } from '@/cms/content';
import { shopCategories } from '@/data/shopLocalData';

export interface FieldSpec {
  name: string;
  label: string;
  kind: 'text' | 'long' | 'number' | 'choice' | 'choices' | 'lines' | 'switch' | 'photo' | 'photos' | 'amenities';
  options?: Array<string | [value: string, label: string]>;
  required?: boolean;
  help?: string;
  start?: unknown;
}

export interface SectionSpec {
  id: SectionId;
  label: string;
  one: string;
  page: string;
  idKey: 'id' | 'slug';
  photoField: 'photos' | 'image';
  fields: FieldSpec[];
  // Values every new listing in this section needs but the owner never has to think about.
  fixed?: Record<string, unknown>;
}

const name: FieldSpec = { name: 'name', label: 'Name', kind: 'text', required: true };
const image: FieldSpec = { name: 'image', label: 'Photo', kind: 'photo', required: true };
const description: FieldSpec = { name: 'description', label: 'Description', kind: 'long', required: true };
const budget: FieldSpec = { name: 'priceRange', label: 'Budget', kind: 'choice', options: [['Budget', 'Budget'], ['Mid', 'Mid-range'], ['Premium', 'High']], start: 'Mid' };

export const sections: SectionSpec[] = [
  {
    id: 'property', label: 'Property & Stay', one: 'home', page: '/category/accommodation', idKey: 'id', photoField: 'photos',
    fields: [
      { name: 'photos', label: 'Photos', kind: 'photos', required: true, help: 'The first photo is the cover. Use the arrows to reorder.' },
      name,
      { name: 'status', label: 'Availability', kind: 'choice', options: [['Open', 'Open for booking / available'], ['Booked', 'Booked'], ['Sold', 'Sold']], start: 'Open' },
      { name: 'onOffer', label: 'On offer', kind: 'switch', start: false },
      { name: 'offerText', label: 'Offer wording or price', kind: 'text', help: 'Shown instead of the price while on offer, for example “KES 9,000 a night until March”' },
      { name: 'purpose', label: 'To rent or for sale', kind: 'choice', options: [['Rent', 'To rent'], ['Sale', 'For sale']], start: 'Rent' },
      { name: 'type', label: 'Kind of home', kind: 'choice', options: ['Villa', 'Apartment', 'Airbnb', 'Studio'], start: 'Villa' },
      { name: 'price', label: 'Price', kind: 'text', required: true, start: 'Price on request' },
      budget,
      { name: 'area', label: 'Area', kind: 'text', required: true, start: 'Watamu' },
      { name: 'bedrooms', label: 'Bedrooms', kind: 'number', start: 2 },
      { name: 'beds', label: 'Number of beds', kind: 'number' },
      { name: 'guests', label: 'Guests', kind: 'number', start: 4 },
      description,
      { name: 'amenities', label: 'What it offers', kind: 'amenities', help: 'Tap everything this home has' },
    ],
  },
  {
    id: 'safari', label: 'Safari & Blue', one: 'trip', page: '/category/safari', idKey: 'slug', photoField: 'image',
    fields: [
      image, name,
      { name: 'type', label: 'Kind of trip', kind: 'choice', options: [['ocean', 'Ocean'], ['excursion', 'Day trip'], ['safari', 'Safari']], start: 'excursion' },
      { name: 'overview', label: 'Description', kind: 'long', required: true },
      { name: 'highlights', label: 'What you’ll find', kind: 'lines', required: true, help: 'One per line' },
      { name: 'bestTime', label: 'When to go', kind: 'text', required: true },
      { name: 'carry', label: 'What to carry', kind: 'text', required: true, start: 'Water, sun protection and comfortable shoes.' },
      { name: 'tips', label: 'Before you go', kind: 'lines', help: 'One tip per line' },
    ],
  },
  {
    id: 'tasty', label: 'Tasty', one: 'restaurant', page: '/category/restaurants', idKey: 'slug', photoField: 'image',
    fields: [
      image, name,
      { name: 'filters', label: 'Kind of food', kind: 'choices', required: true, options: ['Seafood', 'Swahili', 'Italian', 'Indian', 'Fine dining', 'Drinks', 'Coffee', 'Dessert'] },
      { name: 'knownFor', label: 'Known for', kind: 'text', required: true },
      { name: 'hours', label: 'Opening hours', kind: 'text', required: true, start: 'Call for hours' },
      description,
    ],
  },
  {
    id: 'bars', label: 'Vibe', one: 'bar', page: '/category/bars', idKey: 'id', photoField: 'image',
    fixed: { category: 'bars', status: 'Standard', isOpen: true },
    fields: [image, name, { name: 'vibe', label: 'The mood in a few words', kind: 'text', required: true, help: 'Beach, sunset and cocktail put it under those filters' }, budget, description],
  },
  {
    id: 'shop', label: 'Shop Local', one: 'item', page: '/category/shops', idKey: 'id', photoField: 'image',
    fields: [
      image, name,
      { name: 'kind', label: 'Product or service', kind: 'choice', options: [['product', 'Product'], ['service', 'Service']], start: 'product' },
      { name: 'seller', label: 'Seller', kind: 'text', required: true },
      { name: 'category', label: 'Category', kind: 'choice', options: shopCategories.map((item) => item.name), start: shopCategories[0].name },
      { name: 'price', label: 'Price in KES', kind: 'number', help: 'For products' },
      { name: 'priceLabel', label: 'Price wording', kind: 'text', help: 'For services, for example “From KES 800”' },
      { name: 'location', label: 'Location', kind: 'text', required: true, start: 'Watamu' },
      description,
    ],
  },
  {
    id: 'events', label: 'Vibe nights', one: 'night', page: '/category/bars', idKey: 'id', photoField: 'image',
    fields: [
      image, name,
      { name: 'venue', label: 'Where', kind: 'text', required: true },
      { name: 'area', label: 'Town', kind: 'text', required: true, start: 'Watamu' },
      { name: 'when', label: 'When', kind: 'text', required: true, help: 'For example “Every Saturday” or “12 April, 8pm”' },
      description,
    ],
  },
];
