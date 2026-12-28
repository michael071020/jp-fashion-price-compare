import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { createJapanQuery, lookupJapan, validMessage, type JapanStore, type Session } from './japan-query';
import { parseTaiwanProduct } from './taiwan-product-data';

import { parseJapanProduct } from './japan-product';

const row = {
  colorNm: '黒09', sizeNm: 'M', stockMark: '○', reserve: false,
  firstPriceInTax: '1200', realPriceWoSecretSale: '900', discRtFromFirstPrStringWoSecretSale: '25&#37;OFF',
};
function sample(goodsBeanList: unknown[] = [row], itemCd = '012345') {
  return { result: 'true', resultDtl: { item: [{ itemCd, itemNm: '服', brandNm: 'HARE', visible: 'true', goodsBeanList }] } };
}
function match(fields: Record<string, unknown>, id = '012345') {
  const item = { ...sample([row], id).resultDtl.item[0], ...fields };
  return parseJapanProduct({ result: true, resultDtl: { item: [item] } }, id);
}

function parse(rows: unknown[], extra = {}) {
  const result = parseJapanProduct({ ...sample(rows), ...extra }, '012345');
  if (result.status !== 'matched') throw Error('Expected a public HARE product');
  return result.product;
}

it('requires a valid success response and a known product visibility', () => {
  const failed = { status: 'failed', reason: 'format' };
  for (const data of [null, { ...sample(), result: 'false' }, { result: true, resultDtl: { item: [] } },
    { result: true, resultDtl: { item: [null] } }]) {
    expect(parseJapanProduct(data, '012345')).toEqual(failed);
  }
  for (const visible of [undefined, null, 'yes', 1, 'FALSE']) expect(match({ visible })).toEqual(failed);
  expect(match({ visible: true })).toMatchObject({ status: 'matched', product: { id: '012345' } });
  expect(parse([row])).toMatchObject({ id: '012345', original: 1200, current: 900, discount: '25% OFF' });
});
it('rejects ambiguous items or conflicting identities before exposing any fields', () => {
  const sampleItem = sample().resultDtl.item[0];
  expect(parseJapanProduct({ result: true, resultDtl: { item: [sampleItem, sampleItem] } }, '012345'))
    .toEqual({ status: 'unmatched', reason: 'multiple' });
  for (const visible of [true, 'false']) {
    for (const [fields, reason] of [
      [{ itemCd: '' }, 'ambiguous-number'], [{ itemCd: undefined }, 'ambiguous-number'],
      [{ itemCd: '12345' }, 'number-mismatch'], [{ brandNm: 'OTHER' }, 'brand-mismatch'],
      [{ brandNm: '' }, 'unknown-japan-brand'],
      [{ goodsBeanList: [{ ...row, brandNm: 'OTHER' }] }, 'brand-mismatch'],
      [{ brandNm: '', goodsBeanList: [{ brandNm: 'HARE' }, { brandNm: 'OTHER' }] }, 'brand-mismatch'],
    ] as const) {
      expect(match({ visible, ...fields })).toEqual({ status: 'unmatched', reason });
    }
  }
  expect(match({ brandNm: '', goodsBeanList: [{ brandNm: 'HARE' }] }))
    .toEqual({ status: 'unmatched', reason: 'unknown-japan-brand' });
});

it('exposes only consistent historical amounts for verified invisible items, even with visible variants', () => {
  const hidden = { status: 'unmatched', reason: 'invisible' };
  const goods = { ...row, brandNm: 'HARE', visible: 'true', stockMark: '×',
    firstPriceInTax: '5940', realPriceWoSecretSale: '4400' };
  expect(match({ visible: 'false', brandNm: '', goodsBeanList: [goods] }, '581375'))
    .toEqual({ ...hidden, history: { original: 5940, current: 4400 } });
  const historical = (...goodsBeanList: unknown[]) => match({ visible: false, goodsBeanList });
  expect(historical()).toEqual(hidden);
  expect(historical(row, null)).toEqual(hidden);
  expect(historical(row, goods)).toEqual(hidden);
  expect(historical(row, { ...row, realPriceWoSecretSale: 400 }))
    .toEqual({ ...hidden, history: { original: 1200, current: null } });
  expect(historical({ ...row, firstPriceInTax: '0' }))
    .toEqual({ ...hidden, history: { original: null, current: 900 } });
  expect(historical({ ...row, firstPriceInTax: '900' }))
    .toEqual({ ...hidden, history: { original: 900, current: 900 } });
});

