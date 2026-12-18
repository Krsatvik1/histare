import Image from 'next/image';

const NAVY = '#3c597B';

// ---------------------------------------------------------------------------
// Timeline data (client point 32).
// `photo` is the image shown at each node. No portraits of these people exist
// yet, so each node uses an existing site image as an agreed stand-in
// (`photoIsStandIn: true`). To use a real portrait later, drop the file in
// /public/images/history/ and change `photo`, `photoAlt` and `photoIsStandIn`.
// ---------------------------------------------------------------------------
export const timeline = [
  {
    year: '1930s',
    title: 'Roshan Lal Sita Ram',
    text: 'Founded by the family of Late Smt. Roop Rani Seth Vadehra and Late Shri Sita Ram Vadehra.',
    photo: '/images/art/peacocks.png',
    photoAlt: 'Traditional Indian folk painting of peacocks and flowers',
    photoIsStandIn: true,
  },
  {
    year: '2019',
    title: 'The Histare Group',
    // DRAFT copy — Histare to confirm
    text: 'Established by the late Smt. Simran Wahi Vadehra to honour this cultural heritage and carry it forward into the future.',
    photo: '/images/art/chanchal-chakrabarti-tree-of-life.png',
    photoAlt: 'Tree of Life, an artwork by Chanchal Chakrabarti',
    photoIsStandIn: true,
  },
  {
    year: 'Today',
    // DRAFT copy — Histare to confirm
    title: 'A Living Legacy',
    // DRAFT copy — Histare to confirm
    text: "A vibrant continuation dedicated to the growth and preservation of India's artisanal traditions, where tradition and innovation coexist.",
    photo: '/Erbe Project Photos/DSC07783.jpg',
    photoAlt: 'Dancers performing at The Erbe Project, New Delhi, 2024',
    photoIsStandIn: true,
  },
];

// People strip. `photo: null` renders an initials monogram; set a path to show a portrait.
export const people = [
  {
    name: 'Late Smt. Roop Rani Seth Vadehra',
    monogram: 'RR',
    // DRAFT copy — Histare to confirm
    role: 'Founding family, Roshan Lal Sita Ram',
    photo: null,
  },
  {
    name: 'Late Shri Sita Ram Vadehra',
    monogram: 'SR',
    // DRAFT copy — Histare to confirm
    role: 'Founding family, Roshan Lal Sita Ram',
    photo: null,
  },
  {
    name: 'Late Smt. Simran Wahi Vadehra',
    monogram: 'SW',
    // DRAFT copy — Histare to confirm
    role: 'Founder, The Histare Group (2019)',
    photo: null,
  },
];

export function HistoryTimeline() {
  return (
    <ol className="w-full grid grid-cols-1 md:grid-cols-3" aria-label="Histare timeline">
      {timeline.map((item, i) => {
        const first = i === 0;
        const last = i === timeline.length - 1;
        return (
          <li key={item.year} className="relative pl-10 pb-14 md:pl-0 md:pb-0 last:pb-0">
            {/* Phone: vertical rule + node */}
            <span
              aria-hidden="true"
              className={`md:hidden absolute left-[7px] w-px bg-[#3c597B]/30 ${first ? 'top-3' : 'top-0'} ${last ? 'h-3' : 'bottom-0'}`}
            />
            <span
              aria-hidden="true"
              className="md:hidden absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border border-[#3c597B] bg-[#F3F0ED]"
            />

            <p className="md:hidden text-3xl text-[#3c597B] mb-4 leading-none" style={{ fontFamily: 'Rofane' }}>
              {item.year}
            </p>

            <div className="md:px-5 lg:px-7">
            <div className="relative w-full aspect-[4/5] max-w-[340px] md:max-w-none overflow-hidden bg-[#e9e4de]">
              <Image
                src={item.photo}
                alt={item.photoAlt}
                fill
                loading="lazy"
                sizes="(min-width: 768px) 30vw, 340px"
                className="object-cover"
              />
            </div>
            </div>

            {/* Desktop: horizontal rule with a node under each photo */}
            <div className="hidden md:flex items-center my-8" aria-hidden="true">
              <span className={`h-px flex-1 ${first ? 'bg-transparent' : 'bg-[#3c597B]/30'}`} />
              <span className="w-[15px] h-[15px] rounded-full border border-[#3c597B] bg-[#F3F0ED] shrink-0" />
              <span className={`h-px flex-1 ${last ? 'bg-transparent' : 'bg-[#3c597B]/30'}`} />
            </div>

            <div className="mt-5 md:mt-0 md:text-center md:px-5 lg:px-7">
              <p className="hidden md:block text-4xl lg:text-5xl text-[#3c597B] leading-none" style={{ fontFamily: 'Rofane' }}>
                {item.year}
              </p>
              <h3 className="md:mt-4 text-lg md:text-xl text-[#3c597B] italic" style={{ fontFamily: 'Rofane' }}>
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-snug text-[#1e1e1e] max-w-[34ch] md:mx-auto" style={{ fontFamily: 'Optima' }}>
                {item.text}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function PeopleStrip() {
  return (
    <ul className="w-full grid grid-cols-1 sm:grid-cols-3 gap-y-10 sm:gap-x-8" aria-label="The people behind Histare">
      {people.map((p) => (
        <li key={p.name} className="flex flex-col items-center text-center">
          <div
            className="relative w-28 h-28 md:w-36 md:h-36 rounded-full border border-[#3c597B]/60 flex items-center justify-center overflow-hidden"
            style={{ color: NAVY }}
          >
            {p.photo ? (
              <Image src={p.photo} alt={`Portrait of ${p.name}`} fill loading="lazy" sizes="144px" className="object-cover" />
            ) : (
              <>
                {/* inner hairline ring for a monogram-seal feel */}
                <span aria-hidden="true" className="absolute inset-[6px] rounded-full border border-[#3c597B]/20" />
                <span aria-hidden="true" className="text-3xl md:text-4xl italic tracking-wide" style={{ fontFamily: 'Rofane' }}>
                  {p.monogram}
                </span>
              </>
            )}
          </div>
          <p className="mt-5 text-base md:text-lg text-[#3c597B] max-w-[22ch]" style={{ fontFamily: 'Rofane' }}>
            {p.name}
          </p>
          <p className="mt-1 text-sm text-[#1e1e1e]/75" style={{ fontFamily: 'Optima' }}>
            {p.role}
          </p>
        </li>
      ))}
    </ul>
  );
}
