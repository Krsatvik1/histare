'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// Full-screen, image-led gallery for the program pages (revision point 22: gallery first).
// - Native horizontal scroll-snap track: touch swipe and trackpad work with no JS.
// - Arrows, dots and keyboard arrows (when the gallery has focus) move between slides.
// - Auto-advance every 6 s; paused on hover/focus, when off-screen, and never runs with
//   prefers-reduced-motion. It stops for good once the visitor plays the film.
// - Images are shown object-contain on the page colour, never upscaled past their own size.
// - YouTube slides are a click-to-load facade (local poster), then a youtube-nocookie iframe.

const INTERVAL = 6000;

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

function Chevron({ dir }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VideoSlide({ slide, active, playing, onPlay }) {
  if (playing) {
    return (
      <div className="relative w-full max-w-5xl aspect-video bg-black">
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${slide.youtubeId}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
          title={slide.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={onPlay}
      tabIndex={active ? 0 : -1}
      aria-label={`Play film: ${slide.title}`}
      className="group relative w-full max-w-5xl aspect-video overflow-hidden bg-black/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
    >
      {slide.poster && (
        <Image
          src={slide.poster.src}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover opacity-70 transition-opacity duration-500 group-hover:opacity-85"
        />
      )}
      <span className="absolute inset-0 bg-black/25" aria-hidden="true" />
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white">
        <span className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full border border-white/80 backdrop-blur-[2px] transition-transform duration-300 group-hover:scale-105">
          <svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true">
            <path d="M3 2l17 10L3 22z" fill="currentColor" />
          </svg>
        </span>
        <span className="text-xs md:text-sm uppercase tracking-[0.25em]" style={{ fontFamily: 'Optima' }}>
          Watch the film
        </span>
      </span>
    </button>
  );
}

export default function ProgramGallery({ program, id = 'gallery' }) {
  const slides = program.slides || [];
  const count = slides.length;
  const light = program.theme === 'light';

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const rafRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  // Index of the film slide currently playing (-1 = none). Leaving that slide unmounts the
  // iframe so the sound stops. Once a film has been started, auto-advance stays off.
  const [playingIndex, setPlayingIndex] = useState(-1);
  const [filmStarted, setFilmStarted] = useState(false);
  const reduced = usePrefersReducedMotion();

  // While a programmatic (arrow / dot / auto) scroll is animating, ignore the intermediate
  // positions it reports, so the dots and counter do not flicker back and forth.
  const targetRef = useRef(null);
  const targetTimer = useRef(0);

  const goTo = useCallback(
    (i) => {
      const track = trackRef.current;
      if (!track || count === 0) return;
      const next = ((i % count) + count) % count;
      targetRef.current = next;
      clearTimeout(targetTimer.current);
      // Safety net: if a smooth scroll is interrupted (or the tab is throttled), land on the
      // target slide anyway so the picture always matches the dots and counter.
      targetTimer.current = setTimeout(() => {
        targetRef.current = null;
        const t = trackRef.current;
        if (t && Math.round(t.scrollLeft / t.clientWidth) !== next) {
          t.scrollTo({ left: next * t.clientWidth, behavior: 'auto' });
        }
      }, 1000);
      track.scrollTo({ left: next * track.clientWidth, behavior: reduced ? 'auto' : 'smooth' });
      setIndex(next);
    },
    [count, reduced]
  );

  // Keep index in step with swipes / trackpad scrolling.
  const onScroll = () => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const track = trackRef.current;
      if (!track || !track.clientWidth) return;
      const pos = Math.round(track.scrollLeft / track.clientWidth);
      if (targetRef.current !== null) {
        if (pos !== targetRef.current) return;
        targetRef.current = null;
      }
      setIndex(pos);
    });
  };

  // Re-align after a resize so a slide never sits half-way.
  useEffect(() => {
    const onResize = () => {
      const track = trackRef.current;
      if (track) track.scrollTo({ left: index * track.clientWidth, behavior: 'auto' });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [index]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoplay = count > 1 && !reduced && visible && !hovered && !focused && !filmStarted;
  useEffect(() => {
    if (!autoplay) return;
    const t = setTimeout(() => goTo(index + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [autoplay, index, goTo]);

  useEffect(
    () => () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(targetTimer.current);
    },
    []
  );

  useEffect(() => {
    if (playingIndex !== -1 && playingIndex !== index) setPlayingIndex(-1);
  }, [index, playingIndex]);

  if (count === 0) return null;

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(index - 1);
    }
  };

  const fg = light ? 'text-[#2B3730]' : 'text-white';
  const btn = light
    ? 'border-[#2B3730]/30 bg-white/70 hover:bg-white'
    : 'border-white/30 bg-black/20 hover:bg-black/40';
  const current = slides[index] || slides[0];

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`snap-start relative w-full h-[100svh] min-h-[480px] ${fg}`}
      style={{ backgroundColor: program.color }}
      aria-roledescription="carousel"
      aria-label={`${program.name} gallery`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        tabIndex={0}
        aria-label="Use the left and right arrow keys to move between images"
        className="program-gallery-track flex h-full w-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory overscroll-x-contain outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-current/40"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
            className="relative h-full w-full shrink-0 snap-center snap-always flex items-center justify-center px-4 sm:px-20 md:px-28 pt-24 pb-24 md:pt-28 md:pb-28"
          >
            {slide.type === 'video' ? (
              <VideoSlide
                slide={slide}
                active={i === index}
                playing={playingIndex === i}
                onPlay={() => {
                  setPlayingIndex(i);
                  setFilmStarted(true);
                }}
              />
            ) : (
              <Image
                src={slide.src}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                sizes={`(max-width: 640px) 100vw, ${slide.width}px`}
                className="block h-auto w-auto max-h-full max-w-full object-contain shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)]"
                draggable={false}
              />
            )}
          </div>
        ))}
      </div>

      {/* Caption + counter */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 sm:px-10 pb-7 md:pb-9">
        <p className="text-xs sm:text-sm tracking-wide opacity-75 truncate" style={{ fontFamily: 'Optima' }} aria-live="polite">
          {current.caption || ''}
        </p>
        {count > 1 && (
          <p className="hidden sm:block shrink-0 text-xs tracking-[0.25em] opacity-75 tabular-nums" style={{ fontFamily: 'Optima' }}>
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </p>
        )}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous image"
            className={`absolute left-4 sm:left-5 md:left-8 bottom-12 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border backdrop-blur-sm transition-colors ${btn}`}
          >
            <Chevron dir="left" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next image"
            className={`absolute right-4 sm:right-5 md:right-8 bottom-12 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border backdrop-blur-sm transition-colors ${btn}`}
          >
            <Chevron dir="right" />
          </button>

          <div className="absolute inset-x-0 bottom-14 md:bottom-16 flex justify-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
                className="group flex h-6 items-center px-0.5"
              >
                <span
                  className={`block h-[3px] rounded-full bg-current transition-all duration-300 ${
                    i === index ? 'w-7 opacity-90' : 'w-3 opacity-35 group-hover:opacity-70'
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}

      <style jsx>{`
        .program-gallery-track {
          scrollbar-width: none;
        }
        .program-gallery-track::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
