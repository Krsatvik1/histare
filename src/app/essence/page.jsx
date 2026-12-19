'use client';

import React from 'react';
import Image from 'next/image';

import Footer from '../components/footerblank';

import PageSubtitle from '../components/PageSubtitle';
// The ten fair-trade principles. Each icon image carries its own caption, so the
// name is used for alt text only. w/h are the files' native pixel sizes: icons
// are shown at (or below) native size so they never blur.
const principles = [
  { src: '/images/essence/e1.png', w: 149, h: 142, name: 'Opportunities for economically marginalised producers' },
  { src: '/images/essence/e2.png', w: 129, h: 151, name: 'Transparency and accountability' },
  { src: '/images/essence/e3.png', w: 151, h: 122, name: 'Fair trade practices' },
  { src: '/images/essence/e4.png', w: 127, h: 129, name: 'Fair payment' },
  { src: '/images/essence/e5.png', w: 154, h: 149, name: 'No child labour, no forced labour' },
  { src: '/images/essence/e6.png', w: 169, h: 151, name: 'No discrimination, gender equity, freedom of association' },
  { src: '/images/essence/e7.png', w: 143, h: 146, name: 'Good working conditions' },
  { src: '/images/essence/e8.png', w: 107, h: 144, name: 'Capacity building' },
  { src: '/images/essence/e9.png', w: 108, h: 147, name: 'Promote fair trade' },
  { src: '/images/essence/e10.png', w: 138, h: 157, name: 'Climate action and protection of the environment' },
];

// Shared two-column block so both statements align identically at every width:
// statement on the left, eyebrow + paragraph on the right; stacked and
// left-aligned on phones.
function StatementBlock({ statement, eyebrow, children }) {
  return (
    <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-start">
      <div className="text-3xl sm:text-4xl md:text-5xl leading-tight text-[#3c597B]" style={{ fontFamily: 'Rofane' }}>
        {statement}
      </div>
      <div className="space-y-3 md:pt-2">
        <h3 className="uppercase tracking-[0.18em] text-sm md:text-base text-[#2c3e50]" style={{ fontFamily: 'Optima' }}>
          {eyebrow}
        </h3>
        <p className="text-base md:text-lg leading-relaxed text-[#2c3e50] text-left md:text-justify" style={{ fontFamily: 'Optima' }}>
          {children}
        </p>
      </div>
    </div>
  );
}

export default function FullPageEssence() {
  return (
    <div className="min-h-screen">

      {/* Section 1: Title */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-20">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-8xl text-[#3c597B] text-center" style={{ fontFamily: 'Rofane' }}>
            <span className="font-normal italic">Our </span>
            <span className="font-normal not-italic">Essence</span>
          </h1>
          {/* DRAFT copy — Histare to confirm */}
          <PageSubtitle>The values we work by</PageSubtitle>
        </div>
      </section>

      {/* Section 2: Creating an Ethical World + the ten principles */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-20 py-24 gap-14 md:gap-20">
        <StatementBlock
          eyebrow="Creating an Ethical World"
          statement={<>Integrity <span className="italic">Shapes</span><br />Existence</>}
        >
          The world requires to bring change within the principles of traditional trade practices
          and set up businesses that put people first to build a more sustainable future for all.
        </StatementBlock>

        <ul
          className="w-full max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10 md:gap-y-12"
          aria-label="Our fair trade principles"
        >
          {principles.map((p) => (
            <li key={p.src} className="flex items-end justify-center h-[150px]">
              <Image
                src={p.src}
                alt={p.name}
                width={p.w}
                height={p.h}
                loading="lazy"
                sizes={`${p.w}px`}
                className="w-auto h-auto max-w-full max-h-[150px]"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Section 3: Enduring Balance + diagram */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-20 py-24 gap-12 md:gap-16">
        <StatementBlock
          eyebrow="Indian Culture for a Sustainable Future"
          statement={<><span className="italic">Enduring</span><br className="hidden md:inline" /> Balance</>}
        >
          Histare incorporates India&rsquo;s cultural inheritance within the SDG framework.
          A cultural model is valuable for the creation of collective narratives and has
          the ability to bind people.
        </StatementBlock>

        <div className="w-full max-w-5xl mx-auto">
          <Image
            src="/images/essence/bottom.svg"
            alt="Diagram: Cultural Innovation in the Creative Economy, linking environmental sustainability, creative and artistic innovation, social equity and inclusion, and economic growth and employment"
            width={775}
            height={407}
            loading="lazy"
            className="w-full h-auto max-h-[55vh] object-contain"
          />
        </div>
      </section>

      {/* Footer Section */}
      <section className="">
        <Footer
        />
      </section>
    </div>
  );
}
