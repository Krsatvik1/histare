// Arthakya / Navankalpa collection data (points 25–31).
//
// The catalogue (./artworks.js, auto-generated) is split by medium:
//   - Arthakya  = every 2D work (Painting, Works on Paper, Printmaking, Mixed Media,
//                 Digital, Photography) + the homepage masters that are not in the catalogue.
//   - Navankalpa = the catalogue's Sculpture works + the large commissioned works / videos
//                 from the homepage Navankalpa strip.
// The homepage strips (components/landing/art.jsx + work.jsx) are copied here rather than
// imported, so the homepage can be restructured without breaking these pages.

import artworks from './artworks';

export const SCULPTURE = 'Sculpture';

// Point 27: one public status vocabulary. The catalogue says "Sold out"; the site shows "Sold".
export const statusLabel = (availability) => {
  if (!availability) return null;
  if (availability === 'Sold out') return 'Sold';
  return availability;
};

// Which collection page a catalogue work belongs to (used for "Back" links).
export const collectionFor = (work) =>
  work && work.mediumCategory === SCULPTURE
    ? { href: '/navankalpa', label: 'Navankalpa' }
    : { href: '/arthakya', label: 'Arthakya' };

// Seventeen catalogue works only have small spreadsheet thumbnails. Where the homepage
// strip holds a larger photograph of the same work, show that instead (each pair checked
// side by side; #21 and #41 were rejected: different object / mirrored image).
const DISPLAY_IMAGE_OVERRIDES = {
  6: ['/images/art/chanchal-chakrabarti-tree-of-life.png'],
  9: [
    '/images/art/jitendra-thorat-1.png',
    '/images/art/jitendra-thorat-2.png',
    '/images/art/jitendra-thorat-3.png',
    '/images/art/jitendra-thorat-4.png',
  ],
  38: ['/images/art/man.png'],
  39: ['/images/art/green.png'],
  40: ['/images/art/purple.png'],
  42: ['/images/art/bird.png'],
  43: ['/images/art/hourse.png'],
  44: ['/images/art/shell.png'],
};

export const displayImages = (work) => {
  if (!work) return [];
  if (DISPLAY_IMAGE_OVERRIDES[work.id]) return DISPLAY_IMAGE_OVERRIDES[work.id];
  if (Array.isArray(work.images) && work.images.length) return work.images;
  return work.image ? [work.image] : [];
};

// Sources under ~700 px. The collection pages cap their display box (see WorkMedia) so these
// are not blown up 3–4×. Replace with proper photography when it arrives.
const LOW_RES_IMAGES = new Set([
  '/images/art/hourse.png',
  '/images/art/green.png',
  '/images/art/shell.png',
  '/images/art/purple.png',
  '/images/art/man.png',
  '/images/art/bird.png',
  '/images/art/brown.png',
  '/images/art/browntwo.png',
  '/images/art/diamond.png',
  '/images/art/blackheart.png',
  '/images/art/deer.png',
  '/images/art/peacocks.png',
  '/images/nava/flower5.png',
  '/images/nava/black.png',
  '/images/nava/gold.png',
  '/images/nava/w1.png',
  '/images/nava/overview.png',
  '/images/nava/tree.png',
  '/images/nava/white.png',
  '/images/nava/red.png',
  '/images/nava/w11.png',
]);

const isLowRes = (w) =>
  Boolean(w.video) || // the commission videos are 320 px wide
  (w.images || []).some((src) => src.startsWith('/images/art/works/') || LOW_RES_IMAGES.has(src));

// Normalise a catalogue work into the shape both collection pages render.
const fromCatalogue = (w) => ({
  key: `w${w.id}`,
  id: w.id,
  href: `/works/${w.slug}`,
  title: w.title,
  artist: w.artist,
  medium: w.medium,
  size: w.size,
  year: w.yearLabel || (w.year ? String(w.year) : ''),
  status: statusLabel(w.availability),
  caption: w.note || '',
  mediumCategory: w.mediumCategory,
  images: displayImages(w),
});

/* ------------------------------------------------------------------ */
/* Arthakya                                                             */
/* ------------------------------------------------------------------ */

// Masters lead the collection, in this order; the rest of the catalogue follows by id.
const MASTER_IDS = [35, 37, 43, 39, 44, 41, 36, 40, 38, 42, 50];

