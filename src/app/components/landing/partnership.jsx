'use client';
import React from 'react';
import Image from 'next/image';
import { HEADLINE_PARTNERS, PARTNERS_DESCRIPTION } from '../../lib/homepage';

// Everyone else: smaller logos in a continuous marquee. Headline partners (Forbes,
// Mercedes-Benz, INTACH, IGNCA, The Economic Times, Sotheby's, Artsy) are NOT repeated here.
const marqueeLogos = [
  { file: 'iaf.png', name: 'IAF' },
  { file: 'lazy_cocktails.png', name: 'Lazy Cocktails' },
  { file: 'gff.png', name: 'GFF' },
  { file: 'marwah_studios.png', name: 'Marwah Studios' },
  { file: 'mirage.png', name: 'Mirage' },
  { file: 'zee_5.png', name: 'ZEE5' },
  { file: 'toi.png', name: 'The Times of India' },
  { file: 'yahoo.png', name: 'Yahoo' },
  { file: 'hindustan_times.png', name: 'Hindustan Times' },
  { file: 'taksim.png', name: 'Taksim' },
  { file: 'my_money.png', name: 'My Money' },
  { file: 'rampur.png', name: 'Rampur' },
  { file: 'habitat_for_humanity.png', name: 'Habitat for Humanity India' },
  { file: 'domov.png', name: 'Domov' },
  { file: 'lex_favios.png', name: 'Lex Favios' },
  { file: 'swan_chambers.png', name: 'Swan Chambers' },
  { file: 'the_asian_age.png', name: 'The Asian Age' },
  { file: 'iiad.png', name: 'Indian Institute of Art & Design' },
  { file: 'live_mint.png', name: 'Mint' },
  { file: 'ani.png', name: 'ANI' },
  { file: 'the_print.png', name: 'ThePrint' },
  { file: 'johnny_walker.png', name: 'Johnnie Walker' },
  { file: 'deccan_chronicle.png', name: 'Deccan Chronicle' },
  { file: 'veritaz.png', name: 'Veritaz' },
  { file: 'pot.png', name: 'POT' },
  { file: 'jicg.png', name: 'JICG' },
  { file: 'asavari.png', name: 'Asavari' },
];

// Split into two rows that scroll in opposite directions.
const half = Math.ceil(marqueeLogos.length / 2);
const rowA = marqueeLogos.slice(0, half);
const rowB = marqueeLogos.slice(half);

function Wordmark({ name }) {
  // Text stand-in for partners with no logo file yet (Sotheby's, Artsy).
  const isSothebys = name.toLowerCase().startsWith('sotheby');
  return (
    <span
      className="flex items-center justify-center w-full h-full text-[#1e1e1e]"
      style={{
        fontFamily: isSothebys ? 'Playfair Display, serif' : 'Optima, sans-serif',
        fontSize: isSothebys ? 'clamp(1.15rem, 2.6vw, 2rem)' : 'clamp(1.25rem, 2.8vw, 2.2rem)',
        letterSpacing: isSothebys ? '0.01em' : '-0.01em',
        fontWeight: isSothebys ? 500 : 600,
      }}
    >
      {name}
    </span>
  );
}

function Partnership() {
  return (
    <section
      aria-labelledby="partners-heading"
      className="bg-[#F3F0ED] pt-24 pb-16 px-4 md:px-0 min-h-screen flex flex-col items-center justify-center text-center overflow-hidden"
    >
      <h2
        id="partners-heading"
        className="text-3xl sm:text-4xl md:text-5xl text-[#3c597B]"
        style={{ fontFamily: 'Rofane' }}
      >
        <span className="italic font-normal">Our</span>{' '}
        <span className="font-normal">Partners</span>{' '}
        <span className="italic font-normal">and</span>{' '}
        <span className="font-normal">Associates</span>
      </h2>
      <p className="mt-4 text-sm sm:text-base md:text-lg text-[#1e1e1e]/75 max-w-xl px-4" style={{ fontFamily: 'Optima' }}>
        {PARTNERS_DESCRIPTION}
      </p>

      {/* Headline partners: larger and static */}
      <ul
        aria-label="Headline partners"
        className="mt-10 md:mt-14 w-full max-w-5xl px-2 md:px-10 flex flex-wrap justify-center items-center gap-y-2 md:gap-y-4 list-none"
      >
        {HEADLINE_PARTNERS.map((p) => (
          <li key={p.name} className="w-[33%] sm:w-[25%] max-w-[220px] px-1 sm:px-3 aspect-[4/3] flex items-center justify-center">
            {p.logo ? (
              <Image
                src={p.logo}
                alt={p.name}
                width={400}
                height={300}
                sizes="(max-width: 640px) 33vw, 220px"
                className="object-contain w-full h-full"
              />
            ) : (
              <Wordmark name={p.name} />
            )}
          </li>
        ))}
      </ul>

      <div className="mt-8 md:mt-12 w-full flex items-center gap-4 max-w-5xl px-6" aria-hidden="true">
        <span className="flex-1 h-px bg-[#3c597B]/20" />
        <span className="text-[11px] tracking-[0.25em] uppercase text-[#3c597B]/70" style={{ fontFamily: 'Optima' }}>
          and associates
        </span>
        <span className="flex-1 h-px bg-[#3c597B]/20" />
      </div>

      {/* Everyone else: smaller, scrolling */}
      <div className="mt-6 w-full opacity-90">
        {/* Three copies per row, translated by one copy per loop, so a single set is never
            narrower than the viewport (no gap at the seam on wide screens). Rendered inline so
            the scoped styles below apply. */}
        {[
          { logos: rowA, direction: 'left' },
          { logos: rowB, direction: 'right' },
        ].map(({ logos, direction }) => (
          <div key={direction} className={`marquee marquee-${direction}`}>
            <div className="track">
              {[0, 1, 2].map((copy) =>
                logos.map((logo) => (
                  <div className="logo" key={`${copy}-${logo.file}`} aria-hidden={copy > 0 ? true : undefined}>
                    <Image
                      src={`/images/partnership/${logo.file}`}
                      alt={copy > 0 ? '' : logo.name}
                      width={400}
                      height={300}
                      sizes="96px"
                      className="object-contain w-[64px] h-[48px] md:w-[88px] md:h-[66px]"
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .marquee {
          width: 100%;
          overflow: hidden;
          position: relative;
        }
        .marquee .track {
          display: flex;
          width: max-content;
          animation-duration: 70s;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .marquee-left .track {
          animation-name: partners-left;
        }
        .marquee-right .track {
          animation-name: partners-right;
        }
        .marquee .logo {
          flex-shrink: 0;
          margin: 0 0.35rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        @keyframes partners-left {
          from { transform: translateX(0); }
          to { transform: translateX(-33.3333%); }
        }
        @keyframes partners-right {
          from { transform: translateX(-33.3333%); }
          to { transform: translateX(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee .track { animation: none; }
          .marquee { overflow-x: auto; }
        }
      `}</style>
    </section>
  );
}

export default Partnership;
