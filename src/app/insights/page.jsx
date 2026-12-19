'use client';

import React from 'react';
import Footer from '../components/footerblank';

import PageSubtitle from '../components/PageSubtitle';
// Each report opens in a new tab. `note` is the short "what this is about"
// line shown under the cover (point 39). All notes are drafts inferred from
// each PDF's opening pages; Histare to confirm.

const reports = [
  {
    id: 1,
    title: 'A Reflection',
    type: 'Impact Report',
    img: "/images/insights/Reflection_TEP_Histare.jpg",
    w: 553,
    h: 412,
    // DRAFT copy — Histare to confirm
    note: 'A look back at The Erbe Project, our September 2024 exhibition of Indian crafts in New Delhi: who came, how it was received and where it leads next.',
    pdf: "/pdf/Reflection_TEP_Histare.pdf",
    pdf_title: "Reflection_TEP_Histare.pdf"
  },
  {
    id: 2,
    title: 'The Art Gestalt',
    type: 'Craft practices Report',
    img: "/images/insights/The-Art-GestaltCraftPractiseReport_Histare.jpg",
    w: 553,
    h: 415,
    // DRAFT copy — Histare to confirm
    note: 'A craft-practice report, made with the Indian Institute of Art and Design, documenting Khakhan, the batik of Kachchh: its community, motifs and printing process.',
    pdf: "/pdf/The Art GestaltCraftPractiseReport_Histare.pdf",
    pdf_title: "The Art GestaltCraftPractiseReport_Histare.pdf"
  },
  {
    id: 3,
    title: 'Arthakya',
    type: 'Case Study',
    img: "/images/insights/Collection-Building-Case-study.jpg",
    w: 500,
    h: 355,
    // DRAFT copy — Histare to confirm
    note: 'How we helped a private collector manage and build a collection, from documentation and authentication to valuation, insurance and sales.',
    pdf: "/pdf/Collection Building Case study.pdf",
  },
  {
    id: 4,
    title: 'The Vitrine',
    type: 'Case Study',
    img: "/images/insights/The-Vitrine-case-study.jpg",
    w: 500,
    h: 354,
    // DRAFT copy — Histare to confirm
    note: 'How we created a contemporary art programme for Mercedes-Benz patrons, pairing an abstract art display with live music.',
    pdf: "/pdf/The Vitrine case study.pdf",
  },
  {
    id: 5,
    title: 'Art Gestalt',
    type: 'Market Research Report',
    img: "/images/insights/MRR---Art-Gestalt.jpg",
    w: 553,
    h: 553,
    // DRAFT copy — Histare to confirm
    note: 'Our market research on the Indian and global art markets, from dealers and auctions to modern and contemporary art, with insights from our own programmes.',
    pdf: "/pdf/MRR - Art Gestalt.pdf",
  },
  {
    id: 6,
    title: 'How Sustainability Has Shaped Up In Traditional Culture',
    type: 'Exploratory Report',
    img: "/images/insights/How-Sustainability-Has-Shaped-Up-in-Traditional-Culture.jpg",
    w: 500,
    h: 498,
    // DRAFT copy — Histare to confirm
    note: 'An exploration of how sustainable thinking has long been woven into India\'s traditional cultural practices.',
    pdf: "/pdf/How Sustainability Has Shaped Up in Traditional Culture.pdf",
  },
  {
    id: 7,
    title: 'Digital Paintings',
    type: 'Exploratory Report',
    img: "/images/insights/Digital-Paintings-.jpg",
    w: 500,
    h: 177,
    // DRAFT copy — Histare to confirm
    note: 'A study of digital painting and the part it may play in the future of art.',
    pdf: "/pdf/Digital Paintings .pdf",
  },
  {
    id: 8,
    title: 'Abstract Expressionism',
    type: 'Exploratory Report',
    img: "/images/insights/Abstract-Expressionism.jpg",
    w: 500,
    h: 501,
    // DRAFT copy — Histare to confirm
    note: 'A study of Abstract Expressionism, the post-war movement that opened a new chapter in modern art.',
    pdf: "/pdf/Abstract Expressionism.pdf",
  },
  {
    id: 9,
    title: 'Cubism',
    type: 'Exploratory Report',
    img: "/images/insights/Cubism.jpg",
    w: 500,
    h: 500,
    // DRAFT copy — Histare to confirm
    note: 'A study of Cubism, the turning point of modern art.',
    pdf: "/pdf/Cubism.pdf",
  },
  {
    id: 10,
    title: 'Market Research Report',
    type: 'Market Research Report',
    img: "/images/insights/MARKET-RESEARCH-REPORT.jpg",
    w: 553,
    h: 788,
    // DRAFT copy — Histare to confirm
    note: 'A market study of Indian arts and crafts, with an overview of the handloom and handicraft sectors and what drives their growth.',
    pdf: "/pdf/MARKET RESEARCH REPORT_4 SEPT.pdf",
  },
  {
    id: 11,
    title: 'Building 42 Years of Habitat for Humanity India',
    type: 'Coffee Table Book',
    img: "/images/insights/Habitat-CTB.jpg",
    w: 500,
    h: 281,
    // DRAFT copy — Histare to confirm
    note: 'A coffee table book celebrating 42 years of Habitat for Humanity India and the homes, families and communities it has helped build.',
    pdf: "/pdf/Habitat CTB.pdf",
  },
  {
    id: 12,
    title: 'Post Auction - Habitat for Humanity',
    type: 'Impact Report',
    img: "/images/insights/Post-Auction_Habitat-for-Humanity.jpg",
    w: 553,
    h: 354,
    // DRAFT copy — Histare to confirm
    note: 'An impact analysis of Art for Shelter, the benefit exhibition and auction we held for Habitat for Humanity India.',
    pdf: "/pdf/Post Auction_Habitat for Humanity.pdf",
  },
];

export default function Insights() {
  return (
    <>
      <div className="overflow-x-clip min-h-screen">


        {/* Section 1: Title */}
        <section className="h-screen flex items-center justify-center text-[#1e1e1e] px-6 md:px-20">
          <div className="flex flex-col items-center text-center">
            <h1
              className="text-4xl md:text-8xl text-[#3c597B] text-center"
              style={{ fontFamily: 'Rofane', fontStyle: 'italic' }}
            >
              <span className="not-italic font-normal">Insights</span>
            </h1>
            {/* DRAFT copy — Histare to confirm */}
            <PageSubtitle>Reports, research and case studies</PageSubtitle>
          </div>
        </section>

        {/* Section 2: Description */}
        <section className="h-screen flex items-center text-[#1e1e1e] px-6 md:px-20">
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
                {/* Same-size frame for every cover so titles line up across a row; the
                    whole cover still shows (object-contain), sitting on the frame's base. */}
                <div className="w-full aspect-[4/5]">
                  <img
                    src={report.img}
                    alt={`Cover of ${report.title}`}
                    width={report.w}
                    height={report.h}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain object-bottom transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-85"
                  />
                </div>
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
          <section className="">
            <Footer
            />
          </section>

        </div>
      </div>

    </>
  );
}