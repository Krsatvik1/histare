'use client';

import React from 'react';
import Footer from '../components/footerblank';
import { useTransition } from '../context/TransitionContext';
import WorkDetails from '../works/WorkDetails';
import WorkMedia from '../works/WorkMedia';
import { NAVANKALPA_WORKS } from '../works/data/collections';

// DRAFT copy — Histare to confirm (point 30: Navankalpa concept explanation)
const CONCEPT = [
  "Navankalpa is Histare's practice in large-format sculpture and bespoke commission. Each work begins with its material: Statuario and Nero Marquina marble, brass and bronze, copper wire, driftwood and silk, chosen for the way it holds light, weight and time. Artists and artisans work alongside our design team so that the material leads the narrative and a form in stone or metal can speak at architectural scale.",
  'These are works conceived for place, for lobbies, courtyards, hospitality and institutional spaces where a single piece can anchor a building’s identity. Every commission is developed from first sketch to installation around its site, its audience and its purpose. Alongside the commissions, Navankalpa presents a selection of studio sculpture by contemporary Indian artists.',
];

export default function NavankalpaView() {
  const { navigate } = useTransition();
  const total = NAVANKALPA_WORKS.length;

  return (
    <div className="overflow-x-hidden h-screen snap-y snap-proximity overflow-y-scroll bg-[#F3F0ED]">
      {/* Title */}
      <section className="h-dvh snap-start flex flex-col items-center justify-center px-6 md:px-20">
        <h1 className="sr-only">Navankalpa</h1>
        <img
          src="/images/art/nav.svg"
          width={343}
          height={77}
          alt=""
          aria-hidden="true"
          className="w-[80vw] max-w-[640px] h-auto"
        />
        <p
          className="mt-6 text-xs md:text-sm uppercase tracking-[0.3em] text-[#3c597B] text-center"
          style={{ fontFamily: 'Optima' }}
        >
          Large-format sculpture &amp; bespoke commissions
        </p>
      </section>

      {/* Concept explanation: centred and airy, in contrast to Arthakya's long note */}
      <section className="min-h-dvh snap-start flex items-center justify-center px-6 md:px-20 pt-28 pb-16">
        <div className="max-w-2xl mx-auto text-center" style={{ fontFamily: 'Optima' }}>
          <span className="block mx-auto mb-10 h-px w-16 bg-[#3c597B]/50" aria-hidden="true" />
          <div className="space-y-6 text-base md:text-xl leading-relaxed md:leading-[1.8] text-[#1e1e1e]">
            {CONCEPT.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <span className="block mx-auto mt-10 h-px w-16 bg-[#3c597B]/50" aria-hidden="true" />
        </div>
      </section>

      {/* One work per screen: large media on top, details centred beneath */}
      {NAVANKALPA_WORKS.map((work, i) => (
        <section
          key={work.key}
          className="min-h-dvh snap-start flex flex-col items-center px-6 md:px-16 pt-28 pb-14 md:pb-20"
          aria-labelledby={`nw-${work.key}`}
        >
          {/* The media takes whatever height the details leave, so a work fits one screen. */}
          <div className="w-full max-w-5xl flex-1 flex flex-col min-h-[40vh] max-h-[72vh]">
            <WorkMedia
              work={work}
              className="flex-1 flex flex-col"
              frameClassName="flex-1 min-h-[40vh]"
              sizes="(max-width: 768px) 90vw, 70vw"
              thumbAlign="center"
            />
          </div>

          <div className="w-full max-w-2xl mt-8 md:mt-10">
            <p
              className="mb-4 text-center text-[11px] uppercase tracking-[0.3em] text-gray-500"
              style={{ fontFamily: 'Optima' }}
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </p>
            <WorkDetails work={work} align="center" as="h2" headingId={`nw-${work.key}`} />
            {work.href && (
              <div className="mt-8 text-center">
                <a
                  href={work.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(work.href, work.title);
                  }}
                  className="inline-flex border border-[#3c597B] text-[#3c597B] rounded-[25px] px-7 py-2.5 text-[12px] md:text-[13px] uppercase tracking-wide transition-colors hover:bg-[#3c597B] hover:text-[#F3F0ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3c597B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F0ED]"
                  style={{ fontFamily: 'Optima' }}
                >
                  View work<span className="sr-only">: {work.title}</span>
                </a>
              </div>
            )}
          </div>
        </section>
      ))}

      <section className="snap-start">
        <Footer
          prevPage={{ label: 'Arthakya', href: '/arthakya' }}
          nextPage={{ label: 'Journal', href: '/journal' }}
        />
      </section>
    </div>
  );
}