it('does not infer prices or discounts', () => {
  expect(parse([{ ...row, realPriceWoSecretSale: '1200' }])?.discount).toBeNull();
  expect(parse([{ ...row, firstPriceInTax: '-5' }])).toMatchObject({ original: null, current: 900 });
  expect(parse([row, { ...row, realPriceWoSecretSale: '500' }])).toMatchObject({ current: null, discount: null });
  expect(parse([{ ...row, discRtFromFirstPrStringWoSecretSale: '' }])?.discount).toBeNull();
  expect(parse([row], { isSecretSale: true }).checkPrice).toBe(true);
});
it('preserves combinations and treats unverified reservations conservatively', () => {
  const rows = ['○', '△', '×', '?'].map((stockMark) => ({ ...row, stockMark }));
  expect(parse([...rows, { ...row, reserve: true }, { ...row, reserve: undefined }])?.variants.map(v => v.stock))
    .toEqual(['○ 有貨', '△ 庫存少', '× 售完', '供貨狀態未知', '供貨狀態未知', '供貨狀態未知']);
  expect(parse([])?.variants).toEqual([]);
  expect(parse([{ ...row, stockMark: '×' }])?.variants[0]?.color).toBe('黒09');
});

it('only messages the background for a unique HARE number and explains skipped lookups', async () => {
  const send = vi.fn(async () => ({ status: 'busy' as const }));
  function lookup(brands: string[], ...ids: string[]) {
    return lookupJapan({ status: 'ready', product: parseTaiwanProduct({
      brands, name: 'HARE-999999', variants: [], currentPrice: null, originalPrice: null,
      taiwanProductNumbers: ['1'], description: ids.map(id => '商品貨號：' + id),
    }, '1') }, send);
  }
  expect(await lookupJapan({ status: 'unsupported' }, send)).toBeNull();
  expect(await lookupJapan({ status: 'unavailable' }, send)).toBeNull();
  expect(await lookup(['GLOBAL WORK'], '123456')).toBeNull();
  for (const brands of [[], ['HARE', 'OTHER']]) {
    expect(await lookup(brands, '123456')).toEqual({ status: 'unmatched', reason: 'unknown-taiwan-brand' });
  }
  expect(await lookup(['HARE'])).toEqual({ status: 'unmatched', reason: 'missing-number' });
  expect(await lookup(['HARE'], '123456', '123457')).toEqual({ status: 'unmatched', reason: 'ambiguous-number' });
  expect(send).not.toHaveBeenCalled();
  await lookup(['HARE'], '012345', '012345');
  await lookup(['HARE'], '0123456');
  expect(send.mock.calls).toEqual([['012345'], ['0123456']]);
});

it('rejects messages from other pages or containing non-digits', () => {
  expect(validMessage('012345', 'tab', 'popup')).toBe(false);
  expect(validMessage('012345&x', 'popup', 'popup')).toBe(false);
});

const id = '012345';
const other = '7654321';
function setup(initial: Session = { cache: {} }) {
  let state = initial;
  let deadline: number | undefined;
  const store: JapanStore = {
    read: async () => structuredClone(state),
    save: async value => { state = structuredClone(value); },
    deadline: async () => deadline,
    setDeadline: async time => { deadline = time ?? undefined; },
  };
  const request = vi.fn<typeof fetch>(async url =>
    Response.json(sample([row], new URL(String(url)).searchParams.get('itemCd')!)));
  const restart = () => createJapanQuery(store, request);
  return { query: restart(), restart, request, reboot: () => { state = { cache: {} }; return restart(); } };
}

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

it('shares requests, preserves timestamps across workers and expires without polling', async () => {
  const { request, query, restart } = setup();
  expect(request).not.toHaveBeenCalled();
  const [first, second] = await Promise.all([query(id), query(id)]);
  expect(first).toMatchObject({ status: 'matched' });
  expect(first).toEqual(second);
  expect(request).toHaveBeenCalledWith('https://www.dot-st.com/async/cb/item/main/?itemCd=012345&shopDir=hare',
    expect.objectContaining({ method: 'GET', credentials: 'omit', redirect: 'error' }));
  await vi.advanceTimersByTimeAsync(299000);
  expect(await restart()(id)).toEqual(first);
  await vi.advanceTimersByTimeAsync(1000);
  expect(request).toHaveBeenCalledTimes(1);
  await query(id);
  expect(request).toHaveBeenCalledTimes(2);
});