// Homepage Arthakya masters that are NOT in the catalogue. They carry no status, caption or
// detail page, so those fields stay empty (nothing is invented). mediumCategory was assigned
// by hand so the medium filter can include them.
const HOMEPAGE_ONLY_MASTERS = [
  {
    key: 'h-mashe-1',
    title: 'Untitled',
    artist: 'Vijay Sada Shiv Mashe',
    medium: 'Cow dung and acrylic on raw canvas',
    size: '36 in x 45 in',
    mediumCategory: 'Painting',
    images: ['/images/art/brown.png'],
  },
  {
    key: 'h-mashe-2',
    title: 'Untitled',
    artist: 'Vijay Sada Shiv Mashe',
    medium: 'Cow dung and acrylic on raw canvas',
    size: '37 in x 44.5 in',
    mediumCategory: 'Painting',
    images: ['/images/art/browntwo.png'],
  },
  {
    key: 'h-jivya-mashe',
    title: 'Untitled',
    artist: 'Sada Shiv Jivya Mashe',
    medium: 'Cow dung and acrylic on raw canvas',
    size: '79.5 in x 54 in',
    mediumCategory: 'Painting',
    images: ['/images/art/diamond.png'],
  },
  {
    key: 'h-hashmi',
    title: 'Tilka: By the Mango Tree',
    artist: 'Zareena Hashmi', // spelling as on the homepage — Histare to confirm
    medium: 'Woodcut on paper',
    size: '12.5 in x 9.75 in',
    mediumCategory: 'Printmaking',
    images: ['/images/art/blackheart.png', '/images/art/clover.png', '/images/art/cocnut.png'],
  },
  {
    key: 'h-rudhan-devi-1',
    // The homepage lists this work as "Peacocks" too (same metadata as the next one).
    // Shown as Untitled until Histare confirms its title and size.
    title: 'Untitled',
    artist: 'Rudhan Devi',
    medium: 'Natural earth ochre colours on handmade paper',
    size: '40 in x 56 in',
    mediumCategory: 'Works on Paper',
    images: ['/images/art/deer.png'],
  },
  {
    key: 'h-rudhan-devi-2',
    title: 'Peacocks',
    artist: 'Rudhan Devi',
    medium: 'Natural earth ochre colours on handmade paper',
    size: '40 in x 56 in',
    mediumCategory: 'Works on Paper',
    images: ['/images/art/peacocks.png'],
  },
  {
    key: 'h-gurcharan-singh',
    title: 'Untitled',
    artist: 'Dr. Gurcharan Singh',
    medium: 'Acrylic on canvas',
    size: '24 in x 24 in',
    mediumCategory: 'Painting',
    images: ['/images/art/gurcharan-singh-untitled.png'],
  },
].map((w) => ({ id: null, year: '', status: null, caption: '', ...w, href: `/works/${w.key}` }));

const twoD = artworks.filter((w) => w.mediumCategory !== SCULPTURE);
const masters = MASTER_IDS.map((id) => twoD.find((w) => w.id === id)).filter(Boolean);
const rest = twoD.filter((w) => !MASTER_IDS.includes(w.id));

export const ARTHAKYA_WORKS = [
  ...masters.map(fromCatalogue),
  ...HOMEPAGE_ONLY_MASTERS,
  ...rest.map(fromCatalogue),
].map((w) => ({ ...w, lowRes: isLowRes(w) }));

// Filter chips, in a sensible reading order, only for categories that have works.
export const ARTHAKYA_FILTERS = [
  'Painting',
  'Works on Paper',
  'Mixed Media',
  'Printmaking',
  'Photography',
  'Digital',
]
  .map((cat) => ({ label: cat, count: ARTHAKYA_WORKS.filter((w) => w.mediumCategory === cat).length }))
  .filter((f) => f.count > 0);

/* ------------------------------------------------------------------ */
/* Navankalpa                                                           */
/* ------------------------------------------------------------------ */

