export interface FontChoice {
  name: string;
  kind: 'Elegant' | 'Clean' | 'Bold' | 'Handwritten';
  weights: string;
  fallback: string;
}

export const fonts: FontChoice[] = [
  { name: 'Marcellus', kind: 'Elegant', weights: '', fallback: 'Georgia, serif' },
  { name: 'Cormorant Garamond', kind: 'Elegant', weights: ':wght@400;600;700', fallback: 'Georgia, serif' },
  { name: 'Playfair Display', kind: 'Elegant', weights: ':wght@400;600;700', fallback: 'Georgia, serif' },
  { name: 'Lora', kind: 'Elegant', weights: ':wght@400;600;700', fallback: 'Georgia, serif' },
  { name: 'DM Serif Display', kind: 'Elegant', weights: '', fallback: 'Georgia, serif' },
  { name: 'Source Sans 3', kind: 'Clean', weights: ':wght@400;600;700', fallback: 'sans-serif' },
  { name: 'Poppins', kind: 'Clean', weights: ':wght@400;600;700', fallback: 'sans-serif' },
  { name: 'Montserrat', kind: 'Clean', weights: ':wght@400;600;700', fallback: 'sans-serif' },
  { name: 'Nunito', kind: 'Clean', weights: ':wght@400;600;700', fallback: 'sans-serif' },
  { name: 'Raleway', kind: 'Clean', weights: ':wght@400;600;700', fallback: 'sans-serif' },
  { name: 'Bebas Neue', kind: 'Bold', weights: '', fallback: 'sans-serif' },
  { name: 'Alfa Slab One', kind: 'Bold', weights: '', fallback: 'Georgia, serif' },
  { name: 'Oswald', kind: 'Bold', weights: ':wght@400;600;700', fallback: 'sans-serif' },
  { name: 'Pacifico', kind: 'Handwritten', weights: '', fallback: 'cursive' },
  { name: 'Caveat', kind: 'Handwritten', weights: ':wght@400;700', fallback: 'cursive' },
  { name: 'Dancing Script', kind: 'Handwritten', weights: ':wght@400;700', fallback: 'cursive' },
];

const loaded = new Set<string>();

// Returns the CSS value for a font and downloads it the first time it is used.
export const fontFamily = (name?: string) => {
  const font = fonts.find((item) => item.name === name);
  if (!font) return undefined;
  if (!loaded.has(font.name)) {
    loaded.add(font.name);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${font.name.replace(/ /g, '+')}${font.weights}&display=swap`;
    document.head.append(link);
  }
  return `"${font.name}", ${font.fallback}`;
};
