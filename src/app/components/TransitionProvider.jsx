'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import TransitionContext from '../context/TransitionContext';
import { MENU } from '../lib/siteNav';
import { allImagesReady } from '../lib/pageReady';

// Page changes use the same logo loader as the first visit (#global-loader in layout.js):
//   1. page-out: the loader fades in over the current page, the logo spinning;
//   2. the new route loads behind it (menu routes are prefetched while idle, so this is quick);
//   3. page-in: once every image on the new page has loaded (lib/pageReady.js), the loader
//      fades out and the page rises in.
const COVER_MS = 350;          // must match #global-loader's opacity transition
const SAFETY_MS = 20000;       // give up waiting for a route that never arrives

const PREFETCH = [...MENU.map((m) => m.href), '/', '/collectors', '/erbe', '/vitrine', '/now', '/contact', '/privacy', '/terms'];

function loaderEl() {
  return typeof document === 'undefined' ? null : document.getElementById('global-loader');
}

function playPageIn() {
  const root = document.getElementById('page-root');
  if (!root) return;
  root.classList.remove('page-enter');
  void root.offsetWidth; // restart the animation
  root.classList.add('page-enter');
  // Drop the class when done: a finished animation must not leave #page-root as its own
  // stacking context, or pop-ups inside the page would sit under the fixed navbar.
  root.addEventListener('animationend', () => root.classList.remove('page-enter'), { once: true });
}

export default function TransitionProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const pending = useRef(null);
  const safety = useRef(null);

  const reveal = useCallback(() => {
    clearTimeout(safety.current);
    pending.current = null;
    loaderEl()?.classList.add('loader-hidden');
    playPageIn();
  }, []);

  const navigate = useCallback((path, _label) => {
    if (!path || path === window.location.pathname || pending.current) return;
    pending.current = path;
    router.prefetch(path);
    loaderEl()?.classList.remove('loader-hidden');      // page-out
    // Push once the cover is fully up. The old page stays put underneath (no jump to the
    // top), and the new page is scrolled to the top only when it arrives, while covered.
    setTimeout(() => router.push(path, { scroll: false }), COVER_MS);
    clearTimeout(safety.current);
    safety.current = setTimeout(reveal, SAFETY_MS);
  }, [pathname, router, reveal]);

  // The new route has rendered: wait for its first screen, then page-in.
  useEffect(() => {
    if (!pending.current) return;
    window.scrollTo(0, 0);
    let cancelled = false;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      allImagesReady().then(() => { if (!cancelled) reveal(); });
    }));
    return () => { cancelled = true; };
  }, [pathname, reveal]);

  // Every internal link (plain <a>, next/link, footer, cards) goes through the loader,
  // so all page changes look the same. Runs in the capture phase, before next/link,
  // which skips its own navigation once the click is marked handled.
  const navRef = useRef(navigate);
  navRef.current = navigate;
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page / in-page anchors
      e.preventDefault();
      navRef.current(url.pathname + url.search);
    };
    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, []);

  // Fetch a page as soon as a pointer or finger reaches its link, so the click is instant.
  useEffect(() => {
    const seen = new Set();
    const warm = (e) => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || seen.has(url.pathname)) return;
      seen.add(url.pathname);
      router.prefetch(url.pathname);
    };
    document.addEventListener('pointerover', warm, { passive: true });
    document.addEventListener('touchstart', warm, { passive: true });
    document.addEventListener('focusin', warm);
    return () => {
      document.removeEventListener('pointerover', warm);
      document.removeEventListener('touchstart', warm);
      document.removeEventListener('focusin', warm);
    };
  }, [router]);

  // Back/forward buttons: no cover, but the page still rises in.
  useEffect(() => {
    const onPop = () => { if (!pending.current) requestAnimationFrame(playPageIn); };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Prefetch the menu and programme pages once the first page is idle.
  useEffect(() => {
    const run = () => PREFETCH.forEach((p) => router.prefetch(p));
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(run, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(run, 2000);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
    </TransitionContext.Provider>
  );
}
