'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaXTwitter,
  FaFacebook,
} from 'react-icons/fa6';
import { useTransition } from '../context/TransitionContext';
import { CONTACT } from '../lib/contact';
import { MENU, pagerFor, HOME_LABEL } from '../lib/siteNav';


const ABOUT_LINKS = [
  { href: '/unveiling', label: 'Unveiling Histare' },
  { href: '/framework', label: 'Our Framework' },
  { href: '/history', label: 'Our History' },
  { href: '/partnerships', label: 'The Value of Partnerships' },
  { href: '/vision', label: 'Our Vision in Action' },
  { href: '/essence', label: 'Our Essence' },
];

const EXPLORE_LINKS = [
  { href: '/collectors', label: "Collectors' Affaire" },
  { href: '/erbe', label: 'The ERBE Project' },
  { href: '/vitrine', label: 'The Vitrine' },
  { href: '/now', label: 'Now and Beyond' },
  { href: '/arthakya', label: 'Arthakya' },
  { href: '/navankalpa', label: 'Navankalpa' },
  { href: '/insights', label: 'Insights' },
  { href: '/journal', label: 'Journal' },
  { href: '/media', label: 'In the Spotlight' },
  { href: '/goi', label: 'G.O.I. Recognition' },
  { href: '/contact', label: 'Contact Us' },
];

const SOCIALS = [
  { href: 'https://x.com/HistareConcepts', label: 'X', Icon: FaXTwitter },
  { href: 'https://www.linkedin.com/company/histare/', label: 'LinkedIn', Icon: FaLinkedin },
  { href: 'https://www.youtube.com/@thehistaregroup7950', label: 'YouTube', Icon: FaYoutube },
  { href: 'https://www.facebook.com/profile.php?id=61585279072771', label: 'Facebook', Icon: FaFacebook },
  { href: 'https://www.instagram.com/histare.concepts/', label: 'Instagram', Icon: FaInstagram },
];

// Mailchimp embedded-form action URL, e.g.
// https://<dc>.list-manage.com/subscribe/post?u=<user>&id=<list>
const MAILCHIMP_ACTION = process.env.NEXT_PUBLIC_MAILCHIMP_ACTION || '';
// Hide the whole newsletter column in production until the form URL is set.
const SHOW_NEWSLETTER = Boolean(MAILCHIMP_ACTION) || process.env.NODE_ENV !== 'production';

function NewsletterForm({ dark }) {
  const inputCls = dark
    ? 'bg-transparent border-white/40 text-white placeholder:text-white/50 focus:border-white'
    : 'bg-transparent border-[#3c597B]/40 text-[#1e1e1e] placeholder:text-gray-500 focus:border-[#3c597B]';
  const btnCls = dark
    ? 'border-white text-white hover:bg-white hover:text-[#1e1e1e]'
    : 'border-[#3c597B] text-[#3c597B] hover:bg-[#3c597B] hover:text-white';

  if (!MAILCHIMP_ACTION) {
    // Not wired yet: show nothing in production, a visible marker in development.
    if (process.env.NODE_ENV === 'production') return null;
    return (
      <p className={`text-xs border border-dashed rounded px-3 py-2 ${dark ? 'border-white/40 text-white/70' : 'border-gray-400 text-gray-500'}`}>
        Newsletter sign-up appears here once NEXT_PUBLIC_MAILCHIMP_ACTION is set.
      </p>
    );
  }

  return (
    <form action={MAILCHIMP_ACTION} method="post" target="_blank" className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
      <label htmlFor="footer-newsletter-email" className="sr-only">Email address</label>
      <input
        id="footer-newsletter-email"
        type="email"
        name="EMAIL"
        required
        placeholder="Your email address"
        className={`flex-1 min-w-0 border-b px-0 py-2 outline-none transition-colors ${inputCls}`}
      />
      <button type="submit" className={`border rounded-full px-5 py-2 text-sm transition-colors ${btnCls}`}>
        Sign Up
      </button>
    </form>
  );
}

/**
 * Global site footer: prev/next page links, key-page links, contact details
 * (listed once), newsletter, legal links and socials.
 *
 * @param {{label:string, href:string}} [prevPage]
 * @param {{label:string, href:string}} [nextPage]
 * @param {'light'|'dark'} [theme] dark = light text, for the coloured program pages
 */
