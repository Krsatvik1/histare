'use client';

import React, { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Footer from '../../components/footerblank';
import WorkCard from '../WorkCard';
import WorkDetails from '../WorkDetails';
import { useTransition } from '../../context/TransitionContext';
import artworks from '../data/artworks';
import { collectionFor, collectionOnlyWork, displayImages, statusLabel } from '../data/collections';

function recommend(current, n = 4) {
  const exclude = new Set([current.id]);
  const picks = [];
  const add = (arr) => {
    for (const w of arr) {
      if (picks.length >= n) break;
      if (!exclude.has(w.id)) {
        picks.push(w);
        exclude.add(w.id);
      }
    }
  };
  // Stay within the same collection (Arthakya = 2D, Navankalpa = sculpture).
  const sameCollection = artworks.filter(
    (w) => (w.mediumCategory === 'Sculpture') === (current.mediumCategory === 'Sculpture')
  );
  add(sameCollection.filter((w) => w.artist === current.artist));
  add(sameCollection.filter((w) => w.mediumCategory === current.mediumCategory));
  add(sameCollection);
  return picks;
}

export default function WorkDetailPage() {
  const params = useParams();
  const { navigate } = useTransition();
  // The route segment is a slug like "2_untitled"; resolve by its numeric id prefix
  // (also tolerates a bare id and an exact slug match).
  const work = useMemo(() => {
    const raw = String(params.id ?? '');
    const idNum = parseInt(raw.split('_')[0], 10);
    return (
      artworks.find((w) => w.slug === raw) ||
      artworks.find((w) => w.id === idNum) ||
      null
    );
  }, [params.id]);

  // Works outside the catalogue (homepage-only masters, commissions) live at /works/<key>.
  const extra = useMemo(() => (work ? null : collectionOnlyWork(String(params.id ?? ''))), [work, params.id]);

  const images = useMemo(() => {
    if (extra) return extra.work.images || [];
    return displayImages(work);
  }, [work, extra]);

  const related = useMemo(() => {
    if (work) return recommend(work);
    if (extra) {
      return extra.list
        .filter((w) => w.key !== extra.work.key && (w.images || []).length)
        .slice(0, 4)
        .map((w) => ({ ...w, id: w.key, slug: w.key }));
    }
    return [];
  }, [work, extra]);
  const [current, setCurrent] = useState(0);
  const [imgError, setImgError] = useState(false);

  if (!work && !extra) {
    return (
      <div
        className="min-h-screen w-full bg-[#F3F0ED] flex flex-col items-center justify-center px-6 text-center"
        style={{ fontFamily: 'Optima' }}
      >
        <p className="text-[20px] text-[#333] mb-6">Work not found.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => navigate('/arthakya', 'Arthakya')}
            className="border border-[#3c597B] text-[#3c597B] rounded-[25px] px-8 py-3 text-[13px] uppercase tracking-wide hover:bg-[#3c597B] hover:text-[#F3F0ED]"
          >
            Back to Arthakya
          </button>
          <button
            onClick={() => navigate('/navankalpa', 'Navankalpa')}
            className="border border-[#3c597B] text-[#3c597B] rounded-[25px] px-8 py-3 text-[13px] uppercase tracking-wide hover:bg-[#3c597B] hover:text-[#F3F0ED]"
          >
            Back to Navankalpa
          </button>
        </div>
      </div>
    );
  }

  const video = extra ? extra.work.video : null;
  const hasImage = images.length > 0 && !imgError;
  const multi = images.length > 1;
  const back = extra ? extra.collection : collectionFor(work);
  const details = extra
    ? {
        title: extra.work.title,
        artist: extra.work.artist,
        medium: extra.work.medium,
        size: extra.work.size,
        year: extra.work.year || '',
        status: extra.work.status,
        caption: extra.work.caption || '',
      }
    : {
        title: work.title,
        artist: work.artist,
        medium: work.medium,
        size: work.size,
        year: work.yearLabel || (work.year ? String(work.year) : ''),
        status: statusLabel(work.availability),
        caption: work.note || '',
      };

  return (
    <div className="min-h-screen w-full bg-[#F3F0ED]" style={{ fontFamily: 'Optima' }}>
      <div className="pt-24 sm:pt-28 md:pt-32 px-6 md:px-20">
        <div className="max-w-6xl mx-auto mb-8 md:mb-10">
          <a
            href={back.href}
            onClick={(e) => {
              e.preventDefault();
              navigate(back.href, back.label);
            }}
            className="inline-flex items-center gap-2 text-[12px] md:text-[13px] uppercase tracking-widest text-[#3c597B] hover:text-gray-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3c597B] rounded-sm"
          >
            <span aria-hidden="true">←</span> Back to {back.label}
          </a>
        </div>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 md:gap-16 items-start">
          {/* Text block */}
          <div className="order-2 md:order-1 w-full md:w-2/5">
            <WorkDetails work={details} as="h1" />

            <button
              onClick={() => navigate('/contact', 'Contact Us')}
              className="mt-8 border border-[#3c597B] text-[#3c597B] rounded-[25px] px-8 py-3 text-[13px] uppercase tracking-wide transition-colors hover:bg-[#3c597B] hover:text-[#F3F0ED]"
            >
              Enquire
            </button>
          </div>

          {/* Image / carousel */}
          <div className="order-1 md:order-2 w-full md:w-3/5">
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-[rgba(255,253,251,0.5)]">
              {video ? (
                <video
                  src={video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label={details.title}
                  className="absolute inset-0 w-full h-full object-contain p-6 md:p-12"
                />
              ) : hasImage ? (
                <Image
                  src={images[current]}
                  alt={details.title}
                  fill
                  sizes="(max-width: 768px) 90vw, 50vw"
                  onError={() => setImgError(true)}
                  className="object-contain p-6 md:p-12"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#3c597B]">
                  <img src="/images/navbar/logo.png" alt="" className="h-16 w-auto opacity-60" />
                  <span className="text-[12px] uppercase tracking-wide opacity-70">Image coming soon</span>
                </div>
              )}

              {multi && (
                <>
                  <button
                    aria-label="Previous"
                    onClick={() => setCurrent((c) => (c - 1 + images.length) % images.length)}
                    className="absolute top-1/2 -translate-y-1/2 left-3 text-[#3c597B] hover:opacity-70"
                  >
                    <ChevronLeft size={32} />
                  </button>
                  <button
                    aria-label="Next"
                    onClick={() => setCurrent((c) => (c + 1) % images.length)}
                    className="absolute top-1/2 -translate-y-1/2 right-3 text-[#3c597B] hover:opacity-70"
                  >
                    <ChevronRight size={32} />
                  </button>
                </>
              )}
            </div>

            {multi && (
              <div className="flex justify-center gap-2 mt-4">
                {images.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Image ${i + 1}`}
                    onClick={() => setCurrent(i)}
                    className={`h-2 w-2 rounded-full transition-colors ${
                      i === current ? 'bg-[#3c597B]' : 'bg-[#3c597B]/30'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* You may also like */}
        {related.length > 0 && (
          <div className="max-w-7xl mx-auto mt-24">
            <p className="text-[13px] uppercase tracking-wide text-[#3c597B] text-center mb-8">
              You may also like
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {related.map((w) => (
                <WorkCard key={w.id} work={w} />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-24">
        <Footer />
      </div>
    </div>
  );
}
