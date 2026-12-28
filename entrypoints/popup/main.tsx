import { browser } from 'wxt/browser';
import { lookupJapan } from '../../utils/japan-query';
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
const japan = product.then(result => lookupJapan(result, id => browser.runtime.sendMessage(id)));

createRoot(root).render(
  <StrictMode>
    <App japan={japan} product={product} />
  </StrictMode>,
);
