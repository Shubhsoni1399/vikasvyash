# माँ बगलामुखी — mabaglamukhipuja.com (React)

React + Vite + React Router. Header, footer, translator, forms — sab pages par same.

## Chalane ke liye
```bash
npm install
npm run dev        # http://localhost:5173  (local)
npm run build      # live karne ke liye -> dist/ folder banega
```

## Upload (live)
`npm run build` -> **dist/** folder ka saara content hosting ke `public_html` me upload karein.
- Hostinger / cPanel: `.htaccess` already hai (refresh par 404 nahi aayega)
- Netlify: `_redirects` already hai  ·  Vercel: `vercel.json` already hai

## Kya kahan badlein
| Kaam | File |
|---|---|
| Phone, WhatsApp, email, address, map, social, notifyEmail, Daan on/off | `src/config.js` |
| Menu ke links | `src/data/site.js` → `NAV` |
| Testimonials, gallery, videos (YouTube ID), stats | `src/data/site.js` |
| Sevaayein (8 anushthan) | `src/data/services.js` |
| FAQ | `src/data/faqs.js` |
| **Blogs** (har lekh alag page `/blog/<slug>`) | `src/data/blogs.js` |
| Header / Footer | `src/components/Layout.jsx` |
| Design (colors, fonts) | `src/styles/style.css` |

## Naya blog kaise daalein
`src/data/blogs.js` me `BLOGS` array me **sabse upar** naya object add karein:
```js
{
  slug: 'navratri-baglamukhi-puja',          // URL: /blog/navratri-baglamukhi-puja
  cat: 'tyohar',                             // maa | anushthan | tyohar | jyotish
  title: 'नवरात्रि में बगलामुखी पूजा',
  excerpt: 'छोटा विवरण (card par dikhega)',
  date: '1 दिसंबर 2026',
  read: '5 मिनट',
  content: [
    { p: 'पैराग्राफ...' },
    { h2: 'हेडिंग', id: 'heading-1' },        // "इस लेख में" list me aata hai
    { ul: ['पॉइंट 1', 'पॉइंट 2'] },
    { ol: ['स्टेप 1', 'स्टेप 2'] },
    { quote: 'कोट...' },
    { note: 'ज़रूरी सूचना...' }
  ]
}
```
Cover photo: `public/images/blog/navratri-baglamukhi-puja.jpg` (slug ke naam se).

## Photos (`public/images/`)
Har photo apni original width/height me poori dikhti hai (koi crop nahi). File na ho to design placeholder dikhta hai.
```
hero-pandit.png, about.jpg, about-2.jpg, booking-havan.jpg, upi-qr.png, og-image.jpg
services/1.jpg ... 8.jpg
gallery/1.jpg ... 12.jpg
videos/1.jpg ... 5.jpg
blog/<slug>.jpg
```

## Forms → Mail + WhatsApp
Submit hote hi: 1) details template me **shubhsoni1399@gmail.com** par mail (FormSubmit.co)
2) WhatsApp khulta hai, poora template likha hota hai — "Send" dabana hota hai.

**Pehli baar activation:** `npm run dev` se site kholkar ek form bharein → mail par
"FormSubmit – Activate Form" aayega (Spam bhi dekhein) → **Activate** dabayein. Domain live hone par ek baar phir.

## Hindi ⇄ English
Header me "हिं | EN" — bina page reload poori site English. Mantra translate nahi hote.
Google Translate internet par chalta hai, `npm run dev` ya live site par test karein.
