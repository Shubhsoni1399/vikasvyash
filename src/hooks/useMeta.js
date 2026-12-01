import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CONFIG } from '../config';
import { withBrand } from '../data/seo';

const setTag = (selector, attr, key, value) => {
  let el = document.head.querySelector(selector);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', value);
};

const abs = path => (path?.startsWith('http') ? path : `${CONFIG.siteUrl}${path || '/'}`);

/* Har page ka SEO: title, description, canonical, Open Graph, Twitter, robots, JSON-LD
   opts: { image, type ('website' | 'article'), noindex, schema (object | array) } */
export default function useMeta(rawTitle, rawDescription, opts = {}) {
  const { pathname } = useLocation();
  const title = withBrand(rawTitle);
  const description = withBrand(rawDescription);
  const { image, type = 'website', noindex = false, schema } = opts;
  const schemaStr = schema ? JSON.stringify(schema) : '';

  useEffect(() => {
    const url = abs(pathname === '/' ? '/' : pathname.replace(/\/$/, ''));
    const img = abs(image || CONFIG.ogImage);

    document.title = title;
    if (description) {
      setTag('meta[name="description"]', 'name', 'description', description);
      setTag('meta[property="og:description"]', 'property', 'og:description', description);
      setTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    }
    setTag('meta[property="og:title"]', 'property', 'og:title', title);
    setTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setTag('meta[property="og:url"]', 'property', 'og:url', url);
    setTag('meta[property="og:type"]', 'property', 'og:type', type);
    setTag('meta[property="og:image"]', 'property', 'og:image', img);
    setTag('meta[name="twitter:image"]', 'name', 'twitter:image', img);
    setTag('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = url;

    document.getElementById('page-jsonld')?.remove();
    if (schemaStr) {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.id = 'page-jsonld';
      s.textContent = schemaStr;
      document.head.appendChild(s);
    }
  }, [title, description, pathname, image, type, noindex, schemaStr]);
}
