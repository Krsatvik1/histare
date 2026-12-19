'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import TransitionContext from '../context/TransitionContext';
import { MENU } from '../lib/siteNav';

// Page changes use the same logo loader as the first visit (#global-loader in layout.js):
//   1. page-out: the loader fades in over the current page, the logo spinning;
//   2. the new route loads behind it (menu routes are prefetched while idle, so this is quick);
//   3. page-in: once the new page's first screen of images has decoded, the loader fades
//      out and the page rises in.
const COVER_MS = 350;          // must match #global-loader's opacity transition
const READY_CAP_MS = 2500;     // never hold a page back longer than this for images
const SAFETY_MS = 8000;        // give up waiting for a route that never arrives

const PREFETCH = [...MENU.map((m) => m.href), '/', '/collectors', '/erbe', '/vitrine', '/now', '/contact'];

function loaderEl() {
  return typeof document === 'undefined' ? null : document.getElementById('global-loader');
}

/** Resolves when every image in the first screen has loaded (or after `cap` ms). */
function firstScreenReady(cap) {
  const imgs = Array.from(document.images).filter((img) => {
    const r = img.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight && r.width > 0 && !img.complete;
  });
  const loads = imgs.map(
    (img) => new Promise((res) => {
      img.addEventListener('load', res, { once: true });
      img.addEventListener('error', res, { once: true });
    })
  );
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  return Promise.race([
    Promise.all([...loads, fonts]),
    new Promise((res) => setTimeout(res, cap)),
  ]);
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
    setTimeout(() => {
      window.scrollTo(0, 0);
      router.push(path, { scroll: false });
    }, COVER_MS);
    clearTimeout(safety.current);
    safety.current = setTimeout(reveal, SAFETY_MS);
  }, [pathname, router, reveal]);

  // The new route has rendered: wait for its first screen, then page-in.
  useEffect(() => {
    if (!pending.current) return;
    let cancelled = false;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      firstScreenReady(READY_CAP_MS).then(() => { if (!cancelled) reveal(); });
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
