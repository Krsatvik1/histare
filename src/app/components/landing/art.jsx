'use client';
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import MobileStoryView from "./mobile-story-view";
import DelveLink, { useTransitionLinkHandler } from "./delve-link";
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

function ViewWorkLink({ catalogueId, title }) {
  const href = `/works/${catalogueId}`;
  const onClick = useTransitionLinkHandler(href, title || 'Artwork');
  return (
    <a
      href={href}
      onClick={onClick}
      className="inline-flex items-center gap-2 mt-4 text-[#3c597B] border-b border-[#3c597B]/40 hover:border-[#3c597B] pb-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3c597B]"
    >
      View the work <span aria-hidden="true">→</span>
    </a>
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

      {/* Image Popup Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={closePopup}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.author || 'Artwork'}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F3F0ED] rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closePopup}
              autoFocus
              aria-label="Close"
              className="absolute top-4 right-4 bg-black/50 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-black/70 transition-colors z-10"
            >
              ×
            </button>

            <div className="flex flex-col lg:flex-row">
              <div className="flex-1 flex items-center justify-center p-4">
                {isVideo(selectedImage.currentImage || selectedImage.img) ? (
                  <video
                    src={selectedImage.currentImage || selectedImage.img}
                    className="max-w-full max-h-[70vh] object-contain rounded-md"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                ) : (
                  <Image
                    src={selectedImage.currentImage || selectedImage.img}
                    alt={`${selectedImage.author || ''}${selectedImage.title ? `, ${selectedImage.title}` : ''}` || 'Artwork'}
                    width={600}
                    height={800}
                    sizes="(max-width: 1024px) 90vw, 600px"
                    className="max-w-full w-auto h-auto max-h-[70vh] object-contain rounded-md"
                  />
                )}
              </div>

              <div className="lg:w-80 p-6" style={{ fontFamily: 'Optima' }}>
                {selectedImage.author && (
                  <div className="text-xl font-bold text-gray-800 mb-3">{selectedImage.author}</div>
                )}
                {selectedImage.title && selectedImage.title.toLowerCase() !== 'untitled' && (
                  <div className="text-lg text-gray-700 mb-2">
                    <span className="font-semibold">Title:</span> {selectedImage.title}
                  </div>
                )}
                {(selectedImage.medium || selectedImage.material) && (
                  <div className="text-base text-gray-600 mb-2 leading-relaxed">
                    <span className="font-semibold">Material:</span> {selectedImage.medium || selectedImage.material}
                  </div>
                )}
                {selectedImage.size && (
                  <div className="text-base text-gray-600 mb-2">
                    <span className="font-semibold">Size:</span> {selectedImage.size}
                  </div>
                )}
                {selectedImage.year && (
                  <div className="text-base text-gray-600 mb-2">
                    <span className="font-semibold">Year:</span> {selectedImage.year}
                  </div>
                )}
                {selectedImage.catalogueId && (
                  <ViewWorkLink catalogueId={selectedImage.catalogueId} title={selectedImage.title} />
                )}

                {selectedImage.isGroup && (
                  <div className="mt-6 pt-4 border-t border-gray-300">
                    <div className="text-sm text-gray-600 mb-3">
                      Image {(selectedImage.imageIndex || 0) + 1} of {selectedImage.images.length}
                    </div>
                    <div className="flex gap-2">
                      {selectedImage.images.map((imgSrc, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImage({ ...selectedImage, currentImage: imgSrc, imageIndex: index })}
                          aria-label={`Image ${index + 1}`}
                          className={`relative overflow-hidden rounded border-2 transition-all ${index === selectedImage.imageIndex
                            ? 'border-[#3c597B]'
                            : 'border-gray-300 hover:border-gray-400'
                            }`}
                        >
                          <Image src={imgSrc} alt="" width={60} height={80} className="object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
