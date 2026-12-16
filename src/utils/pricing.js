// Put the owner's real prices here, e.g. bridal: 'From ₹<amount>'.
// Anything left empty shows "Contact for Price".
export const PRICES = {
  bridal: '',
  'non-bridal': '',
  engagement: '',
  festival: '',
  traditional: '',
  occasion: '',
  bridalPackage: '',
};

export const priceFor = (id) => PRICES[id] || 'Contact for Price';
