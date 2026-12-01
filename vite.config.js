import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import fs from 'node:fs'
import { BLOGS, blogIsoDate } from './src/data/blogs.js'
import { STATIC_ROUTES } from './src/data/seo.js'

const SITE_URL = 'https://www.mabaglamukhipuja.com'

/* Build ke time public/sitemap.xml + public/robots.txt apne-aap update hote hain (phir dist/ me copy).
   Pages ki list src/data/seo.js (STATIC_ROUTES) se aati hai; blogs apne-aap aate hain. */
function seoFiles() {
  return {
    name: 'seo-files',
    apply: (_config, env) => env.command === 'build' && !env.isSsrBuild,
    buildStart() {
      const today = new Date().toISOString().slice(0, 10)
      const urls = [
        ...Object.keys(STATIC_ROUTES).map(p => ({ loc: p, lastmod: today, priority: p === '/' ? '1.0' : '0.8' })),
        ...BLOGS.map(b => ({ loc: `/blog/${b.slug}`, lastmod: blogIsoDate(b.date) || today, priority: '0.6' }))
      ]
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE_URL}${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`
      const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
      fs.writeFileSync('public/sitemap.xml', sitemap)
      fs.writeFileSync('public/robots.txt', robots)
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoFiles()],
})
