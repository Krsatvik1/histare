// DRAFT copy — Histare to confirm. Drafted only from facts already on the site
// (erbe/page.jsx, media/page.jsx, the homepage testimonials).
//
// Post format: plain data, no CMS and no markdown parser. `blocks` is rendered in order:
//   { type: 'p', text }                    paragraph
//   { type: 'h2', text }                   section heading
//   { type: 'quote', text, cite }          pull quote
//   { type: 'image', src, alt, caption, width, height }

const post = {
  slug: 'the-erbe-project-launch',
  title: 'A Thousand Journeys of a Million Stories: The ERBE Project Begins',
  date: '2024-09-14', // ISO date, used for sorting
  dateLabel: '14 September 2024', // shown as written, so there is no time-zone drift
  author: 'Histare',
  summary:
    "On 14 September 2024 Histare launched The ERBE Project, a celebration of India's artisan families and the traditions they carry.",
  cover: {
    src: '/Erbe Project Photos/DSC07393.jpg',
    alt: 'The gallery set for The ERBE Project, with framed works on the walls and seating for guests',
    width: 760,
    height: 507,
  },
  blocks: [
    {
      type: 'p',
      text: "On 14 September 2024, Histare opened a new chapter with the launch of The ERBE Project. The launch invited contemplation and conversation, and set out an ambition we have held for a long time: to look again at India's craft and folk traditions, and at the families who have kept them alive across generations.",
    },
    {
      type: 'h2',
      text: 'Custodians, not bystanders',
    },
    {
      type: 'p',
      text: "Too often, artisan families are spoken of with sympathy rather than respect. The ERBE Project sets out to change that narrative. Through a rare collection of works made with sustainable materials and age-old techniques, it presents these families as what they are: custodians of some of India's oldest creative traditions.",
    },
    {
      type: 'image',
      src: '/Erbe Project Photos/DSC07759.jpg',
      alt: 'Two guests at The ERBE Project in front of the event backdrop',
      caption: 'The ERBE Project, 14 September 2024.',
      width: 760,
      height: 1140,
    },
    {
      type: 'p',
      text: 'The ERBE Project brings together master artisans, contemporary design and live performance. Its exhibition placed Warli painting alongside Khakhan, the batik of Kachchh, presented with students of the Indian Institute of Art and Design to mark 2024–25 as the International Year of Batik. A Kathak performance carried the same conversation between tradition and the present into movement, and a dialogue on sustainable practice in craft asked how these traditions can thrive in the years ahead.',
    },
    {
      type: 'quote',
      text: 'Each exhibition segment was thoughtfully curated, and the performances brought alive the cultural heritage of our country.',
      cite: 'Preeti Singh, Art Connoisseur',
    },
    {
      type: 'h2',
      text: 'A new generation of connoisseurs',
    },
    {
      type: 'p',
      text: 'The ERBE Project is not a single exhibition but a continuing programme. By re-evaluating Indian craft and folk art, curating master artisans and introducing considered design interventions, it hopes to cultivate a new generation of connoisseurs who value the cultural richness held in every stitch, stroke and melody, and who will help carry that legacy forward.',
    },
    {
      type: 'image',
      src: '/Erbe Project Photos/DSC07896.jpg',
      alt: 'A group of guests gathered in front of The ERBE Project backdrop',
      width: 760,
      height: 507,
    },
    {
      type: 'p',
      text: 'We are grateful to every artisan, partner and guest who joined us. This is where a thousand journeys begin.',
    },
  ],
  related: { href: '/erbe', label: 'Explore The ERBE Project' },
};

export default post;
