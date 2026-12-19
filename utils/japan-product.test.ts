import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { createJapanQuery, japanNumber, validMessage, type JapanStore, type Session } from './japan-query';
import { parseTaiwanProduct } from './taiwan-product-data';

import { parseJapanProduct } from './japan-product';

const row = {
  colorNm: '黒09', sizeNm: 'M', stockMark: '○', reserve: false,
  firstPriceInTax: '1200', realPriceWoSecretSale: '900', discRtFromFirstPrStringWoSecretSale: '25&#37;OFF',
};
function sample(goodsBeanList: unknown[] = [row], itemCd = '012345') {
  return { result: 'true', resultDtl: { item: [{ itemCd, itemNm: '服', goodsBeanList }] } };
}
const parse = (rows: unknown[]) => parseJapanProduct(sample(rows), '012345');

it('uses the returned number only after confirming a unique successful result', () => {
  const item = sample().resultDtl.item;
  for (const data of [null, { ...sample(), result: 'false' }, sample([], '12345'),
    { result: 'true', resultDtl: { item: [...item, ...item] } }, { result: 'true', resultDtl: { item: [] } }]) {
    expect(parseJapanProduct(data, '012345')).toBeNull();
  }
  expect(parse([row])).toMatchObject({ id: '012345', original: 1200, current: 900, discount: '25% OFF' });
});
it('does not infer prices or discounts', () => {
  expect(parse([{ ...row, realPriceWoSecretSale: '1200' }])?.discount).toBeNull();
  expect(parse([{ ...row, firstPriceInTax: '-5' }])).toMatchObject({ original: null, current: 900 });
  expect(parse([row, { ...row, realPriceWoSecretSale: '500' }])).toMatchObject({ current: null, discount: null });
  expect(parse([{ ...row, discRtFromFirstPrStringWoSecretSale: '' }])?.discount).toBeNull();
  expect(parseJapanProduct({ ...sample(), isSecretSale: true }, '012345')?.checkPrice).toBe(true);
});
it('preserves combinations and treats unverified reservations conservatively', () => {
  const rows = ['○', '△', '×', '?'].map((stockMark) => ({ ...row, stockMark }));
  expect(parse([...rows, { ...row, reserve: true }, { ...row, reserve: undefined }])?.variants.map(v => v.stock))
    .toEqual(['○ 有貨', '△ 庫存少', '× 售完', '供貨狀態未知', '供貨狀態未知', '供貨狀態未知']);
  expect(parse([])?.variants).toEqual([]);
  expect(parse([{ ...row, stockMark: '×' }])?.variants[0]?.color).toBe('黒09');
});

it('requires a successful read, unambiguous brand and unique description number', () => {
  function number(brands: string[], ...ids: string[]) {
    return japanNumber({ status: 'ready', product: parseTaiwanProduct({
      brands, name: 'HARE', variants: [], currentPrice: null, originalPrice: null,
      taiwanProductNumbers: [], description: ids.map(id => '商品貨號：' + id),
    }, '1') });
  }
  expect(japanNumber({ status: 'unsupported' })).toBeNull();
  expect(japanNumber({ status: 'unavailable' })).toBeNull();
  for (const brands of [[], ['GLOBAL WORK'], ['HARE', 'OTHER']]) expect(number(brands, '123456')).toBeNull();
  expect(number(['HARE'])).toBeNull();
  expect(number(['HARE'], '123456', '123457')).toBeNull();
  expect(number(['HARE'], '012345', '012345')).toBe('012345');
  expect(number(['HARE'], '0123456')).toBe('0123456');
  expect(validMessage('012345', 'tab', 'popup')).toBe(false);
  expect(validMessage('012345&x', 'popup', 'popup')).toBe(false);
});

const id = '012345';
const other = '7654321';
function setup() {
  let state: Session = { cache: {} };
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
  expect(first).toMatchObject({ status: 'ready' });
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

it('does not queue other products or retry a timeout', async () => {
  const { query, request } = setup();
  request.mockImplementationOnce((_, options) => new Promise((_, reject) =>
    options?.signal?.addEventListener('abort', () => reject(Error()))));
  const first = query(id);
  await vi.advanceTimersByTimeAsync(4000);
  expect(await query(other)).toEqual({ status: 'busy' });
  await vi.advanceTimersByTimeAsync(6000);
  expect(await first).toEqual({ status: 'failed' });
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
  expect(await restart()(other)).toMatchObject({ status: 'ready' });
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
  expect(await again(id)).toMatchObject({ status: 'ready' });
});

it.each([[403, ''], [200, '<html>captcha</html>']] as const)('blocks session for %s', async (status, body) => {
  const { request, query, restart, reboot } = setup();
  request.mockResolvedValueOnce(new Response(body, { status }));
  expect(await query(id)).toEqual({ status: 'blocked' });
  await vi.advanceTimersByTimeAsync(600000);
  expect(await restart()(other)).toEqual({ status: 'blocked' });
  expect(request).toHaveBeenCalledTimes(1);
  expect(await reboot()(other)).toMatchObject({ status: 'ready' });
});

it.each([500, 302, 200, 0])('fails once on invalid response or network error %i', async status => {
  const { request, query } = setup();
  if (status) request.mockResolvedValueOnce(new Response('invalid', { status }));
  else request.mockRejectedValueOnce(new TypeError('offline'));
  expect(await query(id)).toEqual({ status: 'failed' });
  await vi.advanceTimersByTimeAsync(60000);
  expect(request).toHaveBeenCalledTimes(1);
});
