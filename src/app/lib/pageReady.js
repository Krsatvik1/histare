// The logo loader stays up until every image and video on the page has loaded, so nothing is still
// blank when the visitor scrolls. Lazy images (next/image defaults to loading="lazy") are
// switched to eager here so they start downloading behind the loader.
// `cap` stops a very slow connection from holding the page back forever.
export const ALL_IMAGES_CAP_MS = 15000;

export function pageMediaReady(cap = ALL_IMAGES_CAP_MS) {
  if (typeof document === 'undefined') return Promise.resolve();
  const root = document.getElementById('page-root') || document;
  const imgs = Array.from(root.querySelectorAll('img'));
  imgs.forEach((img) => {
    if (img.loading === 'lazy') img.loading = 'eager';
  });
  const pending = imgs
    .filter((img) => !img.complete)
    .map(
      (img) =>
        new Promise((res) => {
          img.addEventListener('load', res, { once: true });
          img.addEventListener('error', res, { once: true });
        })
    );
  // Videos that play on their own (the homepage hero film, the artwork loops): wait until
  // each can play. Videos marked preload="none" only load when scrolled to, so skip those.
  const videos = Array.from(root.querySelectorAll('video')).filter((v) => v.preload !== 'none');
  videos.forEach((v) => {
    if (v.readyState === 0 && v.networkState === 0) v.load();
  });
  const pendingVideos = videos
    .filter((v) => v.readyState < 3) // HAVE_FUTURE_DATA
    .map(
      (v) =>
        new Promise((res) => {
          v.addEventListener('canplay', res, { once: true });
          v.addEventListener('error', res, { once: true });
        })
    );
  pending.push(...pendingVideos);
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  return Promise.race([
    Promise.all([...pending, fonts]),
    new Promise((res) => setTimeout(res, cap)),
  ]);
}

// Kept for older imports.
export const allImagesReady = pageMediaReady;
