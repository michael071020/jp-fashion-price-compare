function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function label(value: unknown) {
  return typeof value === 'string' ? value.trim() || null : null;
}

function yen(value: unknown) {
  if (typeof value !== 'number' && !(typeof value === 'string' && /^\d+$/.test(value))) return null;
  const amount = Number(value);
  return Number.isSafeInteger(amount) && amount > 0 ? amount : null;
}

function percent(value: unknown) {
  const rate = label(value)?.match(/^([1-9]\d?|100)(?:%|&#37;|&#x25;)\s*OFF$/i)?.[1];
  return rate ? rate + '% OFF' : null;
}

function stock(row: Record<string, unknown>) {
  if (row.reserve === false) {
    if (row.stockMark === '○') return '○ 有貨';
    if (row.stockMark === '△') return '△ 庫存少';
    if (row.stockMark === '×') return '× 售完';
  }
  return '供貨狀態未知';
}

function common<T>(values: T[]) {
  return new Set(values).size === 1 ? values[0] ?? null : null;
}

export type JapanPrices = { original: number | null; current: number | null };

type JapanProduct = JapanPrices & {
  id: string;
  name: string | null;
  discount: string | null;
  checkPrice: boolean;
  variants: { color: string | null; size: string | null; stock: string }[];
};

export type JapanMatch =
  | { status: 'matched'; product: JapanProduct }
  | { status: 'unmatched'; reason: 'multiple' | 'ambiguous-number' | 'number-mismatch'
      | 'brand-mismatch' | 'unknown-japan-brand' | 'not-found' }
  | { status: 'unmatched'; reason: 'invisible'; history?: JapanPrices }
  | { status: 'failed'; reason: 'format' };

export function parseJapanProduct(data: unknown, id: string): JapanMatch {
  const invalid = { status: 'failed', reason: 'format' } as const;
  if (!/^\d+$/.test(id) || !record(data) || (data.result !== 'true' && data.result !== true)
    || !record(data.resultDtl)) return invalid;
  const items = data.resultDtl.item;
  // An empty array has no verified "not found" meaning yet.
  if (!Array.isArray(items) || !items.length || !items.every(record)) return invalid;
  if (items.length > 1) return { status: 'unmatched', reason: 'multiple' };
  const item = items[0]!;
  if (!label(item.itemCd)) return { status: 'unmatched', reason: 'ambiguous-number' };
  if (item.itemCd !== id) return { status: 'unmatched', reason: 'number-mismatch' };

  const rows: unknown[] = Array.isArray(item.goodsBeanList) ? item.goodsBeanList : [];
  const goods = rows.filter(record);
  const brand = label(item.brandNm);
  const brands = goods.map(g => label(g.brandNm));
  if ([brand, ...brands].some(name => name && name !== 'HARE')) {
    return { status: 'unmatched', reason: 'brand-mismatch' };
  }
  const invisible = item.visible === false || item.visible === 'false';
  if (!invisible && item.visible !== true && item.visible !== 'true') return invalid;
  if (!brand && !(invisible && brands.includes('HARE'))) {
    return { status: 'unmatched', reason: 'unknown-japan-brand' };
  }

  const original = common(goods.map(g => yen(g.firstPriceInTax)));
  const current = common(goods.map(g => yen(g.realPriceWoSecretSale)));
  if (invisible) {
    const hidden = { status: 'unmatched', reason: 'invisible' } as const;
    if (rows.length !== goods.length || (!original && !current)) return hidden;
    return { ...hidden, history: { original, current } };
  }

  const rates = goods.map(g => percent(g.discRtFromFirstPrStringWoSecretSale));
  const discount = original && current && current < original ? common(rates) : null;
  const checkPrice = !original || !current || (original !== current && !discount)
    || (original === current && rates.some(Boolean)) || rows.length !== goods.length
    || [data.isSecretSale, data.isDiscountSecretSale].some(flag => flag === true || flag === 'true');

  return {
    status: 'matched',
    product: {
      id, name: label(item.itemNm), original, current, discount, checkPrice,
      variants: goods.map(g => ({ color: label(g.colorNm), size: label(g.sizeNm), stock: stock(g) })),
    },
  };
}
