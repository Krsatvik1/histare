'use client';

import React from 'react';
import Footer from '../components/footerblank';

// Each report opens in a new tab. `note` is the short "what this is about"
// line shown under the cover. TODO(Histare): supply a note for each report.

const reports = [
  {
    id: 1,
    title: 'A Reflection',
    type: 'Impact Report',
    img: "/images/insights/Reflection_TEP_Histare.jpg",
    pdf: "/pdf/Reflection_TEP_Histare.pdf",
    pdf_title: "Reflection_TEP_Histare.pdf"
  },
  {
    id: 2,
    title: 'The Art Gestalt',
    type: 'Craft practices Report',
    img: "/images/insights/The-Art-GestaltCraftPractiseReport_Histare.jpg",
    pdf: "/pdf/The Art GestaltCraftPractiseReport_Histare.pdf",
    pdf_title: "The Art GestaltCraftPractiseReport_Histare.pdf"
  },
  {
    id: 3,
    title: 'Arthakya',
    type: 'Case Study',
    img: "/images/insights/Collection-Building-Case-study.jpg",
    pdf: "/pdf/Collection Building Case study.pdf",
  },
  {
    id: 4,
    title: 'The Vitrine',
    type: 'Case Study',
    img: "/images/insights/The-Vitrine-case-study.jpg",
    pdf: "/pdf/The Vitrine case study.pdf",
  },
  {
    id: 5,
    title: 'Art Gestalt',
    type: 'Market Research Report',
    img: "/images/insights/MRR---Art-Gestalt.jpg",
    pdf: "/pdf/MRR - Art Gestalt.pdf",
  },
  {
    id: 6,
    title: 'How Sustainability Has Shaped Up In Traditional Culture',
    type: 'Exploratory Report',
    img: "/images/insights/How-Sustainability-Has-Shaped-Up-in-Traditional-Culture.jpg",
    pdf: "/pdf/How Sustainability Has Shaped Up in Traditional Culture.pdf",
  },
  {
    id: 7,
    title: 'Digital Paintings',
    type: 'Exploratory Report',
    img: "/images/insights/Digital-Paintings-.jpg",
    pdf: "/pdf/Digital Paintings .pdf",
  },
  {
    id: 8,
    title: 'Abstract Expressionism',
    type: 'Exploratory Report',
    img: "/images/insights/Abstract-Expressionism.jpg",
    pdf: "/pdf/Abstract Expressionism.pdf",
  },
  {
    id: 9,
    title: 'Cubism',
    type: 'Exploratory Report',
    img: "/images/insights/Cubism.jpg",
    pdf: "/pdf/Cubism.pdf",
  },
  {
    id: 10,
    title: 'Market Research Report',
    type: 'Market Research Report',
    img: "/images/insights/MARKET-RESEARCH-REPORT.jpg",
    pdf: "/pdf/MARKET RESEARCH REPORT_4 SEPT.pdf",
  },
  {
    id: 11,
    title: 'Building 42 Years of Habitat for Humanity India',
    type: 'Coffee Table Book',
    img: "/images/insights/Habitat-CTB.jpg",
    pdf: "/pdf/Habitat CTB.pdf",
  },
  {
    id: 12,
    title: 'Post Auction - Habitat for Humanity',
    type: 'Impact Report',
    img: "/images/insights/Post-Auction_Habitat-for-Humanity.jpg",
    pdf: "/pdf/Post Auction_Habitat for Humanity.pdf",
  },
];

export default function Insights() {
  return (
    <>
      <div className="overflow-x-hidden h-screen snap-y snap-proximity overflow-y-scroll">


        {/* Section 1: Title */}
        <section className="h-screen snap-start flex items-center justify-center text-[#1e1e1e] px-6 md:px-20">
          <h2
            className="text-4xl md:text-8xl text-[#3c597B] text-center"
            style={{ fontFamily: 'Rofane', fontStyle: 'italic' }}
          >
            <span className="not-italic font-normal">Insights</span>
          </h2>
        </section>

        {/* Section 2: Description */}
        <section className="h-screen snap-start flex items-center text-[#1e1e1e] px-6 md:px-20">
          <p className="text-base md:text-lg text-[#1e1e1e] max-w-3xl mx-auto leading-relaxed justify-self-auto text-justify" style={{ fontFamily: 'Optima' }}>
            Histare conducts extensive research to explore diverse aspects of the Indian creative industry, aiming to
            uncover innovative strategies for bolstering arts support with a targeted approach. Additionally, we generate
            studies, reports, and white papers to effectively showcase advancements in our developmental initiatives.
          </p>
        </section>

        {/* Reports: open, full-page layout (no card containers) */}
        <section className="w-full px-6 md:px-20 py-16 md:py-24">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            {reports.map((report) => (
              <a
                key={report.id}
                href={encodeURI(report.pdf)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col"
                aria-label={`${report.title} (${report.type}), opens in a new tab`}
              >
                <img
                  src={report.img}
                  alt={`Cover of ${report.title}`}
                  loading="lazy"
                  className="w-full h-auto max-h-[80vh] object-contain object-left transition-opacity duration-300 group-hover:opacity-85"
                />
                <p className="mt-5 text-xs uppercase tracking-[0.2em] text-gray-500" style={{ fontFamily: 'Optima' }}>
                  {report.type}
                </p>
                <h3 className="mt-2 text-xl md:text-2xl text-[#3c597B] leading-snug group-hover:underline underline-offset-4" style={{ fontFamily: 'Rofane' }}>
                  {report.title}
                </h3>
                {report.note && (
                  <p className="mt-3 text-sm md:text-base text-[#1e1e1e] leading-relaxed" style={{ fontFamily: 'Optima' }}>
                    {report.note}
                  </p>
                )}
              </a>
            ))}
          </div>
        </section>

        <div className="w-full">
          {/* Section 4: Footer - No padding, full width */}
          <section className="snap-start">
            <Footer
              prevPage={{ label: "Our Essence", href: "/essence" }}
              nextPage={{ label: "In the Spotlight", href: "/media" }}
            />
          </section>

        </div>
      </div>

    </>
  );
}