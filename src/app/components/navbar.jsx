'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaXTwitter,
  FaFacebook
} from 'react-icons/fa6';
import { useTransition } from '../context/TransitionContext';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { navigate } = useTransition();

  const pathname = usePathname();

  // Every page scrolls inside its own container, not the window, so listen in the
  // capture phase for scrolls anywhere. Once the page is scrolled the bar gets a
  // cream backdrop: content no longer runs under the logo and menu button, and the
  // dark icon stays visible over the coloured program sections.
  useEffect(() => {
    const handleScroll = (e) => {
      const el = e.target === document ? document.scrollingElement : e.target;
      if (!el || typeof el.scrollTop !== 'number') return;
      // Ignore sideways scrollers (galleries, marquees).
      if (el.scrollHeight <= el.clientHeight + 1) return;
      setScrolled(el.scrollTop > 8);
    };
    document.addEventListener('scroll', handleScroll, { capture: true, passive: true });
    return () => document.removeEventListener('scroll', handleScroll, { capture: true });
  }, []);

  // A new page starts at the top.
  useEffect(() => {
    setScrolled(false);
  }, [pathname]);


  // Custom Navigation Handler
  const handleNavigation = (e, path, text) => {
    e.preventDefault();
    setMenuOpen(false); // Close menu immediately
    navigate(path, text);
  };

  return (
    <>
      {/* Navbar */}
      <nav
        className={`fixed top-0 pt-2.5 left-0 w-full flex items-center justify-between p-5 --bg-red-200 py-0 sm:p-6 z-50 pointer-events-none transition-all duration-300 ${scrolled ? 'bg-[#F3F0ED]/95 backdrop-blur-sm shadow-[0_1px_0_rgba(0,0,0,0.06)]' : 'bg-transparent'
          }`}
      >
        <div className="pointer-events-auto">
          <a
            href="/"
            onClick={(e) => handleNavigation(e, '/', "Envisioning Artistic Mastery Histare nurtures India's primitive and prospective expressions through cultural evolution.")}
          >
            <img
              src="/images/navbar/logo.png"
              alt="Histare Logo"
              className="h-18 sm:h-20 md:h-24 w-auto"
            />
          </a>
        </div>
        <div className="pointer-events-auto">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="menu-trigger group relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 m-1 sm:m-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3c597B] rounded-full"
          >
            {/* Three short elongated bars (hamburger); they fold into a cross when open. No ripple. */}
            <span className="relative block w-[18px] h-[18px]" aria-hidden="true">
              <span
                className={`absolute left-0 w-[18px] h-[3px] rounded-full bg-gray-600 transition-all duration-300 ${menuOpen ? 'top-[7.5px] rotate-45' : 'top-[2px]'}`}
              />
              <span
                className={`absolute left-0 top-[7.5px] w-[18px] h-[3px] rounded-full bg-gray-600 transition-opacity duration-200 ${menuOpen ? 'opacity-0' : 'opacity-100'}`}
              />
              <span
                className={`absolute left-0 w-[18px] h-[3px] rounded-full bg-gray-600 transition-all duration-300 ${menuOpen ? 'top-[7.5px] -rotate-45' : 'top-[13px]'}`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* AnimatePresence for conditional rendering */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed top-0 right-0 h-full w-full --bg-[#fdfaf7] backdrop-blur-sm shadow-sm  bg-[#F3F0ED] z-40 shadow-xl flex flex-col"
          >
            {/* Background Circle */}
            <div className="absolute bottom-0 right-0 w-[500px] sm:w-[600px] md:w-[700px] h-[500px] sm:h-[600px] md:h-[700px] z-0 pointer-events-none overflow-hidden">
              <Image
                src="/images/landing/circle.png"
                alt="Decorative Circle"
                width={800}
                height={800}
                className="-scale-x-100 translate-x-[30%] translate-y-[60%] opacity-100"
              />
            </div>

            {/* Menu Content */}
            <div className="relative z-10 flex flex-col h-full overflow-y-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="flex flex-col justify-end px-6 sm:px-8 md:px-10 text-[#333333] text-xl sm:text-xl md:text-2xl font-[Rofane] space-y-3 sm:space-y-3 md:space-y-4 pt-28 sm:pt-32 md:pt-36 pb-10 sm:pb-14 md:pb-16 min-h-full"
              >
                <a
                  href="/framework"
                  onClick={(e) => handleNavigation(e, '/framework', 'Our Framework')}
                  className="hover:text-gray-600 transition-colors"
                >
                  Our Framework
                </a>
                <a
                  href="/history"
                  onClick={(e) => handleNavigation(e, '/history', 'Our History')}
                  className="hover:text-gray-600 transition-colors"
                >
                  Our History
                </a>
                <a
                  href="/partnerships"
                  onClick={(e) => handleNavigation(e, '/partnerships', 'The Value of Partnerships')}
                  className="hover:text-gray-600 transition-colors"
                >
                  The Value of Partnerships
                </a>
                <a
                  href="/vision"
                  onClick={(e) => handleNavigation(e, '/vision', 'Our Vision in Action')}
                  className="hover:text-gray-600 transition-colors"
                >
                  Our Vision in Action
                </a>
                <a
                  href="/essence"
                  onClick={(e) => handleNavigation(e, '/essence', 'Our Essence')}
                  className="hover:text-gray-600 transition-colors"
                >
                  Our Essence
                </a>
                <a
                  href="/arthakya"
                  onClick={(e) => handleNavigation(e, '/arthakya', 'Arthakya')}
                  className="hover:text-gray-600 transition-colors"
                >
                  Arthakya
                </a>
                <a
                  href="/navankalpa"
                  onClick={(e) => handleNavigation(e, '/navankalpa', 'Navankalpa')}
                  className="hover:text-gray-600 transition-colors"
                >
                  Navankalpa
                </a>
                <a
                  href="/insights"
                  onClick={(e) => handleNavigation(e, '/insights', 'Insights')}
                  className="hover:text-gray-600 transition-colors"
                >
                  Insights
                </a>
                <a
                  href="/journal"
                  onClick={(e) => handleNavigation(e, '/journal', 'Journal')}
                  className="hover:text-gray-600 transition-colors"
                >
                  Journal
                </a>
                <a
                  href="/media"
                  onClick={(e) => handleNavigation(e, '/media', 'In the Spotlight')}
                  className="hover:text-gray-600 transition-colors"
                >
                  In the Spotlight
                </a>
                <a
                  href="/goi"
                  onClick={(e) => handleNavigation(e, '/goi', 'G.O.I. Recognition')}
                  className="hover:text-gray-600 transition-colors"
                >
                  G.O.I. Recognition
                </a>

                {/* Year */}
                <div className="flex justify-end items-start">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="flex flex-col items-end text-sm sm:text-sm text-gray-600 gap-1"
                  >
                    <p
                      className="text-base sm:text-base md:text-lg text-gray-800"
                      style={{ fontFamily: 'Optima' }}
                    >
                      {new Date().getFullYear()}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
