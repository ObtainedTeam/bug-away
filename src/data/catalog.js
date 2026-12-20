// Catalogusstructuur: één plek voor navigatie, collectiefilters en de
// producttabs op de homepage. Schaalbaar: een nieuw product = een id erbij in
// de juiste groep; een nieuwe productlijn = één regel in CATS.
// Een aangekondigd product krijgt `soon` (afbeelding + korte tekst) in plaats
// van `ids`; navigatie toont dan automatisch een "Soon"-badge met aanmeldlink.
import { products } from '../data';

export const productById = (id) => products.find((p) => p.id === id);

// Kaartfoto per product: buitenfoto met alleen de persoon van dat product.
// Hover: studio-vooraanzicht zonder bubbel. Pas hier aan, nergens anders.
export const CARD_IMG = {
  'ba-combo-men': '/images/outdoor-full-set-men-00-card.jpg',
  'ba-combo-women': '/images/outdoor-full-set-women-00-card.jpg',
  'ba-kids-set': '/images/outdoor-kids-set-00-card-backyard.jpg',
  'ba-jacket-men': '/images/outdoor-jacket-men-00-card.jpg',
  'ba-jacket-women': '/images/outdoor-jacket-women-00-card.jpg',
  'ba-pants-men': '/images/outdoor-pants-men-00-card.jpg',
  'ba-pants-women': '/images/outdoor-pants-women-00-card.jpg',
  'ba-tick-kit': '/images/tick-kit-hero.jpg',
  'ba-storage-pouch': '/images/storage-pouch-hero.jpg',
  'ba-repellent-spray': '/images/repellent-lifestyle-spray.jpg',
};
export const HOVER_IMG = {
  'ba-combo-men': '/images/studio-full-set-men-02-front.jpg',
  'ba-combo-women': '/images/studio-full-set-women-02-front.jpg',
  'ba-kids-set': '/images/studio-kids-set-02-flat-front.jpg',
  'ba-jacket-men': '/images/studio-jacket-men-02-front.jpg',
  'ba-jacket-women': '/images/studio-jacket-women-02-front.jpg',
  'ba-pants-men': '/images/studio-pants-men-02-front.jpg',
  'ba-pants-women': '/images/studio-pants-women-02-front.jpg',
};

// Korte naam en één regel voordeel voor kaarten en menu.
export const SHORT = {
  'ba-combo-men': ['Full Set — Men', 'Jacket + pants, hood to ankle'],
  'ba-combo-women': ['Full Set — Women', 'Jacket + pants, tailored fit'],
  'ba-kids-set': ['Kids Set', 'Jacket + pants, ages 4 to 12'],
  'ba-jacket-men': ['Jacket — Men', 'Hooded mesh jacket'],
  'ba-jacket-women': ['Jacket — Women', 'Hooded mesh jacket, slim fit'],
  'ba-pants-men': ['Pants — Men', 'Sewn-in foot cover'],
  'ba-pants-women': ['Pants — Women', 'Sewn-in foot cover'],
  'ba-tick-kit': ['Tick Removal Kit', 'For people and pets'],
  'ba-storage-pouch': ['Storage Pouch', 'Fits a full set'],
  'ba-repellent-spray': ['Natural Repellent', 'DEET-free, for exposed skin'],
};

export const CATS = [
  { key: 'sets', label: 'Full Sets', intro: 'Jacket and pants together, sealed from hood to ankle. Less than the two pieces apart, and buy 3 sets, get the 4th free.', ids: ['ba-combo-men', 'ba-combo-women', 'ba-kids-set'] },
  { key: 'jackets', label: 'Jackets', intro: 'Hooded no-see-um mesh jackets that go over what you already wear.', ids: ['ba-jacket-men', 'ba-jacket-women'] },
  { key: 'pants', label: 'Pants', intro: 'Mesh pants with a sewn-in foot cover, so nothing gets in at the ankle.', ids: ['ba-pants-men', 'ba-pants-women'] },
  { key: 'kids', label: 'Kids', intro: 'The full set in kids sizes 4 to 12, with a safe elastic hood trim.', ids: ['ba-kids-set'], hideInShopMenu: true },
  { key: 'accessories', label: 'Accessories', intro: 'The small things that finish your protection on the trail and at home.', ids: ['ba-tick-kit', 'ba-storage-pouch', 'ba-repellent-spray'] },
  { key: 'hoodie-shirts', label: 'Mosquito Shirt with Hood', soon: { img: '/images/studio-jacket-women-05-hood.jpg', text: 'A lightweight mesh shirt with a hood for warm days with mosquitoes around.' } },
  { key: 'scarf-shirts', label: 'Mosquito Shirt with Scarf', soon: { img: '/images/studio-jacket-women-03-side.jpg', text: 'A mesh shirt with a neck scarf that covers the gap at your collar.' } },
  { key: 'gloves', label: 'Gloves', soon: { img: '/images/studio-jacket-men-06-cuff.jpg', text: 'Sheer mesh gloves for hands that stay out of the sleeves.' } },
  { key: 'masks', label: 'Face Masks', soon: { img: '/images/studio-full-set-women-05-hood.jpg', text: 'A mesh face cover for the worst black-fly days.' } },
  { key: 'dogs', label: 'Dog Suit', soon: { img: '/images/tick-kit-hero.jpg', text: 'A mesh suit that keeps ticks off your dog on the trail.' } },
];

// Doelgroepen voor collectie en categoriekaarten.
export const AUDIENCES = [
  { key: 'men', label: 'Men', ids: ['ba-combo-men', 'ba-jacket-men', 'ba-pants-men'], img: '/images/tile-men.jpg' },
  { key: 'women', label: 'Women', ids: ['ba-combo-women', 'ba-jacket-women', 'ba-pants-women'], img: '/images/tile-women.jpg' },
  { key: 'kids', label: 'Kids', ids: ['ba-kids-set'], img: '/images/tile-kids.jpg' },
  { key: 'sets', label: 'Bundles', ids: ['ba-combo-men', 'ba-combo-women', 'ba-kids-set'], img: '/images/tile-bundles.jpg' },
];


export const SECONDARY_LINKS = [
  ['/how-it-works', 'How it works'],
  ['/reviews', 'Reviews'],
  ['/blog', 'Blog'],
  ['/faq', 'Help'],
];

export const USE_CASES_NAV = [
  ['/hiking', 'Hiking'], ['/camping', 'Camping'], ['/gardening', 'Gardening'], ['/fishing', 'Fishing'], ['/travel', 'Travel'], ['/families', 'Families'],
];
