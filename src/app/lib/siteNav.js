// The one ordered list of pages in the menu. The menu, the footer links and every
// page's back/next links are all built from it, so the order is the same everywhere.
// Plain module (no 'use client') so server and client components can both import it.
export const MENU = [
  { href: '/unveiling', label: 'Unveiling Histare' },
  { href: '/framework', label: 'Our Framework' },
  { href: '/history', label: 'Our History' },
  { href: '/partnerships', label: 'The Value of Partnerships' },
  { href: '/vision', label: 'Our Vision in Action' },
  { href: '/essence', label: 'Our Essence' },
  { href: '/arthakya', label: 'Arthakya' },
  { href: '/navankalpa', label: 'Navankalpa' },
  { href: '/insights', label: 'Insights' },
  { href: '/journal', label: 'Journal' },
  { href: '/media', label: 'In the Spotlight' },
  { href: '/goi', label: 'G.O.I. Recognition' },
];

/** Back/next for a menu page, in menu order. Returns {} for pages not in the menu. */
export function pagerFor(pathname) {
  const i = MENU.findIndex((m) => m.href === pathname);
  if (i === -1) return {};
  return { prevPage: MENU[i - 1], nextPage: MENU[i + 1] };
}

/** The menu entry that follows a given menu page (used by sub-pages like journal posts). */
export function nextAfter(href) {
  const i = MENU.findIndex((m) => m.href === href);
  return i === -1 ? undefined : MENU[i + 1];
}

export const HOME_LABEL =
  "Envisioning Artistic Mastery Histare nurtures India's primitive and prospective expressions through cultural evolution.";
