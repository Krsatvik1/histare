'use client';

import React from 'react';

import Footer from '../components/footerblank';
import { FrameworkTriad, FrameworkAims } from '../components/about/FrameworkTriad';

import PageSubtitle from '../components/PageSubtitle';
export default function Frameworks() {
  return (
    <div className="w-full min-h-screen">

      {/* Section 1 - Header */}
      <div className="min-h-screen w-full flex flex-col">
        <div className="flex-1 flex items-center justify-center px-6 md:px-20">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-4xl md:text-8xl text-[#3c597B] text-center" style={{ fontFamily: 'Rofane' }}>
              <span className="italic font-normal">Our </span>
              <span className="not-italic font-normal">Framework</span>
            </h1>
            {/* DRAFT copy — Histare to confirm */}
            <PageSubtitle>Vision, mission and purpose</PageSubtitle>
          </div>
        </div>
      </div>

      {/* Section 2 - Vision, Mission, Purpose as one linked diagram (point 33) */}
      <section
        className="min-h-screen w-full flex items-center justify-center px-6 md:px-20 py-24"
        aria-label="The Vision, The Mission and The Purpose"
      >
        <div className="max-w-6xl w-full">
          <FrameworkTriad />
        </div>
      </section>

      {/* Section 3 - The four aims that carry the mission */}
      <section
        className="min-h-screen w-full flex items-center justify-center px-6 md:px-20 py-24"
        aria-labelledby="framework-aims-title"
      >
        <div className="max-w-6xl w-full">
          <h2
            id="framework-aims-title"
            className="text-3xl md:text-5xl text-[#3c597B] mb-12 md:mb-16 text-left md:text-center"
            style={{ fontFamily: 'Rofane' }}
          >
            {/* DRAFT copy — Histare to confirm */}
            <span className="italic font-normal">How </span>We Work
          </h2>
          <FrameworkAims />
          <p
            className="mt-14 md:mt-20 text-base md:text-lg leading-relaxed text-[#1e1e1e] max-w-3xl md:mx-auto md:text-center"
            style={{ fontFamily: 'Optima' }}
          >
            Through this comprehensive approach, Histare is committed to creating a lasting impact on the art and design
            world, shaping a future where tradition and innovation harmoniously coexist.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
