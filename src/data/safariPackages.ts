// Rates for the trip planner, in euros, from 2026 price lists and quotations.
// `child: null` means no child rate is on record, so it is quoted by hand.

export interface StayOption { lodges: string; adult: number; child: number | null }

export interface SafariPackage {
  id: string;
  name: string;
  nights: number;
  vehicle: string;
  from: string;
  stays: StayOption[]; // the first is the usual one
  days: string[];
  groupPriced: boolean; // private rates assume a vehicle shared by four
  extra?: string;
}

const tsavoNight = [
  'Leave Watamu in the morning, game drive into Tsavo East, lunch, afternoon drive, dinner and overnight.',
  'Sunrise game drive, breakfast, a last drive on the way out and return to Watamu.',
];
const tsavoTwoNights = [
  'Leave Watamu for Tsavo East. Lunch and an afternoon game drive.',
  'Early game drive, then on to Salt Lick in the Taita Hills sanctuary for an afternoon drive.',
  'Dawn game drive, breakfast and the drive back to the coast.',
];
const mara = [
  'Pick-up in Nairobi at 6:30, Nairobi National Park, then Lake Nakuru for the night.',
  'Game drive at Lake Nakuru, then on to the Maasai Mara.',
  'Full day in the Mara with a picnic lunch and a visit to the Mara River.',
  'Morning game drive and back to Nairobi for about 16:00, then on to the coast.',
];

export const safariPackages: SafariPackage[] = [
  {
    id: 'tsavo-1n-private', name: 'Tsavo East, private jeep', nights: 1, vehicle: 'Private 4×4', from: 'Watamu', groupPriced: true, days: tsavoNight,
    stays: [
      { lodges: 'Ashnil Aruba Lodge', adult: 480, child: 360 },
      { lodges: 'Voi Wildlife Lodge', adult: 480, child: 360 },
      { lodges: 'Manyatta Camp', adult: 460, child: null },
    ],
  },
  {
    id: 'tsavo-1n-shared', name: 'Tsavo East, shared jeep', nights: 1, vehicle: 'Shared 4×4', from: 'Watamu', groupPriced: false, days: tsavoNight,
    stays: [{ lodges: 'Ashnil Aruba Lodge', adult: 450, child: 340 }],
  },
  {
    id: 'tsavo-taita-2n-private', name: 'Tsavo East and Taita Hills, private jeep', nights: 2, vehicle: 'Private 4×4', from: 'Watamu', groupPriced: true, days: tsavoTwoNights,
    stays: [
      { lodges: 'Voi Wildlife Lodge, then Salt Lick Safari Lodge', adult: 775, child: 580 },
      { lodges: 'Manyatta Camp, then Salt Lick Safari Lodge', adult: 775, child: null },
    ],
  },
  {
    id: 'tsavo-2n-shared', name: 'Tsavo East, shared jeep', nights: 2, vehicle: 'Shared 4×4', from: 'Watamu', groupPriced: false,
    days: ['Leave Watamu for Tsavo East. Lunch and an afternoon game drive.', 'A full day of game drives in Tsavo East.', 'Dawn game drive, breakfast and the drive back to the coast.'],
    stays: [{ lodges: 'Voi Wildlife Lodge and Ashnil Aruba Lodge', adult: 675, child: 510 }],
  },
  {
    id: 'mara-train', name: 'Nairobi, Lake Nakuru and Maasai Mara, train to the coast', nights: 3, vehicle: 'Private Land Cruiser', from: 'Nairobi', groupPriced: true, days: mara,
    extra: 'Includes the evening SGR train to Mombasa. Add the Mombasa station transfer below.',
    stays: [{ lodges: 'Lake Nakuru Lodge, then AA Mara Lodge', adult: 1450, child: null }],
  },
  {
    id: 'mara-flight', name: 'Nairobi, Lake Nakuru and Maasai Mara, flight to the coast', nights: 3, vehicle: 'Private Land Cruiser', from: 'Nairobi', groupPriced: true, days: mara,
    extra: 'Includes the flight from Nairobi to Malindi. Add the Malindi airport transfer below.',
    stays: [{ lodges: 'Lake Nakuru Lodge, then AA Mara Lodge', adult: 1500, child: null }],
  },
];

export const safariIncludes = ['4×4 safari vehicle and driver-guide', 'Park entry fees', 'Lodge or camp on full board', 'Game drives', 'Drinking water'];
export const safariExcludes = 'Not included: other drinks, tips, travel insurance, international flights and personal spending.';

export interface Excursion { id: string; name: string; note: string; price: number; per: 'person' | 'quad' }

export const excursions: Excursion[] = [
  { id: 'blue-shared', name: 'Safari Blue, shared boat', note: 'Marine Park, snorkelling, sandbank and seafood lunch', price: 60, per: 'person' },
  { id: 'blue-private', name: 'Safari Blue, private boat', note: 'The same day on your own boat', price: 169, per: 'person' },
  { id: 'gede-marafa', name: 'Gede Ruins and Marafa', note: 'Ruins, then sunset at Hell’s Kitchen', price: 55, per: 'person' },
  { id: 'malindi', name: 'Malindi cultural tour', note: 'Old sites, markets and workshops', price: 50, per: 'person' },
  { id: 'village', name: 'Village visit', note: 'A contribution to community projects', price: 20, per: 'person' },
  { id: 'quad', name: 'Quad bikes', note: 'Villages and coastal trails, two people to a quad', price: 200, per: 'quad' },
];

// One way. `small` covers up to 3 travellers, `group` covers 4 to 6.
export const transfers = [
  { id: 'none', name: 'No transfer', small: 0, group: 0 },
  { id: 'mombasa-airport', name: 'Mombasa airport', small: 100, group: 125 },
  { id: 'mombasa-sgr', name: 'Mombasa SGR station', small: 110, group: 110 },
  { id: 'malindi-airport', name: 'Malindi airport', small: 40, group: 40 },
];

export const beachStays = [
  { id: 'none', name: 'No beach stay', night: 0 },
  { id: 'due-passi', name: 'Due Passi Residence, 1 bedroom', night: 65 },
  { id: 'horizon', name: 'Horizon Apartment, 2 bedrooms', night: 85 },
  { id: 'white-lotus', name: 'White Lotus 2, 2 bedrooms with private chef', night: 125 },
  { id: 'samsara', name: 'Villa Samsara', night: 325 },
  { id: 'me-and-you', name: 'Me & You House', night: 350 },
];
