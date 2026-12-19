import { browser } from 'wxt/browser';
import { japanNumber, type JapanResult } from '../../utils/japan-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { readTaiwanProduct } from '../../utils/taiwan-product';
import App from './App';
import './style.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Popup root element is missing.');
}

const product = readTaiwanProduct();
const japan = product.then(async (result): Promise<JapanResult | null> => {
  const id = japanNumber(result);
  if (!id) return null;
  try {
    const reply = await browser.runtime.sendMessage(id);
    return reply ?? { status: 'failed' };
  } catch {
    return { status: 'failed' };
  }
});

createRoot(root).render(
  <StrictMode>
    <App japan={japan} product={product} />
  </StrictMode>,
);
