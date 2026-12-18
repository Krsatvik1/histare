import Image from 'next/image';
import { sortEditions } from './programData';

// The Chronicles, shown in full on the page (revision point 24): no +/- toggles, no new page.
// Editions are numbered by date, earliest = Edition 1, divided by a horizontal rule.

function EditionImages({ images, light }) {
  if (!images || images.length === 0) return null;
  if (images.length === 1) {
    const img = images[0];
    return (
      <Image
        src={img.src}
        alt={img.alt}
        width={img.width}
        height={img.height}
        sizes="(max-width: 768px) 100vw, 760px"
        className="mt-10 block h-auto w-full max-w-[760px]"
      />
    );
  }
  return (
    <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
      {images.map((img, i) => (
        <div key={i} className={`relative aspect-[4/5] overflow-hidden ${light ? 'bg-black/5' : 'bg-black/15'}`}>
          <Image src={img.src} alt={img.alt} fill sizes="(max-width: 640px) 100vw, 260px" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

function Artwork({ artwork, light }) {
  return (
    <figure className="mt-10 flex flex-col sm:flex-row items-start gap-6 sm:gap-10">
      <Image
        src={artwork.src}
        alt={artwork.alt}
        width={artwork.width}
        height={artwork.height}
        sizes="(max-width: 640px) 70vw, 250px"
        className="block h-auto w-[70%] max-w-[250px] sm:w-[250px] shadow-[0_25px_60px_-25px_rgba(0,0,0,0.6)]"
      />
      <figcaption>
        <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-sm md:text-[15px]" style={{ fontFamily: 'Optima' }}>
          {artwork.details.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className={`font-semibold ${light ? 'text-[#2B3730]' : 'text-white'}`}>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </figcaption>
    </figure>
  );
}

export default function Chronicles({ program }) {
  const editions = sortEditions(program.editions);
  if (editions.length === 0) return null;
  const light = program.theme === 'light';
  const muted = light ? 'text-[#2B3730]/75' : 'text-white/70';

  return (
    <section
      id="chronicles"
      aria-labelledby="chronicles-title"
      className={`snap-start w-full px-6 sm:px-10 pt-28 pb-24 md:pt-32 md:pb-28 ${light ? 'text-[#1e1e1e]' : 'text-white/85'}`}
      style={{ backgroundColor: program.color }}
    >
      <div className="mx-auto w-full max-w-5xl">
        <h2
          id="chronicles-title"
          className={`text-4xl md:text-5xl text-center ${light ? 'text-[#2B3730]' : 'text-white'}`}
          style={{ fontFamily: 'Rofane' }}
        >
          <span className="italic font-normal">The</span> <span className="font-normal">Chronicles</span>
        </h2>

        <ol className="mt-16 md:mt-20">
          {editions.map((ed, i) => (
            <li key={ed.date}>
              {i > 0 && <hr className={`my-16 md:my-20 border-t ${light ? 'border-[#2B3730]/20' : 'border-white/25'}`} />}
              <article className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
                <header className="md:col-span-3">
                  <h3
                    className={`text-2xl md:text-3xl ${light ? 'text-[#2B3730]' : 'text-white'}`}
                    style={{ fontFamily: 'Rofane' }}
                  >
                    Edition {i + 1}
                  </h3>
                  <p className={`mt-2 text-[13px] uppercase tracking-[0.18em] ${muted}`} style={{ fontFamily: 'Optima' }}>
                    {ed.dateLabel}
                  </p>
                </header>
                <div className="md:col-span-9">
                  <div className="space-y-5 text-[15px] md:text-base leading-relaxed hyphens-auto max-w-2xl" style={{ fontFamily: 'Optima' }}>
                    {ed.paragraphs.map((para, j) => (
                      <p key={j}>{para}</p>
                    ))}
                  </div>
                  {ed.artwork && <Artwork artwork={ed.artwork} light={light} />}
                  <EditionImages images={ed.images} light={light} />
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
