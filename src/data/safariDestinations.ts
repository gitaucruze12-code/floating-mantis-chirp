import { isUploaded, withAdminListings } from '@/cms/content';
import { type PhotoName, photoUrl, smallPhotoUrl } from '@/data/photos';

export type SafariDestinationType = 'safari' | 'ocean' | 'excursion';

export interface SafariDestination {
  name: string;
  slug: string;
  type: SafariDestinationType;
  overview: string;
  highlights: string[];
  bestTime: string;
  carry: string;
  tips: string[];
  image: string;
  cardImage: string;
  photoName?: PhotoName;
}

const destinations: Array<[string, SafariDestinationType, string, string]> = [
  ['Tsavo East and West', 'safari', 'Red elephants, Mzima Springs, Shetani lava and Lugard Falls', 'One of Kenya’s largest protected wildernesses, split by the Nairobi-Mombasa road and railway. East is broad and open; West is greener, hilly and volcanic.'],
  ['Taita Hills', 'safari', 'Cloud forest, hill villages and wildlife sanctuary', 'Mist-covered ridges rise above the Tsavo plains, with montane forest, rare birds and views across surrounding lowland wildlife country.'],
  ['Amboseli', 'safari', 'Elephant families, Kilimanjaro views and swamps', 'Open plains and seasonal wetlands support large elephant families, with Mount Kilimanjaro often visible across the border in Tanzania.'],
  ['Shimba Hills', 'safari', 'Sable antelope, forest and Sheldrick Falls', 'A green coastal reserve near Mombasa, known for sable antelope, rolling forest, birdlife and a walk to Sheldrick Falls.'],
  ['Maasai Mara', 'safari', 'Big cats, wildebeest migration and Maasai culture', 'Expansive grassland famous for lions, cheetahs, elephants and seasonal migration of wildebeest and zebra.'],
  ['Chyulu Hills', 'safari', 'Volcanic cones, lava caves and walking', 'Young volcanic ridges between Amboseli and Tsavo offer grassland walks, lava formations and wide savannah views.'],
  ['Lake Nakuru', 'safari', 'Rhinos, giraffes, waterbirds and viewpoints', 'A Rift Valley national park surrounding a soda lake, with rhinos, giraffes and extensive birdlife.'],
  ['Nairobi National Park', 'safari', 'Wildlife, city skyline and rhinos', 'A rare combination of open savannah wildlife and Nairobi’s skyline, with rhinos and plains game close to the city.'],
  ['Hell’s Gate National Park', 'safari', 'Cycling, cliffs, gorges and geothermal steam', 'A dramatic Rift Valley park with cliffs, narrow gorges and geothermal features, plus cycling and walking routes.'],
  ['Lake Bogoria', 'safari', 'Hot springs, geysers and flamingos', 'A shallow Rift Valley soda lake known for hot springs, geysers and highly changeable flamingo concentrations.'],
  ['Ol Pejeta Conservancy', 'safari', 'Rhino protection and chimpanzee sanctuary', 'A Laikipia conservation area combining big-game viewing with rhino protection and a chimpanzee sanctuary.'],
  ['Samburu National Reserve', 'safari', 'Grevy’s zebra, reticulated giraffe, gerenuk and river life', 'Northern Kenya wildlife country beside the Ewaso Nyiro River, with species adapted to dry landscapes.'],
  ['Gede Ruins', 'excursion', 'Swahili town, mosques, palace and forest', 'Coral-stone remains of a medieval Swahili settlement beneath coastal forest near Watamu.'],
  ['Mida Creek', 'ocean', 'Mangroves, boardwalk, canoes and birds', 'A sheltered tidal creek with mangrove channels, boardwalk views, traditional canoes and abundant birdlife.'],
  ['Safari Blue', 'ocean', 'Dhow trip, swimming, snorkelling and seafood', 'A dhow sailing day trip with a sandbank stop, swimming or snorkelling and a seafood lunch. Exact inclusions vary by operator.'],
  ['Marafa Hell’s Kitchen', 'excursion', 'Coloured sandstone gorge and sunset', 'A dramatic sandstone gorge inland of Malindi whose rust, cream and ochre layers glow strongly near sunset.'],
  ['Village tours', 'excursion', 'Cooking, weaving, music and community benefit', 'A locally led introduction to coastal food, craft, music and community projects, with respect for hosts and permission first.'],
  ['Sunset dhow cruises', 'ocean', 'Traditional sailing and sunset', 'An evening sail along the coast aboard a traditional dhow, subject to weather and operator conditions.'],
  ['Mambrui sand dunes', 'excursion', 'Golden dunes near the Sabaki River mouth', 'A broad coastal landscape of golden dunes and river scenery north of Malindi, best explored with a local guide.'],
  ['Arabuko Sokoke Forest', 'excursion', 'Coastal forest, rare birds and golden-rumped sengi', 'Kenya’s largest remaining coastal forest, protected for rare birds, endemic wildlife and mature forest habitat.'],
  ['Robinson Island', 'ocean', 'Sandbank escape, tides and seafood lunch', 'A tide-dependent sandbank-style coastal trip combining shallow water, island views and a seafood lunch.'],
  ['Watamu Marine Park', 'ocean', 'Coral gardens, turtles and boat trips', 'Protected coral reefs and seagrass habitats close to Watamu, with guided boating and responsible snorkelling.'],
  ['Snorkelling', 'ocean', 'Reef fish, safety and best conditions', 'A guided reef experience in suitable calm conditions, with coral protection and open-water safety essential.'],
  ['Malindi town tour', 'excursion', 'Vasco da Gama Pillar, markets and Old Town', 'A walk through Malindi’s markets, Old Town and historic sites connected to coastal trade and navigation.'],
  ['Haller Park', 'excursion', 'Restored quarry, giraffe feeding and tortoises', 'A rehabilitated limestone quarry near Mombasa that is now home to giraffes, tortoises, antelope and birdlife.'],
  ['Fort Jesus', 'excursion', 'Portuguese coral fort, museum and Old Town', 'A UNESCO-listed sixteenth-century coral fort overlooking Mombasa harbour, with museum collections and ramparts.'],
  ['Scuba diving', 'ocean', 'Coral walls, reef fish and guided dives', 'Dive the reefs off Watamu with a qualified centre. Beginners can start with a supervised course; certified divers can go further out.'],
  ['Kitesurfing', 'ocean', 'Steady wind, warm water and lessons', 'Wide beaches and reliable monsoon winds make this coast a favourite with kitesurfers, and local schools teach beginners.'],
  ['Whale watching', 'ocean', 'Humpback whales, dolphins and open sea', 'Humpback whales pass this coast on their yearly migration. Go with a skipper who keeps a respectful distance.'],
  ['Whale sharks', 'ocean', 'The largest fish in the sea, plankton season', 'Gentle, plankton-eating giants visit these waters for part of the year. Meeting one is luck, never a promise.'],
  ['Turtle conservation visit', 'ocean', 'Rescue centre, nesting beaches and turtle releases', 'See how Local Ocean Conservation and local fishers rescue and release sea turtles. Contact the centre on Turtle Bay Road before you go.'],
  ['Deep-sea fishing', 'ocean', 'Big-game fishing beyond the reef', 'Day trips head past the reef for ocean fish. Ask your skipper about seasons, permits and catch-and-release.'],
];

