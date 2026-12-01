/* =========================================================
   PRE-RENDER — build ke baad har page ka ready HTML banata hai
   taki Google ko title, description aur poora content seedha HTML me mile.
     /            -> dist/index.html
     /about       -> dist/about.html
     /blog/<slug> -> dist/blog/<slug>.html
   Kisi page me error aaye to woh page normal (SPA) hi rahega — website nahi tootegi.
   ========================================================= */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, ALL_ROUTES, getRouteMeta, CONFIG } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* <meta name|property="key" content="..."> ki value badlo (na ho to jod do) */
const setMeta = (html, attr, key, value) => {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*">`);
  const tag = `<meta ${attr}="${key}" content="${esc(value)}">`;
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `  ${tag}\n</head>`);
};

function buildPage(url) {
  const meta = getRouteMeta(url);
  const canonical = CONFIG.siteUrl + (url === '/' ? '/' : url);
  const appHtml = render(url);

  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  if (meta.description) {
    html = setMeta(html, 'name', 'description', meta.description);
    html = setMeta(html, 'property', 'og:description', meta.description);
    html = setMeta(html, 'name', 'twitter:description', meta.description);
  }
  html = setMeta(html, 'property', 'og:title', meta.title);
  html = setMeta(html, 'name', 'twitter:title', meta.title);
  html = setMeta(html, 'property', 'og:url', canonical);
  html = setMeta(html, 'property', 'og:type', meta.type);
  html = setMeta(html, 'name', 'robots', meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
  html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${esc(canonical)}">`);
  if (meta.schema) {
    const json = JSON.stringify(meta.schema).replace(/</g, '\\u003c');
    html = html.replace('</head>', `  <script type="application/ld+json" id="page-jsonld">${json}</script>\n</head>`);
  }
  if (!html.includes('<div id="root"></div>')) throw new Error('index.html me <div id="root"></div> nahi mila');
  return html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

let ok = 0;
for (const url of ALL_ROUTES) {
  try {
    const html = buildPage(url);
    const file = url === '/' ? 'index.html' : `${url.slice(1)}.html`;
    const out = path.join(dist, file);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, html);
    ok++;
    console.log(`  ✓ ${url}  ->  dist/${file}`);
  } catch (e) {
    console.warn(`  ⚠ ${url} pre-render nahi hua (normal SPA chalega): ${e.message}`);
  }
}

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`\nPre-render complete: ${ok}/${ALL_ROUTES.length} pages`);
