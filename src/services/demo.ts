// Answers like the real database would, using made-up rows kept in this browser.
import { DEMO_STORE } from '@/services/demoState';

type Row = Record<string, unknown> & { id: string; created_at: string };
interface Store { requests: Row[]; reviews: Row[] }

const HOUR = 3_600_000;
const DAY = 24 * HOUR;

// [type, name, days ago, status, answers, listing, follow-up in days, hours to first reply, notes]
type Seed = [string, string, number, string, Record<string, string>, [string, string]?, number?, number?, string[]?];

const villa: [string, string] = ['/category/accommodation/twiga-house', 'Twiga House'];
const white: [string, string] = ['/category/accommodation/white-house', 'White House'];
const lake: [string, string] = ['/category/accommodation/lakeside-house', 'LakeSide House'];
const gabula: [string, string] = ['/category/accommodation/nyumba-gabula', 'Nyumba Gabula'];
const blue: [string, string] = ['/category/safari/safari-blue', 'Safari Blue'];
const amboseli: [string, string] = ['/category/safari/amboseli', 'Amboseli'];
const lichthaus: [string, string] = ['/venue/b1', 'Lichthaus'];

const seeds: Seed[] = [
  ['sell-land', 'Karisa M.', 0.05, 'new', { 'Where is the land?': 'Jacaranda, near the beach road', Size: 'One acre', 'Asking price': 'KES 9,500,000', 'Is the title deed ready?': 'Yes', 'Anything else?': 'Two beacons need replacing.' }],
  ['stay', 'Anna B.', 0.12, 'new', { Arriving: '14 March', Leaving: '21 March', Guests: '6', Budget: 'KES 25,000 a night', 'Anything else?': 'We need a cot for a baby.' }, villa],
  ['buy-land', 'Peter O.', 0.4, 'new', { Budget: 'USD 60,000', 'Size needed': 'Half an acre', 'How close to the water?': 'Walking distance', 'When could you visit?': 'First week of next month' }],
  ['trip', 'The Rossi family', 0.8, 'new', { Date: '9 February', People: '4', 'Staying at': 'Near Turtle Bay' }, blue],
  ['table', 'Mwende K.', 1.2, 'contacted', { Date: 'This Saturday', Time: 'Sunset', Guests: '8', 'Anything else?': 'It’s a birthday.' }, lichthaus, 0, 2, ['Called the bar. They are checking for a table by the water.']],
  ['business', 'Said A.', 2, 'contacted', { 'Business name': 'Example Boat Trips', 'Type of business': 'Safari, tours or ocean', Location: 'Watamu', 'What do you offer?': 'Half-day snorkelling trips for up to ten people.' }, undefined, 1, 5, ['Asked for photos and a copy of the licence.']],
  ['stay', 'Lena S.', 3, 'in_progress', { Arriving: '2 April', Leaving: '16 April', Guests: '4', Budget: 'EUR 150 a night' }, villa, -1, 3, ['Sent three photos of the garden.', 'She is choosing between this and another house.']],
  ['buy-home', 'James T.', 4, 'in_progress', { Budget: 'KES 28,000,000', Bedrooms: '3', 'When could you visit?': 'In two weeks' }, gabula, 3, 20, ['Viewing planned with the owner.']],
  ['chef', 'Grace N.', 5, 'won', { Date: '27 last month', Guests: '10', 'Where in Watamu?': 'Villa near Garoda', Occasion: 'Anniversary', 'Food you love, and any allergies': 'Seafood. One guest can’t eat nuts.' }, undefined, undefined, 1.5, ['Menu agreed. Deposit received.']],
  ['order', 'Tom W.', 6, 'won', { Items: '2 × Hand-carved wooden elephant (Watamu Woodworks)', Subtotal: 'KES 6400', 'Delivery area': 'Timboni' }, undefined, undefined, 4],
  ['service', 'Halima J.', 7, 'won', { 'What do you need?': 'A leaking kitchen tap', 'Where?': 'Behind the market', 'When?': 'As soon as possible' }, undefined, undefined, 0.7],
  ['stay', 'Marco D.', 9, 'lost', { Arriving: '20 December', Leaving: '3 January', Guests: '8' }, white, undefined, 26, ['House was already taken for these dates.']],
  ['trip', 'Sophie L.', 11, 'won', { Date: '18 January', People: '2', Budget: 'USD 900' }, amboseli, undefined, 6],
  ['sell-land', 'Mrs Kazungu', 13, 'in_progress', { 'Where is the land?': 'Mida, off the main road', Size: 'Three acres', 'Asking price': 'KES 6,000,000', 'Is the title deed ready?': 'Not yet' }, undefined, -2, 9, ['Waiting for the title search.']],
  ['question', 'Daniel R.', 15, 'contacted', { 'Your message': 'Which month is best for whale sharks?' }, undefined, undefined, 2],
  ['stay', 'Faith W.', 19, 'won', { Arriving: '10 December', Leaving: '13 December', Guests: '2', Budget: 'KES 12,000 a night' }, lake, undefined, 1],
  ['list-home', 'Omar H.', 24, 'in_progress', { 'To rent or for sale?': 'To rent', 'Where is it?': 'Kanani', Bedrooms: '4', Price: 'KES 18,000 a night' }, undefined, 5, 30],
  ['table', 'Ruth A.', 32, 'won', { Date: 'Friday', Time: 'Dinner', Guests: '5' }, lichthaus, undefined, 1],
  ['buy-land', 'Chris P.', 36, 'lost', { Budget: 'KES 1,000,000', 'How close to the water?': 'Beachfront' }, undefined, undefined, 12, ['Budget is too low for beachfront.']],
  ['trip', 'Nina F.', 41, 'won', { Date: '1 December', People: '6' }, blue, undefined, 3],
  ['stay', 'George K.', 47, 'won', { Arriving: '25 November', Leaving: '30 November', Guests: '5' }, villa, undefined, 2],
  ['correction', 'Zainab M.', 55, 'won', { 'Which page?': 'Heart', 'What should change?': 'One festival is in a different month.' }, undefined, undefined, 40],
  ['service', 'Paul G.', 63, 'lost', { 'What do you need?': 'A taxi to Malindi airport', 'Where?': 'Watamu', 'When?': 'Sunday, 5 am' }, undefined, undefined, 10],
  ['trip', 'Eve C.', 72, 'won', { Date: '30 October', People: '3' }, blue, undefined, 5],
];

