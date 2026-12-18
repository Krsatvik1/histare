'use client';

import React from 'react';
import Hero from './components/landing/hero';
import Elephant from './components/landing/elephant';
import UnveilingInfographic from './components/landing/unveiling-infographic';
import Footer from './components/footerblank';
import Testimonial from './components/landing/testimonial';
import Partnership from './components/landing/partnership';
import Programe from './components/landing/programe';
import Work from './components/landing/work';
import Art from './components/landing/art';
import Highlights from './components/landing/highlights';

// Homepage order: hero → film + Unveiling Histare → RangaVistra programmes → Arthakya →
// Navankalpa → Highlights → partners → testimonials → footer.
// Each section has its own snap point; editable selections live in src/app/lib/homepage.js.
function Home() {
  return (
    <div className="h-screen snap-y snap-proximity overflow-y-scroll scroll-smooth">
      <div className="snap-start">
        <Hero />
      </div>
      <div className="snap-start">
        <Elephant />
      </div>
      <div className="snap-start" id="unveiling-section">
        <UnveilingInfographic />
      </div>
      <div className="snap-start" id="programmes-section">
        <Programe />
      </div>
      <div className="snap-start" id="art-section">
        <Art />
      </div>
      <div className="snap-start" id="work-section">
        <Work />
      </div>
      <div className="snap-start" id="highlights-section">
        <Highlights />
      </div>
      <div className="snap-start" id="partnership-section">
        <Partnership />
      </div>
      <div className="snap-start">
        <Testimonial />
      </div>
      <div className="snap-start">
        <Footer />
      </div>
    </div>
  );
}

export default Home;
