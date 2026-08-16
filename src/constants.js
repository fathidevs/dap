// Central place for verified business details.
// Keep this file as the single source of truth — components should
// import from here rather than hard-coding contact details.

export const BUSINESS = {
  name: 'Dar Attar Perfume Factory',
  nameArabic: 'مصنع دار عطار للعطور',
  addressLine: 'Al Rawda 2, Ajman, United Arab Emirates',
  phoneDisplay: '+971 54 295 3337',
  phoneTel: '+971542953337',
  whatsappNumber: '971542953337', // international format, no leading +
  googleRating: '5.0',
  googleReviewCount: '10',
};

export function buildWhatsAppLink(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encoded}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Dar Attar, I would like to enquire about your perfume manufacturing/private-label services.';
