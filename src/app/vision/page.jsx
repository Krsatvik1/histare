'use client';

import React from 'react';
import Link from 'next/link';

import Footer from '../components/footerblank';
import { VisionDiagram } from '../components/about/AboutDiagrams';
import PartnerLogos from '../components/about/PartnerLogos';

import PageSubtitle from '../components/PageSubtitle';
export default function Vision() {
  return (
    <div className="min-h-screen">

      {/* Section 1 - Title */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-20">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-8xl text-[#3c597B] text-center" style={{ fontFamily: 'Rofane' }}>
            <span className="italic font-normal">Our </span>Vision
            <span className="italic font-normal"> in </span>Action
          </h1>
          {/* DRAFT copy — Histare to confirm */}
          <PageSubtitle>Culture for a sustainable future</PageSubtitle>
        </div>
      </section>

      {/* Section 2 - Content */}
      <section className="min-h-screen w-full flex items-center justify-center px-6 md:px-20 py-24">
        <div className="text-base md:text-lg leading-relaxed text-[#1e1e1e] max-w-5xl mx-auto">
          <p className="text-justify" style={{ fontFamily: 'Optima' }}>
            At Histare, we harmonise diverse artistic viewpoints with a profound understanding of our patrons&rsquo; tastes,
            creating a seamless blend of tradition and innovation. This core philosophy underpins every dimension of our
            work ranging from the curation of immersive displays to the innovation in design and the development of art
            collections. Through sustainable practices and strategic partnerships, we cultivate cultural narratives that are both
            enduring and progressive. Our approach ensures that art not only honours the past but also actively shapes
            the future, fostering transformative, meaningful cultural experiences that leave a lasting impact across
            generations.
          </p>
        </div>
      </section>

      {/* Section 3 - Visual representation (point 34) */}
      <section
        className="min-h-screen w-full flex items-center justify-center px-6 md:px-20 py-24"
        aria-label="Our vision in action, as a diagram"
      >
        <div className="max-w-5xl w-full">
          <VisionDiagram />
        </div>
      </section>

      {/* Section 4 - Our Partnerships (point 34) */}
      <section
        className="min-h-screen w-full flex items-center justify-center px-6 md:px-20 py-24"
        aria-labelledby="vision-partners-title"
      >
        <div className="max-w-6xl w-full">
          <h2
            id="vision-partners-title"
            className="text-3xl md:text-5xl text-[#3c597B] text-center"
            style={{ fontFamily: 'Rofane' }}
          >
            <span className="italic font-normal">Our </span>Partnerships
          </h2>
          <p
            className="mt-6 mb-12 md:mb-16 text-base md:text-lg leading-relaxed text-[#1e1e1e] max-w-3xl mx-auto text-center"
            style={{ fontFamily: 'Optima' }}
          >
            Rather than simply curating, Histare builds connections&mdash;linking the old with the new, the local with the
            global, and the creator with the patrons.
          </p>

          <PartnerLogos showOthers={false} />

          <div className="mt-14 text-center">
            <Link
              href="/partnerships"
              className="inline-flex items-center gap-2 text-base md:text-lg text-[#3c597B] border-b border-[#3c597B]/40 pb-1 hover:border-[#3c597B] transition-colors"
              style={{ fontFamily: 'Optima' }}
            >
              {/* DRAFT copy — Histare to confirm */}
              The value of our partnerships, and all our partners
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer
      />
    </div>
  );
}
