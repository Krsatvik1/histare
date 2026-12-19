import { programs } from '../components/program/programData';
// Homepage selections and one-line descriptions, kept in one place so Histare can
// swap works, images and copy without touching the components.
//
// Every string marked `// DRAFT copy — Histare to confirm` was drafted from existing
// site copy (program pages, /unveiling) and Histare's May 2026 plan. Histare has not
// signed these off yet.
//
// Artworks: `catalogueId` is the work's id in src/app/works/data/artworks.js, so the
// "View the work" link resolves to /works/<catalogueId>. The fields are copied here
// (not imported) to keep the 73-work catalogue out of the homepage bundle.

/* ------------------------------------------------------------------ */
/* RangaVistra: the four programmes                                    */
/* ------------------------------------------------------------------ */

// DRAFT copy — Histare to confirm
export const RANGAVISTRA_DESCRIPTOR =
  'Four programmes through which Histare carries Indian art from the private collection to the public stage.';

export const PROGRAMMES = [
  {
    key: 'collectors',
    name: "Collectors' Affaire",
    href: '/collectors',
    logo: '/Collectors_ Affaire logo.png',
    logoWidth: 2084,
    logoHeight: 2084,
    bg: '#2B3730',
    dark: false,
    // One-liner shared with the program page (components/program/programData.js).
    description: programs.collectors.oneLiner,
  },
  {
    key: 'erbe',
    name: 'The ERBE Project',
    href: '/erbe',
    logo: '/images/landing/ERBE.webp',
    logoWidth: 558,
    logoHeight: 370,
    bg: '#6B2134',
    dark: false,
    // One-liner shared with the program page (components/program/programData.js).
    description: programs.erbe.oneLiner,
  },
  {
    key: 'vitrine',
    name: 'The Vitrine',
    href: '/vitrine',
    logo: '/images/landing/VITRINE.webp',
    logoWidth: 558,
    logoHeight: 370,
    bg: '#0E2B4C',
    dark: false,
    // One-liner shared with the program page (components/program/programData.js).
    description: programs.vitrine.oneLiner,
  },
  {
    key: 'now',
    name: 'Now and Beyond',
    href: '/now',
    logo: '/images/landing/NOW.webp',
    logoWidth: 558,
    logoHeight: 370,
    bg: '#FFFFFF',
    dark: true,
    // One-liner shared with the program page (components/program/programData.js).
    description: programs.now.oneLiner,
  },
];

/* ------------------------------------------------------------------ */
/* Arthakya: selected 2D works shown on the homepage                   */
/* ------------------------------------------------------------------ */

// DRAFT copy — Histare to confirm
export const ARTHAKYA_DESCRIPTION =
  'A curated collection of two-dimensional art, from Indian masters to the new voices.';

// Order = display order. Swap freely; keep to 2D works (sculpture belongs to Navankalpa).
// Note: Sunil Das and Thukral & Tagra only exist as small (≈320 px) images on the site,
// so they will look soft when enlarged. Replace `img` when high-res files arrive.
export const ARTHAKYA_SELECTED = [
  {
    id: 'souza',
    catalogueId: 35,
    img: '/images/art/hires/35.JPG',
    author: 'F.N. Souza',
    title: 'Untitled',
    medium: 'Gouache on paper pasted on board',
    size: '21.5 x 14.5 in',
    year: '1950',
  },
  {
    id: 'ramachandran',
    catalogueId: 37,
    img: '/images/art/hires/37.JPG',
    author: 'A. Ramachandran',
    title: 'Girl with Water Hyacinth',
    medium: 'Oil on canvas',
    size: '46 x 36 in',
    year: '2012',
  },
  {
    id: 'sunil-das',
    catalogueId: 43,
    img: '/images/art/hourse.png',
    author: 'Sunil Das',
    title: 'Untitled',
    medium: 'Mixed media on paper',
    size: '30 x 22 in',
    year: '2005',
  },
  {
    id: 'dhiraj-choudhury',
    catalogueId: 8,
    img: '/images/art/hires/8.webp',
    author: 'Dhiraj Choudhury',
    title: 'Untitled',
    medium: 'Wash on paper',
    size: '36 x 36 in',
    year: '2005',
  },
  {
    id: 'thukral-tagra',
    catalogueId: 44,
    img: '/images/art/shell.png',
    author: 'Thukral & Tagra',
    title: 'Dominus Aeris Coloeus XIII',
    medium: 'Oil on canvas',
    size: '60 x 60 in',
    year: '2017',
  },
  {
    id: 'meenakshi-setia',
    catalogueId: 11,
    img: '/images/art/hires/11.JPG',
    author: 'Meenakshi Setia',
    title: 'Home Grown: A Living Map of Hope',
    medium: 'Acrylic on canvas',
    size: '39.5 x 35.7 in',
    year: '2025',
  },
];

/* ------------------------------------------------------------------ */
/* Navankalpa                                                          */
/* ------------------------------------------------------------------ */

// DRAFT copy — Histare to confirm
export const NAVANKALPA_DESCRIPTION =
  'Large-format sculpture in marble, brass, bronze and copper, conceived for institutions.';

/* ------------------------------------------------------------------ */
/* Highlights: five images shown whole (never cropped)                 */
/* ------------------------------------------------------------------ */

// DRAFT copy — Histare to confirm
export const HIGHLIGHTS_TITLE = 'Highlights';
// DRAFT copy — Histare to confirm
export const HIGHLIGHTS_DESCRIPTION = 'A few moments from the Histare dossier, shown in full.';