const reviewSeeds: Array<[string, string, string, number, string, number, 'approved' | 'pending']> = [
  ['/home', 'Watamu', 'Lena', 5, 'We came for a week and stayed for two. The beach at low tide is unforgettable.', 2, 'approved'],
  [villa[0], villa[1], 'George', 5, 'Plenty of space for all of us, and the pool was spotless every morning.', 12, 'approved'],
  [blue[0], blue[1], 'Nina', 4, 'A beautiful day on the water with a very kind crew. Bring more sun cream than you think.', 25, 'approved'],
  [lake[0], lake[1], 'Faith', 5, 'Quiet, clean and close to everything.\nWe have already told our friends.', 16, 'approved'],
  [amboseli[0], amboseli[1], 'Sophie', 5, 'Elephants with the mountain behind them, just like the pictures.', 6, 'approved'],
  [villa[0], villa[1], 'Tom', 4, 'Lovely garden and helpful staff. The road in is a little bumpy.', 40, 'approved'],
  [lichthaus[0], lichthaus[1], 'Ruth', 5, 'The sunset over the creek is worth the trip on its own.', 0.3, 'pending'],
  ['/home', 'Watamu', 'Paul', 3, 'Great beaches, but I wish there were more shade near the main entrance.', 1, 'pending'],
];

const save = (store: Store) => localStorage.setItem(DEMO_STORE, JSON.stringify(store));
const read = (): Store => JSON.parse(localStorage.getItem(DEMO_STORE)!) as Store;
const ago = (days: number) => new Date(Date.now() - days * DAY).toISOString();

