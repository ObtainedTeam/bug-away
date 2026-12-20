const STD = [
  "/images/usp-macro-mosquito.jpg",
  "/images/usp-macro-tick.jpg",
  "/images/usp-macro-no-see-ums.jpg",
  "/images/size-guide-jacket.png",
  "/images/size-guide-fittype.png",
  "/images/size-guide-chart.png",
];

// Region-aware prices for single items and sets.
// Used together with getPrice(product, isUS) from currency.jsx.
// AUD: fixed FX 1 USD = 1.60 AUD, rounded up to whole dollars to match
// the Shopify AUD market (manual FX 1.60, round up to nearest $1.00).
const PRICE_SINGLE = { usd: 44.99, eur: 38.99, aud: 72 };
const PRICE_SET    = { usd: 79.99, eur: 68.99, aud: 128 };
// Compare-at for sets = two single pieces bought apart (honest reference, not inflated).
const SET_COMPARE  = { usd: 89.98, eur: 77.98, aud: 144 };

// Accessoires (losse producten zonder maat/kleur). COMPARE = doorstreepprijs.
const PRICE_TICK_KIT   = { usd: 14.99, eur: 12.99, aud: 24 };
const COMPARE_TICK_KIT = { usd: 24.99, eur: 21.99, aud: 40 };
const PRICE_POUCH      = { usd: 9.99,  eur: 8.49,  aud: 16 };
const PRICE_SPRAY      = { usd: 14.99, eur: 12.99, aud: 24 };

// Product colors: Arctic White and Black.
// Black maps to 'Zwart' in Shopify via normColor() in shopify.js.
const COLORS = ["Arctic White", "Black"];
const COLOR_HEX = ["#F5F5F0", "#1a1a1a"];

