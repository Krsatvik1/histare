import Image from 'next/image';

// Standard logo lock-up for every program page (revision points 6, 7 and 20).
// The four logo files are all 558 x 370 with the program name drawn into the artwork, so the
// logo box below is identical on every page and the name is not printed a second time (it is
// given to screen readers as the page's h1). Gaps are fixed: logo -> tagline -> one-liner.
// The logo sits in the upper third of the screen, clear of the fixed navbar.

export default function ProgramLockup({ program, nextId = 'gallery' }) {
  const light = program.theme === 'light';
  const taglineColor = light ? 'text-[#2B3730]' : 'text-white/90';
  const lineColor = light ? 'text-[#2B3730]/70' : 'text-white/65';
  const rule = light ? 'bg-[#2B3730]/30' : 'bg-white/35';

  return (
    <section
      className="snap-start relative w-full min-h-[100svh] flex flex-col items-center px-6 pt-28 sm:pt-32 md:pt-[14vh] pb-24"
      style={{ backgroundColor: program.color }}
    >
      <h1 className="sr-only">{program.name}</h1>

      <div className="flex flex-col items-center text-center w-full">
        {/* Identical logo box on all four pages: 558:370, max 440px wide. */}
        <div className="relative w-[min(78vw,440px)] aspect-[558/370]">
          <Image
            src={program.logo.src}
            alt=""
            fill
            sizes="(max-width: 564px) 78vw, 440px"
            loading="eager"
            fetchPriority="high"
            className="object-contain"
          />
        </div>

        <p
          className={`mt-8 md:mt-10 text-xl sm:text-2xl md:text-3xl leading-snug tracking-wide ${taglineColor}`}
          style={{ fontFamily: 'Playfair Display' }}
        >
          {program.tagline.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </p>

        <span aria-hidden="true" className={`mt-6 md:mt-7 block h-px w-12 ${rule}`} />

        <p
          className={`mt-6 md:mt-8 max-w-md text-sm sm:text-base md:text-lg leading-relaxed ${lineColor}`}
          style={{ fontFamily: 'Optima' }}
        >
          {program.oneLiner}
        </p>
      </div>

      {/* Scroll cue to the gallery / next section */}
      <a
        href={`#${nextId}`}
        aria-label="Scroll to the next section"
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 p-3 rounded-full transition-opacity opacity-60 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-1 ${light ? 'text-[#2B3730]' : 'text-white'}`}
      >
        <svg width="18" height="28" viewBox="0 0 18 28" fill="none" aria-hidden="true">
          <path d="M9 1v24M2 18l7 7 7-7" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </a>
    </section>
  );
}
