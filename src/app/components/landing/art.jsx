'use client';
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import MobileStoryView from "./mobile-story-view";
import DelveLink from "./delve-link";
import WorkPopup from "./WorkPopup";
import { ARTHAKYA_SELECTED, ARTHAKYA_DESCRIPTION } from "../../lib/homepage";

// Only the selected works are shown on the homepage (the full collection lives at
// /arthakya). Edit the selection in src/app/lib/homepage.js.
const workItems = ARTHAKYA_SELECTED;

const isVideo = (src) => {
  if (!src) return false;
  const ext = src.split('.').pop().toLowerCase();
  return ext === 'mp4' || ext === 'webm';
};

function GroupedCardContent({ item, onImageClick, onHover, onLeave }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleThumbnailClick = (index) => {
    setCurrentImageIndex(index);
  };

  const currentSrc = item.images[currentImageIndex];
  const isCurrentVideo = isVideo(currentSrc);

  return (
    <div className="p-0 ml-0 rounded-lg w-[200px]">
      {/* Main Image */}
      <div className="mb-3" onClick={() => onImageClick(item, currentImageIndex)}>
        {isCurrentVideo ? (
          <video
            src={currentSrc}
            className="rounded-md object-contain cursor-pointer hover:opacity-80 transition-opacity w-full h-[400px]"
            autoPlay
            muted
            loop
            playsInline
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
          />
        ) : (
          <Image
            src={currentSrc}
            alt={`${item.title || "Artwork"} ${currentImageIndex + 1}`}
            width={200}
            height={400}
            className="rounded-md object-contain cursor-pointer hover:opacity-80 transition-opacity w-full h-[400px]"
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
          />
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex gap-1 justify-center">
        {item.images.map((imgSrc, index) => {
          const isThumbVideo = isVideo(imgSrc);
          return (
            <button
              key={index}
              onClick={() => handleThumbnailClick(index)}
              onMouseEnter={onHover}
              onMouseLeave={onLeave}
              className={`relative overflow-hidden rounded border transition-all ${index === currentImageIndex
                ? 'border-blue-500 ring-1 ring-blue-200'
                : 'border-gray-300 hover:border-gray-400'
                }`}
            >
              {isThumbVideo ? (
                <video
                  src={imgSrc}
                  className="object-contain w-[30px] h-[40px]"
                  muted
                  loop
                  playsInline
                />
              ) : (
                <Image
                  src={imgSrc}
                  alt={`${item.title || "Artwork"} ${index + 1}`}
                  width={30}
                  height={40}
                  className="object-contain"
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  );
}

function CardContent({ item, duplicate = false, onImageClick, onHover, onLeave }) {
  if (item.isGroup) {
    return <GroupedCardContent item={item} onImageClick={onImageClick} onHover={onHover} onLeave={onLeave} />;
  }

  const isItemVideo = isVideo(item.img);
  const label = [item.author, item.title && item.title.toLowerCase() !== 'untitled' ? item.title : null]
    .filter(Boolean)
    .join(', ');

  return (
    <div className="p-0 ml-0 w-[200px]">
      <button
        type="button"
        onClick={() => onImageClick(item)}
        onMouseEnter={onHover}
        onMouseLeave={onLeave}
        onFocus={onHover}
        onBlur={onLeave}
        aria-label={`View details: ${label || 'Artwork'}`}
        tabIndex={duplicate ? -1 : undefined}
        className="block w-[200px] cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3c597B]"
      >
        {isItemVideo ? (
          <video
            src={item.img}
            className="rounded-md object-contain w-[200px] h-[clamp(260px,42vh,400px)] hover:opacity-85 transition-opacity"
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <Image
            src={item.img}
            alt={`${item.author}${item.title ? `, ${item.title}` : ''}`}
            width={200}
            height={400}
            sizes="200px"
            className="rounded-md object-contain w-[200px] h-[clamp(260px,42vh,400px)] hover:opacity-85 transition-opacity"
          />
        )}
      </button>
      <p className="mt-3 text-[13px] leading-snug text-[#1e1e1e]/80 pr-2" style={{ fontFamily: 'Optima' }}>
        <span className="block text-[#1e1e1e]">{item.author}</span>
        {item.year && <span className="text-[#1e1e1e]/60">{item.year}</span>}
      </p>
    </div>
  );
}

export default function Art() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const scrollTrackRef = useRef(null);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  const handleImageClick = (item, imageIndex = null) => {
    if (item.isGroup) {
      const idx = imageIndex ?? 0;
      setSelectedImage({ ...item, currentImage: item.images[idx], imageIndex: idx });
    } else {
      setSelectedImage({ ...item, currentImage: item.popup_image || item.img });
    }
  };

  const closePopup = () => setSelectedImage(null);

  // Close the popup with Escape.
  useEffect(() => {
    if (!selectedImage) return;
    const onKey = (e) => { if (e.key === 'Escape') setSelectedImage(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedImage]);

  // Enough copies that one loop is always wider than the widest screen.
  const copies = Math.max(4, Math.ceil(12 / Math.max(workItems.length, 1)) * 2);
  const loopShare = 100 / copies;

  return (
    <>
      <style jsx>{`
        @keyframes arthakya-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-${loopShare}%); }
        }

        .arthakya-scroll-container {
          overflow: hidden;
          width: 100vw;
          position: relative;
          margin-left: calc(-50vw + 50%);
        }

        .arthakya-scroll-track {
          display: flex;
          width: fit-content;
          align-items: stretch;
          height: 100%;
          animation: arthakya-scroll ${Math.max(workItems.length, 1) * 7}s linear infinite;
        }

        .arthakya-card {
          flex-shrink: 0;
          height: 100%;
          display: flex;
          flex-direction: column;
          border-right: 1px solid #f1d394;
          padding-left: 30px;
          padding-right: 10px;
        }

        .arthakya-card.card-up { justify-content: flex-start; }
        .arthakya-card.card-down { justify-content: flex-end; }

        @media (prefers-reduced-motion: reduce) {
          .arthakya-scroll-track { animation: none; }
          .arthakya-scroll-container { overflow-x: auto; }
        }
      `}</style>

      {/* Mobile View */}
      <div className="md:hidden w-full relative h-dvh bg-[#F3F0ED]">
        <MobileStoryView
          items={workItems}
          sectionLogoSrc="/images/art/arth2.svg"
          sectionLogoAlt="Arthakya"
          description={ARTHAKYA_DESCRIPTION}
          ctaHref="/arthakya"
          ctaLabel="Arthakya"
          nextSectionId="work-section"
          onItemClick={(item) => handleImageClick(item)}
        />
      </div>

      {/* Desktop View */}
      <section
        aria-labelledby="arthakya-heading"
        className="hidden md:flex min-h-screen bg-[#F3F0ED] overflow-x-hidden flex-col pt-24 lg:pt-28 pb-10"
      >
        <header className="flex flex-col items-center text-center px-8">
          <h2 id="arthakya-heading" className="sr-only">Arthakya</h2>
          <Image
            src="/images/art/arth2.svg"
            alt=""
            aria-hidden="true"
            width={750}
            height={250}
            className="object-contain w-full h-[70px] lg:h-[86px] xl:h-[100px]"
          />
          <p
            className="mt-4 text-base lg:text-lg text-[#1e1e1e]/80 max-w-2xl"
            style={{ fontFamily: 'Optima' }}
          >
            {ARTHAKYA_DESCRIPTION}
          </p>
          <DelveLink href="/arthakya" label="Arthakya" className="mt-5" />
        </header>

        <div className="flex-1 flex items-center mt-8 lg:mt-10" style={{ fontFamily: 'Optima' }}>
          <div className="arthakya-scroll-container h-[clamp(340px,56vh,500px)]">
            <div
              ref={scrollTrackRef}
              className="arthakya-scroll-track"
              style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
            >
              {Array.from({ length: copies }, () => workItems).flat().map((item, i) => (
                <div
                  key={i}
                  className={`arthakya-card ${i % 2 === 0 ? 'card-up' : 'card-down'}`}
                  // Repeated copies are visual duplicates: hidden from assistive tech and the
                  // tab order, but still clickable with the mouse.
                  aria-hidden={i >= workItems.length ? true : undefined}
                >
                  <CardContent
                    item={item}
                    duplicate={i >= workItems.length}
                    onImageClick={handleImageClick}
                    onHover={handleMouseEnter}
                    onLeave={handleMouseLeave}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WorkPopup selectedImage={selectedImage} setSelectedImage={setSelectedImage} onClose={closePopup} />
    </>
  );
}
