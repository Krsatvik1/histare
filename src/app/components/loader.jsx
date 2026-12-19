'use client';

import { useEffect } from 'react';
import { allImagesReady } from '../lib/pageReady';

// First visit: the logo loader (#global-loader, rendered in layout.js so it shows before
// any JavaScript) stays up until the page, its fonts and every image on it have loaded.
export default function Loader() {
  useEffect(() => {
    const loader = document.getElementById('global-loader');
    if (!loader) return;
    let done = false;
    const hide = () => {
      if (done) return;
      done = true;
      loader.classList.add('loader-hidden');
      const root = document.getElementById('page-root');
      if (root) {
        root.classList.add('page-enter');
        root.addEventListener('animationend', () => root.classList.remove('page-enter'), { once: true });
      }
    };
    const onLoad = () => allImagesReady().then(hide);
    if (document.readyState === 'complete') onLoad();
    else window.addEventListener('load', onLoad, { once: true });
    const fallback = setTimeout(hide, 20000);
    return () => {
      window.removeEventListener('load', onLoad);
      clearTimeout(fallback);
    };
  }, []);

  return null;
}
