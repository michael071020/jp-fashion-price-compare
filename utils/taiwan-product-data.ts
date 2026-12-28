export interface TaiwanProductPageFields {
  name: string;
  brands?: string[];
  currentPrice: string | null;
  originalPrice: string | null;
  taiwanProductNumbers: string[];
  description: string[];
  variants: { label: string; soldOut: boolean | null }[];
}

export type TaiwanProductAvailability = 'available' | 'sold-out' | 'unknown';

export interface TaiwanProduct {
  name: string;
  brand: string | null;
  price: { current: number; original: number | null } | null;
  taiwanProductNumber: string | null;
  japanProductNumber: string | null;
  conflictingJapanNumbers: boolean;
  variants: { label: string; availability: TaiwanProductAvailability }[];
}

export function taiwanProductNumberFromUrl(url: URL): string | null {
  if (url.origin !== 'https://www.dot-st.tw') {
    return null;
  }
  return /^\/SalePage\/Index\/(\d+)\/?$/.exec(url.pathname)?.[1] ?? null;
}

function parsePrice(text: string | null): number | null {
  const amount = /^(?:NT\$\s*)?(\d{1,3}(?:,\d{3})+|\d+)$/u.exec(text?.trim() ?? '')?.[1];
  if (!amount) {
    return null;
  }
  const price = Number(amount.replaceAll(',', ''));
  return Number.isSafeInteger(price) ? price : null;
}

function uniqueValue(values: string[]): string | null {
  const unique = new Set(values);
  return unique.size === 1 ? values[0] ?? null : null;
}

function availability(soldOut: boolean | null): TaiwanProductAvailability {
  if (soldOut === null) {
    return 'unknown';
  }
  return soldOut ? 'sold-out' : 'available';
}

export function parseTaiwanProduct(fields: TaiwanProductPageFields, urlProductNumber: string): TaiwanProduct {
  const currentPrice = parsePrice(fields.currentPrice);
  const suggestedPrice = parsePrice(fields.originalPrice);
  const original = currentPrice !== null && suggestedPrice !== null && suggestedPrice > currentPrice
    ? suggestedPrice
    : null;
  const taiwanProductNumber = uniqueValue(fields.taiwanProductNumbers.map((number) => number.trim()));
  const japanProductNumbers = fields.description.flatMap((line) =>
    Array.from(line.matchAll(/(?:^|\s)商品貨號\s*[:：]\s*(\d+)(?=\s|$)/gu), (match) => match[1] ?? ''),
  ).filter(Boolean);
  const japanProductNumber = uniqueValue(japanProductNumbers);

  return {
    name: fields.name,
    brand: uniqueValue(fields.brands ?? []) || null,
    price: currentPrice === null ? null : { current: currentPrice, original },
    taiwanProductNumber: taiwanProductNumber === urlProductNumber ? taiwanProductNumber : null,
    japanProductNumber,
    conflictingJapanNumbers: japanProductNumbers.length > 0 && japanProductNumber === null,
    variants: fields.variants.map((variant) => ({
      label: variant.label,
      availability: availability(variant.soldOut),
    })),
  };
}
