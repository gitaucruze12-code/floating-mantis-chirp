import { withAdminListings } from '@/cms/content';
export type TastyFilter = 'All' | 'Seafood' | 'Italian' | 'Indian' | 'Swahili' | 'Fine dining' | 'Drinks' | 'Dessert' | 'Coffee';

export interface TastyVenue {
  name: string;
  slug: string;
  filters: TastyFilter[];
  knownFor: string;
  hours: string;
  description: string;
  image: string;
  newListing?: boolean;
}

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=82&w=1000`;

export const tastyVenues = withAdminListings<TastyVenue>('tasty', 'slug', [
  { name: 'Crab Shack Dabaso', slug: 'crab-shack-dabaso', filters: ['Seafood'], knownFor: 'Crab samosas and seafood platters', hours: 'Daily 8am–10pm', description: 'A mangrove-side dining experience known for crab dishes and relaxed coastal seafood.', image: image('photo-1559339352-11d035aa65de') },
  { name: 'Papa Remo Beach', slug: 'papa-remo-beach', filters: ['Italian', 'Seafood', 'Drinks'], knownFor: 'Pasta, seafood and beach dining', hours: 'Daily 9am–10pm', description: 'Beachfront food and drinks on Watamu’s coast, known for fresh pasta and seafood.', image: image('photo-1571900670723-a317a66e3fb7') },
  { name: 'Kokomo', slug: 'kokomo', filters: ['Drinks'], knownFor: 'Lebanese mezze, grills and cocktails', hours: '12pm–midnight, ask about Tuesdays', description: 'A Lebanese-inspired menu of mezze and grilled dishes with a cocktail offering.', image: image('photo-1547592180-85f173990554') },
  { name: 'Tamu Beach Bar', slug: 'tamu-beach-bar', filters: ['Seafood', 'Italian', 'Drinks'], knownFor: 'Seafood, pizza and long beach lunches', hours: 'Tuesday–Sunday 10am–9pm', description: 'An easygoing beach restaurant suited to seafood, pizza and sunset drinks.', image: image('photo-1507525428034-b723cf961d3e') },
  { name: 'Prawns Lake', slug: 'prawns-lake', filters: ['Seafood'], knownFor: 'Grilled prawns beside the mangroves', hours: 'Usually closes around 7pm', description: 'Mangrove-area seafood dining with a focus on freshly grilled prawns.', image: image('photo-1414235077428-338989a2e8c0') },
  { name: 'Sunset Lab', slug: 'sunset-lab', filters: ['Italian', 'Drinks'], knownFor: 'Wood-fired pizza at sunset', hours: 'Call for hours', description: 'Wood-fired pizza and sunset drinks; opening times should be confirmed directly.', image: image('photo-1579751626657-72bc17010498') },
  { name: 'Ocean Sports', slug: 'ocean-sports', filters: ['Seafood', 'Drinks'], knownFor: 'Fresh fish, sushi and pizza', hours: 'Daily, call for hours', description: 'Coastal dining with fresh fish, sushi and pizza in a relaxed resort setting.', image: image('photo-1544551763-77ef2d0cfc6c') },
  { name: 'Pilipan', slug: 'pilipan', filters: ['Indian', 'Seafood', 'Drinks'], knownFor: 'Curries, seafood and creek-view cocktails', hours: 'Call for hours', description: 'A varied menu of curries, seafood and drinks near the coast.', image: image('photo-1565557623262-b51c2513a641') },
  { name: 'Swahili Café', slug: 'swahili-cafe', filters: ['Swahili'], knownFor: 'Pilau, chapati and samaki wa kupaka', hours: 'Call for hours', description: 'A local café-style option for Swahili dishes and traditional coastal favourites.', image: image('photo-1604329760661-e71dc83f8f26') },
  { name: 'Mannis at Palm Garden', slug: 'mannis-palm-garden', filters: ['Italian', 'Fine dining', 'Drinks'], knownFor: 'House pasta, truffle risotto and wine', hours: 'Call for hours', description: 'A refined Italian dining setting with house pasta and fine-dining dishes.', image: image('photo-1414235077428-338989a2e8c0') },
  { name: 'Zuri', slug: 'zuri', filters: ['Seafood', 'Fine dining'], knownFor: 'A short daily menu of coastal seafood', hours: 'By reservation only', description: 'Reservation-led coastal dining built around a short, fresh seafood menu.', image: image('photo-1547592180-85f173990554'), newListing: true },
  { name: 'The Cave', slug: 'the-cave', filters: ['Seafood', 'Drinks'], knownFor: 'Cave-style dinner setting and cocktails', hours: 'Call for hours', description: 'A distinctive evening setting with seafood and cocktail-led dining.', image: image('photo-1517248135467-4c7edcad34c4'), newListing: true },
  { name: 'Non Solo Gelato', slug: 'non-solo-gelato', filters: ['Dessert', 'Coffee'], knownFor: 'Gelato and sweet desserts', hours: 'Call for hours', description: 'Gelato and desserts for a lighter stop during the day.', image: image('photo-1563805042-7684c019e1cb') },
  { name: 'Andrea’s Bahati Gelateria', slug: 'andreas-bahati-gelateria', filters: ['Dessert', 'Coffee'], knownFor: 'Gelato and coffee', hours: 'May close on Tuesdays', description: 'A local gelateria serving ice cream and coffee, with Tuesday closure reported.', image: image('photo-1563805042-7684c019e1cb') },
]);

export const getTastyVenue = (slug: string) => tastyVenues.find((venue) => venue.slug === slug);
