import { browser } from 'wxt/browser';
import { parseTaiwanProduct, taiwanProductNumberFromUrl, type TaiwanProduct } from './taiwan-product-data';

export type TaiwanProductResult =
  | { status: 'ready'; product: TaiwanProduct }
  | { status: 'unsupported' }
  | { status: 'unavailable' };

export async function readTaiwanProduct(): Promise<TaiwanProductResult> {
  try {
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    if (tab?.id === undefined || !tab.url) {
      return { status: 'unsupported' };
    }

    const url = new URL(tab.url);
    const urlProductNumber = taiwanProductNumberFromUrl(url);
    if (!urlProductNumber) {
      return { status: 'unsupported' };
    }

    const [result] = await browser.scripting.executeScript({
      target: { tabId: tab.id },
      args: [url.href],
      func: (expectedUrl: string) => {
        if (location.href !== expectedUrl) {
          return null;
        }
        const name = document.querySelector('h1[data-qe-id="body-basic-info-title-text"]')?.textContent?.trim();
        if (!name) {
          return null;
        }

        const text = (element: Element | null) => element?.textContent?.trim() || null;
        const price = document.querySelector('[data-qe-id="body-basic-info-price-container"]');
        const taiwanProductNumbers = Array.from(document.querySelectorAll('.salepage-feature-li')).flatMap((row) => {
          const label = text(row.querySelector('.salepage-feature-title'))?.replace(/[:：]$/u, '');
          const value = text(row.querySelector('.salepage-feature-detail'));
          return label === '商品編號' && value ? [value] : [];
        });
        const description = Array.from(document.querySelectorAll('.salepage-short-description li'), (row) => text(row) ?? '');
        const variants = Array.from(
          document.querySelectorAll('#ns-add-to-cart [data-qe-id="body-sku-level-1-list"] .sku-ul > li'),
        ).flatMap((option) => {
          const link = option.querySelector('a');
          const label = text(link ?? option);
          if (!label) {
            return [];
          }
          const soldOut = option.classList.contains('sold-out') || link?.classList.contains('sold-out');
          return [{ label, soldOut: soldOut ?? null }];
        });

        return {
          name,
          brands: Array.from(document.querySelectorAll(
            '.breadcrumb-li:has(> meta[itemprop="position"][content="2"]) > a.breadcrumb-link > span[itemprop="name"]',
          ), (node) => text(node) ?? ''),
          currentPrice: text(price?.querySelector('.salepage-price') ?? null),
          originalPrice: text(price?.querySelector('.salepage-suggestprice') ?? null),
          taiwanProductNumbers,
          description,
          variants,
        };
      },
    });

    return result?.result
      ? { status: 'ready', product: parseTaiwanProduct(result.result, urlProductNumber) }
      : { status: 'unavailable' };
  } catch {
    return { status: 'unavailable' };
  }
}
