/* =========================================================
   🔍 SEO — sabhi pages ka Meta Title + Meta Description
   - Title aur Description dono ke end me BRAND apne-aap jud jata hai
   - Title: ~37 akshar (brand ke saath ~60) — Google itna hi dikhata hai
   - Description: ~135 akshar (brand ke saath ~160), main keyword shuru me
   ========================================================= */

import { CONFIG } from '../config';
import { FAQS } from './faqs';
import { BLOGS, getBlog, blogIsoDate } from './blogs';

export const BRAND = 'MaBaglamukhiPuja.com';

export const SEO = {
  home: {
    title: 'माँ बगलामुखी पूजा, हवन एवं अनुष्ठान',
    description: 'माँ बगलामुखी पूजा, सिद्ध हवन एवं अनुष्ठान पं. विकास भारद्वाज द्वारा — शत्रु बाधा निवारण, कोर्ट केस विजय, व्यापार वृद्धि। ऑनलाइन पूजा।'
  },
  about: {
    title: 'पं. विकास भारद्वाज — बगलामुखी उपासक',
    description: 'पं. विकास भारद्वाज — 15+ वर्षों से माँ बगलामुखी के उपासक, 5000+ सफल अनुष्ठान। जानें साधना यात्रा, पूजा विधि और भक्तों के अनुभव।'
  },
  services: {
    title: 'बगलामुखी अनुष्ठान — शत्रु, कोर्ट केस',
    description: 'बगलामुखी अनुष्ठान: शत्रु बाधा निवारण, कोर्ट केस विजय, व्यापार वृद्धि, रक्षा कवच, ग्रह दोष शांति — ऑनलाइन एवं मंदिर में हवन।'
  },
  booking: {
    title: 'बगलामुखी पूजा ऑनलाइन बुकिंग',
    description: 'माँ बगलामुखी पूजा एवं हवन ऑनलाइन बुक करें — नाम-गोत्र से संकल्प, वीडियो कॉल पर लाइव दर्शन और प्रसाद घर तक।'
  },
  gallery: {
    title: 'बगलामुखी मंदिर व हवन गैलरी',
    description: 'माँ बगलामुखी मंदिर दर्शन, सिद्ध हवन, अनुष्ठान और भक्तों की फोटो एवं वीडियो — पं. विकास भारद्वाज द्वारा की गई पूजा की झलकियाँ।'
  },
  faq: {
    title: 'बगलामुखी अनुष्ठान FAQ — प्रश्न-उत्तर',
    description: 'बगलामुखी अनुष्ठान कितने दिन का होता है? ऑनलाइन हवन कैसे देखें? बुकिंग, भुगतान और प्रसाद से जुड़े सभी प्रश्नों के उत्तर।'
  },
  contact: {
    title: 'संपर्क — पं. विकास भारद्वाज',
    description: 'माँ बगलामुखी पूजा या अनुष्ठान के लिए पं. विकास भारद्वाज से संपर्क करें — कॉल, WhatsApp या ईमेल। 24 घंटे में उत्तर।'
  },
  blog: {
    title: 'बगलामुखी ब्लॉग — पूजा विधि व मंत्र',
    description: 'माँ बगलामुखी पूजा विधि, मंत्र, जयंती, हवन सामग्री, शत्रु बाधा के उपाय और ज्योतिष से जुड़े आध्यात्मिक लेख — सरल हिंदी में।'
  },
  notFound: {
    title: 'पेज नहीं मिला',
    description: ''
  }
};

/* ---------- Helpers (browser + pre-render dono yahi use karte hain) ---------- */

export const withBrand = t => (!t || t.includes(BRAND) ? t : `${t} | ${BRAND}`);  // title + description dono ke end me

export const faqSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
});

export const blogSchema = b => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: b.title,
  description: b.excerpt,
  inLanguage: 'hi-IN',
  datePublished: blogIsoDate(b.date),
  mainEntityOfPage: `${CONFIG.siteUrl}/blog/${b.slug}`,
  author: { '@type': 'Person', name: 'पं. विकास भारद्वाज' },
  publisher: { '@type': 'Organization', name: CONFIG.siteName, url: CONFIG.siteUrl }
});

/* Pre-render hone wale sabhi pages (sitemap bhi isi se) */
export const STATIC_ROUTES = { '/': 'home', '/about': 'about', '/services': 'services', '/booking': 'booking', '/gallery': 'gallery', '/blog': 'blog', '/faq': 'faq', '/contact': 'contact' };
export const ALL_ROUTES = [...Object.keys(STATIC_ROUTES), ...BLOGS.map(b => `/blog/${b.slug}`)];

/* pathname -> { title, description, type, noindex, schema } */
export function getRouteMeta(pathname) {
  const key = STATIC_ROUTES[pathname];
  if (key) return { title: withBrand(SEO[key].title), description: withBrand(SEO[key].description), type: 'website', schema: key === 'faq' ? faqSchema() : null };
  const m = pathname.match(/^\/blog\/([^/]+)$/);
  const b = m && getBlog(m[1]);
  if (b) return { title: withBrand(b.title), description: withBrand(b.excerpt), type: 'article', schema: blogSchema(b) };
  return { title: withBrand(SEO.notFound.title), description: '', type: 'website', noindex: true, schema: null };
}
