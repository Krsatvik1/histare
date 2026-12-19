'use client';

import React from 'react';

import Footer from '../components/footerblank';
import { UnveilingDiagram } from '../components/about/AboutDiagrams';

import PageSubtitle from '../components/PageSubtitle';
const paragraphs = [
  <>At Histare, we <em>don&rsquo;t just curate art;</em> we nurture stories that span generations, weaving the fabric of our rich cultural heritage with the threads of today&rsquo;s boundless creativity. Our journey is more than a pursuit&mdash;it is a deep, heartfelt commitment to preserving the artistry that has shaped us and ensuring that it resonates with the future.</>,
  <>When we look at an artisan&rsquo;s hands, we see not just craftsmanship, but a story passed down, a memory of a time and place, a legacy of dedication and love. It&rsquo;s a reminder of how art, in its truest form, is more than an object&mdash;it is an emotion, a shared experience that binds us all.</>,
  <>Histare is our way of honouring this truth. Founded with the belief that art should be a bridge between the past and the future, we focus not just on curating displays, but on cultivating connections&mdash;between cultures, between creators and admirers, and between what has been and what is yet to come. Every piece we showcase is a testament to the heart and soul of its creator, and every collaboration we initiate is rooted in a shared desire to leave a lasting impact.</>,
  <>We are here to tell stories, to foster a legacy that speaks to the soul, that challenges, that elevates, and that connects. Our mission is simple yet profound: to create a space where tradition and innovation coexist, where art isn&rsquo;t just something we see&mdash;it&rsquo;s something we feel, something that stays with us, something that shapes our collective future.</>,
  <>This is more than a professional endeavour for us at Histare&mdash;it is our passion, our purpose, and our promise. It is a labour of love, born from an understanding that the true value of art is in its ability to inspire, to heal, and to connect us all on a deeply human level. And it is through this belief that we are building something that will stand the test of time, for generations to come.</>,
  <>With every display, every design, and every collection we nurture, we hope to leave behind a legacy&mdash;not just of art, but of love, respect, and the unwavering belief that the stories of our past deserve to be carried forward with the same passion and care that brought them into being.</>,
];

function TextSection({ items }) {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-20 py-24">
      <div
        className="text-base md:text-lg leading-relaxed text-[#1e1e1e] space-y-6 max-w-4xl mx-auto text-left md:text-justify"
        style={{ fontFamily: 'Optima' }}
      >
        {items.map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </section>
  );
}

export default function Unveiling() {
  return (
    <div className="min-h-screen">

      {/* Section 1 - Header */}
      <section className="min-h-screen w-full flex items-center justify-center px-6 md:px-20">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-8xl text-[#3c597B] text-center" style={{ fontFamily: 'Rofane' }}>
            <span className="italic font-normal">Unveiling </span>
            <span className="not-italic font-normal">Histare</span>
          </h1>
          {/* DRAFT copy — Histare to confirm */}
          <PageSubtitle>Stories that span generations</PageSubtitle>
        </div>
      </section>

      {/* Section 2 - The story as a line diagram (point 19) */}
      <section
        className="min-h-screen w-full flex items-center justify-center px-6 md:px-20 py-24"
        aria-label="Histare at a glance"
      >
        <div className="max-w-5xl w-full">
          <UnveilingDiagram />
        </div>
      </section>

      {/* Sections 3-4 - Full text, one responsive layout for every width */}
      <TextSection items={paragraphs.slice(0, 3)} />
      <TextSection items={paragraphs.slice(3)} />

      {/* Footer Section */}
      <section className="">
        <Footer />
      </section>
    </div>
  );
}
