'use client';

import React from 'react';

import Footer from '../components/footerblank';
import { HistoryTimeline, PeopleStrip } from '../components/about/HistoryTimeline';

import PageSubtitle from '../components/PageSubtitle';
export default function History() {
  return (
    <div className="w-full min-h-screen">

      {/* Section 1 - Header */}
      <div className="min-h-screen w-full flex flex-col">
        <div className="flex-1 flex items-center justify-center px-6 md:px-20">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-4xl md:text-8xl text-[#3c597B] text-center" style={{ fontFamily: 'Rofane' }}>
              <span className="italic font-normal">Our </span>
              <span className="not-italic font-normal">History</span>
            </h1>
            {/* DRAFT copy — Histare to confirm */}
            <PageSubtitle>A family legacy, carried forward</PageSubtitle>
          </div>
        </div>
      </div>

      {/* Section 2 - Content */}
      <div className="min-h-screen w-full flex items-center justify-center px-6 md:px-20 py-24">
        <div className="max-w-5xl w-full">
          <p className="text-base md:text-lg leading-relaxed text-[#1e1e1e] text-justify" style={{ fontFamily: 'Optima' }}>
            The Histare Group revives the legacy of &lsquo;Roshan Lal Sita Ram,&rsquo; founded in the 1930s by the family of Late
            Smt. Roop Rani Seth Vadehra and Late Shri Sita Ram Vadehra. Established in 2019 by the late Smt. Simran
            Wahi Vadehra, Histare honours this profound cultural heritage while propelling it forward into the future.
            <br /><br /> Histare is more than just a tribute to the past; it is a vibrant continuation of this rich legacy,
            dedicated to ensuring the growth and preservation of India&rsquo;s artisanal traditions. The organisation is built
            on the belief that tradition and innovation can coexist, allowing the artistry and creativity of past
            generations to remain both relevant and inspiring for future creators.
          </p>
        </div>
      </div>

      {/* Section 3 - Timeline (point 32) */}
      <section
        className="min-h-screen w-full flex flex-col items-center justify-center px-6 md:px-20 py-24"
        aria-labelledby="history-timeline-title"
      >
        <div className="max-w-6xl w-full">
          <h2
            id="history-timeline-title"
            className="text-3xl md:text-5xl text-[#3c597B] mb-12 md:mb-16 text-left md:text-center"
            style={{ fontFamily: 'Rofane' }}
          >
            {/* DRAFT copy — Histare to confirm */}
            <span className="italic font-normal">Our </span>Journey
          </h2>
          <HistoryTimeline />
        </div>
      </section>

      {/* Section 4 - People */}
      <section
        className="min-h-screen w-full flex flex-col items-center justify-center px-6 md:px-20 py-24"
        aria-labelledby="history-people-title"
      >
        <div className="max-w-5xl w-full">
          <h2
            id="history-people-title"
            className="text-3xl md:text-5xl text-[#3c597B] mb-12 md:mb-16 text-center"
            style={{ fontFamily: 'Rofane' }}
          >
            {/* DRAFT copy — Histare to confirm */}
            <span className="italic font-normal">The </span>People
            <span className="italic font-normal"> behind the </span>Legacy
          </h2>
          <PeopleStrip />
        </div>
      </section>

      <Footer
      />
    </div>
  );
}