export default function SiteFooter({ prevPage: prevProp, nextPage: nextProp, theme = 'light' }) {
  const { navigate } = useTransition();
  const pathname = usePathname();
  // Menu pages always follow the menu order; other pages (journal posts, etc.) pass their own.
  const inMenu = MENU.some((m) => m.href === pathname);
  const { prevPage, nextPage } = inMenu ? pagerFor(pathname) : { prevPage: prevProp, nextPage: nextProp };
  const dark = theme === 'dark';

  const go = (e, href, label) => {
    e.preventDefault();
    navigate(href, label);
  };

  const text = dark ? 'text-white/80' : 'text-[#333333]';
  const heading = dark ? 'text-white' : 'text-[#3c597B]';
  const link = dark ? 'hover:text-white' : 'hover:text-[#3c597B]';
  const rule = dark ? 'border-white/30' : 'border-black/20';
  const pager = dark ? 'text-white hover:text-white/70' : 'text-[#3c597B] hover:text-gray-600';

  const LinkList = ({ items }) => (
    <ul className="space-y-2">
      {items.map(({ href, label }) => (
        <li key={href}>
          <a href={href} onClick={(e) => go(e, href, label)} className={`transition-colors ${link}`}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {(prevPage || nextPage) && (
        <div className="min-h-[50dvh] w-full flex items-center justify-center px-6 md:px-20 ">
          <div className="w-full max-w-5xl flex justify-between items-center gap-6">
            <div className="flex-1">
              {prevPage && (
                <a
                  href={prevPage.href}
                  onClick={(e) => go(e, prevPage.href, prevPage.label)}
                  className={`inline-flex items-center gap-3 md:gap-4 transition-colors group ${pager}`}
                  style={{ fontFamily: 'Rofane, serif' }}
                >
                  <span className="text-2xl md:text-4xl transition-transform group-hover:-translate-x-2">‹</span>
                  <span className="text-xl md:text-3xl">{prevPage.label}</span>
                </a>
              )}
            </div>
            <div className="flex-1 text-right">
              {nextPage && (
                <a
                  href={nextPage.href}
                  onClick={(e) => go(e, nextPage.href, nextPage.label)}
                  className={`inline-flex items-center gap-3 md:gap-4 transition-colors group justify-end ${pager}`}
                  style={{ fontFamily: 'Rofane, serif' }}
                >
                  <span className="text-xl md:text-3xl">{nextPage.label}</span>
                  <span className="text-2xl md:text-4xl transition-transform group-hover:translate-x-2">›</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <footer className={`relative w-full px-6 sm:px-10 md:px-20 pt-16 pb-8 ${text}`} style={{ fontFamily: 'Optima' }}>
        {pathname !== '/' && (
          <div className="mb-12">
            <a
              href="/"
              onClick={(e) => go(e, '/', HOME_LABEL)}
              className={`inline-flex items-center gap-2 text-sm uppercase tracking-widest transition-colors ${link}`}
            >
              <span aria-hidden="true">←</span> Back to Home
            </a>
          </div>
        )}

        <div className={`grid grid-cols-1 sm:grid-cols-2 ${SHOW_NEWSLETTER ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-10 text-sm md:text-base`}>
          <nav aria-label="About Histare">
            <h3 className={`mb-4 text-lg ${heading}`} style={{ fontFamily: 'Rofane' }}>About</h3>
            <LinkList items={ABOUT_LINKS} />
          </nav>

          <nav aria-label="Explore">
            <h3 className={`mb-4 text-lg ${heading}`} style={{ fontFamily: 'Rofane' }}>Explore</h3>
            <LinkList items={EXPLORE_LINKS} />
          </nav>

          <address className="not-italic">
            <h3 className={`mb-4 text-lg ${heading}`} style={{ fontFamily: 'Rofane' }}>Visit</h3>
            <p className="mb-2">{CONTACT.company}</p>
            <a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer" className={`block mb-3 transition-colors ${link}`}>
              {CONTACT.addressLines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </a>
            <a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`} className={`block transition-colors ${link}`}>{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`} className={`block transition-colors ${link}`}>{CONTACT.email}</a>
          </address>

          {SHOW_NEWSLETTER && (
            <div>
              <h3 className={`mb-4 text-lg ${heading}`} style={{ fontFamily: 'Rofane' }}>Sign Up for Newsletter</h3>
              <NewsletterForm dark={dark} />
            </div>
          )}
        </div>

        <hr className={`w-full mt-12 ${rule}`} />

        <div className="mt-8 flex flex-col lg:flex-row justify-between items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <Link href="/privacy" className={`transition-colors ${link}`}>Privacy Policy</Link>
            <span aria-hidden="true">|</span>
            <Link href="/terms" className={`transition-colors ${link}`}>Terms of Use</Link>
          </div>

          <div className={`flex items-center gap-5 text-xl ${dark ? 'text-white' : 'text-gray-700'}`}>
            {SOCIALS.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="hover:opacity-70 transition-opacity">
                <Icon />
              </a>
            ))}
          </div>

          <p>© {new Date().getFullYear()} {CONTACT.company}</p>
        </div>
      </footer>
    </>
  );
}
