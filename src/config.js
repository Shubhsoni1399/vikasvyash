/* =========================================================
   ⚙️ CONFIG — sirf yahan apni details badlein
   ========================================================= */
export const CONFIG = {
  siteUrl: 'https://www.mabaglamukhipuja.com',  // website ka domain (SEO / canonical / sitemap)
  siteName: 'माँ बगलामुखी पूजा — पं. विकास भारद्वाज',
  ogImage: '/images/hero-pandit.webp',      // WhatsApp / Facebook share photo (1200x630 jpg best)
  notifyEmail: 'shubhsoni1399@gmail.com',   // form submit hone par details is mail par (FormSubmit.co)
  phone: '918109272743',                    // country code ke saath, bina + / space
  phoneDisplay: '+91 8109272743',
  whatsapp: '918109272743',                 // Pandit ji ka WhatsApp number
  email: 'mabaglamukhipanditvikasvyas@gmail.com',
  upiId: 'vikasvyas@upi',
  upiName: 'Pandit Vikas Vyas',
  address: 'माँ बगलामुखी मंदिर प्रांगण, नलखेड़ा आगर मालवा, पिन कोड – 465445, जिला आगर मालवा, मध्य प्रदेश। कार्यालय पंडित विकास भारद्वाज',
  mapLink: 'https://maps.google.com/?q=Maa+Baglamukhi+Mandir',
  mapEmbed: 'https://www.google.com/maps?q=Maa+Baglamukhi+Mandir&output=embed',
  youtube: 'https://youtube.com/@ptvikasmaharaj-c8d?si=K0uyUJ7oaVCszUSv',
  instagram: 'https://www.instagram.com/pt_vikas_maharaj?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==',
  facebook: 'https://www.facebook.com/share/1A1dftvKXL/',
  gaId: 'G-GHTYRN3KKW',                     // Google Analytics 4 Measurement ID
  showDaan: false                            // true karne par Home par Daan section dikhega
};

export const telHref = `tel:+${CONFIG.phone}`;
export const mailHref = `mailto:${CONFIG.email}`;
export const waLink = (text = '') =>
  `https://wa.me/${CONFIG.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const WA_DEFAULT = waLink('🙏 जय माँ बगलामुखी! पंडित जी, मुझे अनुष्ठान के बारे में जानकारी चाहिए।');