export const fillDemo = () => save({
  requests: seeds.map(([type, name, days, status, answers, about, follow, reply, notes = []], index) => {
    const created = Date.now() - days * DAY;
    const replied = reply === undefined ? null : new Date(created + reply * HOUR).toISOString();
    return {
      id: crypto.randomUUID(), ref: 1000 + seeds.length - index, created_at: new Date(created).toISOString(), type,
      about_path: about?.[0] ?? null, about_name: about?.[1] ?? null, name,
      // Numbers reserved for films and tests, so nobody real can be contacted by mistake.
      phone: `+44 7700 900${String(100 + index)}`, email: `test${index + 1}@example.com`, reply_by: ['WhatsApp', 'Phone call', 'Email'][index % 3],
      answers, status, follow_up_on: follow === undefined ? null : new Date(Date.now() + follow * DAY).toLocaleDateString('en-CA'),
      first_reply_at: replied, closed_at: status === 'won' || status === 'lost' ? new Date(Math.min(created + (reply ?? 0) * HOUR + DAY, Date.now())).toISOString() : null,
      request_notes: notes.map((body, at) => ({ id: crypto.randomUUID(), created_at: new Date(created + (reply ?? 1) * HOUR + at * HOUR).toISOString(), body })),
    };
  }),
  reviews: reviewSeeds.map(([subject, place, name, rating, body, days, status]) => ({ id: crypto.randomUUID(), created_at: ago(days), subject, place, name: `${name} (example)`, rating, body, status })),
});

const newest = (rows: Row[]) => [...rows].sort((a, b) => b.created_at.localeCompare(a.created_at));

export const answerDemo = async (path: string, method: string, body: unknown): Promise<unknown> => {
  const url = new URL(path, window.location.origin);
  const store = read();
  const target = url.pathname.split('/').pop() as 'requests' | 'reviews' | 'request_notes' | 'send_request';
  const sent = body as Record<string, unknown>;
  const stamp = { id: crypto.randomUUID(), created_at: new Date().toISOString() };
  if (url.pathname.endsWith('/rpc/list_team')) return [{ user_id: 'demo', email: 'you@example.com', role: 'owner', permissions: [] }];
  if (url.pathname.endsWith('/rpc/save_staff')) return false;
  if (url.pathname.endsWith('/rpc/visit_stats')) return {
    online: 3, today: { visitors: 24, views: 81 }, week: { visitors: 140, views: 512 }, month: { visitors: 590, views: 2240 },
    pages: [['/', 590, 430], ['/home', 470, 360], ['/category/accommodation', 390, 240], ['/category/safari', 260, 170], ['/category/restaurants', 180, 130]]
      .map(([page, views, visitors]) => ({ path: page, views, visitors })),
  };
  (store as unknown as Record<string, unknown[]>).bookings ??= [];

  if (target === 'send_request') {
    const ref = Math.max(1000, ...store.requests.map((item) => item.ref as number)) + 1;
    store.requests.unshift({
      ...stamp, ref, type: sent.p_type, name: sent.p_name, phone: sent.p_phone || null, email: sent.p_email || null, reply_by: sent.p_reply_by, answers: sent.p_answers,
      about_path: sent.p_about_path, about_name: sent.p_about_name, status: 'new', follow_up_on: null, first_reply_at: null, closed_at: null, request_notes: [],
    });
    save(store);
    return `ADV-${ref}`;
  }
  if (target === 'request_notes') {
    const note = { ...stamp, body: sent.body };
    (store.requests.find((item) => item.id === sent.request_id)!.request_notes as unknown[]).push(note);
    save(store);
    return [note];
  }
  if (method === 'POST') {
    store[target].unshift({ ...stamp, status: 'pending', ...sent });
    save(store);
    return null;
  }

  const wanted = [...url.searchParams].filter(([, value]) => value.startsWith('eq.')).map(([key, value]) => [key, value.slice(3)]);
  const matches = (row: Row) => wanted.every(([key, value]) => String(row[key]) === value);
  const found = store[target].filter(matches);
  if (method === 'GET') return newest(found).slice(0, Number(url.searchParams.get('limit') ?? 1000));
  if (method === 'DELETE') store[target] = store[target].filter((row) => !matches(row));
  if (method === 'PATCH') {
    for (const row of found) {
      Object.assign(row, sent);
      if (target === 'requests' && sent.status) {
        if (sent.status !== 'new') row.first_reply_at ??= stamp.created_at;
        row.closed_at = sent.status === 'won' || sent.status === 'lost' ? stamp.created_at : null;
      }
    }
  }
  save(store);
  return found;
};
