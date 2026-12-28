import { renderToReadableStream } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import App from '../entrypoints/popup/App';
import { createJapanQuery, lookupJapan, type JapanResult } from './japan-query';
import { parseTaiwanProduct } from './taiwan-product-data';

async function popup(
  reply: JapanResult | null | ReturnType<typeof createJapanQuery>,
  description = ['商品貨號：012345'], brand = 'HARE',
) {
  const product = parseTaiwanProduct({
    name: '台灣商品', currentPrice: '990', originalPrice: null, variants: [],
    taiwanProductNumbers: [], brands: [brand], description,
  }, '1');
  const result = { status: 'ready', product } as const;
  const japan = typeof reply === 'function' ? lookupJapan(result, reply) : Promise.resolve(reply);
  const stream = await renderToReadableStream(
    <App product={Promise.resolve(result)} japan={japan} />,
  );
  await stream.allReady;
  const html = (await new Response(stream).text()).replaceAll('<!-- -->', '');
  expect(html).toContain('台灣商品');
  expect(html).toContain('NT$990');
  return html;
}

it('links only the matched number and keeps the link even when sold out or incomplete', async () => {
  const product = {
    id: '012345', name: '日本商品', current: 900, original: 1200, discount: '25% OFF', checkPrice: false,
    variants: [{ color: '黒', size: 'M', stock: '× 售完' }],
  };
  const result = { status: 'matched', product, time: 1234 } as const;
  const html = await popup(result);
  for (const text of ['日本商品', '012345', '快取 5 分鐘', '含稅原價 ¥1,200', '含稅特價 ¥900', '25% OFF',
    '× 售完', '前往日本官網', 'href="https://www.dot-st.com/hare/disp/item/012345/"']) {
    expect(html).toContain(text);
  }
  expect(html).not.toMatch(/尚未確認同款|配對成功/);
  const incomplete = await popup({ ...result, product: {
    ...product, current: null, original: null, discount: null, checkPrice: true, variants: [],
  } });
  expect(incomplete).toContain('前往日本官網');
  expect(incomplete).toContain('目前讀不到日本規格與庫存');
  expect(incomplete).toContain('價格或優惠條件不完整');
});

it('keeps non-HARE products Taiwan-only and explains every unmatched result without a link', async () => {
  expect(await popup(null, [], 'GLOBAL WORK')).not.toMatch(/日本|未配對/);
  for (const [reason, message] of [
    ['unknown-taiwan-brand', '無法確認商品品牌'], ['missing-number', '找不到日本商品貨號'],
    ['ambiguous-number', '無法確認日本商品貨號'], ['multiple', '無法確認對應商品'],
    ['number-mismatch', '日本商品貨號不符'], ['brand-mismatch', '日本商品品牌不符'],
    ['unknown-japan-brand', '無法確認日本商品品牌'], ['not-found', '日本官網已無此商品。'],
  ] as const) {
    const html = await popup({ status: 'unmatched', reason }, [], reason === 'unknown-taiwan-brand' ? '' : 'HARE');
    expect(html).toContain('未配對');
    expect(html).toContain(message);
    expect(html).not.toMatch(/href=|¥|歷史價格/);
  }
});

it('shows only verified historical amounts once, with no link, inventory or discount', async () => {
  const hidden = { status: 'unmatched', reason: 'invisible', time: 1234 } as const;
  const empty = await popup(hidden);
  expect(empty).toContain('日本官網目前未提供此商品，可能已停止販售。');
  expect(empty).not.toMatch(/歷史價格|¥|href=/);
  for (const [original, current, prices] of [
    [5940, 4400, ['含稅原價 ¥5,940', '含稅特價 ¥4,400']],
    [null, 4400, ['含稅售價 ¥4,400']], [5940, null, ['含稅原價 ¥5,940']],
    [5940, 5940, ['含稅原價 ¥5,940']],
  ] as const) {
    const html = await popup({ ...hidden, history: { original, current } });
    expect(html).toContain('歷史價格（僅供參考）');
    expect(html.match(/¥/g)).toHaveLength(prices.length);
    for (const price of prices) expect(html).toContain(price);
    expect(html).not.toMatch(/href=|貨號|012345|OFF|線上庫存|品名|查詢於/);
  }
});

it('distinguishes failures and restrictions without claiming the product was removed', async () => {
  for (const reason of ['network', 'server', 'timeout', 'format', 'internal'] as const) {
    const html = await popup({ status: 'failed', reason });
    expect(html).toContain('查詢失敗');
    expect(html).not.toMatch(/href=|¥|HTTP|未配對|停售|停止販售|已無此商品/);
  }
  for (const [status, message] of [['busy', '稍後再開'], ['blocked', '拒絕存取'], ['limited', '限制查詢頻率']] as const) {
    const html = await popup({ status });
    expect(html).toContain(message);
    expect(html).not.toMatch(/href=|¥|未配對|已無此商品/);
  }
});

it('switches from a sold-out match to history to a failed lookup without leaking product data', async () => {
  const soldOut = { itemCd: '109760', brandNm: 'HARE', itemNm: 'タンクトップ', visible: true,
    goodsBeanList: ['ホワイト05', 'ブラック09', 'グレー18'].map(colorNm => ({
      colorNm, sizeNm: 'FREE', reserve: false, stockMark: '×', firstPriceInTax: 3300,
      realPriceWoSecretSale: 1980, discRtFromFirstPrStringWoSecretSale: '40%OFF',
    })) };
  const hidden = { itemCd: '581375', brandNm: '', itemNm: 'この商品は取り扱いできません。', visible: 'false',
    goodsBeanList: [{ brandNm: 'HARE', visible: 'true', stockMark: '×', firstPriceInTax: 5940,
      realPriceWoSecretSale: 4400 }] };
  const request = vi.fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json({ result: 'true', resultDtl: { item: [soldOut] } }))
    .mockResolvedValueOnce(Response.json({ result: 'true', resultDtl: { item: [hidden] } }))
    .mockResolvedValueOnce(new Response(''));
  const query = createJapanQuery({
    read: async () => ({ cache: {} }), save: async () => {},
    deadline: async () => undefined, setDeadline: async () => {},
  }, request);
  vi.useFakeTimers({ toFake: ['Date'] });
  try {
    const first = await popup(query, ['商品貨號：109760']);
    expect(first).toContain('href="https://www.dot-st.com/hare/disp/item/109760/"');
    expect(first.match(/× 售完/g)).toHaveLength(3);
    expect(first).toContain('40% OFF');
    vi.setSystemTime(Date.now() + 3000);
    const second = await popup(query, ['商品貨號：581375']);
    expect(second).toContain('歷史價格（僅供參考）');
    expect(second).toContain('含稅原價 ¥5,940');
    expect(second).toContain('含稅特價 ¥4,400');
    expect(second).not.toMatch(/109760|581375|href=|OFF|售完|タンクトップ|取り扱い/);
    vi.setSystemTime(Date.now() + 3000);
    const third = await popup(query, ['商品貨號：012345']);
    expect(third).toContain('查詢失敗');
    expect(third).not.toMatch(/¥|未配對|歷史價格|href=/);
    expect(await popup(query, ['商品貨號：581375'])).toEqual(second);
    expect(request).toHaveBeenCalledTimes(3);
  } finally {
    vi.useRealTimers();
  }
});
