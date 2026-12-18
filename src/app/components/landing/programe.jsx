'use client';
import React from 'react';
import Image from 'next/image';
import { useTransitionLinkHandler } from './delve-link';
import { PROGRAMMES, RANGAVISTRA_DESCRIPTOR } from '../../lib/homepage';

// RangaVistra: four tall, full-colour programme panels (4 across on desktop, 2x2 on phones).
function ProgrammePanel({ programme }) {
  const onClick = useTransitionLinkHandler(programme.href, programme.name);
  const { dark } = programme;
  const text = dark ? 'text-[#1e1e1e]' : 'text-white';
  const subText = dark ? 'text-[#1e1e1e]/75' : 'text-white/80';
  const rule = dark ? 'bg-[#1e1e1e]/25' : 'bg-white/35';

  return (
    <a
      href={programme.href}
      onClick={onClick}
      aria-label={`${programme.name}: ${programme.description} Delve deeper`}
      className={`group relative flex flex-col items-center text-center rounded-sm overflow-hidden
        min-h-[320px] sm:min-h-[400px] md:min-h-[480px] lg:min-h-[540px] px-3 sm:px-5 pt-6 pb-5 sm:pt-8 sm:pb-7
        transition-[transform,box-shadow] duration-500 ease-out
        motion-safe:hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,0.45)]
        focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3c597B]
        ${dark ? 'border border-[#1e1e1e]/15' : ''}`}
      style={{ backgroundColor: programme.bg }}
    >
      {/* Logo: shown at (or below) its native size so it stays crisp */}
      <div className="w-full flex-1 flex items-center justify-center">
        <Image
          src={programme.logo}
          alt=""
          width={programme.logoWidth}
          height={programme.logoHeight}
          sizes="(max-width: 768px) 45vw, 22vw"
          className={`w-full h-auto object-contain max-h-[150px] sm:max-h-[200px] md:max-h-[240px] ${
            programme.key === 'collectors' ? 'max-w-[170px] md:max-w-[230px]' : 'max-w-[280px]'
          }`}
        />
      </div>

      <div className="w-full">
        <span aria-hidden="true" className={`block mx-auto mb-3 sm:mb-4 h-px w-10 ${rule}`} />
        <h3
          className={`text-lg sm:text-2xl lg:text-[1.75rem] leading-tight ${text}`}
          style={{ fontFamily: 'Rofane' }}
        >
          {programme.name}
        </h3>
        <p
          className={`mt-2 text-[11px] leading-snug sm:text-sm sm:leading-relaxed max-w-[26ch] mx-auto ${subText}`}
          style={{ fontFamily: 'Optima' }}
        >
          {programme.description}
        </p>
        <span
          aria-hidden="true"
          className={`mt-3 sm:mt-5 inline-flex items-center gap-1.5 text-[11px] sm:text-sm tracking-[0.12em] uppercase ${text}`}
          style={{ fontFamily: 'Optima' }}
        >
          Delve Deeper
          <span className="transition-transform duration-300 motion-safe:group-hover:translate-x-1">→</span>
        </span>
      </div>
    </a>
  );
}

function Programe() {
  return (
    <section
      aria-labelledby="rangavistra-heading"
      className="min-h-screen flex flex-col justify-center px-4 sm:px-8 md:px-12 lg:px-20 pt-24 pb-14 md:pt-28 md:pb-16"
    >
      <header className="text-center">
        <h2 id="rangavistra-heading" className="sr-only">RangaVistra</h2>
        <Image
          src="/images/art/rang.svg"
          alt=""
          aria-hidden="true"
          width={800}
          height={200}
          className="object-contain w-full h-[38px] sm:h-[50px] md:h-[70px] lg:h-[80px]"
        />
        <p
          className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-[#1e1e1e]/80 max-w-2xl mx-auto"
          style={{ fontFamily: 'Optima' }}
        >
          {RANGAVISTRA_DESCRIPTOR}
        </p>
      </header>

      <div className="mt-8 sm:mt-10 md:mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 w-full max-w-[1500px] mx-auto">
        {PROGRAMMES.map((p) => (
          <ProgrammePanel key={p.key} programme={p} />
        ))}
      </div>
    </section>
  );
}

export default Programe;
