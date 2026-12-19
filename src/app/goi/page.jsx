import React from 'react';
import Image from 'next/image';

import Footer from '../components/footerblank';

import PageSubtitle from '../components/PageSubtitle';
// Menu label: "G.O.I. Recognition"; page heading spells it out (point 43).
export const metadata = {
  title: 'Government of India Recognition | Histare',
};

const GOI = () => {
  return (
    <div className="w-full min-h-screen">
      <section className="min-h-dvh w-full flex flex-col items-center justify-center px-6 py-24">
        <div className="w-full flex flex-col items-center text-center">

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-[#3c597B] leading-tight max-w-5xl"
            style={{ fontFamily: 'Rofane' }}
          >
            <span className="not-italic font-normal">Government</span>
            <span className="italic font-normal"> of </span>
            <span className="not-italic font-normal">India Recognition</span>
          </h1>
          {/* DRAFT copy — Histare to confirm */}
          <PageSubtitle>Recognised by the Government of India</PageSubtitle>

          <div className="mt-12 flex flex-col items-center gap-8">
            <Image
              src="/images/goi/dpiit.png"
              alt="DPIIT, Department for Promotion of Industry and Internal Trade, Government of India"
              width={1840}
              height={1580}
              sizes="(min-width: 640px) 224px, 192px"
              className="w-48 sm:w-56 h-auto"
            />
            <Image
              src="/images/goi/startup_india.png"
              alt="Startup India"
              width={255}
              height={67}
              sizes="(min-width: 640px) 256px, 224px"
              className="w-56 sm:w-64 h-auto"
            />
          </div>
        </div>
      </section>

      <Footer
      />
    </div>
  );
};

export default GOI;
