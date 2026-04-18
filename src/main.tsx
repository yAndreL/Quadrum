import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

/** GitHub Pages (subpasta): `vite build --base /Quadrum/` — assets em `public/` precisam do prefixo. */
const hot_urlBase = import.meta.env.BASE_URL;
document.documentElement.style.setProperty(
  '--oh-asset-hero-paisagem',
  `url("${hot_urlBase}hero-quadrum-mobile.png")`,
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
