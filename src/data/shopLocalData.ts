import { withAdminListings } from '@/cms/content';
import crochetCream from '@/assets/images/shop-local/crochet-cream.jpg';
import crochetRed from '@/assets/images/shop-local/crochet-red.jpg';
import teeKaribu from '@/assets/images/shop-local/tee-karibu.jpg';
import poloWatamu from '@/assets/images/shop-local/polo-watamu.jpg';
import teeHakuna from '@/assets/images/shop-local/tee-hakuna.jpg';
import teeFlag from '@/assets/images/shop-local/tee-flag.jpg';
import hatPalm from '@/assets/images/shop-local/hat-palm.jpg';
import hatStraw from '@/assets/images/shop-local/hat-straw.jpg';
import mamaGitau from '@/assets/images/shop-local/mama-gitau.jpg';
import elephant from '@/assets/images/shop-local/elephant.jpg';
import collar from '@/assets/images/shop-local/collar.jpg';
import painting from '@/assets/images/shop-local/painting.jpg';
import baskets from '@/assets/images/shop-local/baskets.jpg';
export type ShopItemKind = 'product' | 'service';

export interface ShopCategory {
  name: string;
  description: string;
  kind: 'product' | 'service' | 'business';
}

export interface ShopListing {
  id: string;
  kind: ShopItemKind;
  name: string;
  seller: string;
  category: string;
  location: string;
  description: string;
  image: string;
  price?: number;
  priceLabel?: string;
  demo?: boolean;
}

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=82&w=1000`;

export const shopCategories: ShopCategory[] = [
  { name: 'Food & Groceries', description: 'Fresh fruit, vegetables and everyday groceries', kind: 'service' },
  { name: 'Art & Crafts', description: 'Handmade carvings, beadwork and coastal art', kind: 'product' },
  { name: 'Home & Repairs', description: 'Hardware, furniture and practical services', kind: 'service' },
  { name: 'Fashion', description: 'Clothing, footwear, bags and accessories', kind: 'product' },
  { name: 'Electronics', description: 'Phones, computers and everyday technology', kind: 'product' },
  { name: 'Beauty', description: 'Salons, grooming and personal care', kind: 'service' },
  { name: 'Transport', description: 'Cabs, car rental, transfers and getting around', kind: 'service' },
  { name: 'Automotive', description: 'Repairs, parts and roadside help', kind: 'service' },
  { name: 'Logistics', description: 'Delivery, moving and courier providers', kind: 'service' },
];

export const shopListings = withAdminListings<ShopListing>('shop', 'id', [
  { id: 'mama-gitau', kind: 'service', name: 'Mama Gitau Green Grocery', seller: 'Mama Gitau Green Grocery', category: 'Food & Groceries', location: 'Watamu', description: 'Fruit, vegetables and greens from Mama Gitau. Send your list and we will confirm what is fresh today and the price.', image: mamaGitau, priceLabel: 'Ask for today’s prices' },
  { id: 'crochet-shirt-cream', kind: 'product', name: 'Crochet shirt, cream and olive', seller: 'Local crochet maker', category: 'Fashion', location: 'Watamu', description: 'A short-sleeved, button-up crochet shirt in cream with olive stripes. Ask about sizes.', image: crochetCream, price: 3500 },
  { id: 'crochet-shirt-red', kind: 'product', name: 'Crochet shirt, red and white', seller: 'Local crochet maker', category: 'Fashion', location: 'Watamu', description: 'A short-sleeved, button-up crochet shirt in red with white stripes. Ask about sizes.', image: crochetRed, price: 3500 },
  { id: 'tee-karibu-watamu', kind: 'product', name: 'Karibu Watamu T-shirt', seller: 'Local shop', category: 'Fashion', location: 'Watamu', description: 'A sand-coloured T-shirt with an embroidered Karibu Watamu badge. Ask about sizes.', image: teeKaribu, price: 1200 },
  { id: 'polo-destination-watamu', kind: 'product', name: 'Destination Watamu polo shirt', seller: 'Local shop', category: 'Fashion', location: 'Watamu', description: 'A tan polo shirt with Watamu embroidery. Ask about sizes.', image: poloWatamu, price: 1800 },
  { id: 'tee-hakuna-matata', kind: 'product', name: 'Hakuna Matata lion T-shirt', seller: 'Local shop', category: 'Fashion', location: 'Watamu', description: 'A stone-coloured T-shirt with an embroidered lion. Ask about sizes.', image: teeHakuna, price: 1200 },
  { id: 'tee-watamu-flag', kind: 'product', name: 'Watamu Kenya flag T-shirt', seller: 'Local shop', category: 'Fashion', location: 'Watamu', description: 'An olive T-shirt with an embroidered Kenyan flag and shield. Ask about sizes.', image: teeFlag, price: 1200 },
  { id: 'hat-palm-fedora', kind: 'product', name: 'Palm print fedora hat', seller: 'Local shop', category: 'Fashion', location: 'Watamu', description: 'A woven hat with a palm tree print and dark band.', image: hatPalm, price: 1000 },
  { id: 'hat-wide-straw', kind: 'product', name: 'Wide-brim straw sun hat', seller: 'Local shop', category: 'Fashion', location: 'Watamu', description: 'A wide straw hat for shade on the beach.', image: hatStraw, price: 1500 },
  { id: 'wooden-elephant', kind: 'product', name: 'Hand-carved wooden elephant', seller: 'Watamu Woodworks', category: 'Art & Crafts', location: 'Watamu', description: 'A handcrafted coastal-style elephant sculpture. Maker and dimensions can be confirmed by the seller.', image: elephant, price: 3200, demo: true },
  { id: 'maasai-collar', kind: 'product', name: 'Maasai beaded collar', seller: 'Coastal Craft Collective', category: 'Art & Crafts', location: 'Malindi', description: 'A colourful beaded statement collar made by a demonstration artisan collective.', image: collar, price: 1800, demo: true },
  { id: 'coastal-painting', kind: 'product', name: 'Coastal landscape painting', seller: 'Watamu Art Studio', category: 'Art & Crafts', location: 'Watamu', description: 'A framed artwork inspired by the Kenyan coast. Dimensions and framing should be confirmed by the seller.', image: painting, price: 8500, demo: true },
  { id: 'sisal-basket', kind: 'product', name: 'Handwoven sisal basket', seller: 'Sisal & Palm', category: 'Art & Crafts', location: 'Kilifi', description: 'A natural fibre basket for storage or decorative use.', image: baskets, price: 2400, demo: true },
  { id: 'tool-kit', kind: 'product', name: 'Home repair tool kit', seller: 'Coast Hardware', category: 'Home & Repairs', location: 'Watamu', description: 'A general-purpose demonstration tool kit for household maintenance.', image: image('photo-1581244277943-fe4a9c777189'), price: 5600, demo: true },
  { id: 'woven-mat', kind: 'product', name: 'Natural woven floor mat', seller: 'Coastal Homes', category: 'Home & Repairs', location: 'Malindi', description: 'A natural fibre mat for verandas, studios and relaxed coastal interiors.', image: image('photo-1604014237800-1c9102c219da'), price: 3900, demo: true },
  { id: 'phone-charger', kind: 'product', name: 'Fast phone charging kit', seller: 'Watamu Tech', category: 'Electronics', location: 'Watamu', description: 'A compact charging accessory kit. Device compatibility should be confirmed before purchase.', image: image('photo-1583394838336-acd977736f90'), price: 2100, demo: true },
  { id: 'cotton-bag', kind: 'product', name: 'Cotton market bag', seller: 'Blue Marmalade', category: 'Fashion', location: 'Watamu', description: 'A reusable everyday cotton bag with a simple coastal-inspired finish.', image: image('photo-1553062407-98eeb64c6a62'), price: 1600, demo: true },
  { id: 'barber', kind: 'service', name: 'Barber & grooming appointment', seller: 'Watamu Grooming Studio', category: 'Beauty', location: 'Watamu', description: 'Haircuts and beard grooming. Appointment times and exact prices require confirmation.', image: image('photo-1585747860715-2ba37e788b70'), priceLabel: 'From KES 800', demo: true },
  { id: 'plumber', kind: 'service', name: 'Plumbing repair and inspection', seller: 'Mida Plumbing', category: 'Home & Repairs', location: 'Watamu and Mida Creek', description: 'Leak checks, repairs and maintenance quotations from a local demo provider.', image: image('photo-1607472586893-edb57bdc0e39'), priceLabel: 'Request a quote', demo: true },
  { id: 'mechanic', kind: 'service', name: 'Mobile mechanic', seller: 'Coast Motor Care', category: 'Automotive', location: 'Watamu and Kilifi', description: 'Vehicle diagnostics and basic roadside assistance. Availability and call-out terms vary.', image: image('photo-1487754180451-c456f719a1fc'), priceLabel: 'Request a quote', demo: true },
  { id: 'yoga', kind: 'service', name: 'Private yoga session', seller: 'Coast Wellness', category: 'Beauty', location: 'Watamu', description: 'Private and small-group movement sessions. Times and instructor details require confirmation.', image: image('photo-1506126613408-eca07ce68773'), priceLabel: 'From KES 2,000', demo: true },
  { id: 'car-rental', kind: 'service', name: 'Car rental', seller: 'Coastal Car Rental', category: 'Transport', location: 'Watamu', description: 'Hire a 4x4, car or scooter. Tell us your dates and we will confirm the vehicle, price and what you need to bring.', image: image('photo-1533473359331-0135ef1b58bf'), priceLabel: 'Request a quote', demo: true },
  { id: 'airport-taxi', kind: 'service', name: 'Airport transfer', seller: 'Coastal Transfers', category: 'Transport', location: 'Watamu, Malindi and Mombasa', description: 'Private transfer enquiry for airport arrivals and local journeys.', image: image('photo-1449965408869-eaa3f722e40d'), priceLabel: 'Request a ride', demo: true },
  { id: 'courier', kind: 'service', name: 'Local parcel delivery', seller: 'Coast Courier', category: 'Logistics', location: 'Watamu and Kilifi', description: 'Small-parcel collection and local delivery requests. This is a courier provider, not a food outlet.', image: image('photo-1616401784845-180882ba9ba8'), priceLabel: 'Request delivery', demo: true },
]);

export const getShopListing = (id: string) => shopListings.find((listing) => listing.id === id);
