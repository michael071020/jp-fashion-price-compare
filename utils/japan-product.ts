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

export function parseJapanProduct(data: unknown, id: string) {
  if (!/^\d+$/.test(id) || !record(data) || (data.result !== 'true' && data.result !== true)
    || !record(data.resultDtl)) return null;
  const items = data.resultDtl.item;
  if (!Array.isArray(items) || items.length !== 1 || !record(items[0]) || items[0].itemCd !== id) return null;
  const item = items[0];
  const rows: unknown[] = Array.isArray(item.goodsBeanList) ? item.goodsBeanList : [];
  const goods = rows.filter(record);
  const original = common(goods.map(g => yen(g.firstPriceInTax)));
  const current = common(goods.map(g => yen(g.realPriceWoSecretSale)));
  const rates = goods.map(g => percent(g.discRtFromFirstPrStringWoSecretSale));
  const discount = original && current && current < original ? common(rates) : null;
  const checkPrice = !original || !current || (original !== current && !discount)
    || (original === current && rates.some(Boolean)) || rows.length !== goods.length
    || [data.isSecretSale, data.isDiscountSecretSale].some(flag => flag === true || flag === 'true');

  return {
    id, name: label(item.itemNm), original, current, discount, checkPrice,
    variants: goods.map(g => ({ color: label(g.colorNm), size: label(g.sizeNm), stock: stock(g) })),
  };
}

export type JapanProduct = NonNullable<ReturnType<typeof parseJapanProduct>>;