export const products = [
  {
    id: "ba-jacket-men",
    name: "Bug Away Jacket — Men",
    category: "MEN",
    price: PRICE_SINGLE.eur,          // legacy field, kept for backward compatibility
    prices: PRICE_SINGLE,              // new region-aware prices
    badge: "Best Seller",
    colors: COLORS,
    colorHex: COLOR_HEX,
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
    desc: "Full-coverage mesh jacket for men. Drawstring hood, zip closure and side pockets. Pairs perfectly with our Bug Away Pants for complete 360° tick protection. Chemical-free, lightweight and breathable.",
    longDesc: `The Bug Away Jacket is built around one idea: a physical barrier is the only barrier you can truly trust. Made from No-See-Um-grade nylon mesh with openings smaller than 0.6mm, it stops ticks, mosquitoes and gnats before they ever reach your skin — without a single drop of insecticide.

Pull it on over your regular clothes in seconds. You'll barely notice it's there — the full set weighs about 200g — but the bugs certainly will. The drawstring hood seals around your face, the zip closure keeps the front protected, and the side pockets keep your hands bite-free while you hike, garden or camp.

This jacket is designed for the outdoors, not the lab. No DEET, no permethrin, no chemical residue on your clothes or your skin. Just a smart, breathable layer between you and the insects that carry Lyme disease, TBE and anaplasmosis.

Wear it as a base layer under your regular jacket, or on its own on warm days. It breathes freely, doesn't trap heat and packs small enough to throw in a daypack.`,
    features: [
      "No-See-Um-grade mesh — openings < 0.6mm block ticks, mosquitoes and gnats",
      "Drawstring hood with full face coverage",
      "Full-length zip closure",
      "Two deep side pockets",
      "Lightweight: jacket and pants together weigh about 200g",
      "UPF 30+ sun protection",
      "Machine washable, cold gentle cycle",
      "100% chemical-free — no permethrin, no DEET",
      "Pairs with Bug Away Pants for 360° coverage",
    ],
    useCases: ["Hiking & trail running", "Gardening", "Camping", "Dog walking in tall grass", "Outdoor festivals", "Travel in tick-heavy regions"],
    // Vaste volgorde: buiten-hero -> studio met USP-bubbel (02-07) -> Black (08-09) -> review (10) -> buiten (11-12) -> STD (macro's, maattabellen)
    images: [
      "/images/outdoor-jacket-men-01-hero.jpg",
      "/images/usp-jacket-men-02-front.jpg",
      "/images/usp-jacket-men-03-side.jpg",
      "/images/usp-jacket-men-04-back.jpg",
      "/images/usp-jacket-men-05-hood.jpg",
      "/images/usp-jacket-men-06-cuff.jpg",
      "/images/usp-jacket-men-07-pouch.jpg",
      "/images/usp-jacket-men-08-black-front.jpg",
      "/images/usp-jacket-men-09-black-back.jpg",
      "/images/usp-jacket-men-10-smile.jpg",
      "/images/outdoor-jacket-men-11-trail.jpg",
      "/images/outdoor-jacket-men-12-canoe.jpg",
      ...STD,
    ],
  },
  {
    id: "ba-pants-men",
    name: "Bug Away Pants — Men",
    category: "MEN",
    price: PRICE_SINGLE.eur,
    prices: PRICE_SINGLE,
    badge: "Best Seller",
    colors: COLORS,
    colorHex: COLOR_HEX,
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
    desc: "Tick-protection pants for men with integrated foot cover. The foot cover is sewn on at the ankle, so there is no opening for ticks and nothing to tuck in. Lightweight, breathable and chemical-free.",
    longDesc: `Ticks don't announce themselves. They wait in tall grass, brush their way onto your ankle and crawl upward before you ever notice. The Bug Away Pants close that gap — literally.

The foot cover is sewn onto the pant leg at the ankle, so the mesh closes all the way around your foot. There is no opening at the ankle, no separate sock to tuck in and no gap for insects to exploit. From waistband to toe you are covered.

Worn as a base layer under your regular trousers or directly as lightweight outdoor pants, they're light and fully breathable. The elastic waistband sits comfortably, and the mesh allows air to circulate freely even on warm days.

No chemicals. No permethrin runoff into the environment. No DEET on your skin. Just a physical barrier made from nylon mesh finer than most insects can navigate.

Pair with the Bug Away Jacket for complete head-to-toe protection.`,
    features: [
      "Sewn-in foot cover — no opening at the ankle, nothing to tuck",
      "No-See-Um-grade mesh — openings < 0.6mm",
      "Elastic waistband — comfortable all-day wear",
      "Lightweight: jacket and pants together weigh about 200g",
      "Machine washable, cold gentle cycle",
      "100% chemical-free",
      "Wear as base layer or standalone",
      "Pairs with Bug Away Jacket for full-body coverage",
    ],
    useCases: ["Hiking in tall grass", "Gardening & weeding", "Dog walking", "Camping & outdoor sleeping", "Fishing", "Foraging"],
    images: [
      "/images/outdoor-pants-men-01-hero.jpg",
      "/images/usp-pants-men-02-front.jpg",
      "/images/usp-pants-men-03-side.jpg",
      "/images/usp-pants-men-04-back.jpg",
      "/images/usp-pants-men-05-walk.jpg",
      "/images/usp-pants-men-07-pouch.jpg",
      "/images/usp-pants-men-08-black-front.jpg",
      "/images/usp-pants-men-09-black-back.jpg",
      "/images/usp-pants-men-10-smile.jpg",
      "/images/outdoor-pants-men-11-river.jpg",
      "/images/outdoor-pants-men-12-hose.jpg",
      ...STD,
    ],
  },
  {
    id: "ba-jacket-women",
    name: "Bug Away Jacket — Women",
    category: "WOMEN",
    price: PRICE_SINGLE.eur,
    prices: PRICE_SINGLE,
    badge: "Best Seller",
    colors: COLORS,
    colorHex: COLOR_HEX,
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
    desc: "Full-coverage mesh jacket for women. Slim tailored fit, drawstring hood and zip closure. Perfect as a base layer for hiking, gardening and outdoor adventures. Chemical-free and breathable.",
    longDesc: `The Bug Away Women's Jacket gives you the same No-See-Um-grade mesh protection as our men's version, in a slimmer, more tailored silhouette. It's designed to be worn comfortably under your regular outdoor layers — or on its own when it's warm.

The drawstring hood seals around your face to keep mosquitoes and gnats away from your neck and hairline — the most frequently bitten areas. The full zip closure keeps the front protected, and the slim fit means no excess fabric catching on branches or gear.

Made from nylon mesh finer than 0.6mm openings, the jacket physically blocks ticks, mosquitoes and black flies. No chemicals, no sprays, no residue. Just a layer of protection you put on and forget about.

Breathable enough for summer hikes, light enough to pack into a jacket pocket. Pair with the Bug Away Pants for complete coverage from collar to toe.`,
    features: [
      "Slim tailored fit — designed for women's proportions",
      "No-See-Um-grade mesh — openings < 0.6mm",
      "Drawstring hood for face and neck coverage",
      "Full-length zip closure",
      "Lightweight: jacket and pants together weigh about 200g",
      "UPF 30+ sun protection",
      "Machine washable",
      "100% chemical-free and insecticide-free",
    ],
    useCases: ["Hiking", "Gardening", "Outdoor yoga & fitness", "Camping", "Dog walking", "Nature photography"],
    images: [
      "/images/outdoor-jacket-women-01-hero.jpg",
      "/images/usp-jacket-women-02-front.jpg",
      "/images/usp-jacket-women-03-side.jpg",
      "/images/usp-jacket-women-04-back.jpg",
      "/images/usp-jacket-women-05-hood.jpg",
      "/images/usp-jacket-women-06-cuff.jpg",
      "/images/usp-jacket-women-07-pouch.jpg",
      "/images/usp-jacket-women-08-black-front.jpg",
      "/images/usp-jacket-women-09-black-back.jpg",
      "/images/usp-jacket-women-10-smile.jpg",
      "/images/outdoor-jacket-women-11-dock.jpg",
      "/images/outdoor-jacket-women-12-berries.jpg",
      ...STD,
    ],
  },
  {
    id: "ba-pants-women",
    name: "Bug Away Pants — Women",
    category: "WOMEN",
    price: PRICE_SINGLE.eur,
    prices: PRICE_SINGLE,
    badge: null,
    colors: COLORS,
    colorHex: COLOR_HEX,
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
    desc: "Tick-protection pants for women with integrated foot cover. The foot cover is sewn on at the ankle, so there is no opening and nothing to tuck. Tailored fit, lightweight and breathable.",
    longDesc: `The Bug Away Women's Pants solve the single biggest weakness in tick protection: the ankle gap. Where most solutions stop — at a sock, a cuff, an elastic band — Bug Away continues. The foot cover is sewn onto the pant leg at the ankle, so the No-See-Um-grade mesh closes all the way from waist to toe.

No tucking your trousers into your socks. No separate foot covers to keep track of. No weak point for ticks to exploit.

The tailored fit is designed specifically for women's proportions: a clean silhouette that works as a base layer under your regular outdoor trousers or as a lightweight standalone layer on warmer days. The elastic waistband is comfortable for all-day wear, and the mesh breathes freely so you don't overheat.

0.6mm mesh openings. 100% chemical-free. Jacket and pants together weigh about 200g. Machine washable.`,
    features: [
      "Sewn-in foot cover — no opening at the ankle, nothing to tuck",
      "Tailored fit for women's proportions",
      "No-See-Um-grade mesh — openings < 0.6mm",
      "Comfortable elastic waistband",
      "Lightweight: jacket and pants together weigh about 200g",
      "Machine washable",
      "100% chemical-free",
    ],
    useCases: ["Hiking & trail walking", "Gardening", "Camping", "Outdoor yoga", "Dog walking in fields", "Countryside travel"],
    images: [
      "/images/outdoor-pants-women-01-hero.jpg",
      "/images/usp-pants-women-02-front.jpg",
      "/images/usp-pants-women-03-side.jpg",
      "/images/usp-pants-women-04-back.jpg",
      "/images/usp-pants-women-05-walk.jpg",
      "/images/usp-pants-women-07-pouch.jpg",
      "/images/usp-pants-women-08-black-front.jpg",
      "/images/usp-pants-women-09-black-back.jpg",
      "/images/usp-pants-women-10-smile.jpg",
      "/images/outdoor-pants-women-11-ferns.jpg",
      "/images/outdoor-pants-women-12-porch.jpg",
      ...STD,
    ],
  },
  {
    id: "ba-combo-men",
    benefit: "A physical barrier ticks can't bite through. Sealed from the sewn-on hood to the ankle, so there's no gap to get through — no DEET, no permethrin, nothing on your skin.",
    setCompare: SET_COMPARE,
    name: "Bug Away Combo Set — Men",
    category: "BUNDLES",
    price: PRICE_SET.eur,
    prices: PRICE_SET,
    badge: "Best Seller",
    colors: COLORS,
    colorHex: COLOR_HEX,
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
    desc: "Jacket and pants together for men, sealed from hood to ankle with no gap to bite through. Lightweight No-See-Um-grade mesh, no DEET, no permethrin. Buying the set costs less than the two pieces apart.",
    longDesc: `The Bug Away Combo Set for Men is full-body cover in one kit. Jacket and pants together, cut to move with you, closing every inch from the sewn-on hood to the built-in foot cover that seals the ankle gap ticks slip through.\n\nThe whole set weighs about 200g and packs into its own jacket pocket. You'll barely feel it on. Bugs definitely will.\n\nBoth pieces are cut from the same No-See-Um-grade mesh, with openings smaller than 0.6mm. It is a physical barrier that ticks, mosquitoes and black flies cannot bite through. No permethrin, no DEET, nothing sprayed onto your skin. Just mesh.\n\nWear the jacket and pants together for full 360\u00b0 coverage, or layer either piece over the clothes you already own. Machine washable, breathable, and made to last for years of seasons.\n\nBought on their own, the two pieces cost more than the set. Buy them together and you save, then add three more sets and the fourth is free.`,
    features: [
      "Complete jacket + pants set — 360° coverage",
      "Sewn-in foot cover on the pants — no opening at the ankle",
      "No-See-Um-grade mesh — < 0.6mm openings throughout",
      "Full set weighs about 200g",
      "Packs into jacket pocket",
      "Save vs buying separately",
      "Machine washable",
      "100% chemical-free",
      "UPF 30+ sun protection",
    ],
    useCases: ["Multi-day hiking trips", "Camping", "Gardening", "Family outdoor adventures", "Travel in tick-endemic regions", "Outdoor work"],
    images: [
      "/images/outdoor-full-set-men-01-hero.jpg",
      "/images/usp-full-set-men-02-front.jpg",
      "/images/usp-full-set-men-03-side.jpg",
      "/images/usp-full-set-men-04-back.jpg",
      "/images/usp-full-set-men-05-hood.jpg",
      "/images/usp-full-set-men-06-foot.jpg",
      "/images/usp-full-set-men-07-pouch.jpg",
      "/images/usp-full-set-men-08-black-front.jpg",
      "/images/usp-full-set-men-09-black-back.jpg",
      "/images/usp-full-set-men-10-smile.jpg",
      "/images/outdoor-full-set-men-11-tent.jpg",
      "/images/outdoor-full-set-men-12-rake.jpg",
      ...STD,
    ],
  },
  {
    id: "ba-combo-women",
    benefit: "A physical barrier ticks can't bite through. Sealed from the sewn-on hood to the ankle, so there's no gap to get through — no DEET, no permethrin, nothing on your skin.",
    setCompare: SET_COMPARE,
    name: "Bug Away Combo Set — Women",
    category: "BUNDLES",
    price: PRICE_SET.eur,
    prices: PRICE_SET,
    badge: "New",
    colors: COLORS,
    colorHex: COLOR_HEX,
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
    desc: "Jacket and pants together for women, sealed from hood to ankle with no gap to bite through. Lightweight No-See-Um-grade mesh, no DEET, no permethrin. Buying the set costs less than the two pieces apart.",
    longDesc: `The Bug Away Combo Set for Women is full-body cover in one kit. Jacket and pants together, tailored to move with you, closing every inch from the sewn-on hood to the built-in foot cover that seals the ankle gap ticks slip through.\n\nThe whole set weighs about 200g and packs into its own jacket pocket. You'll barely feel it on. Bugs definitely will.\n\nBoth pieces are cut from the same No-See-Um-grade mesh, with openings smaller than 0.6mm. It is a physical barrier that ticks, mosquitoes and black flies cannot bite through. No permethrin, no DEET, nothing sprayed onto your skin. Just mesh.\n\nWear the jacket and pants together for full 360\u00b0 coverage, or layer either piece over the clothes you already own. Machine washable, breathable, and made to last for years of seasons.\n\nBought on their own, the two pieces cost more than the set. Buy them together and you save, then add three more sets and the fourth is free.`,
    features: [
      "Complete jacket + pants set — 360° coverage",
      "Tailored fit for women",
      "Sewn-in foot cover on the pants — no opening at the ankle",
      "No-See-Um-grade mesh — < 0.6mm openings throughout",
      "Full set weighs about 200g",
      "Packs into jacket pocket",
      "Save vs buying separately",
      "Machine washable",
      "100% chemical-free",
      "UPF 30+ sun protection",
    ],
    useCases: ["Multi-day hiking trips", "Camping", "Gardening", "Family outdoor adventures", "Travel in tick-endemic regions", "Outdoor work"],
    images: [
      "/images/outdoor-full-set-women-01-hero.jpg",
      "/images/usp-full-set-women-02-front.jpg",
      "/images/usp-full-set-women-03-side.jpg",
      "/images/usp-full-set-women-04-back.jpg",
      "/images/usp-full-set-women-05-hood.jpg",
      "/images/usp-full-set-women-06-foot.jpg",
      "/images/usp-full-set-women-07-pouch.jpg",
      "/images/usp-full-set-women-08-black-front.jpg",
      "/images/usp-full-set-women-09-black-back.jpg",
      "/images/usp-full-set-women-10-smile.jpg",
      "/images/outdoor-full-set-women-11-view.jpg",
      "/images/outdoor-full-set-women-12-tomato.jpg",
      ...STD,
    ],
  },
  {
    id: "ba-kids-set",
    benefit: "A physical barrier bugs can't bite through, made for kids. Sealed from the sewn-on hood to the ankle, so there's no gap to reach their skin — no DEET, no permethrin, nothing sprayed on your child.",
    setCompare: SET_COMPARE,
    name: "Bug Away Kids Set",
    category: "KIDS",
    price: PRICE_SET.eur,
    prices: PRICE_SET,
    badge: "Best Seller",
    colors: COLORS,
    colorHex: COLOR_HEX,
    sizes: ["4-6Y", "6-8Y", "8-10Y", "10-12Y"],
    desc: "Jacket and pants together for kids, sealed from hood to ankle with no gap to reach through. Lightweight No-See-Um-grade mesh, no DEET, no permethrin, nothing on your child's skin. The set costs less than the two pieces apart.",
    longDesc: `Kids run through tall grass, tumble in leaves, and sit in the dirt, exactly where ticks wait. The Bug Away Kids Set keeps them covered from the sewn-on hood to the built-in foot cover that seals the ankle gap, without a single moment of play lost.\n\nThe whole set weighs next to nothing and packs into its own jacket pocket. Light enough that they'll forget they're wearing it, while it keeps bugs off their skin.\n\nBoth pieces are cut from the same No-See-Um-grade mesh as our adult range, with openings smaller than 0.6mm. It is a physical barrier that ticks, mosquitoes and black flies cannot bite through, and it works without any permethrin, DEET or spray touching your child's skin. Just mesh.\n\nThe hood uses a safe elastic trim instead of drawstrings, made for children's safety standards, and the pockets are deep enough for the frogs, rocks and flowers that always end up in kids' hands.\n\nBought on their own, the two pieces cost more than the set. Buy them together and you save, then add three more sets and the fourth is free.`,
    features: [
      "Complete jacket + pants set for kids",
      "Safe elastic hood trim — no drawstrings",
      "Sewn-in foot cover on the pants — no opening at the ankle",
      "No-See-Um-grade mesh — openings < 0.6mm",
      "Extra deep pockets for outdoor discoveries",
      "Gentle on sensitive skin",
      "Machine washable",
      "100% chemical-free — safe for children",
      "Sized by age: 4-6Y through 10-12Y",
    ],
    useCases: ["Forest play", "School nature trips", "Camping with family", "Garden play", "Hiking with parents", "Summer camps"],
    images: [
      "/images/outdoor-kids-set-01-hero-trail.jpg",
      "/images/usp-kids-set-02-flat-front.jpg",
      "/images/usp-kids-set-03-flat-jacket.jpg",
      "/images/usp-kids-set-04-flat-back.jpg",
      "/images/usp-kids-set-05-hood-detail.jpg",
      "/images/usp-kids-set-06-foot-detail.jpg",
      "/images/usp-kids-set-07-pouch.jpg",
      "/images/usp-kids-set-08-black-flat-front.jpg",
      "/images/usp-outdoor-kids-set-11-dock.jpg",
      "/images/usp-outdoor-kids-set-12-raspberries.jpg",
      "/images/usp-family-01-trail.jpg",
      "/images/usp-family-02-lake.jpg",
      "/images/usp-family-03-garden.jpg",
      "/images/usp-family-04-dock.jpg",
      "/images/usp-macro-mosquito.jpg",
      "/images/usp-macro-tick.jpg",
      "/images/usp-macro-no-see-ums.jpg",
      "/images/size-guide-kids.png",
    ],
  },

  /* ---------------- ACCESSOIRES (losse producten, geen maat/kleur) ---------------- */
  {
    id: "ba-tick-kit",
    name: "Bug Away Tick Removal Kit",
    category: "ACCESSORIES",
    simple: true,
    imageFit: "contain", // witte productfoto: volledig tonen op witte achtergrond
    price: PRICE_TICK_KIT.eur,
    prices: PRICE_TICK_KIT,
    comparePrices: COMPARE_TICK_KIT,
    badge: "New",
    desc: "A complete tick-removal kit for people and pets. Graduated twister hooks, a lever pen, precision tweezers and a tick card with built-in magnifier, all in a snap-close carry pouch. Remove ticks cleanly, head and all, in seconds.",
    longDesc: `Wearing Bug Away means most ticks never reach skin. But dogs, cats and the occasional gap happen, and when a tick does latch on, how you remove it matters. Squeeze it, twist it off or yank it and you risk leaving the head embedded or pushing its stomach contents into the bite — which is exactly what raises the odds of infection.

This kit gives you the right tool for every situation. The graduated twister hooks slide under the tick and lift it out whole with a gentle rotation, no squeezing. The lever pen does the same one-handed. The precision slant-tip tweezers grip tiny nymphs close to the skin. The tick card with a built-in magnifier tucks into a wallet for the trailhead, and the stainless fork handles the stubborn ones.

Everything lives in a slim snap-close pouch that fits a glovebox, a daypack or a kitchen drawer. Stainless steel and durable TPR, washable, reusable for years. No chemicals, nothing to run out of.

Keep one where the dog gets checked after every walk, and one wherever you head outdoors.`,
    features: [
      "Graduated twister hooks — lift the tick out whole, no squeezing",
      "One-handed tick lever pen for quick removal",
      "Precision slant-tip tweezers for tiny nymph ticks",
      "Tick card with built-in magnifier — wallet-sized for the trail",
      "Stainless steel fork for stubborn ticks",
      "Snap-close carry pouch — glovebox, daypack or drawer",
      "Safe for people, dogs, cats and other pets",
      "Stainless steel + durable TPR — washable and reusable",
      "100% chemical-free — nothing to run out of",
    ],
    whatsIncluded: [
      "Tick card with built-in magnifier",
      "Curved tick twister hook",
      "3 graduated tick-remover hooks (small, medium, large)",
      "One-handed tick lever pen",
      "Precision slant-tip tweezers",
      "Stainless steel tick fork",
      "Snap-close carry pouch",
    ],
    highlights: [
      { icon: "🐾", label: "People & pets", sub: "Safe for both" },
      { icon: "♻️", label: "Reusable", sub: "Lasts for years" },
      { icon: "🌿", label: "Chemical-free", sub: "Nothing to run out of" },
    ],
    useCases: ["Dog & cat owners", "Hiking & camping", "Gardening", "After walks in tall grass", "Travel first-aid kit", "Trailhead essential"],
    images: [
      "/images/tick-kit-hero.jpg",
      "/images/tick-kit-contents.jpg",
      "/images/tick-kit-uses.jpg",
    ],
  },
  {
    id: "ba-storage-pouch",
    name: "Bug Away Storage Pouch",
    category: "ACCESSORIES",
    simple: true,
    price: PRICE_POUCH.eur,
    prices: PRICE_POUCH,
    badge: "New",
    desc: "A sturdy drawstring pouch made to hold your complete Bug Away set. Pack it small, clip it to your bag, and your protection is always within reach — at the trailhead, the campsite or the bottom of your daypack.",
    longDesc: `Your Bug Away set only protects you when it's actually with you. That's the whole idea behind this pouch: the full set — jacket and pants — packs down into one compact bundle that lives wherever you might need it. The glovebox, your daypack, the camper, the boat.

The pouch is cut from a sturdy woven fabric with a double drawstring closure, so nothing works its way out on a bumpy trail. A loop at the top takes a carabiner or clips straight onto your backpack strap, keeping the set at hand instead of buried under your gear. And because the mesh stays packed away until you need it, it stays clean and snag-free between trips.

Reach the tall grass, pull the set out, suit up in under a minute, and stuff it back in when you're done. No folding ritual required — mesh doesn't crease.

One pouch per set is the golden rule: one in every pack, and nobody in the family walks into tick country unprotected.`,
    features: [
      "Fits a complete Bug Away set — jacket + pants",
      "Sturdy woven fabric with double drawstring closure",
      "Hanging loop — clips to a backpack or belt with a carabiner",
      "Packs small: daypack, glovebox, boat or camper",
      "Keeps the mesh clean and snag-free between trips",
      "Quick access: suit up in under a minute at the trailhead",
    ],
    whatsIncluded: [
      "1 × Bug Away storage pouch with double drawstring closure",
    ],
    highlights: [
      { icon: "🎒", label: "Always with you", sub: "Clips to any pack" },
      { icon: "🧺", label: "Fits the full set", sub: "Jacket + pants" },
      { icon: "💨", label: "Ready in seconds", sub: "No folding needed" },
    ],
    useCases: ["Hiking daypacks", "Glovebox essential", "Camping & fishing trips", "Family outings", "Boats & campers", "Travel"],
    images: [
      "/images/storage-pouch-hero.jpg",
      "/images/storage-pouch-open.jpg",
      "/images/storage-pouch-clip.jpg",
      "/images/storage-pouch-trail.jpg",
      "/images/storage-pouch-camp.jpg",
      "/images/storage-pouch-dock.jpg",
    ],
  },
  {
    id: "ba-repellent-spray",
    name: "Bug Away Natural Insect Repellent",
    category: "ACCESSORIES",
    simple: true,
    price: PRICE_SPRAY.eur,
    prices: PRICE_SPRAY,
    badge: null,
    desc: "A plant-based, DEET-free repellent spray for the skin Bug Away doesn't cover. Lemon eucalyptus and citronella keep mosquitoes and biting insects away for up to 6 hours, in a light, non-sticky mist. 120 ml.",
    longDesc: `The mesh covers most of you. This covers the rest — your face, your hands, wherever skin is exposed.

Bug Away Natural Insect Repellent is built on plant-based actives: lemon eucalyptus oil, citronella oil and isopulegol. No DEET, no synthetic solvents. It goes on as a fine, non-sticky mist and keeps mosquitoes and biting insects away for up to six hours, even as you sweat.

Shake, hold six to eight inches from the skin and spray in a sweeping motion over exposed areas. Reapply every couple of hours or after heavy sweating. It slips into a daypack, a glovebox or a jacket pocket for the moments the mesh can't reach.

External use only. Avoid eyes and mouth. Not recommended for children under 3, or for puppies and kittens under 4 months. A natural companion to Bug Away mesh, not a replacement for it.`,
    features: [
      "Plant-based, DEET-free actives — lemon eucalyptus, citronella and isopulegol",
      "Up to 6 hours of protection against mosquitoes and biting insects",
      "Light, non-sticky fine mist — comfortable on skin",
      "Works even when you're sweating",
      "120 ml (4.04 fl oz) — daypack and glovebox friendly",
      "MSDS and ISO documented",
      "For the exposed skin mesh clothing can't cover",
    ],
    specs: [
      { label: "Volume", value: "120 ml (4.04 fl oz)" },
      { label: "Active ingredients", value: "Lemon eucalyptus oil 2.5%, citronella oil 1.5%, isopulegol 0.5%" },
      { label: "Formula", value: "Plant-based, DEET-free" },
      { label: "Protection", value: "Up to 6 hours" },
      { label: "Documentation", value: "MSDS & ISO" },
      { label: "Use", value: "External use only. Not for children under 3, or puppies/kittens under 4 months" },
    ],
    highlights: [
      { icon: "🌿", label: "DEET-free", sub: "Plant-based actives" },
      { icon: "⏱️", label: "Up to 6 hours", sub: "Even when sweating" },
      { icon: "💧", label: "Non-sticky", sub: "Light fine mist" },
    ],
    useCases: ["Hiking & trail walking", "Camping", "Fishing", "Dog walking", "Backyard evenings", "Travel"],
    images: [
      "/images/repellent-lifestyle-spray.jpg",
      "/images/repellent-lifestyle-hiking.jpg",
      "/images/repellent-lifestyle-family.jpg",
    ],
  },
];

// Reviews komen uitsluitend uit Judge.me (zie src/reviews.js en api/reviews.js).
export const reviews = [];
