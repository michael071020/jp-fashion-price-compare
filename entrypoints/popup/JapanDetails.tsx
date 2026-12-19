import { use } from 'react';
import type { JapanResult } from '../../utils/japan-query';

const messages = {
  busy: '日本站查詢中或間隔未滿，請稍後再開。',
  limited: '日本站限制查詢頻率，已暫停查詢，請稍後再開。',
  blocked: '日本站拒絕存取或要求驗證，本次瀏覽器工作階段已停止查詢。',
  failed: '目前無法確認日本商品資訊。',
};
const yen = (price: number) => '¥' + price.toLocaleString('ja-JP');

export default function JapanDetails({ query }: { query: Promise<JapanResult | null> }) {
  const result = use(query);
  if (!result) return null;
  if (result.status !== 'ready') return <p role="status">{messages[result.status]}</p>;
  const { id, name, original, current, discount, checkPrice, variants } = result.product;
  return (
    <section className="japan">
      <h2 className="product-name">日本商品資訊</h2>
      <p>依貨號查詢，尚未確認同款</p>
      <p>查詢於 {new Date(result.time).toLocaleTimeString('zh-TW')}（快取 5 分鐘）</p>
      <h3 lang="ja">{name ?? '品名未知'}</h3>
      <a href={'https://www.dot-st.com/hare/disp/item/' + id + '/'} target="_blank" rel="noreferrer">
        至日本官網核對貨號 {id} ↗
      </a>
      <p className="price">
        {original && <span>含稅原價 {yen(original)}</span>}
        {current && current !== original && <strong>含稅{original && original > current ? '特價' : '售價'} {yen(current)}</strong>}
        {discount && <span>{discount}</span>}
      </p>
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
