import { use } from 'react';
import type { JapanPrices } from '../../utils/japan-product';
import type { JapanResult } from '../../utils/japan-query';

const unmatched = {
  'unknown-taiwan-brand': '無法確認商品品牌',
  'missing-number': '找不到日本商品貨號',
  'ambiguous-number': '無法確認日本商品貨號',
  'multiple': '無法確認對應商品',
  'number-mismatch': '日本商品貨號不符',
  'brand-mismatch': '日本商品品牌不符',
  'unknown-japan-brand': '無法確認日本商品品牌',
  'not-found': '日本官網已無此商品。',
  'invisible': '日本官網目前未提供此商品，可能已停止販售。',
};

const messages = {
  busy: '日本站查詢中或間隔未滿，請稍後再開。',
  limited: '日本站限制查詢頻率，已暫停查詢，請稍後再開。',
  blocked: '日本站拒絕存取或要求驗證，本次瀏覽器工作階段已停止查詢。',
};

const failures = {
  network: '無法連線至日本站，請稍後再試。',
  timeout: '日本站回應逾時，請稍後再試。',
  server: '日本站暫時無法提供資料，請稍後再試。',
  format: '無法辨識日本站的回應。',
  internal: '目前無法取得日本商品資訊，請稍後再試。',
};
const yen = (price: number) => '¥' + price.toLocaleString('ja-JP');

function Prices({ original, current, discount }: JapanPrices & { discount?: string | null }) {
  return (
    <p className="price">
      {original && <span>含稅原價 {yen(original)}</span>}
      {current && current !== original && <strong>含稅{original && original > current ? '特價' : '售價'} {yen(current)}</strong>}
      {discount && <span>{discount}</span>}
    </p>
  );
}

export default function JapanDetails({ query }: { query: Promise<JapanResult | null> }) {
  const result = use(query);
  if (!result) return null;
  if (result.status === 'unmatched') {
    return (
      <section className="japan" role="status">
        <h2 className="product-name">未配對</h2>
        <p>{unmatched[result.reason]}</p>
        {result.reason === 'invisible' && result.history && (
          <>
            <h3>歷史價格（僅供參考）</h3>
            <Prices {...result.history} />
          </>
        )}
      </section>
    );
  }
  if (result.status === 'failed') {
    return (
      <section className="japan" role="status">
        <h2 className="product-name">查詢失敗</h2>
        <p>{failures[result.reason]}</p>
      </section>
    );
  }
  if (result.status !== 'matched') return <p role="status">{messages[result.status]}</p>;
  const { id, name, original, current, discount, checkPrice, variants } = result.product;
  return (
    <section className="japan">
      <h2 className="product-name">日本商品資訊</h2>
      <p>查詢於 {new Date(result.time).toLocaleTimeString('zh-TW')}（快取 5 分鐘）</p>
      <h3 lang="ja">{name ?? '品名未知'}</h3>
      <p>貨號 {id}</p>
      <a href={'https://www.dot-st.com/hare/disp/item/' + id + '/'} target="_blank" rel="noreferrer">
        前往日本官網 ↗
      </a>
      <Prices original={original} current={current} discount={discount} />
      {checkPrice && <p>價格或優惠條件不完整，請至官網核對。</p>}
      <h3>顏色、尺寸與線上庫存</h3>
      {variants.length ? <ul className="variants">
        {variants.map(({ color, size, stock }, index) => (
          <li key={index}><span>{color ?? '顏色未知'} / {size ?? '尺寸未知'}</span>
            <span className="availability">{stock}</span></li>
        ))}
      </ul> : <p>目前讀不到日本規格與庫存。</p>}
    </section>
  );
}