it('discards Phase 3 results and caches only a verified invisible result for five minutes', async () => {
  const legacy = { status: 'ready', time: Date.now(), product: { id } };
  const { query, request, restart } = setup({ cache: { ['hare:' + id]: legacy } } as unknown as Session);
  const data = sample();
  data.resultDtl.item[0]!.visible = 'false';
  request.mockResolvedValueOnce(Response.json(data));
  const first = await query(id);
  expect(first).toEqual({ status: 'unmatched', reason: 'invisible', time: Date.now(),
    history: { original: 1200, current: 900 } });
  await vi.advanceTimersByTimeAsync(299999);
  expect(await restart()(id)).toEqual(first);
  expect(request).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(1);
  expect(await query(id)).toMatchObject({ status: 'matched', product: { id } });
  expect(request).toHaveBeenCalledTimes(2);
});

it('keeps local storage failures separate from site and network failures', async () => {
  const query = createJapanQuery({
    read: async () => ({ cache: {} }),
    save: async () => { throw Error('Storage unavailable'); },
    deadline: async () => undefined,
    setDeadline: async () => {},
  }, async () => Response.json(sample()));
  expect(await query(id)).toEqual({ status: 'failed', reason: 'internal' });
});

it('does not queue other products or retry a timeout', async () => {
  const { query, request } = setup();
  request.mockImplementationOnce((_, options) => new Promise((_, reject) =>
    options?.signal?.addEventListener('abort', () => reject(Error()))));
  const first = query(id);
  await vi.advanceTimersByTimeAsync(4000);
  expect(await query(other)).toEqual({ status: 'busy' });
  await vi.advanceTimersByTimeAsync(6000);
  expect(await first).toEqual({ status: 'failed', reason: 'timeout' });
  expect(request).toHaveBeenCalledTimes(1);
  expect(await query(other)).toMatchObject({ product: { id: other } });
});

it('maintains the 3 second interval across worker restarts', async () => {
  const { query, restart, request } = setup();
  await query(id);
  await vi.advanceTimersByTimeAsync(2999);
  expect(await restart()(other)).toEqual({ status: 'busy' });
  await vi.advanceTimersByTimeAsync(1);
  expect(request).toHaveBeenCalledTimes(1);
  expect(await restart()(other)).toMatchObject({ status: 'matched' });
});

it.each([0, 600])('persists HTTP 429 for at least %i seconds and suppresses cached results', async seconds => {
  const { query, restart, reboot, request } = setup();
  await query(id);
  await vi.advanceTimersByTimeAsync(3000);
  request.mockResolvedValueOnce(new Response('', { status: 429, headers: seconds ? { 'Retry-After': String(seconds) } : {} }));
  expect(await query(other)).toEqual({ status: 'limited' });
  expect(await restart()(id)).toEqual({ status: 'limited' });
  const again = reboot();
  await vi.advanceTimersByTimeAsync(Math.max(300, seconds) * 1000 - 1);
  expect(await again(id)).toEqual({ status: 'limited' });
  await vi.advanceTimersByTimeAsync(1);
  expect(request).toHaveBeenCalledTimes(2);
  expect(await again(id)).toMatchObject({ status: 'matched' });
});

it.each([[403, ''], [200, '<html>captcha</html>']] as const)('blocks session for %s', async (status, body) => {
  const { request, query, restart, reboot } = setup();
  request.mockResolvedValueOnce(new Response(body, { status }));
  expect(await query(id)).toEqual({ status: 'blocked' });
  await vi.advanceTimersByTimeAsync(600000);
  expect(await restart()(other)).toEqual({ status: 'blocked' });
  expect(request).toHaveBeenCalledTimes(1);
  expect(await reboot()(other)).toMatchObject({ status: 'matched' });
});

it.each([
  [500, 'server'], [404, 'server'], [302, 'server'], [200, 'format'], [0, 'network'],
] as const)('fails once on invalid response or network error %i', async (status, reason) => {
  const { request, query } = setup();
  if (status) request.mockResolvedValueOnce(new Response('invalid', { status }));
  else request.mockRejectedValueOnce(new TypeError('offline'));
  expect(await query(id)).toEqual({ status: 'failed', reason });
  await vi.advanceTimersByTimeAsync(60000);
  expect(request).toHaveBeenCalledTimes(1);
  expect(await query(id)).toMatchObject({ status: 'matched' });
  expect(request).toHaveBeenCalledTimes(2);
});

it.each(['', '   ', '{}', '{"result":true,"resultDtl":{"item":[]}}'])('does not infer removal from %j', async body => {
  const { query, request } = setup();
  request.mockResolvedValueOnce(new Response(body));
  expect(await query(id)).toEqual({ status: 'failed', reason: 'format' });
  expect(request).toHaveBeenCalledTimes(1);
});
