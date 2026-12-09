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

createRoot(root).render(
  <StrictMode>
    <App product={product} />
  </StrictMode>,
);
