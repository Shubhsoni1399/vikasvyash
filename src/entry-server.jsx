/* Sirf build ke time use hota hai (pre-rendering) — browser me nahi chalta */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { ALL_ROUTES, getRouteMeta } from './data/seo';
export { CONFIG } from './config';

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
}
