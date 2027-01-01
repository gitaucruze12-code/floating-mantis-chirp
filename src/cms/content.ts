// Everything the admin can change lives in one file, public/content/site.json.
// It is loaded before the site starts, so pages and listing data can read it directly.

export type SectionId = 'events' | 'property' | 'tasty' | 'safari' | 'bars' | 'shop';
export type ListingRecord = Record<string, unknown>;

export interface TextStyle {
  font?: string;
  color?: string;
  size?: number; // pixels on a large screen
}

export interface Theme {
  page?: string;
  panel?: string;
  sand?: string;
  navy?: string;
  gold?: string;
  headingFont?: string;
  bodyFont?: string;
}

export interface ListingChanges {
  added?: Record<string, ListingRecord>;
  changed?: Record<string, ListingRecord>;
  hidden?: Record<string, true>;
}

export interface SiteContent {
  version: 1;
  // Keys are the original wording or picture. A key can start with "/page|" to apply to one page only.
  text: Record<string, string>;
  images: Record<string, string>;
  styles: Record<string, TextStyle>;
  theme: Theme;
  // Where the admin has pointed a button. Keys are the button's original wording.
  links: Record<string, string>;
  listings: Partial<Record<SectionId, ListingChanges>>;
  // The online database. The key is the public one, so it is safe in this file.
  database: { url?: string; key?: string };
  // How visitors reach the owner.
  contact: { whatsapp?: string; phone?: string; email?: string };
}

export interface Draft {
  content: SiteContent;
  // Pictures that are not on the live site yet: published path -> data URL.
  assets: Record<string, string>;
}

export const CONTENT_PATH = 'public/content/site.json';

export const emptyContent = (): SiteContent => ({ version: 1, text: {}, images: {}, styles: {}, theme: {}, links: {}, listings: {}, database: {}, contact: {} });

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

// Accepts anything, so a damaged file can never stop the site from opening.
export const normaliseContent = (value: unknown): SiteContent => {
  const content = emptyContent();
  if (!isObject(value)) return content;
  for (const part of ['text', 'images', 'styles', 'theme', 'links', 'listings', 'database', 'contact'] as const) {
    if (isObject(value[part])) (content as unknown as Record<string, unknown>)[part] = value[part];
  }
  return content;
};

declare global {
  interface Window {
    // Set by the admin. The preview inside it reads the unpublished draft from here.
    __adventraDraft?: Draft;
    __adventraRefresh?: () => void;
  }
}

const findDraftHost = (): Window | null => {
  try {
    if (window.parent !== window && window.parent.location.origin === window.location.origin && window.parent.__adventraDraft) {
      return window.parent;
    }
  } catch {
    // Shown inside a frame on another site. Behave like the normal site.
  }
  return null;
};

const draftHost = findDraftHost();

// True only for the preview inside the admin.
export const isPreview = draftHost !== null;

let content: SiteContent = emptyContent();

export const getContent = () => (draftHost?.__adventraDraft?.content ?? content);

export const loadContent = async () => {
  if (isPreview) return;
  try {
    const response = await fetch('/content/site.json', { cache: 'no-cache', signal: AbortSignal.timeout?.(4000) });
    if (response.ok) content = normaliseContent(await response.json());
  } catch {
    // The site still opens with its built-in wording and pictures.
  }
};

// Turns the path of a new picture into something the browser can show before it is published.
export const showAsset = (src: string) => draftHost?.__adventraDraft?.assets[src] ?? src;

// One key for every size of the same picture, in development and in the built site.
export const imageKey = (src: string) => {
  let key = src;
  try {
    const url = new URL(src, window.location.origin);
    key = url.origin === window.location.origin ? decodeURIComponent(url.pathname) : `${url.origin}${url.pathname}`;
  } catch {
    // Not a normal address. Use it as it is.
  }
  return key
    .replace(/^\/src\/assets\//, 'site:')
    .replace(/^\/assets\/(.+)-[\w-]{8}(\.\w+)$/, 'site:$1$2')
    .replace(/^(\/photos\/.+)-sm(\.\w+)$/, '$1$2');
};

export const currentPage = () => window.location.pathname.replace(/\/+$/, '') || '/';
export const pageKey = (page: string, key: string) => `${page}|${key}`;

const has = (table: object, key: string) => Object.prototype.hasOwnProperty.call(table, key);

const lookup = <T,>(table: Record<string, T>, key: string): T | undefined => {
  const forPage = pageKey(currentPage(), key);
  if (has(table, forPage)) return table[forPage];
  return has(table, key) ? table[key] : undefined;
};

export const replacementImage = (src: string) => lookup(getContent().images, imageKey(src));
export const replacementText = (original: string) => lookup(getContent().text, original);
export const linkFor = (original: string) => lookup(getContent().links ?? {}, original);
export const styleFor = (original: string) => lookup(getContent().styles, original);

const baseListings: Partial<Record<SectionId, { idKey: string; items: ListingRecord[] }>> = {};
export const getBaseListings = (section: SectionId) => baseListings[section];

// Adds the admin's new listings, edits and removals to the ones built into the site.
export const withAdminListings = <T extends object>(section: SectionId, idKey: keyof T & string, items: T[]): T[] => {
  baseListings[section] = { idKey, items: items as ListingRecord[] };
  const { added = {}, changed = {}, hidden = {} } = getContent().listings[section] ?? {};
  const all = [
    ...Object.values(added).reverse() as T[],
    ...items.map((item) => {
      const change = changed[String(item[idKey])];
      return change ? { ...item, ...change } as T : item;
    }),
  ];
  return all.filter((item) => !hidden[String(item[idKey])]);
};

// Pictures the owner uploaded, as opposed to the example photos that came with the site.
export const isUploaded = (src?: string) => Boolean(src?.startsWith('/content/'));
