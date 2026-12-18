'use client';
import React from 'react';
import DelveLink from './delve-link';
import { UNVEILING_TITLE, UNVEILING_INTRO, UNVEILING_STEPS } from '../../lib/homepage';

// Unveiling Histare as a line diagram: five connected nodes, heritage → legacy.
// Horizontal on desktop, a vertical path on phones. Lines are drawn with SVG/CSS;
// labels are HTML so they stay legible at 375px.

function Node({ index }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="relative z-10 w-14 h-14 lg:w-16 lg:h-16 shrink-0 bg-[#3c597B] rounded-full"
    >
      <circle cx="32" cy="32" r="30" fill="none" stroke="#F3F0ED" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="32" cy="32" r="22" fill="#F3F0ED" />
      <text
        x="32"
        y="33"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="16"
        fill="#3c597B"
        style={{ fontFamily: 'Rofane' }}
      >
        {['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][index] ?? index + 1}
      </text>
    </svg>
  );
}

export default function UnveilingInfographic() {
  const steps = UNVEILING_STEPS;

  return (
    <section
      aria-labelledby="unveiling-infographic-heading"
      className="bg-[#3c597B] text-[#F3F0ED] min-h-screen flex flex-col justify-center px-6 sm:px-10 md:px-14 lg:px-20 pt-24 pb-16 md:pt-28 md:pb-20"
    >
      <header className="text-center max-w-3xl mx-auto">
        <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#F3F0ED]/70" style={{ fontFamily: 'Optima' }}>
          Unveiling Histare
        </p>
        <h2
          id="unveiling-infographic-heading"
          className="mt-3 text-4xl sm:text-5xl md:text-6xl"
          style={{ fontFamily: 'Rofane' }}
        >
          {UNVEILING_TITLE}
        </h2>
        <p className="mt-4 text-base md:text-lg italic text-[#F3F0ED]/85" style={{ fontFamily: 'Optima' }}>
          {UNVEILING_INTRO}
        </p>
      </header>

      {/* Desktop (lg+): horizontal path */}
      <ol className="hidden lg:grid relative mt-20 max-w-6xl w-full mx-auto list-none p-0" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {/* the connecting line, from first node centre to last */}
        <span
          aria-hidden="true"
          className="absolute top-8 h-px bg-[#F3F0ED]/45"
          style={{ left: `${50 / steps.length}%`, right: `${50 / steps.length}%` }}
        />
        {/* small chevrons between nodes show the direction of travel */}
        {steps.slice(0, -1).map((_, i) => (
          <svg
            key={`chev-${i}`}
            aria-hidden="true"
            viewBox="0 0 10 10"
            className="absolute top-8 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5"
            style={{ left: `${((i + 1) / steps.length) * 100}%` }}
          >
            <path d="M3 1 L7 5 L3 9" fill="none" stroke="#F3F0ED" strokeOpacity="0.7" strokeWidth="1" />
          </svg>
        ))}
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-col items-center text-center px-3 lg:px-5">
            <Node index={i} />
            <h3 className="mt-5 text-xl lg:text-2xl leading-tight" style={{ fontFamily: 'Rofane' }}>
              {s.title}
            </h3>
            <span aria-hidden="true" className="block mt-3 h-px w-6 bg-[#F3F0ED]/40" />
            <p className="mt-3 text-sm lg:text-[15px] leading-relaxed text-[#F3F0ED]/80" style={{ fontFamily: 'Optima' }}>
              {s.line}
            </p>
          </li>
        ))}
      </ol>

      {/* Phones and tablets: vertical path */}
      <ol className="lg:hidden relative mt-10 md:mt-14 max-w-md w-full mx-auto list-none p-0">
        <span aria-hidden="true" className="absolute left-7 top-7 bottom-7 w-px bg-[#F3F0ED]/45" />
        {steps.map((s, i) => (
          <li key={s.title} className={`relative flex gap-5 items-start ${i < steps.length - 1 ? 'pb-7' : ''}`}>
            <Node index={i} />
            <div className="pt-2.5">
              <h3 className="text-xl leading-tight" style={{ fontFamily: 'Rofane' }}>
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#F3F0ED]/80" style={{ fontFamily: 'Optima' }}>
                {s.line}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12 md:mt-16 flex justify-center">
        <DelveLink href="/unveiling" label="Unveiling Histare" tone="light" />
      </div>
    </section>
  );
}
