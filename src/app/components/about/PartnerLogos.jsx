import Image from 'next/image';
import { headlinePartners, otherPartners } from './partners';

// Open, borderless logo wall: five headline partners large, the rest smaller.
// Logos sit on the site's cream, so no cards or frames are needed.
export default function PartnerLogos({ showOthers = true }) {
  return (
    <div className="w-full">
      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-4 items-center" aria-label="Headline partners">
        {headlinePartners.map((p, i) => (
          <li key={p.file} className={i === 4 ? 'col-span-2 sm:col-span-1 flex justify-center' : 'flex justify-center'}>
            <Image
              src={`/images/partnership/${p.file}`}
              alt={p.name}
              width={400}
              height={300}
              loading="lazy"
              sizes="(min-width: 1024px) 200px, (min-width: 640px) 30vw, 45vw"
              className="w-full max-w-[200px] h-auto"
            />
          </li>
        ))}
      </ul>

      {showOthers && (
        <>
          <div className="flex items-center gap-4 my-8 md:my-10" aria-hidden="true">
            <span className="h-px flex-1 bg-[#3c597B]/25" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#3c597B]/70" style={{ fontFamily: 'Optima' }}>
              and
            </span>
            <span className="h-px flex-1 bg-[#3c597B]/25" />
          </div>
          <ul className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-x-4 gap-y-2 items-center" aria-label="Other partners">
            {otherPartners.map((p) => (
              <li key={p.file} className="flex justify-center">
                <Image
                  src={`/images/partnership/${p.file}`}
                  alt={p.name}
                  width={p.wide ? 740 : 400}
                  height={300}
                  loading="lazy"
                  sizes="(min-width: 1024px) 120px, (min-width: 640px) 18vw, 30vw"
                  className={`w-full h-auto ${p.wide ? 'max-w-[130px] px-1' : 'max-w-[120px]'} opacity-90`}
                />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