// width/height = the file's real pixel size, so next/image reserves the right space.
export const HIGHLIGHTS = [
  {
    src: '/images/art/hires/18.webp',
    // Catalogue record (works/data/artworks.js) shown in the same work pop-up as the carousel.
    work: {"catalogueId": 18, "artist": "Rinku Chauhan", "title": "Silent Network", "medium": "Paper Mache, Iron, Rice Paper", "size": "48 in x 108 in x 6 in", "year": "2025", "images": ["/images/art/hires/18.webp", "/images/art/hires/18A.webp"]},
    width: 2048,
    height: 1365,
    alt: 'Rinku Chauhan, Silent Network, a wall sculpture of linked papier-mâché forms, 2025',
    caption: 'Rinku Chauhan, Silent Network, 2025',
    label: 'Navankalpa',
  },
  {
    src: '/images/art/hires/34.webp',
    // Catalogue record (works/data/artworks.js) shown in the same work pop-up as the carousel.
    work: {"catalogueId": 34, "artist": "Toral Pandya", "title": "With In", "medium": "Woodcut Print on Acid free paper", "size": "42 in x 42 in", "year": "2025", "images": ["/images/art/hires/34.webp"]},
    width: 1448,
    height: 2048,
    alt: 'Toral Pandya, With In, a circular woodcut print in coral and blue, 2025',
    caption: 'Toral Pandya, With In, 2025',
    label: 'Arthakya',
  },
  {
    src: '/Erbe Project Photos/DSC07786.jpg',
    width: 760,
    height: 507,
    alt: 'Two Kathak dancers in purple performing at The ERBE Project exhibition',
    caption: 'Kathak at The ERBE Project, 2024',
    label: 'The ERBE Project',
  },
  {
    src: '/images/art/hires/69.jpg',
    // Catalogue record (works/data/artworks.js) shown in the same work pop-up as the carousel.
    work: {"catalogueId": 69, "artist": "Chameli Ramachandran", "title": "Untitled", "medium": "Chinese Ink & Watercolour on Paper", "size": "15 in x 11 in", "year": "2020", "images": ["/images/art/hires/69.jpg"]},
    width: 1539,
    height: 2048,
    alt: 'Chameli Ramachandran, Untitled, Chinese ink and watercolour on paper showing a pink peony',
    caption: 'Chameli Ramachandran, Untitled, 2020',
    label: 'Arthakya',
  },
  {
    src: '/images/art/hires/25.jpg',
    // Catalogue record (works/data/artworks.js) shown in the same work pop-up as the carousel.
    work: {"catalogueId": 25, "artist": "Santosh Jain", "title": "Divine Radiance", "medium": "Mixed Media on Archival Monet", "size": "28 in x 54 in", "year": "2016", "images": ["/images/art/hires/25.jpg"]},
    width: 2048,
    height: 1067,
    alt: 'Santosh Jain, Divine Radiance, a mixed-media panorama of classical figures, 2016',
    caption: 'Santosh Jain, Divine Radiance, 2016',
    label: 'Arthakya',
  },
];

/* ------------------------------------------------------------------ */
/* Unveiling Histare: infographic                                      */
/* ------------------------------------------------------------------ */

// Distilled from the /unveiling text; node titles and lines are drafts, reusing its phrases.
// DRAFT copy — Histare to confirm
export const UNVEILING_TITLE = 'From Heritage to Legacy';
// DRAFT copy — Histare to confirm
export const UNVEILING_INTRO = "We don't just curate art; we nurture stories that span generations.";

export const UNVEILING_STEPS = [
  {
    // DRAFT copy — Histare to confirm
    title: 'Heritage',
    line: 'The artistry that has shaped us, preserved so that it resonates with the future.',
  },
  {
    // DRAFT copy — Histare to confirm
    title: 'Stories',
    line: "In an artisan's hands, a story passed down: a memory of a time and place.",
  },
  {
    // DRAFT copy — Histare to confirm
    title: 'Connections',
    line: 'Between cultures, between creators and admirers, between past and future.',
  },
  {
    // DRAFT copy — Histare to confirm
    title: 'Tradition & Innovation',
    line: 'A space where the two coexist, and art is something we feel.',
  },
  {
    // DRAFT copy — Histare to confirm
    title: 'Legacy',
    line: 'Carried forward with the same passion and care, for generations to come.',
  },
];

/* ------------------------------------------------------------------ */
/* Partners                                                            */
/* ------------------------------------------------------------------ */

// Headline partners: larger, static row. `logo: null` = no logo file on the site yet,
// so the name is set as a text wordmark (Sotheby's, Artsy). Add a file and set `logo`.
export const HEADLINE_PARTNERS = [
  { name: 'Forbes', logo: '/images/partnership/forbes.png' },
  { name: 'Mercedes-Benz', logo: '/images/partnership/mercedes.png' },
  { name: 'INTACH', logo: '/images/partnership/intach.png' },
  { name: 'IGNCA', logo: '/images/partnership/ignca.png' },
  { name: 'The Economic Times', logo: '/images/partnership/economic_times.png' },
  { name: "Sotheby's", logo: null },
  { name: 'Artsy', logo: null },
];

// DRAFT copy — Histare to confirm
export const PARTNERS_DESCRIPTION =
  'Institutions, brands and media who have stood with Histare in championing Indian art.';

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

// DRAFT copy — Histare to confirm
export const TESTIMONIALS_DESCRIPTION = 'In the words of those who have walked alongside us.';
