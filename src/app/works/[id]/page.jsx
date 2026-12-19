// Work pages are built ahead of time (static), so they open instantly instead of waiting
// on a server function. Each catalogue work is reachable by slug and by id
// (/works/18_silent-network and /works/18); commissions and homepage-only works by key.
import artworks from '../data/artworks';
import { ARTHAKYA_WORKS, NAVANKALPA_WORKS } from '../data/collections';
import WorkDetailView from './WorkDetailView';

export function generateStaticParams() {
  const ids = new Set();
  artworks.forEach((w) => {
    if (w.slug) ids.add(w.slug);
    ids.add(String(w.id));
  });
  [...ARTHAKYA_WORKS, ...NAVANKALPA_WORKS].forEach((w) => {
    if (!w.id && w.key) ids.add(w.key);
  });
  return [...ids].map((id) => ({ id }));
}

export default function WorkPage() {
  return <WorkDetailView />;
}
