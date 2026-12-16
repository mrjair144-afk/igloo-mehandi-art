const env = import.meta.env ?? {};

export const BUSINESS = {
  name: 'Igloo Mehandi Art',
  instagramName: 'Prassana Mehandi Art',
  artist: 'Prassana',
  category: 'Mehndi Artist',
  description: 'Professional Mehndi Artist offering bridal, non-bridal and all-occasion mehndi services.',
  locations: ['Thuraiyur', 'Musiri', 'Trichy', 'Perambalur'],
};

// CHANGE THE WHATSAPP NUMBER HERE (country code + number, digits only).
// It is used by every WhatsApp button and form on the site.
const WHATSAPP_NUMBER = '916369437291';

// Blank values hide the matching link. The Instagram default is the real business profile.
export const CONTACT = {
  whatsapp: WHATSAPP_NUMBER,
  phone: (env.VITE_PHONE_NUMBER ?? '').trim(),
  email: (env.VITE_EMAIL ?? '').trim(),
  instagram: (env.VITE_INSTAGRAM_URL ?? '').trim() || 'https://www.instagram.com/igloo_mehandi_art/',
};

export const whatsappLink = (message) =>
  CONTACT.whatsapp
    ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`
    : null;
