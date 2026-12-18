// Client point 33: exactly one Vision, one Mission and one Purpose, shown as
// three linked circles. Statements are distilled from the page's earlier copy.
export const framework = [
  {
    key: 'vision',
    label: 'Vision',
    // DRAFT copy — Histare to confirm
    statement:
      "To become a global leader in the business of art and design, preserving, celebrating and reimagining India's artistic and cultural legacy.",
  },
  {
    key: 'mission',
    label: 'Mission',
    // DRAFT copy — Histare to confirm
    statement:
      "To connect India's vast artistic heritage with discerning patrons worldwide, fostering an ecosystem where creativity thrives and creators are empowered.",
  },
  {
    key: 'purpose',
    label: 'Purpose',
    // DRAFT copy — Histare to confirm
    statement:
      "To preserve India's artistic legacy and share its creators' masterpieces with the world, intertwining tradition with innovation for generations to come.",
  },
];

// The four aims, verbatim from the earlier Mission copy.
export const aims = [
  { title: 'Promote Innovation', text: 'Reimagine traditional art forms through contemporary design interventions to ensure their continued relevance.' },
  { title: 'Empower Creators', text: 'Offer platforms and resources to artisans and designers, enabling them to sustain their practices and achieve global recognition.' },
  { title: 'Foster Sustainability', text: 'Embed environmentally conscious practices into every aspect of our work, from art production to curation.' },
  { title: 'Drive Collaboration', text: 'Build partnerships with stakeholders across industries to expand the reach and impact of Indian art and design.' },
];

const NAVY = '#3c597B';
const CX = [160, 480, 800];

export function FrameworkTriad() {
  return (
    <div className="w-full">
      {/* Tablet and up: three overlapping circles drawn in one hairline SVG */}
      <svg
        viewBox="0 0 960 400"
        overflow="visible"
        className="hidden md:block w-full h-auto overflow-visible"
        role="img"
        aria-label="Three linked circles: Vision, Mission and Purpose"
      >
        {CX.map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy="180" r="172" fill="none" stroke={NAVY} strokeWidth="1" strokeOpacity="0.55" />
            <text
              x={cx}
              y="160"
              textAnchor="middle"
              fill={NAVY}
              style={{ fontFamily: 'Rofane', fontStyle: 'italic', fontSize: 26 }}
            >
              The
            </text>
            <text x={cx} y="208" textAnchor="middle" fill={NAVY} style={{ fontFamily: 'Rofane', fontSize: 46 }}>
              {framework[i].label}
            </text>
            {/* hairline drop to the statement below */}
            <line x1={cx} y1="352" x2={cx} y2="400" stroke={NAVY} strokeWidth="1" strokeOpacity="0.4" />
          </g>
        ))}
        {/* nodes where the circles meet */}
        <circle cx="320" cy="180" r="4" fill={NAVY} fillOpacity="0.7" />
        <circle cx="640" cy="180" r="4" fill={NAVY} fillOpacity="0.7" />
      </svg>

      <ol className="hidden md:grid grid-cols-3 mt-6">
        {framework.map((f) => (
          <li key={f.key} className="text-center px-4 lg:px-6">
            <span className="sr-only">The {f.label}: </span>
            <p className="text-base lg:text-lg leading-snug text-[#1e1e1e] max-w-[30ch] mx-auto" style={{ fontFamily: 'Optima' }}>
              {f.statement}
            </p>
          </li>
        ))}
      </ol>

      {/* Phones: circles stacked on a vertical hairline */}
      <ol className="md:hidden flex flex-col items-center">
        {framework.map((f, i) => (
          <li key={f.key} className="flex flex-col items-center text-center">
            <div className="w-32 h-32 rounded-full border border-[#3c597B]/55 flex flex-col items-center justify-center text-[#3c597B]" style={{ fontFamily: 'Rofane' }}>
              <span className="italic text-base leading-none">The</span>
              <span className="text-2xl leading-tight">{f.label}</span>
            </div>
            <span aria-hidden="true" className="w-px h-6 bg-[#3c597B]/40" />
            <p className="text-base leading-snug text-[#1e1e1e] max-w-[32ch]" style={{ fontFamily: 'Optima' }}>
              {f.statement}
            </p>
            {i < framework.length - 1 && <span aria-hidden="true" className="w-px h-10 bg-[#3c597B]/40 my-4" />}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function FrameworkAims() {
  return (
    <ol className="w-full grid grid-cols-1 md:grid-cols-4" aria-label="What we aim to do">
      {aims.map((a, i) => {
        const first = i === 0;
        const last = i === aims.length - 1;
        return (
          <li key={a.title} className="relative pl-12 pb-10 md:pl-0 md:pb-0 last:pb-0">
            {/* phone: vertical rule */}
            <span
              aria-hidden="true"
              className={`md:hidden absolute left-[15px] w-px bg-[#3c597B]/30 ${first ? 'top-4' : 'top-0'} ${last ? 'h-4' : 'bottom-0'}`}
            />
            <span
              aria-hidden="true"
              className="md:hidden absolute left-0 top-0 w-8 h-8 rounded-full border border-[#3c597B]/70 bg-[#F3F0ED] flex items-center justify-center text-xs text-[#3c597B]"
              style={{ fontFamily: 'Optima' }}
            >
              {String(i + 1).padStart(2, '0')}
            </span>

            {/* desktop: horizontal rule with a numbered node */}
            <div className="hidden md:flex items-center mb-8" aria-hidden="true">
              <span className={`h-px flex-1 ${first ? 'bg-transparent' : 'bg-[#3c597B]/30'}`} />
              <span className="w-10 h-10 rounded-full border border-[#3c597B]/70 flex items-center justify-center text-sm text-[#3c597B] shrink-0" style={{ fontFamily: 'Optima' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={`h-px flex-1 ${last ? 'bg-transparent' : 'bg-[#3c597B]/30'}`} />
            </div>

            <div className="md:text-center md:px-4">
              <h3 className="text-xl md:text-2xl text-[#3c597B] leading-tight" style={{ fontFamily: 'Rofane' }}>
                {a.title}
              </h3>
              <p className="mt-2 text-base leading-snug text-[#1e1e1e]" style={{ fontFamily: 'Optima' }}>
                {a.text}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
