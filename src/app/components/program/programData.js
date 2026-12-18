// Single source of content for the four RangaVistra program pages
// (/collectors, /erbe, /vitrine, /now). Pages stay thin: they read their entry here and
// render the shared components in components/program/.
//
// Page order (approved, round 2): lock-up -> full-screen gallery -> concept note on velvet
// -> intro -> The Chronicles (editions by date) -> Delve Deeper -> More programs -> footer.
//
// Every string marked `// DRAFT copy — Histare to confirm` was written by us from the
// existing site copy; Histare has not supplied it yet.

export const ERBE_VIDEO_ID = '2EZ-XA0q_yo';

export const programs = {
  collectors: {
    id: 'collectors',
    name: "Collectors' Affaire",
    href: '/collectors',
    // Page colour; `velvet` is the base for the velvet sections (concept note, Delve Deeper).
    color: '#2B3730',
    velvet: '#2B3730',
    theme: 'dark',
    logo: { src: '/images/program/collectors.webp', width: 558, height: 370 },
    tagline: ['Find. Collect. Admire.'],
    // DRAFT copy — Histare to confirm
    oneLiner: "Honouring the collectors and institutions who keep India's art in trust.",
    conceptNote: [
      // DRAFT copy — Histare to confirm
      "The Collectors' Affaire mark gathers a fan of open hands, finely drawn and filled with ornament, around a crowned centre. The hands are the collector's: they find, they receive and they hold, and then they open again to share. Every line within them stands for a work kept in trust, and the blackletter name recalls the bookplates and seals by which great collections have long been known.",
      // DRAFT copy — Histare to confirm
      'The tagline follows the collector’s own path. To find the work, to collect it with care, and to admire it, and in doing so to invite others to admire it too.',
    ],
    intro: [
      "Collectors' Affaire stands as a tribute to the guardians of art, whether individual collectors or esteemed institutions. It is a heartfelt homage to those who preserve and share their collections with boundless passion. Step into a world where distinguished art collectors command attention, showcasing masterpieces curated over lifetimes. This is an odyssey of collection, revelation, and research, they continue to inspire. The platform spotlights seasoned collectors, artists, and enthusiasts, delving into the rich stories and cultural significance within each piece. Join us in honoring these custodians of creativity — the keepers of meaning and legacy within every stroke and sculpture. Together, we celebrate their unwavering commitment and the enduring spirit that enriches our collective artistic journey.",
    ],
    // Only one image exists for this program (no event photographs in the repo).
    slides: [
      {
        type: 'image',
        src: '/images/program/maya-red.png',
        width: 316,
        height: 473,
        alt: "Maya by Rajiv Kumar, acrylic on canvas, previewed at the first Collectors' Affaire",
        caption: 'Maya — Rajiv Kumar',
      },
    ],
    editions: [
      {
        date: '2017-05',
        dateLabel: 'May 2017',
        paragraphs: [
          "In May 2017, the Collectors' Affaire was launched in a collaborative effort hosted by Dolly Jain Singh and Namrata Mumtaz Singh. This exhibition showcased a stunning display of rare pashmina shawls and exquisite chintzes, complemented by contemporary artworks that celebrated the richness of Indian craftsmanship.",
          "A special highlight of the evening was the preview of 'Maya,' a captivating piece by artist Rajiv Kumar, housed under the patronage of Rakesh Malhotra. This striking piece brought together art enthusiasts and collectors, fostering an atmosphere of appreciation for the intricate beauty of traditional and modern artistry.",
        ],
        artwork: {
          src: '/images/program/maya-red.png',
          width: 316,
          height: 473,
          alt: 'Maya by Rajiv Kumar',
          details: [
            ['Artist', 'Rajiv Kumar'],
            ['Title', 'Maya'],
            ['Medium', 'Acrylic on Canvas'],
            ['Size', '91.4 W x 152.4 H x 0.5 D cm'],
          ],
        },
      },
    ],
    delve: {
      href: '/arthakya',
      // DRAFT copy — Histare to confirm
      blurb: 'Step into Arthakya, where the works behind our programmes are kept and shown.',
    },
  },

  erbe: {
    id: 'erbe',
    name: 'The Erbe Project',
    href: '/erbe',
    color: '#6B2134',
    velvet: '#6B2134',
    theme: 'dark',
    logo: { src: '/images/program/erbe.webp', width: 558, height: 370 },
    tagline: ['A Thousand Journeys of a Million Stories'],
    // DRAFT copy — Histare to confirm
    oneLiner: "Celebrating India's artisan families as custodians of its oldest creative traditions.",
    conceptNote: [
      // DRAFT copy — Histare to confirm
      'Erbe means heritage: an inheritance handed from one generation to the next. The mark sets the name within an ornate gilded frame, the kind usually reserved for the masterpieces on a gallery wall, to say that the work of India’s artisan families belongs there too. The frame is carved by hand, as their work is, and the space within it is left open for their stories.',
      // DRAFT copy — Histare to confirm
      'A Thousand Journeys of a Million Stories speaks of the lives behind each piece. Every craft has travelled through generations of hands, and every hand carries a story of its own.',
    ],
    intro: [
      "The Erbe Project unfolds as a testament to India's artisan families across generations, revealing their profound stories through a rare collection of masterpieces crafted with sustainable materials and ancient techniques. This smart initiative aims to redefine the narrative surrounding these families, transforming perceived helplessness into recognition as custodians of India's oldest creative traditions. By re-evaluating Indian craft and folk arts, curating master artisans, and integrating contemporary design interventions, the project fosters a deep appreciation for visual and performing folk art and craft. It aspires to cultivate a new generation of connoisseurs who honor and preserve the cultural richness embodied in every stitch, stroke, and melody, thus perpetuating the enduring legacy of India's artistic heritage.",
    ],
    slides: [
      { type: 'image', src: '/Erbe Project Photos/DSC07393.jpg', width: 760, height: 507, alt: 'The Erbe Project, 14 September 2024 — photograph 1' },
      { type: 'image', src: '/Erbe Project Photos/DSC07408.jpg', width: 760, height: 507, alt: 'The Erbe Project, 14 September 2024 — photograph 2' },
      {
        type: 'video',
        youtubeId: ERBE_VIDEO_ID,
        title: 'The Erbe Project with Mercedes-Benz — film',
        poster: { src: '/Erbe Project Photos/DSC07783.jpg', width: 760, height: 507 },
      },
      { type: 'image', src: '/Erbe Project Photos/DSC07759.jpg', width: 760, height: 1140, alt: 'The Erbe Project, 14 September 2024 — photograph 3' },
      { type: 'image', src: '/Erbe Project Photos/DSC07783.jpg', width: 760, height: 507, alt: 'The Erbe Project, 14 September 2024 — photograph 4' },
      { type: 'image', src: '/Erbe Project Photos/DSC07786.jpg', width: 760, height: 507, alt: 'The Erbe Project, 14 September 2024 — photograph 5' },
      { type: 'image', src: '/Erbe Project Photos/DSC07896.jpg', width: 760, height: 507, alt: 'The Erbe Project, 14 September 2024 — photograph 6' },
    ],
    editions: [
      {
        date: '2024-09-14',
        dateLabel: '14 September 2024',
        paragraphs: [
          'In the unfolding tapestry of time, 14th September 2024 marked the inception of a significant chapter with The Erbe Project. This moment invited contemplation and engagement, heralding new possibilities and explorations that beckoned the curious and the discerning alike. It served as a canvas upon which innovation and tradition intertwined, poised to resonate with diverse narratives and aspirations.',
        ],
        // The six event photographs and the film live in the gallery above; repeat three here
        // so the edition is illustrated where it is read.
        images: [
          { src: '/Erbe Project Photos/DSC07393.jpg', width: 760, height: 507, alt: 'The Erbe Project, 14 September 2024' },
          { src: '/Erbe Project Photos/DSC07759.jpg', width: 760, height: 1140, alt: 'The Erbe Project, 14 September 2024' },
          { src: '/Erbe Project Photos/DSC07896.jpg', width: 760, height: 507, alt: 'The Erbe Project, 14 September 2024' },
        ],
      },
    ],
    delve: {
      href: '/unveiling',
      // DRAFT copy — Histare to confirm
      blurb: 'Discover the larger story of Histare, and the heritage this project carries forward.',
    },
  },

  vitrine: {
    id: 'vitrine',
    name: 'The Vitrine',
    href: '/vitrine',
    color: '#0E2B4C',
    velvet: '#0E2B4C',
    theme: 'dark',
    logo: { src: '/images/program/vitrine.webp', width: 558, height: 370 },
    tagline: ['Crafting a Legacy of Indian Art', 'Pre Modern, Modern & Contemporary'],
    // DRAFT copy — Histare to confirm
    oneLiner: 'Indian art across its eras, from the pre-modern to the contemporary, in conversation.',
    conceptNote: [
      // DRAFT copy — Histare to confirm
      'A vitrine is a glass display case: the place where precious things are kept, protected and shown. The mark is built from two interlocking squares, turned against one another into an eight-pointed star, like panes of glass catching the light from every side. Its geometry nods to the mandala and to the gallery frame alike, holding many movements, schools and generations within a single form.',
      // DRAFT copy — Histare to confirm
      'The tagline sets out the promise: to craft a legacy of Indian art across the pre-modern, the modern and the contemporary, and to show each in the light of the others.',
    ],
    intro: [
      'The Vitrine emerges as a visionary platform, seamlessly weaving together India’s rich tapestry of pre-modern, modern, and contemporary art. This smart program transcends time and genre, curating a vibrant narrative that celebrates the evolution of Indian artistry. From the pioneering movements of Group 1890 and the Bengal School to the avant-garde expressions of Neo Tantric and Narrative Group artists, it explores diverse artistic landscapes. Embracing post-independent movements like the Bombay Progressive Artists’ Group and Delhi Silpi Chakra, The Vitrine amplifies the intersection of art and activism. It illuminates late 19th-century academic realists and their nationalist ethos, alongside the spiritual essence of Chola mandala art. Through curated exhibitions and dialogues, The Vitrine fosters a deeper understanding and appreciation of India’s artistic heritage, uniting past and present voices in a harmonious dialogue. This initiative invites audiences to reflect, engage, and rediscover the profound cultural narratives embedded within India’s artistic journey.',
    ],
    // main.png and bottom.png are the September 2018 (Marwah Studios) photographs that also
    // appear inside the vitrine2018.png collage.
    slides: [
      { type: 'image', src: '/images/program/vitrine2019.png', width: 937, height: 445, alt: 'The Vitrine, December 2019: contemporary Indian art with live European-Indian fusion performance', caption: 'December 2019' },
      { type: 'image', src: '/images/program/main.webp', width: 937, height: 639, alt: 'The Vitrine with Marwah Studios, September 2018: the lighting of the lamp', caption: 'September 2018' },
      { type: 'image', src: '/images/program/bottom.webp', width: 947, height: 485, alt: 'Works shown at The Vitrine, September 2018', caption: 'September 2018' },
      { type: 'image', src: '/images/program/vitrine2018.png', width: 934, height: 337, alt: 'The Vitrine with Marwah Studios, September 2018', caption: 'September 2018' },
    ],
    editions: [
      {
        date: '2018-09',
        dateLabel: 'September 2018',
        paragraphs: [
          'September 2018 heralded a transformative moment with the unveiling of The Vitrine in collaboration with Marwah Studios. This event sparked introspection and dialogue, opening doors to a myriad of opportunities and insights that captivated the curious and the discerning. It transformed into a dynamic space where contemporary Indian art flourished, weaving together a rich narrative that echoed a diverse array of experiences and aspirations.',
        ],
        images: [{ src: '/images/program/vitrine2018.png', width: 934, height: 337, alt: 'The Vitrine with Marwah Studios, September 2018' }],
      },
      {
        date: '2019-12',
        dateLabel: 'December 2019',
        paragraphs: [
          'In December 2019, a pivotal chapter emerged with the introduction of The Vitrine. This occasion encouraged reflection and interaction, ushering in a realm of possibilities and discoveries that appealed to both the inquisitive and the perceptive. It became a vibrant platform where contemporary Indian art converged with European-Indian fusion live performances, creating a rich tapestry that resonated with a multitude of stories and ambitions.',
        ],
        images: [{ src: '/images/program/vitrine2019.png', width: 937, height: 445, alt: 'The Vitrine, December 2019' }],
      },
    ],
    delve: {
      href: '/arthakya',
      // DRAFT copy — Histare to confirm
      blurb: 'Step into Arthakya, where the works behind our programmes are kept and shown.',
    },
  },

  now: {
    id: 'now',
    name: 'Now and Beyond',
    href: '/now',
    color: '#FFFFFF',
    // A white page cannot carry a convincing velvet, so the velvet takes the deep indigo-violet
    // at the dark end of the logo's red-to-indigo gradient.
    velvet: '#2E1F4F',
    theme: 'light',
    logo: { src: '/images/program/now.webp', width: 558, height: 370 },
    tagline: ['A window into different worlds', 'The ultimate postmodernism'],
    // DRAFT copy — Histare to confirm
    oneLiner: 'Nurturing the creators of tomorrow, through art made with technology and new media.',
    conceptNote: [
      // DRAFT copy — Histare to confirm
      'The Now and Beyond mark sets the name inside a broken circle of moving arcs, caught as if mid-turn. The circle is never closed: it is a window rather than a wall, open to the worlds beyond it. The name is written by hand, a human gesture at the heart of a practice shaped by technology, and its colour travels from a warm red to deep indigo, the present shading into what comes next.',
      // DRAFT copy — Histare to confirm
      'A window into different worlds; the ultimate postmodernism. This is a programme without a fixed form, where artists are as free to choose the medium as the message.',
    ],
    intro: [
      'Now and Beyond emerges as a visionary platform dedicated to nurturing creators of tomorrow through tech-based artistic expressions. This smart program celebrates complete artistic independence, empowering artists to explore new frontiers in New Media, Digital Art, Sonic Art, Interactive Art, Video Installations, Multimedia, Meta Media, Digital Sculpture, Experimental Cinema, and beyond. By bridging the gap between tradition and innovation, Now and Beyond inspires a new generation of visionaries to redefine artistic boundaries and reshape cultural narratives. It envisions a dynamic landscape where creativity flourishes through interactive experiences, pushing the limits of expression and inviting audiences to engage deeply with evolving forms of artistic expression. Through curated exhibitions and immersive showcases, Now and Beyond invites us to envision a future where art transcends mediums, forging connections and sparking conversations that resonate far beyond the present moment.',
    ],
    // No Now and Beyond photographs or events exist in the repo yet: no gallery, no Chronicles.
    slides: [],
    editions: [],
    delve: {
      href: '/unveiling',
      // DRAFT copy — Histare to confirm
      blurb: 'Discover the larger story of Histare, and where this programme is heading.',
    },
  },
};

export const programOrder = ['collectors', 'erbe', 'vitrine', 'now'];

// Editions numbered by date: earliest = Edition 1. Dates are ISO-like ("2018-09").
export function sortEditions(editions = []) {
  return [...editions].sort((a, b) => String(a.date).localeCompare(String(b.date)));
}
