'use client';
import React from 'react';
import Image from 'next/image';
import Footer from '../components/footerblank';

import PageSubtitle from '../components/PageSubtitle';
// In the Spotlight (point 41): one article per screen.
// `summary` is the two-line standfirst shown on the page; `link: '#'` hides "Read more".
// Newest first.
const mediaArticles = [
  {
    id: 1,
    publication: 'Hindustan Times',
    title: 'Histare Unveils The Erbe Project',
    date: 'September 23, 2024',
    // DRAFT copy — Histare to confirm
    summary: "The Erbe Project brings together Histare's commitment to empowering communities, protecting the environment and celebrating India's diverse heritage.",
    image: '/images/media/hindustan_times.jpg',
    link: 'https://www.hindustantimes.com/brand-stories/histare-unveils-the-erbe-project-101727087388509.html',
  },
  {
    id: 2,
    publication: 'FashionNetwork',
    title: 'IIAD partners with Histare Group for Khakhan Batik showcase in New Delhi',
    date: 'September 23, 2024',
    // DRAFT copy — Histare to confirm
    summary: 'The Indian Institute of Art and Design and The Histare Group exhibit Khakhan batik textiles from Kachchh, made by IIAD students.',
    image: '/images/media/fashion_network.jpg',
    link: 'https://in.fashionnetwork.com/news/Iiad-partners-with-histare-group-for-khakhan-batik-showcase-in-new-delhi,1664689.html',
  },
  {
    id: 3,
    publication: 'Business News This Week',
    title: 'IIAD Students Showcase Lesser Known Khakhan – Batik Craft of Kachchh for The Erbe Project',
    date: 'September 23, 2024',
    // DRAFT copy — Histare to confirm
    summary: 'Marking 2024–25 as the International Year of Batik, IIAD students present Khakhan, the little-known batik of Kachchh, at The Erbe Project.',
    image: '/images/media/business_news_this_week.jpg',
    link: 'https://businessnewsthisweek.com/business/iiad-students-showcase-lesser-known-khakhan-batik-craft-of-kachchh-for-the-erbe-project-in-collaboration-with-the-histare-group/',
  },
  {
    id: 9,
    publication: 'The Week',
    title: "Unveiling India's Craft Renaissance: Histare and PubliqueSpace Lead Charge in Cultural Revival",
    date: 'April 2, 2024',
    // DRAFT copy — Histare to confirm
    summary: "How Histare and PubliqueSpace are reviving India's arts and crafts, from ornate jewellery to intricate sculpture.",
    image: '/images/media/the_week_logo.jpg',
    link: '#',
  },
  {
    id: 5,
    publication: 'Republic Day 2024',
    title: "Celebrating India's 75th Republic Day",
    date: 'January 26, 2024',
    // DRAFT copy — Histare to confirm
    summary: 'Represented by Akhil Vadehra, Histare joined the Republic Day celebrations and an exchange of ideas with Shri Piyush Goyal, Minister of Commerce and Industry.',
    image: '/images/media/republic_day_celebrations.jpg',
    imageIsPhoto: true,
    imageAlt: 'The Histare delegation at the 75th Republic Day celebrations',
    link: '#',
  },
  {
    id: 6,
    publication: 'Mint',
    title: "The Histare Group envisions India's Creativity through disruptive methodologies",
    date: 'March 30, 2021',
    // DRAFT copy — Histare to confirm
    summary: 'A new-age organisation building value-based relationships to create sustainable solutions for cultural and business growth.',
    image: '/images/media/mint.jpg',
    link: 'https://www.livemint.com/brand-post/the-histare-group-will-shape-india-s-creativity-through-disruptive-methodologies-11617105025892.html',
  },
  {
    id: 7,
    publication: 'Travel & Deal',
    title: 'Noida International Literature Festival',
    date: 'October 9, 2017',
    // DRAFT copy — Histare to confirm
    summary: 'A celebration of the written word and of writers from across the globe, set against the backdrop of Noida.',
    image: '/images/media/travel_and_deal.jpg',
    // The original article URL now redirects to an unrelated spam domain; link hidden until Histare supplies a working one.
    link: '#',
  },
  {
    id: 10,
    publication: 'Gee Kaul',
    title: "Collectors' Affaire at Taksim",
    date: 'May 25, 2017',
    // DRAFT copy — Histare to confirm
    summary: 'An evening of curated art collections and enterprising members of the art community at Taksim, Ansal Plaza, New Delhi.',
    image: '/images/media/geekaul.jpg',
    link: 'https://gcaffe.wordpress.com/2017/05/25/collectors-affair-at-taksim/',
  },
  {
    id: 8,
    publication: 'Outlook Splurge',
    title: "Collectors' Affaire",
    date: 'May 2017',
    // DRAFT copy — Histare to confirm
    summary: 'Akhil Vadehra, Daljit Sean Singh and Sahil Madan host an evening with Splurge at Taksim, with art from galleries such as The Egg Studio, Delhi.',
    image: '/images/media/outlook_splurge.jpg',
    link: '#',
  },
];

