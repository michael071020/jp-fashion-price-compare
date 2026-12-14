import { Suspense, use } from 'react';
import type { TaiwanProductResult } from '../../utils/taiwan-product';
import type { TaiwanProduct } from '../../utils/taiwan-product-data';

const priceFormat = new Intl.NumberFormat('zh-TW', { maximumFractionDigits: 0 });
const availabilityLabel = {
  available: '可購買',
  'sold-out': '已售完',
  unknown: '供貨狀態未知',
};

function ProductDetails({ product }: { product: TaiwanProduct }) {
  return (
    <>
      <h2 className="product-name">{product.name}</h2>
      {product.price ? (
        <p className="price">
          {product.price.original !== null && (
            <span>原價 <s>NT${priceFormat.format(product.price.original)}</s></span>
          )}
          <strong>{product.price.original !== null ? '特價' : '售價'} NT${priceFormat.format(product.price.current)}</strong>
        </p>
      ) : <p>目前讀不到台灣售價。</p>}
      <h3>顏色與尺寸</h3>
      {product.variants.length > 0 ? (
        <ul className="variants">
          {product.variants.map(({ label, availability }) => (
            <li key={label}>
              <span>{label}</span>
              <span className="availability">{availabilityLabel[availability]}</span>
            </li>
          ))}
        </ul>
      ) : <p>目前讀不到規格與供貨狀態。</p>}
    </>
  );
}

function ProductInfo({ result }: { result: Promise<TaiwanProductResult> }) {
  const response = use(result);

  if (response.status === 'ready') {
    return <ProductDetails product={response.product} />;
  }

  return (
    <p role="status">
      {response.status === 'unsupported'
        ? '請在台灣 andST 商品頁開啟擴充功能。'
        : '目前讀不到商品資訊，請重新整理商品頁後再試。'}
    </p>
  );
}

export default function App({ product }: { product: Promise<TaiwanProductResult> }) {
  return (
    <main className="popup" aria-labelledby="popup-title">
      <h1 id="popup-title">日牌比價</h1>
      <Suspense fallback={<p role="status">正在讀取商品資訊…</p>}>
        <ProductInfo result={product} />
      </Suspense>
    </main>
  );
}
