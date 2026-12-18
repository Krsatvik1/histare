import Image from 'next/image';
import Footer from '../components/footerblank';
import JournalLink from './JournalLink';
import { getAllPosts } from './posts';

export const metadata = {
  title: 'Journal | Histare',
  description: 'Notes, stories and launches from Histare: art, craft and the people who keep India’s creative traditions alive.',
};

export default function JournalIndex() {
  const posts = getAllPosts();

  return (
    <div className="overflow-x-hidden h-screen snap-y snap-proximity overflow-y-scroll bg-[#F3F0ED]">
      <section className="min-h-[70dvh] snap-start flex flex-col items-center justify-center px-6 md:px-20 pt-28 pb-12 text-center">
        <h1 className="text-5xl md:text-8xl text-[#3c597B]" style={{ fontFamily: 'Rofane' }}>
          Journal
        </h1>
        <p
          className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-[#1e1e1e]"
          style={{ fontFamily: 'Optima' }}
        >
          Notes, stories and launches from Histare.
        </p>
      </section>

      <section className="snap-start px-6 md:px-20 pb-24" aria-label="Journal posts">
        <ul className="max-w-5xl mx-auto divide-y divide-[#3c597B]/20 border-t border-b border-[#3c597B]/20">
          {posts.map((post, i) => (
            <li key={post.slug}>
              <JournalLink
                href={`/journal/${post.slug}`}
                label={post.title}
                className="group grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-6 md:gap-12 py-10 md:py-14 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3c597B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F3F0ED]"
              >
                <div className="relative w-full aspect-[3/2] overflow-hidden bg-[#e9e4df]">
                  <Image
                    src={post.cover.src}
                    alt={post.cover.alt}
                    fill
                    quality={75}
                    sizes="(max-width: 768px) 90vw, 40vw"
                    priority={i === 0}
                    className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
                  />
                </div>
                <div style={{ fontFamily: 'Optima' }}>
                  <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                    <time dateTime={post.date}>{post.dateLabel}</time>
                  </p>
                  <h2
                    className="mt-3 text-2xl md:text-4xl leading-snug text-[#3c597B] group-hover:underline underline-offset-4 decoration-1"
                    style={{ fontFamily: 'Rofane' }}
                  >
                    {post.title}
                  </h2>
                  <p className="mt-4 text-base md:text-lg leading-relaxed text-[#1e1e1e]">{post.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[12px] md:text-[13px] uppercase tracking-widest text-[#3c597B]">
                    Read <span aria-hidden="true" className="motion-safe:transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </JournalLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="snap-start">
        <Footer
          prevPage={{ label: 'Navankalpa', href: '/navankalpa' }}
          nextPage={{ label: 'Insights', href: '/insights' }}
        />
      </section>
    </div>
  );
}
