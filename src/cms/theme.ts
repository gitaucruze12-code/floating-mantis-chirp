import { type Theme } from '@/cms/content';
import { fontFamily } from '@/cms/fonts';

export const colourSettings = [
  { key: 'page', label: 'Page background', help: 'Behind every page and the top menu', standard: '#FBF4E6' },
  { key: 'panel', label: 'Soft boxes', help: 'Quiet boxes that hold details', standard: '#F3E9D3' },
  { key: 'sand', label: 'Warm banners', help: 'Enquiry forms and light banners', standard: '#EBDDBD' },
  { key: 'navy', label: 'Main colour', help: 'Text, dark banners and main buttons', standard: '#073B4C' },
  { key: 'gold', label: 'Highlight', help: 'Gold buttons and small accents', standard: '#E2A83B' },
] as const;

export const isColour = (value: unknown): value is string => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);

const channels = (hex: string) => [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16)).join(' ');

export const applyTheme = (theme: Theme) => {
  const root = document.documentElement.style;
  const set = (name: string, value?: string) => (value ? root.setProperty(name, value) : root.removeProperty(name));
  for (const { key } of colourSettings) {
    const value = theme[key];
    set(`--c-${key}`, isColour(value) ? channels(value) : undefined);
  }
  set('--font-heading', fontFamily(theme.headingFont));
  set('--font-body', fontFamily(theme.bodyFont));
};

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};
