// Shows prices in the visitor's chosen currency. The listed price is what counts; converted ones are a guide.
export const currencies = [['KES', 'KSh'], ['EUR', 'EUR'], ['USD', 'USD'], ['GBP', 'GBP'], ['CHF', 'CHF']] as const;
export type Currency = 'KES' | 'EUR' | 'USD' | 'GBP' | 'CHF';

const CHOICE = 'adventra-currency';
const STORED_RATES = 'adventra-rates';
const symbols: Record<Currency, string> = { KES: 'KSh ', EUR: '€', USD: 'US$', GBP: '£', CHF: 'CHF ' };
// Units for one euro on 1 January 2027. The shilling rate stays fixed, so prices in KSh don't move from day to day.
// The others are updated daily and these are only the fallback.
let rates: Record<Currency, number> = { EUR: 1, KES: 137.71, USD: 1.0572, GBP: 0.8331, CHF: 0.922 };

const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const stored = read(CHOICE);
export const currency: Currency = currencies.some(([code]) => code === stored) ? stored as Currency : 'KES';
export const setCurrency = (code: string) => { localStorage.setItem(CHOICE, code); window.location.reload(); };

// Called before the site starts, because listing cards work out their prices as they load.
export const loadRates = async () => {
  if (currency === 'KES' || currency === 'EUR') return;
  try {
    const saved = JSON.parse(read(STORED_RATES) ?? 'null');
    if (saved && Date.now() - saved.at < 12 * 3_600_000) { rates = { ...rates, ...saved.rates }; return; }
    const response = await fetch('https://open.er-api.com/v6/latest/EUR', { signal: AbortSignal.timeout?.(3000) });
    const data = await response.json();
    const fresh = Object.fromEntries((Object.keys(rates) as Currency[]).filter((code) => code !== 'KES' && Number(data.rates?.[code]) > 0).map((code) => [code, Number(data.rates[code])]));
    rates = { ...rates, ...fresh };
    localStorage.setItem(STORED_RATES, JSON.stringify({ at: Date.now(), rates: fresh }));
  } catch {
    // The built-in rates still give a fair guide.
  }
};

const format = (amount: number, code: Currency) => `${symbols[code]}${Math.round(amount).toLocaleString('en-GB')}`;

export const money = (amount: number, from: Currency) => {
  if (currency === from) return format(amount, from);
  const converted = (amount / rates[from]) * rates[currency];
  return `≈ ${format(currency === 'KES' ? Math.round(converted / 10) * 10 : converted, currency)}`;
};

const codes: Record<string, Currency> = { KES: 'KES', KSh: 'KES', EUR: 'EUR', '€': 'EUR', USD: 'USD', 'US$': 'USD', $: 'USD', GBP: 'GBP', '£': 'GBP', CHF: 'CHF' };

// Converts amounts written inside a sentence, such as "From KES 800".
export const convertPrices = (text: string) => text.replace(
  /(KES|KSh|EUR|USD|US\$|GBP|CHF|€|£|\$)\s?(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?/g,
  (match, code: string, whole: string, cents = '') => (codes[code] === currency ? match : money(Number(whole.replace(/,/g, '') + cents), codes[code])),
);
