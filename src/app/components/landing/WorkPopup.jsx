"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import { useTransitionLinkHandler } from "./delve-link";

// The artwork pop-up used by every work on the homepage (Arthakya carousel and Highlights):
// image, artist, title, medium, size, year, a link to the work's own page, and for
// multi-image works a row of thumbnails.
const isVideo = (src) => typeof src === "string" && /\.(mp4|webm|mov)$/i.test(src);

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

export default function WorkPopup({ selectedImage, setSelectedImage, onClose }) {
  const closePopup = onClose;
  useEffect(() => {
    if (!selectedImage) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedImage, onClose]);
  if (!selectedImage) return null;
  return (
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
  );
}
