'use client';

import React, { useMemo, useState } from 'react';
import Footer from '../components/footerblank';
import { useTransition } from '../context/TransitionContext';
import WorkDetails from '../works/WorkDetails';
import WorkMedia from '../works/WorkMedia';
import { ARTHAKYA_WORKS, ARTHAKYA_FILTERS } from '../works/data/collections';

// DRAFT copy — Histare to confirm (point 29: long concept note for Arthakya)
const CONCEPT_NOTE = [
  "Arthakya is Histare's curated collection of two-dimensional art: painting, works on paper, printmaking, mixed media, photography and digital work. It is not an open gallery. Every work is chosen with intent, and the collection is defined as much by what it holds back as by what it holds.",
  'At its heart are the modern masters who shaped Indian art in the twentieth century, among them F.N. Souza, A. Ramachandran, Sunil Das and Paramjit Singh, placed in conversation with contemporary artists who carry their questions forward. Alongside them sit the living folk and tribal traditions Histare has long championed, from Warli painting to woodcut and natural earth pigments on handmade paper.',
  'Our curatorial scope is deliberate. We look for a clear voice, a sound command of material and a place within the longer story of Indian visual culture. Each work is documented with care, its medium, dimensions, year and status recorded, so that seasoned collectors, institutions and first-time buyers can engage with confidence.',
  'Arthakya is meant to be lived with. Whether a work joins a private home, a corporate collection or an institutional space, we remain alongside the collector, advising on display, care and the patient building of a collection over time.',
];

const ALL = 'All';

export default function ArthakyaView() {
  const { navigate } = useTransition();
  const [filter, setFilter] = useState(ALL);

  const works = useMemo(
    () => (filter === ALL ? ARTHAKYA_WORKS : ARTHAKYA_WORKS.filter((w) => w.mediumCategory === filter)),
    [filter]
  );

  const chips = [{ label: ALL, count: ARTHAKYA_WORKS.length }, ...ARTHAKYA_FILTERS];

  return (
    <div className="overflow-x-hidden h-screen snap-y snap-proximity overflow-y-scroll bg-[#F3F0ED]">
      {/* Title */}
      <section className="h-dvh snap-start flex flex-col items-center justify-center px-6 md:px-20">
        <h1 className="sr-only">Arthakya</h1>
        <img
          src="/images/art/arth2.svg"
          width={285}
          height={74}
          alt=""
          aria-hidden="true"
          className="w-[80vw] max-w-[640px] h-auto"
        />
        <p
          className="mt-6 text-xs md:text-sm uppercase tracking-[0.3em] text-[#3c597B]"
          style={{ fontFamily: 'Optima' }}
        >
          A curated collection of two-dimensional art
        </p>
      </section>

      {/* Concept note */}
      <section className="min-h-dvh snap-start flex items-center px-6 md:px-20 pt-28 pb-16">
        <div
          className="max-w-3xl mx-auto space-y-5 text-base md:text-lg leading-relaxed text-[#1e1e1e] text-justify"
          style={{ fontFamily: 'Optima' }}
        >
          {CONCEPT_NOTE.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>

      {/* Medium filter */}
      <section
        className="snap-start px-6 md:px-20 pt-28 pb-10 md:pb-14"
        aria-labelledby="arthakya-works-heading"
      >
        <div className="max-w-7xl mx-auto">
          <h2
            id="arthakya-works-heading"
            className="text-3xl md:text-5xl text-[#3c597B]"
            style={{ fontFamily: 'Rofane' }}
          >
            The Collection
          </h2>
          <div
            className="mt-6 flex flex-wrap gap-2 md:gap-3"
            role="group"
            aria-label="Filter works by medium"
            style={{ fontFamily: 'Optima' }}
          >
            {chips.map(({ label, count }) => {
              const active = filter === label;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(label)}
                  className={`rounded-full border px-4 py-1.5 text-[12px] md:text-[13px] uppercase tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3c597B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F0ED] ${
                    active
                      ? 'bg-[#3c597B] border-[#3c597B] text-[#F3F0ED]'
                      : 'border-[#3c597B]/40 text-[#3c597B] hover:border-[#3c597B]'
                  }`}
                >
                  {label} <span className="opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {works.length} {works.length === 1 ? 'work' : 'works'}
          </p>
        </div>
      </section>

      {/* One work per screen: image left, details right (stacked on phones) */}
      {works.map((work, i) => (
        <section
          key={work.key}
          className="min-h-dvh snap-start flex items-center px-6 md:px-12 lg:px-20 pt-28 pb-16 md:pb-20"
          aria-labelledby={`aw-${work.key}`}
        >
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-8 md:gap-14 lg:gap-20 items-center">
            <WorkMedia
              work={work}
              frameClassName="h-[48vh] sm:h-[56vh] md:h-[min(72vh,calc(100dvh_-_13rem))]"
              sizes="(max-width: 768px) 90vw, 55vw"
            />

            <div>
              <p
                className="mb-4 text-[11px] uppercase tracking-[0.3em] text-gray-500"
                style={{ fontFamily: 'Optima' }}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, '0')} / {String(works.length).padStart(2, '0')}
              </p>
              <WorkDetails work={work} as="h3" headingId={`aw-${work.key}`} />
              {work.href && (
                <a
                  href={work.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(work.href, work.title);
                  }}
                  className="mt-8 inline-flex border border-[#3c597B] text-[#3c597B] rounded-[25px] px-7 py-2.5 text-[12px] md:text-[13px] uppercase tracking-wide transition-colors hover:bg-[#3c597B] hover:text-[#F3F0ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3c597B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F0ED]"
                  style={{ fontFamily: 'Optima' }}
                >
                  View work<span className="sr-only">: {work.title}</span>
                </a>
              )}
            </div>
          </div>
        </section>
      ))}

      <section className="snap-start">
        <Footer
          prevPage={{ label: 'Our Essence', href: '/essence' }}
          nextPage={{ label: 'Navankalpa', href: '/navankalpa' }}
        />
      </section>
    </div>
  );
}