const unsplash = (id: string, width: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${width}`;

// Either one of our credited photographs or an Unsplash id.
const images: Record<string, { photo: PhotoName } | { unsplash: string }> = {
  'tsavo-east-and-west': { photo: 'shetani' },
  'taita-hills': { photo: 'taita' },
  'amboseli': { photo: 'amboseli' },
  'shimba-hills': { photo: 'shimba' },
  'maasai-mara': { unsplash: '1544985361-b420d7a77043' },
  'chyulu-hills': { photo: 'chyulu' },
  'lake-nakuru': { photo: 'nakuru' },
  'nairobi-national-park': { unsplash: '1523805009345-7448845a9e53' },
  'hell-s-gate-national-park': { photo: 'hells-gate' },
  'lake-bogoria': { photo: 'bogoria' },
  'ol-pejeta-conservancy': { unsplash: '1535338454770-8be927b5a00b' },
  'samburu-national-reserve': { photo: 'samburu' },
  'gede-ruins': { photo: 'gedi' },
  'mida-creek': { photo: 'mangroves' },
  'safari-blue': { photo: 'dhow' },
  'marafa-hell-s-kitchen': { photo: 'marafa' },
  'village-tours': { photo: 'maize' },
  'sunset-dhow-cruises': { photo: 'dhow-sunset' },
  'mambrui-sand-dunes': { photo: 'mambrui' },
  'arabuko-sokoke-forest': { photo: 'arabuko' },
  'robinson-island': { photo: 'beach-loungers' },
  'watamu-marine-park': { photo: 'watamu-rock' },
  'snorkelling': { photo: 'reef-fish' },
  'malindi-town-tour': { photo: 'malindi' },
  'haller-park': { photo: 'haller' },
  'fort-jesus': { photo: 'fort-jesus' },
  'scuba-diving': { unsplash: '1544551763-46a013bb70d5' },
  'kitesurfing': { photo: 'kitesurf' },
  'whale-watching': { unsplash: '1568430462989-44163eb1752f' },
  'whale-sharks': { photo: 'whale-shark' },
  'turtle-conservation-visit': { photo: 'turtle-beach' },
  'deep-sea-fishing': { photo: 'ocean-island' },
};

const bestTimes: Record<string, string> = {
  'scuba-diving': 'November to March is usually calmest and clearest.',
  'snorkelling': 'November to March is usually calmest and clearest. Go around low tide with a guide.',
  'watamu-marine-park': 'November to March is usually calmest and clearest.',
  'kitesurfing': 'June to September brings the steadiest wind. December to March can be windy too.',
  'whale-watching': 'July to October, as humpback whales migrate past.',
  'whale-sharks': 'October to March, with no guarantee of a sighting.',
  'turtle-conservation-visit': 'The centre works all year. March to July is described as the main nesting time.',
  'maasai-mara': 'The wildebeest migration is usually in the Mara between July and October.',
};

const builtInDestinations: SafariDestination[] = destinations.map(([name, type, highlightsText, overview]) => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const picture = images[slug];
  return {
  name,
  slug,
  ...('photo' in picture
    ? { image: photoUrl(picture.photo), cardImage: smallPhotoUrl(picture.photo), photoName: picture.photo }
    : { image: unsplash(picture.unsplash, 1600), cardImage: unsplash(picture.unsplash, 640) }),
  type,
  overview,
  highlights: highlightsText.split(/, (?=\w)/).filter(Boolean),
  bestTime: bestTimes[slug] ?? (type === 'safari'
    ? 'Dry months are generally easiest for travel and wildlife viewing; exact conditions vary by location.'
    : 'Morning or late afternoon is often cooler. Sea trips and tide-dependent excursions require suitable conditions.'),
  carry: type === 'safari'
    ? 'Binoculars, neutral clothing, hat, sunscreen and warm layers for early starts.'
    : type === 'ocean'
      ? 'Swimwear, a towel, water, a hat, reef-safe sunscreen and a dry bag for your phone.'
      : 'Water, sun protection, closed walking shoes and a light layer. ',
  tips: [
    'Confirm access, weather and opening conditions with the operator before travelling.',
    'Follow local guide instructions and keep a respectful distance from wildlife or cultural sites.',
    'Allow more travel time in wet weather or during peak seasons.',
  ],
  };
});

export const safariDestinations = withAdminListings('safari', 'slug', builtInDestinations)
  // An uploaded picture replaces the photo and its credit in every size.
  .map((item) => (isUploaded(item.image) ? { ...item, cardImage: item.image, photoName: undefined } : item));

export const getSafariDestination = (slug: string) =>
  safariDestinations.find((destination) => destination.slug === slug);
