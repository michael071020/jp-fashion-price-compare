import { describe, expect, it } from 'vitest';
import { parseTaiwanProduct, taiwanProductNumberFromUrl, type TaiwanProductPageFields } from './taiwan-product-data';

const productPage = {
  name: 'HARE 商品-828733',
  currentPrice: 'NT$3,990',
  originalPrice: null,
  taiwanProductNumbers: ['12299916'],
  description: ['商品貨號：828733'],
  variants: [
    { label: '09黑F', soldOut: true },
    { label: '13灰F', soldOut: false },
  ],
} satisfies TaiwanProductPageFields;

describe('taiwanProductNumberFromUrl', () => {
  it('accepts a Taiwan product URL with query parameters and a fragment', () => {
    const url = new URL('https://www.dot-st.tw/SalePage/Index/12299916/?source=example#details');
    expect(taiwanProductNumberFromUrl(url)).toBe('12299916');
  });

  it.each([
    'https://www.dot-st.tw/v2/official/SalePageCategory/391398',
    'https://www.dot-st.tw/SalePage/Index/abc',
    'https://www.dot-st.tw.example.com/SalePage/Index/12299916',
    'http://www.dot-st.tw/SalePage/Index/12299916',
  ])('rejects %s', (url) => {
    expect(taiwanProductNumberFromUrl(new URL(url))).toBeNull();
  });
});

describe('parseTaiwanProduct', () => {
  it('returns the regular price and keeps the two product numbers separate', () => {
    const result = parseTaiwanProduct(productPage, '12299916');

    expect(result.name).toBe(productPage.name);
    expect(result.price).toEqual({ current: 3990, original: null });
    expect(result.taiwanProductNumber).toBe('12299916');
    expect(result.japanProductNumber).toBe('828733');
  });

  it('uses the description for the Japanese number, even when the title differs', () => {
    const result = parseTaiwanProduct({ ...productPage, name: 'HARE 商品-123456' }, '12299916');
    expect(result.japanProductNumber).toBe('828733');
  });

  it('distinguishes other brands from missing or conflicting breadcrumbs', () => {
    const brand = (brands: string[]) => parseTaiwanProduct({ ...productPage, brands }, '12299916').brand;
    expect(brand(['HARE', 'HARE'])).toBe('HARE');
    expect(brand(['GLOBAL WORK'])).toBe('GLOBAL WORK');
    for (const brands of [[], [''], ['HARE', 'OTHER']]) expect(brand(brands)).toBeNull();
  });

  it('keeps missing or conflicting identifiers unknown', () => {
    const missing = parseTaiwanProduct({ ...productPage, description: [], taiwanProductNumbers: [] }, '12299916');
    const conflicting = parseTaiwanProduct({ ...productPage, description: ['商品貨號：828733', '商品貨號：123456'] }, '99999999');

    const repeated = parseTaiwanProduct({
      ...productPage, description: ['商品貨號：001234', '商品貨號: 001234'],
    }, '12299916');
    expect(repeated.japanProductNumber).toBe('001234');
    expect(missing.conflictingJapanNumbers).toBe(false);
    expect(conflicting.conflictingJapanNumbers).toBe(true);
    expect(missing.japanProductNumber).toBeNull();
    expect(missing.taiwanProductNumber).toBeNull();
    expect(conflicting.japanProductNumber).toBeNull();
    expect(conflicting.taiwanProductNumber).toBeNull();
  });

  it('shows both valid prices on sale and keeps the current price when the original is invalid', () => {
    const sale = parseTaiwanProduct({ ...productPage, currentPrice: 'NT$3,390', originalPrice: 'NT$3,990' }, '12299916');
    const single = parseTaiwanProduct({ ...productPage, currentPrice: 'NT$3,390', originalPrice: '首購 NT$3,990' }, '12299916');
    const unavailable = parseTaiwanProduct({ ...productPage, currentPrice: null, originalPrice: 'NT$3,990' }, '12299916');

    expect(sale.price).toEqual({ current: 3390, original: 3990 });
    expect(single.price).toEqual({ current: 3390, original: null });
    expect(unavailable.price).toBeNull();
  });

  it('preserves individual variant availability, including when every variant is sold out', () => {
    const variants = [
      { label: '18碳灰L', soldOut: false },
      { label: '18碳灰XL', soldOut: true },
      { label: '未知規格', soldOut: null },
    ];
    const mixed = parseTaiwanProduct({ ...productPage, variants }, '12299916');
    const soldOut = parseTaiwanProduct({ ...productPage, variants: [{ label: '09黑F', soldOut: true }] }, '12299916');

    expect(mixed.variants).toEqual([
      { label: '18碳灰L', availability: 'available' },
      { label: '18碳灰XL', availability: 'sold-out' },
      { label: '未知規格', availability: 'unknown' },
    ]);
    expect(soldOut.variants).toEqual([{ label: '09黑F', availability: 'sold-out' }]);
  });
});
