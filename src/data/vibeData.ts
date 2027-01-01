import { withAdminListings } from '@/cms/content';
import vibraLounge from '@/assets/images/vibe/vibra-lounge.jpg';

export interface VibeNight {
  id: string;
  name: string;
  venue: string;
  area: string;
  when: string;
  description: string;
  image: string;
  day?: number; // 0 is Sunday; used to show what is on tonight
  days?: number[];
  until?: string; // one-off events drop off the page after this day
}

export const party = (id: string, width = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${width}`;

// Gathered from public guides and organisers in December 2026. The owner can edit these in the admin.
export const vibeNights = withAdminListings<VibeNight>('events', 'id', [
  { id: 'vibra-lounge', name: 'Vibra Lounge', venue: 'Vibra Lounge', area: 'Watamu', when: 'Ask for opening nights', description: 'A busy dance floor under blue neon lights.', image: vibraLounge },
  { id: 'klub-kalahari', name: 'Klub Kalahari', venue: 'Klub Kalahari', area: 'Watamu', when: 'Evenings until late, check before you go', description: 'A bar and nightclub on Turtle Bay Road, with Bango music and a DJ.', image: party('1768244016470-271b210a8407') },
  { id: 'sunset-lab', name: 'Friday at Sunset Lab', venue: 'Sunset Lab', area: 'Watamu', when: 'Fridays, come by 6pm', days: [5], description: 'Low cushions, candles and pizza by the ocean, with DJs playing Afrobeats and house.', image: party('1758599669457-ba85102558a1') },
  { id: 'papa-remo', name: 'Papa Remo Beach Party', venue: 'Papa Remo Beach', area: 'Watamu', when: 'Saturdays, until about 3am', days: [6], description: 'The big Saturday: dancing on the sand to amapiano, Afrobeats and Kenyan classics. There is an entry fee at the gate.', image: party('1669437959848-911956487cea') },
  { id: 'speedys', name: 'Speedy’s Backyard', venue: 'Speedy’s Backyard', area: 'Watamu', when: 'Thursday to Sunday', days: [4, 5, 6, 0], description: 'A proper Kenyan night out where locals and visitors mix. Good music, cold drinks, small entry fee.', image: party('1711743658461-38c875d37c8e') },
  { id: 'car-wash', name: 'Bango at Car Wash', venue: 'Club Car Wash', area: 'Watamu', when: 'Open nightly, ask which night is Bango', days: [0, 1, 2, 3, 4, 5, 6], description: 'The local favourite: African dance music, karaoke and a DJ who takes requests. Free to get in.', image: party('1713450603775-9b4466eb466c') },
  { id: 'lichthaus', name: 'Sundowners at Lichthaus', venue: 'Lichthaus', area: 'Mida Creek', when: 'Evenings, with occasional DJ sunsets', description: 'Cushions and nets over the creek. Come for the sunset, not to rave.', image: party('1704830657561-a6a663931172') },
  { id: 'kaleidoscope', name: 'Kaleidoscope Festival', venue: 'Temple Point', area: 'Watamu', when: 'Usually March or October', description: 'A weekend of international DJs, art, food trucks and dhow parties.', image: party('1595239094544-cd47f94236d7') },
  { id: 'summertides', name: 'Summertides', venue: 'Beach festival', area: 'Malindi and Diani', when: 'Usually early July', description: 'One of the coast’s biggest youth festivals. The 2026 edition was at Lost Beach Club, Malindi.', image: party('1645657261121-b85c09ae476e') },
  { id: 'komplex-nye', name: 'Komplex New Year', venue: 'Sun Palm Beach Hotel', area: 'Watamu', when: '31 December 2026 to 2 January 2027', until: '2027-01-02', description: 'New Year on the beach. Over 21s only. Tickets are sold online.', image: party('1768244016470-271b210a8407') },
  { id: 'baobabs', name: 'Beneath the Baobabs', venue: 'Takaungu Creek', area: 'Kilifi', when: '30 December 2026 to 1 January 2027', until: '2027-01-01', description: 'The New Year festival formerly known as Kilifi New Year.', image: party('1758599669457-ba85102558a1') },
]);
