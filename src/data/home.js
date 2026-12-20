// Inhoud van de homepage. Teksten en beelden aanpassen = hier aanpassen.
import { webp } from '../img';

// Producttabs direct onder de hero.
export const HOME_TABS = [
  { key: 'best', label: 'Best sellers', ids: ['ba-combo-men', 'ba-combo-women', 'ba-kids-set', 'ba-jacket-women'] },
  { key: 'sets', label: 'Full sets', ids: ['ba-combo-men', 'ba-combo-women', 'ba-kids-set'] },
  { key: 'jackets', label: 'Jackets', ids: ['ba-jacket-men', 'ba-jacket-women'] },
  { key: 'pants', label: 'Pants', ids: ['ba-pants-men', 'ba-pants-women'] },
  { key: 'kids', label: 'Kids', ids: ['ba-kids-set'] },
  { key: 'accessories', label: 'Accessories', ids: ['ba-tick-kit', 'ba-storage-pouch', 'ba-repellent-spray'] },
];

// De drie kernvragen: werkt het, is het draagbaar, is het veilig.
export const BENEFITS = [
  {
    q: 'Does it actually work?',
    title: 'A barrier ticks physically can\'t get through',
    text: 'The mesh openings are smaller than 0.6 mm, finer than a no-see-um. Ticks, mosquitoes and black flies simply don\'t fit. The hood is sewn on and the foot cover is sewn onto the pants, so there is no gap at the neck or the ankle.',
    points: ['No-see-um-grade mesh, openings under 0.6 mm', 'Closed from the hood down to the foot cover', 'Works from the first minute, no drying time'],
    img: '/images/macro-tick.jpg', alt: 'A lone star tick on the outside of Bug Away mesh', pos: 'center',
  },
  {
    q: 'Can I wear it in the heat?',
    title: 'So light you forget it\'s on',
    text: 'A full set weighs about 200 grams and air moves straight through it. Wear it over a t-shirt and shorts on a warm day, or over your hiking gear. It packs into its own pocket when you don\'t need it.',
    points: ['Full set about 200 g', 'Breathable mesh, no trapped heat', 'Pulls on over your own clothes in seconds'],
    img: '/images/scene-woman-meadow.jpg', alt: 'Woman walking through a sunny mountain meadow in a white Bug Away set', pos: '62% center',
  },
  {
    q: 'Is it safe for my family?',
    title: 'Nothing on your skin. Nothing to wash out.',
    text: 'There is no DEET, no permethrin and no treatment to wear off after a few washes. The protection is the weave itself, so it\'s the same on day one as after a whole season, for adults, kids and the dog walk in between.',
    points: ['No insecticides, no sprays', 'Machine washable, protection doesn\'t fade', 'Kids sizes 4 to 12 with a safe elastic hood trim'],
    img: '/images/scene-family-backyard.jpg', alt: 'A family of four in the backyard wearing Bug Away mesh sets', pos: '44% center',
  },
];

// Review- en informatievideo's: twee breed boven, vier smal eronder.
// Een video zonder `src` toont "Video coming soon". Nieuwe video's: zet het
// bestand in public/videos en vul src (en poster) in.
export const HOME_VIDEOS = {
  big: [
    { src: '/videos/see-in-action-720.mp4', poster: '/img/see-in-action-poster.webp', caption: 'See it in action', sub: 'A live tick on the mesh, up close', pos: 'center 40%' },
    { src: '/videos/hero-1280.mp4', poster: '/img/hero-poster.webp', caption: 'Built for real days outside', sub: 'Hiking, fishing, camping, gardening', wide: true },
  ],
  small: [
    { src: '/videos/ugc-garden.mp4', clip: '/videos/ugc-garden-clip.mp4', poster: '/img/ugc-garden-poster.webp', caption: 'In the garden' },
    { src: '/videos/ugc-family.mp4', clip: '/videos/ugc-family-clip.mp4', poster: '/img/ugc-family-poster.webp', caption: 'With the kids' },
    { src: '/videos/ugc-fishing.mp4', clip: '/videos/ugc-fishing-clip.mp4', poster: '/img/ugc-fishing-poster.webp', caption: 'On the water' },
    { caption: 'On the trail', poster: webp('/images/duo-hike.jpg') },
  ],
};

// Vaste kennisblokken (getoond tot de blogartikelen geladen zijn).
export const GUIDES = [
  { href: '/how-it-works', img: '/images/how-it-works-infographic.png', cat: 'Guide', title: 'How mesh stops ticks without chemicals', meta: '4 min read' },
  { href: '/why-choose-us', img: '/images/scene-mesh-detail.jpg', cat: 'Compare', title: 'Mesh vs permethrin vs DEET: an honest comparison', meta: '6 min read' },
  { href: '/tick-safety-guide.pdf', img: '/images/scene-feet-trail.jpg', cat: 'Free guide', title: 'The tick safety guide for families', meta: 'PDF' },
];

// Seizoensboodschap voor het urgentieblok (CDC: nimfen vooral lente en zomer,
// volwassen teken van herfst tot vroege lente op elke dag boven het vriespunt).
export function season(month = new Date().getMonth()) {
  if (month >= 2 && month <= 4) return {
    tag: 'Spring tick season',
    title: 'Tick season is starting again',
    text: 'As soon as it warms up, nymph ticks become active. They are tiny, hard to spot and responsible for most bites. Gear up before your first long walk of the year.',
  };
  if (month >= 5 && month <= 7) return {
    tag: 'Peak tick season',
    title: 'Summer is peak season for nymph ticks',
    text: 'Nymph ticks are about the size of a poppy seed and most active in late spring and summer, exactly when you spend the most time outside. Cover up before you head out.',
  };
  return {
    tag: 'Fall and winter tick season',
    title: 'Adult deer ticks are active right now',
    text: 'Adult blacklegged ticks look for a host from fall into early spring, on any day above freezing. Gear up the whole family before your next hike.',
  };
}