function ArticleScreen({ article, index, total }) {
  const hasLink = article.link && article.link !== '#';
  const headingId = `spotlight-${article.id}`;
  return (
    <article
      className="min-h-screen w-full flex items-center justify-center px-6 md:px-20 py-24"
      aria-labelledby={headingId}
    >
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-10 md:gap-16 lg:gap-24 items-center">
        {/* Publication logo, large, on the left (stacked above on phones) */}
        <div className="relative w-full max-w-[220px] sm:max-w-[280px] md:max-w-[420px] aspect-square overflow-hidden">
          <Image
            src={article.image}
            alt={article.imageAlt || `${article.publication} logo`}
            fill
            loading="lazy"
            sizes="(min-width: 768px) 35vw, 280px"
            className="object-cover"
          />
        </div>

        {/* Headline, date, summary, read more */}
        <div className="min-w-0">
          <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs md:text-sm uppercase tracking-[0.2em] text-[#3c597B]/80" style={{ fontFamily: 'Optima' }}>
            <span>{article.publication}</span>
            <span aria-hidden="true" className="inline-block w-6 h-px bg-[#3c597B]/40 translate-y-[-3px]" />
            <time>{article.date}</time>
          </p>

          <h2
            id={headingId}
            className="mt-5 text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-[#3c597B]"
            style={{ fontFamily: 'Rofane' }}
          >
            {article.title}
          </h2>

          <p className="mt-6 text-base md:text-lg leading-relaxed text-[#1e1e1e] max-w-[52ch]" style={{ fontFamily: 'Optima' }}>
            {article.summary}
          </p>

          <div className="mt-8 flex items-center justify-between gap-6">
            {hasLink ? (
              <a
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-base md:text-lg text-[#3c597B] border-b border-[#3c597B]/40 pb-1 hover:border-[#3c597B] transition-colors motion-reduce:transition-none"
                style={{ fontFamily: 'Optima' }}
              >
                Read more <span aria-hidden="true">&rarr;</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <span />
            )}
            <span className="text-xs tracking-[0.2em] text-[#3c597B]/60 tabular-nums" style={{ fontFamily: 'Optima' }} aria-hidden="true">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function MediaPage() {
  return (
    <div className="overflow-x-clip min-h-screen">
      {/* Title */}
      <section className="min-h-screen w-full flex items-center justify-center px-6 md:px-20">
        <div className="flex flex-col items-center text-center">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-[#3c597B] text-center leading-tight"
            style={{ fontFamily: 'Rofane' }}
          >
            <span className="italic font-normal">In the </span>
            <span className="not-italic font-normal">Spotlight</span>
          </h1>
          {/* DRAFT copy — Histare to confirm */}
          <PageSubtitle>Histare in the press</PageSubtitle>
        </div>
      </section>

      {/* One article per screen */}
      {mediaArticles.map((article, i) => (
        <ArticleScreen key={article.id} article={article} index={i} total={mediaArticles.length} />
      ))}

      <section className="">
        <Footer
        />
      </section>
    </div>
  );
}
