/* =========================================================
   Google Analytics 4 — sirf browser me chalta hai (main.jsx se)
   ========================================================= */
import ReactGA from 'react-ga4';
import { CONFIG } from '../config';

const onLinkClick = e => {
  const link = e.target.closest?.('a[href]');
  // sirf Pandit ji ke number wale links; blog ke share links (wa.me/?text=) nahi
  if (!link?.href.startsWith(`https://wa.me/${CONFIG.whatsapp}`)) return;
  // GA4 event name me space allowed nahi hai
  ReactGA.event('whatsapp_click', {
    event_category: 'Engagement',
    event_label: 'Website WhatsApp Button',
    page_path: window.location.pathname
  });
};

export const initAnalytics = () => {
  ReactGA.initialize(CONFIG.gaId);
  document.addEventListener('click', onLinkClick, true);
};
