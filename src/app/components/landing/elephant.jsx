import React from 'react';

// Main-page video supplied by Histare (13 Dec 2026): https://youtu.be/2EZ-XA0q_yo
const ERBE_VIDEO_ID = '2EZ-XA0q_yo';

const Elephant = () => {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-4 sm:px-6 py-16 sm:py-20 pt-20 sm:pt-24">
      {/* Main video: the Mercedes-Benz ERBE Project film (to be replaced by a Histare brand film later) */}
      <div className="w-full md:flex-[3] flex items-center justify-center md:pr-10">
        <div className="relative w-full max-w-4xl aspect-video overflow-hidden rounded-sm bg-black/5">
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${ERBE_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${ERBE_VIDEO_ID}&playsinline=1&rel=0&modestbranding=1`}
            title="The ERBE Project with Mercedes-Benz"
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>

      {/* Text Section */}
      <div className="md:flex-[2] text-center md:text-left mt-6 sm:mt-8 md:mt-0 px-2 sm:px-4">
        <h2
          className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-[#3c597B]"
          style={{ fontFamily: 'Rofane' }}
        >
          Unveiling Histare
        </h2>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed max-w-sm sm:max-w-md mx-auto md:mx-0">
          A Comprehensive Cultural Arts Organization Crafting Solutions To Empower The People,
          Planet And Ensuring Significant Advancements With A Focus On The Diverse Heritage Of India.
        </p>
        <a
          href="/unveiling"
          className="inline-block mt-4 sm:mt-6 border border-[#3c597B] text-[#3c597B] px-4 sm:px-6 py-2 text-sm sm:text-base rounded-full hover:bg-[#3c597B] hover:text-white transition duration-300"
        >
          Delve Deeper
        </a>
      </div>
    </section>
  );
};

export default Elephant;