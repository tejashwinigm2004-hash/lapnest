// Edit business details here. Placeholders are marked TODO.
export const biz = {
  name: 'HyperLap Technologies', tagline: 'Business-grade laptops to rent or buy',
  legalName: 'HyperLap Technologies Pvt Ltd', // shown in the footer copyright line
  gst: '29AAJCH1222K1ZJ',                    // GSTIN, shown in the footer
  phone: '9632214760', whatsapp: '919632214760', email: 'support@hyperlaptechnologies.com',
  instagram: 'https://instagram.com/hyperlap_technologies',
  address: 'Hustlehub Tech Park, 36/5, Somasundarapalya, 27th Main Rd, Sector 2, HSR Layout, Bengaluru, Karnataka 560102',
  hours: 'Mon–Sat, 10 am – 7 pm',                       // TODO
  adVideo: '/ads/laptop-ad.mp4', // put the file in frontend/public/ads/
  adYoutubeId: '',               // OR paste a YouTube video ID here (used instead of the file)
  mapQuery: 'Hustlehub Tech Park, 36/5, Somasundarapalya, 27th Main Rd, Sector 2, HSR Layout, Bengaluru, Karnataka 560102',
};
export const wa = (t = 'Hello, I want to know about your laptops') => `https://wa.me/${biz.whatsapp}?text=${encodeURIComponent(t)}`;