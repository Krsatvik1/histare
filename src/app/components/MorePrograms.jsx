import Image from 'next/image';
import Link from 'next/link';
import { programs as programData, programOrder } from './program/programData';

// "More from RangaVistra": the other three programs, in a fixed order so nothing pops in
// or reorders after the page loads (it used to shuffle in an effect after mount).
const tiles = {
  collectors: { image: '/images/art/Rect.webp' },
  erbe: { image: '/images/landing/ERBE.webp' },
  vitrine: { image: '/images/landing/VITRINE.webp' },
  now: { image: '/images/landing/NOW.webp' },
};

export default function MorePrograms({ currentProgram }) {
  const current = programData[currentProgram];
  const sectionBg = current ? current.color : '#2B3730';
  const light = currentProgram === 'now';
  const others = programOrder.filter((id) => id !== currentProgram).map((id) => programData[id]);

  return (
    <section
      aria-labelledby="more-programs-title"
      className="snap-start min-h-[100svh] w-full flex flex-col items-center justify-center px-6 md:px-20 py-24"
      style={{ backgroundColor: sectionBg }}
    >
      <h2
        id="more-programs-title"
        className={`text-4xl md:text-5xl text-center mb-12 md:mb-16 ${light ? 'text-[#2B3730]' : 'text-white'}`}
        style={{ fontFamily: 'Playfair Display' }}
      >
        More from RangaVistra
      </h2>

      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 max-w-6xl w-full">
        {others.map((program) => (
          <li key={program.id}>
            <Link href={program.href} className="group block focus-visible:outline-none">
              <div
                className={`rounded-xl overflow-hidden aspect-[558/370] sm:aspect-square flex items-center justify-center p-6 md:p-8 shadow-lg transition-transform duration-300 group-hover:scale-[1.03] group-focus-visible:ring-2 ${
                  light ? 'group-focus-visible:ring-[#2B3730]' : 'group-focus-visible:ring-white'
                } ${light ? 'ring-1 ring-black/5' : 'ring-1 ring-white/15 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]'}`}
                style={{ backgroundColor: program.color }}
              >
                <Image
                  src={tiles[program.id].image}
                  alt={program.name}
                  width={558}
                  height={370}
                  sizes="(max-width: 640px) 90vw, 30vw"
                  className="object-contain w-full h-full"
                />
              </div>
              <p
                className={`mt-4 text-sm md:text-base leading-relaxed text-center px-2 ${light ? 'text-[#2B3730]/75' : 'text-white/70'}`}
                style={{ fontFamily: 'Optima' }}
              >
                {program.oneLiner}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
