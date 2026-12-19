'use client';

import React, { useCallback, useState } from 'react';
import Image from 'next/image';
import { HIGHLIGHTS, HIGHLIGHTS_TITLE, HIGHLIGHTS_DESCRIPTION } from '../../lib/homepage';
import WorkPopup from './WorkPopup';

// Same pop-up data shape the Arthakya carousel uses.
function popupFor(h) {
  const w = h.work;
  if (!w) return { img: h.src, author: h.caption };
  const images = w.images;
  return {
    img: images[0],
    author: w.artist,
    title: w.title,
    medium: w.medium,
    size: w.size,
    year: w.year,
    catalogueId: w.catalogueId,
    ...(images.length > 1 ? { isGroup: true, images, currentImage: images[0], imageIndex: 0 } : {}),
  };
}

export default function Highlights() {
  const [selectedImage, setSelectedImage] = useState(null);
  const close = useCallback(() => setSelectedImage(null), []);
  return (
    <>
    <section
      aria-labelledby="highlights-heading"
      className="bg-[#F3F0ED] px-5 sm:px-8 md:px-14 lg:px-20 pt-24 md:pt-32 pb-20 md:pb-28"
    >
      <header className="text-center max-w-2xl mx-auto">
        <h2
          id="highlights-heading"
          className="text-4xl sm:text-5xl md:text-6xl text-[#3c597B]"
          style={{ fontFamily: 'Rofane' }}
        >
          {HIGHLIGHTS_TITLE}
        </h2>
        <p className="mt-4 text-sm sm:text-base md:text-lg text-[#1e1e1e]/75" style={{ fontFamily: 'Optima' }}>
          {HIGHLIGHTS_DESCRIPTION}
        </p>
      </header>

      <ol className="mt-16 md:mt-24 space-y-20 md:space-y-32 max-w-6xl mx-auto list-none p-0">
        {HIGHLIGHTS.map((h, i) => {
          const flip = i % 2 === 1;
          return (
            <li key={h.src}>
              <figure
                className={`flex flex-col gap-5 md:gap-10 md:items-end ${flip ? 'md:flex-row-reverse' : 'md:flex-row'}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedImage(popupFor(h))}
                  aria-label={`View details: ${h.caption}`}
                  className={`flex-1 flex ${flip ? 'md:justify-end' : 'md:justify-start'} justify-center cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3c597B]`}
                >
                  <Image
                    src={h.src}
                    alt={h.alt}
                    width={h.width}
                    height={h.height}
                    sizes="(max-width: 768px) 92vw, (max-width: 1280px) 62vw, 760px"
                    className="block w-full h-auto object-contain transition-opacity hover:opacity-90 shadow-[0_24px_50px_-30px_rgba(30,30,30,0.45)]"
                    // Width is capped so the height never exceeds 75vh and the image is never
                    // upscaled; the width/height attributes keep the aspect box reserved (no shift).
                    style={{ maxWidth: `min(100%, calc(75vh * ${h.width / h.height}), ${h.width}px)` }}
                  />
                </button>
                <figcaption
                  className={`md:w-56 lg:w-64 shrink-0 text-center ${flip ? 'md:text-right' : 'md:text-left'} pb-1`}
                  style={{ fontFamily: 'Optima' }}
                >
                  <span className="block text-[11px] tracking-[0.2em] uppercase text-[#3c597B]/80">
                    {String(i + 1).padStart(2, '0')} · {h.label}
                  </span>
                  <span className="mt-2 block text-sm md:text-base leading-relaxed text-[#1e1e1e]/85">
                    {h.caption}
                  </span>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ol>
    </section>
    <WorkPopup selectedImage={selectedImage} setSelectedImage={setSelectedImage} onClose={close} />
    </>
  );
}
