'use client';
import React, { useEffect, useRef, useState } from 'react';
import DelveLink from './delve-link';

// Main-page video supplied by Histare (13 Dec 2026): https://youtu.be/2EZ-XA0q_yo
const ERBE_VIDEO_ID = '2EZ-XA0q_yo';

const Elephant = () => {
  // Respect reduced motion: no autoplay for visitors who ask for less motion.
  const [autoplay, setAutoplay] = useState(1);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setAutoplay(0);
  }, []);

  // The YouTube player is ~5 MB of scripts: only load it when this section is about to
  // come on screen, so the homepage's first load stays light.
  const frameBox = useRef(null);
  const [showPlayer, setShowPlayer] = useState(false);
  useEffect(() => {
    const el = frameBox.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setShowPlayer(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShowPlayer(true); io.disconnect(); }
    }, { rootMargin: '0px 0px 5% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-4 sm:px-6 py-16 sm:py-20 pt-20 sm:pt-24">
      {/* Main video: the Mercedes-Benz ERBE Project film (to be replaced by a Histare brand film later) */}
      <div className="w-full md:flex-[3] flex items-center justify-center md:pr-10">
        <figure className="w-full max-w-4xl">
        <div ref={frameBox} className="relative w-full aspect-video overflow-hidden rounded-sm bg-black/5">
          {showPlayer && <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${ERBE_VIDEO_ID}?autoplay=${autoplay}&mute=1&loop=1&playlist=${ERBE_VIDEO_ID}&playsinline=1&rel=0&modestbranding=1`}
            title="The ERBE Project with Mercedes-Benz"
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />}
        </div>
        <figcaption className="mt-3 text-xs sm:text-sm text-[#1e1e1e]/60 text-center md:text-left" style={{ fontFamily: 'Optima' }}>
          The ERBE Project with Mercedes-Benz
        </figcaption>
        </figure>
      </div>

      {/* Text Section */}
      <div className="md:flex-[2] text-center md:text-left mt-6 sm:mt-8 md:mt-0 px-2 sm:px-4">
        <h2
          className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-[#3c597B]"
          style={{ fontFamily: 'Rofane' }}
        >
          Unveiling Histare
        </h2>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed max-w-sm sm:max-w-md mx-auto md:mx-0" style={{ fontFamily: 'Optima' }}>
          A Comprehensive Cultural Arts Organization Crafting Solutions To Empower The People,
          Planet And Ensuring Significant Advancements With A Focus On The Diverse Heritage Of India.
        </p>
        <DelveLink href="/unveiling" label="Unveiling Histare" className="mt-4 sm:mt-6" />
      </div>
    </section>
  );
};

export default Elephant;