import Link from 'next/link';
import Velvet from './Velvet';

// "Delve Deeper" (revision point 23): the same call to action, on the same velvet ground,
// on every program page. Destination and one-line lead-in come from programData.

export default function DelveDeeper({ program }) {
  const { href, blurb } = program.delve;
  return (
    <Velvet
      color={program.velvet}
      aria-label="Delve deeper"
      className="snap-start w-full px-6 sm:px-10 py-28 md:py-36 flex items-center justify-center text-white"
    >
      <div className="max-w-xl text-center">
        <p className="text-base md:text-lg leading-relaxed text-white/80" style={{ fontFamily: 'Optima' }}>
          {blurb}
        </p>
        <Link
          href={href}
          className="group mt-10 inline-flex items-center gap-3 rounded-full border border-white bg-white/10 px-10 py-4 text-sm md:text-base tracking-[0.12em] text-white transition-colors duration-300 hover:bg-white hover:text-[var(--velvet)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/80"
          style={{ fontFamily: 'Optima', '--velvet': program.velvet }}
        >
          Delve Deeper
          <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </Link>
      </div>
    </Velvet>
  );
}
