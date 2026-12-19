'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// Media frame shared by the collection pages. The frame has a fixed height and the media sits
// inside it with object-contain, so nothing stretches and nothing shifts while loading.

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduced;
}

// Autoplays (muted, looped, inline) only while on screen; with reduced motion it stays on the
// poster and shows controls so the visitor can choose to play it.
function WorkVideo({ src, poster, label }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true; // the SSR `muted` attribute is not reliable for iOS autoplay
    if (reduced) {
      el.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const p = el.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster || undefined}
      muted
      loop
      playsInline
      preload="none"
      controls={reduced}
      aria-label={label}
      className="absolute inset-0 w-full h-full object-contain"
    />
  );
}

export default function WorkMedia({ work, frameClassName, sizes, thumbAlign = 'start', className = '', href }) {
  const images = work.images || [];
  const [index, setIndex] = useState(0);
  const [broken, setBroken] = useState(false);
  const alt = [work.title || 'Untitled', work.artist].filter(Boolean).join(' by ');
  const multi = !work.video && images.length > 1;

  return (
    <figure className={`w-full ${className}`}>
      <div className={`relative w-full ${frameClassName}`}>
        {/* Low-resolution sources get a smaller, centred box so they are not enlarged 3–4×;
            the outer frame stays the same size for every work. */}
        <div
          className={
            work.lowRes
              ? 'absolute inset-0 m-auto w-full h-full max-w-[min(100%,680px)] max-h-[min(100%,680px)]'
              : 'absolute inset-0'
          }
        >
        {work.video ? (
          <WorkVideo src={work.video} poster={work.poster} label={`${alt} (video)`} />
        ) : images.length && !broken ? (
          <Image
            key={images[index]}
            src={images[index]}
            alt={multi ? `${alt}, view ${index + 1} of ${images.length}` : alt}
            fill
            quality={75}
            sizes={sizes}
            onError={() => setBroken(true)}
            className="object-contain"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#3c597B]">
            <img src="/images/navbar/logo.png" alt="" className="h-14 w-auto opacity-60" />
            <span className="text-[12px] uppercase tracking-wide opacity-70" style={{ fontFamily: 'Optima' }}>
              Image coming soon
            </span>
          </div>
        )}
        </div>
        {/* Clicking the artwork opens its own page. */}
        {href && (
          <a
            href={href}
            aria-label={`View the work: ${work.title || 'Untitled'}`}
            className="absolute inset-0 z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3c597B]"
          />
        )}
      </div>

      {multi && (
        <div
          className={`mt-4 flex flex-wrap gap-2 ${thumbAlign === 'center' ? 'justify-center' : 'justify-start'}`}
          role="group"
          aria-label={`Views of ${work.title || 'this work'}`}
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                setBroken(false);
                setIndex(i);
              }}
              aria-label={`Show view ${i + 1} of ${images.length}`}
              aria-pressed={i === index}
              className={`relative h-12 w-12 md:h-14 md:w-14 overflow-hidden border transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3c597B] ${
                i === index ? 'border-[#3c597B] opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <Image src={src} alt="" fill quality={60} sizes="56px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
