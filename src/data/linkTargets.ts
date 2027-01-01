// Everywhere the admin can point a banner button.
import { getBaseListings, type ListingRecord, type SectionId, type SiteContent } from '@/cms/content';

export interface LinkGroup { label: string; options: Array<[path: string, name: string]> }

const pages: LinkGroup[] = [
  { label: 'Pages', options: [
    ['/home', 'Home'], ['/category/accommodation', 'Property & Stay'], ['/category/safari', 'Safari & Blue'], ['/category/bars', 'Vibe'],
    ['/category/restaurants', 'Tasty'], ['/category/shops', 'Shop Local'], ['/category/local', 'Heart & Culture'], ['/blog', 'Blog'], ['/about', 'About us'],
    ['/directory', 'Directory'], ['/contact', 'Contact us'], ['/advertise', 'List your business'],
  ] },
  { label: 'Parts of a page', options: [
    ['/home#explore', 'Home: explore by interest'],
    ['/category/accommodation#homes', 'Property: homes'], ['/category/accommodation#lands', 'Property: land'], ['/category/accommodation#enquire', 'Property: request form'],
    ['/category/safari#planner', 'Safari: build your safari'], ['/category/safari?show=safari#trips', 'Safari: wildlife safaris'],
    ['/category/safari?show=ocean#trips', 'Safari: ocean trips'], ['/category/safari?show=excursion#trips', 'Safari: day trips'],
    ['/category/shops/products', 'Shop: products'], ['/category/shops/services', 'Shop: services'], ['/category/shops/businesses', 'Shop: businesses'],
  ] },
];

const listingPages: Array<[SectionId, string, string]> = [
  ['property', 'Homes', '/category/accommodation/'], ['safari', 'Trips', '/category/safari/'], ['tasty', 'Restaurants', '/category/restaurants/'],
  ['bars', 'Bars', '/venue/'], ['shop', 'Shop items', '/category/shops/detail/'],
];

// Includes listings that are added in the draft but not published yet.
export const linkGroups = (content: SiteContent): LinkGroup[] => [
  ...pages,
  ...listingPages.flatMap(([section, label, prefix]) => {
    const base = getBaseListings(section);
    if (!base) return [];
    const { added = {}, changed = {}, hidden = {} } = content.listings[section] ?? {};
    const items = new Map<string, ListingRecord>(base.items.map((item) => [String(item[base.idKey]), item]));
    Object.entries(added).forEach(([id, item]) => items.set(String(item[base.idKey] ?? id), item));
    const options = [...items].filter(([id]) => !hidden[id]).map(([id, item]): [string, string] => [`${prefix}${id}`, String({ ...item, ...changed[id] }.name)]);
    return [{ label, options }];
  }),
];

// Only pages of this site, places on the page, and ordinary web addresses.
export const safeLink = (link?: string) => (link && /^(\/(?![/\\])|#|https:\/\/)/.test(link) ? link : undefined);
