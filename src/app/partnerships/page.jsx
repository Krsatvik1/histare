'use client';

import React from 'react';

import Footer from '../components/footerblank';
import { PartnershipDiagram } from '../components/about/AboutDiagrams';
import PartnerLogos from '../components/about/PartnerLogos';

import PageSubtitle from '../components/PageSubtitle';
export default function Partnerships() {
  return (
    <div className="min-h-screen">

      {/* Section 1 - Title.
          Point 35: set in Rofane like every other About title (it was Playfair
          Display, so the page "changed" after the Rofane transition overlay).
          The italics are static spans: italic from the first render, no animation. */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-20">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-8xl text-[#3c597B] text-center" style={{ fontFamily: 'Rofane' }}>
            <span className="italic font-normal">The </span>
            <span className="not-italic font-normal">Value</span>
            <span className="italic font-normal"> of </span>
            <span className="not-italic font-normal">Partnerships</span>
          </h1>
          {/* DRAFT copy — Histare to confirm */}
          <PageSubtitle>Building culture together</PageSubtitle>
        </div>
      </section>

      {/* Section 2 - Content */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-20 py-24">
        <div className="text-base md:text-lg leading-relaxed text-[#1e1e1e] space-y-6 max-w-5xl mx-auto text-justify" style={{ fontFamily: 'Optima' }}>
          <p>
            Histare bridges the divide between tradition and innovation in the art world, reshaping the conversation
            around cultural heritage and creativity.
          </p>
          <p>
            With a vision that blends diverse art forms and modern design principles, Histare is deeply committed to
            sustainability and fair trade practices, ensuring that every creator&rsquo;s work is honoured and valued.
          </p>
          <p>
            Histare goes beyond to transform art into a powerful catalyst for change. By fostering collaboration among
            creators, designers, and visionaries, it creates a space where tradition evolves and contemporary creativity
            flourishes.
          </p>
          <p>
            Rather than simply curating, Histare builds connections&mdash;linking the old with the new, the local with the
            global, and the creator with the patrons. It emphasises the preservation of cultural heritage while
            welcoming new ideas and perspectives in the arts.
          </p>
          <p>
            Histare stands out as the only organisation in India that operates at the intersection of diverse art genres
            and design principles, pioneering a holistic approach to arts and culture.
          </p>
        </div>
      </section>

      {/* Section 3 - How partnerships work (line diagram) */}
      <section
        className="min-h-screen w-full flex items-center justify-center px-6 md:px-20 py-24"
        aria-labelledby="partnerships-how-title"
      >
        <div className="max-w-5xl w-full">
          <h2
            id="partnerships-how-title"
            className="text-3xl md:text-5xl text-[#3c597B] mb-12 md:mb-16 text-center"
            style={{ fontFamily: 'Rofane' }}
          >
            {/* DRAFT copy — Histare to confirm */}
            <span className="italic font-normal">How </span>Partnerships Work
          </h2>
          <PartnershipDiagram />
        </div>
      </section>

      {/* Section 4 - Partner logos */}
      <section
        className="min-h-screen w-full flex items-center justify-center px-6 md:px-20 py-24"
        aria-labelledby="partnerships-logos-title"
      >
        <div className="max-w-6xl w-full">
          <h2
            id="partnerships-logos-title"
            className="text-3xl md:text-5xl text-[#3c597B] mb-12 md:mb-16 text-center"
            style={{ fontFamily: 'Rofane' }}
          >
            <span className="italic font-normal">Our </span>Partners
          </h2>
          <PartnerLogos />
        </div>
      </section>

      <Footer
      />
    </div>
  );
}