// Commissioned works from the homepage Navankalpa strip, with typos corrected
// ("Respledent", "Lauzuli", "scupted") and sizes written in one format.
// These are commissions, so status reads "Commissioned" rather than a sale state.
const COMMISSIONS = [
  {
    key: 'c-dancing-across-time',
    title: 'Dancing Across Time',
    medium: 'Statuario marble, semi-precious lapis, merino wool, mother of pearl and silk threads',
    size: '8 ft (H)',
    video: '/images/landing/elephant.webm',
    poster: '/images/landing/elephant.png',
  },
  {
    key: 'c-pathways-to-liberation',
    title: 'Pathways to Liberation',
    medium: 'Stainless steel, high-quality oil-based paint',
    size: '12 ft (H)',
    images: ['/images/nava/flower5.png'],
  },
  {
    key: 'c-symphonic-splendour',
    title: 'Symphonic Splendour',
    medium: 'Nero Marquina marble, pure brass wire',
    size: '10 ft (L) x 8 ft (W)',
    images: ['/images/nava/black.png'],
  },
  {
    key: 'c-ethereal-echoes',
    title: 'Ethereal Echoes',
    medium: 'Brass and bronze',
    size: '18 ft (H)',
    video: '/images/nava/flower.webm',
    poster: '/images/nava/flower.png',
  },
  {
    key: 'c-generational-wisdom',
    title: 'Generational Wisdom',
    medium: 'Copper-brass wire on marble',
    size: '9 ft (H) x 5 ft (W)',
    images: ['/images/nava/gold.png'],
  },
  {
    key: 'c-transcendent-peace',
    title: 'Transcendent Peace',
    medium: 'Bianco Laza GL marble',
    size: '6 ft (H) x 4 ft (W)',
    images: ['/images/nava/w1.png'],
  },
  {
    key: 'c-euphoric-revelry-marble',
    title: 'Euphoric Revelry',
    medium: 'Nero Marquina marble, pure brass wire, lapis lazuli',
    size: '8 ft (H) x 4 ft (W)',
    images: ['/images/nava/overview.png'],
  },
  {
    key: 'c-moments-of-opulence',
    title: 'The Moments of Opulence',
    medium: 'Copper-brass wire on marble',
    size: '6 ft (H) x 10 ft (W)',
    images: ['/images/nava/tree.png'],
  },
  {
    key: 'c-resplendent-vistas',
    title: 'Resplendent Vistas',
    medium: 'Pashmina wool and muga silk',
    size: '9 ft (L) x 11 ft (W)',
    images: ['/images/nava/white.png'],
  },
  {
    // A second work titled "Euphoric Revelry" on the homepage — Histare to confirm.
    key: 'c-euphoric-revelry-textile',
    title: 'Euphoric Revelry',
    medium: 'Natural dyes with pigments ground from stones, leaves, flowers and roots',
    size: '10 ft (L) x 10 ft (W)',
    images: ['/images/nava/red.png', '/images/nava/overview2.png'],
  },
  {
    key: 'c-temporal-drift',
    title: 'Temporal Drift',
    medium: 'Hand-sculpted natural driftwood',
    size: '10 in',
    year: '2024',
    caption: 'Produced for the 5th Nadi Utsav, 2024.',
    images: ['/images/nava/w11.png'],
  },
  {
    key: 'c-dining-banqueting',
    title: 'The Dining & Banqueting Culture',
    medium: 'Charcoal and acrylic colour on archival paper',
    size: '',
    video: '/images/nava/dining.webm',
  },
].map((w) => ({
  id: null,
  artist: '',
  year: '',
  status: 'Commissioned',
  caption: '',
  mediumCategory: 'Commission',
  images: [],
  video: null,
  poster: null,
  ...w,
  href: `/works/${w.key}`,
}));

export const NAVANKALPA_WORKS = [
  ...COMMISSIONS,
  ...artworks.filter((w) => w.mediumCategory === SCULPTURE).map((w) => ({ video: null, poster: null, ...fromCatalogue(w) })),
].map((w) => ({ ...w, lowRes: isLowRes(w) }));

/* ------------------------------------------------------------------ */
/* Works outside the catalogue (homepage-only masters, commissions)    */
/* ------------------------------------------------------------------ */

// Every listed artwork has its own page: catalogue works at /works/<slug>, these at
// /works/<key>. Returns the work plus the collection it belongs to, or null.
export const collectionOnlyWork = (key) => {
  const master = HOMEPAGE_ONLY_MASTERS.find((w) => w.key === key);
  if (master) return { work: master, collection: { href: '/arthakya', label: 'Arthakya' }, list: HOMEPAGE_ONLY_MASTERS };
  const commission = COMMISSIONS.find((w) => w.key === key);
  if (commission) return { work: commission, collection: { href: '/navankalpa', label: 'Navankalpa' }, list: COMMISSIONS };
  return null;
};
