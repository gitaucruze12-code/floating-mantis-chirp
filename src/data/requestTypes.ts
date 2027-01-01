// Every kind of request a visitor can send, and what the form asks for each.

export interface Question {
  label: string; // also how the answer is named in the admin
  kind?: 'text' | 'number' | 'date' | 'long';
  options?: string[];
  required?: boolean;
  placeholder?: string;
}

export interface RequestSpec {
  label: string; // in the admin
  choice: string; // in the visitor's "I want to" list
  action: string;
  questions: Question[];
  askPlace?: string; // asked only when the form isn't on a listing's own page
}

const homeBudget: Question = { label: 'Budget', placeholder: 'For example, KES 15,000 a night' };
const guests: Question = { label: 'Guests', kind: 'number', required: true };
const more: Question = { label: 'Anything else?', kind: 'long' };

export const requestTypes = {
  stay: {
    label: 'Stay', choice: 'Rent a home', action: 'Request this stay',
    questions: [{ label: 'Arriving', kind: 'date', required: true }, { label: 'Leaving', kind: 'date', required: true }, guests, homeBudget, more],
  },
  availability: { label: 'Availability check', choice: 'Check availability', action: 'Check availability', askPlace: 'Which home?', questions: [{ label: 'Arriving', kind: 'date', required: true }, { label: 'Leaving', kind: 'date' }, more] },
  viewing: { label: 'Viewing', choice: 'Book a viewing', action: 'Request a viewing', askPlace: 'Which home?', questions: [{ label: 'Best day', kind: 'date' }, more] },
  'buy-home': {
    label: 'Buy a home', choice: 'Buy a home', action: 'Send request',
    questions: [{ label: 'Budget', required: true, placeholder: 'In KES or USD' }, { label: 'Bedrooms', kind: 'number' }, { label: 'When could you visit?' }, more],
  },
  'sell-land': {
    label: 'Sell land', choice: 'Sell my land', action: 'Send my land details',
    questions: [
      { label: 'Where is the land?', required: true }, { label: 'Size', required: true, placeholder: 'For example, half an acre' },
      { label: 'Asking price', required: true }, { label: 'Is the title deed ready?', options: ['Yes', 'Not yet', 'I’m not sure'], required: true }, more,
    ],
  },
  'buy-land': {
    label: 'Buy land', choice: 'Buy land', action: 'Find my plot',
    questions: [
      { label: 'Budget', required: true, placeholder: 'In KES or USD' }, { label: 'Size needed', placeholder: 'For example, a quarter acre' },
      { label: 'How close to the water?', options: ['Beachfront', 'Walking distance', 'Anywhere near Watamu'], required: true }, { label: 'When could you visit?' }, more,
    ],
  },
  'land-question': { label: 'Land question', choice: 'Ask about land', action: 'Send question', questions: [{ label: 'Your question', kind: 'long', required: true }] },
  'list-home': {
    label: 'List a home', choice: 'List my home', action: 'Send my home details',
    questions: [{ label: 'To rent or for sale?', options: ['To rent', 'For sale'], required: true }, { label: 'Where is it?', required: true }, { label: 'Bedrooms', kind: 'number', required: true }, { label: 'Price' }, more],
  },
  trip: {
    label: 'Trip', choice: 'Plan a trip', action: 'Request this trip', askPlace: 'Where would you like to go?',
    questions: [{ label: 'Date', kind: 'date', required: true }, { label: 'People', kind: 'number', required: true }, { label: 'Staying at' }, { label: 'Budget' }, more],
  },
  // The trip planner fills in the date, people, choices and estimate.
  'safari-quote': { label: 'Safari quote', choice: 'Get a safari quote', action: 'Request my quote', questions: [{ label: 'Staying at' }, more] },
  table: {
    label: 'Table', choice: 'Book a table', action: 'Request a table', askPlace: 'Which place?',
    questions: [{ label: 'Date', kind: 'date', required: true }, { label: 'Time', options: ['Breakfast', 'Lunch', 'Sunset', 'Dinner', 'Late evening'], required: true }, guests, more],
  },
  chef: {
    label: 'Private chef', choice: 'Book a private chef', action: 'Request a chef',
    questions: [{ label: 'Date', kind: 'date', required: true }, guests, { label: 'Where in Watamu?', required: true }, { label: 'Occasion' }, { label: 'Food you love, and any allergies', kind: 'long' }],
  },
  order: { label: 'Shop order', choice: 'Order from Shop Local', action: 'Send order request', questions: [{ label: 'Delivery area', required: true }, { label: 'Delivery notes', kind: 'long' }] },
  service: {
    label: 'Local service', choice: 'Get a local service', action: 'Request this service', askPlace: 'Which service?',
    questions: [{ label: 'What do you need?', kind: 'long', required: true }, { label: 'Where?', required: true }, { label: 'When?', placeholder: 'For example, tomorrow morning' }],
  },
  business: {
    label: 'New business', choice: 'List my business', action: 'Send application',
    questions: [
      { label: 'Business name', required: true },
      { label: 'Type of business', options: ['Restaurant or bar', 'Place to stay', 'Safari, tours or ocean', 'Shop or maker', 'Local service', 'Community group', 'Other'], required: true },
      { label: 'Location', required: true }, { label: 'Registration or permit number' }, { label: 'What do you offer?', kind: 'long', required: true },
    ],
  },
  question: { label: 'Question', choice: 'Ask a question', action: 'Send message', questions: [{ label: 'Your message', kind: 'long', required: true }] },
  correction: { label: 'Correction', choice: 'Correct something on the site', action: 'Send correction', questions: [{ label: 'Which page?' }, { label: 'What should change?', kind: 'long', required: true }] },
} satisfies Record<string, RequestSpec>;

export type RequestType = keyof typeof requestTypes;

export const requestSpec = (type: string): RequestSpec | undefined => (requestTypes as Record<string, RequestSpec>)[type];
export const requestLabel = (type: string) => requestSpec(type)?.label ?? type;
export const replyWays = ['WhatsApp', 'Phone call', 'Email'] as const;
export type ReplyWay = typeof replyWays[number] | 'Any'; // "Any" when the form doesn't ask
