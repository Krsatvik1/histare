import Image from 'next/image';
import { notFound } from 'next/navigation';
import { nextAfter } from '../../lib/siteNav';
import Footer from '../../components/footerblank';
import JournalLink from '../JournalLink';
import { getAllPosts, getPost } from '../posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: 'Journal | Histare' };
  return {
    title: `${post.title} | Journal | Histare`,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: 'article',
      publishedTime: post.date,
      images: [{ url: encodeURI(post.cover.src), alt: post.cover.alt }],
    },
  };
}

function Block({ block }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 className="pt-6 text-2xl md:text-3xl leading-snug text-[#3c597B]" style={{ fontFamily: 'Rofane' }}>
          {block.text}
        </h2>
      );
    case 'quote':
      return (
        <figure className="my-4 border-l-2 border-[#3c597B] pl-6 md:pl-8">
          <blockquote
            className="text-xl md:text-2xl leading-relaxed text-[#3c597B]"
            style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}
          >
            <p>“{block.text}”</p>
          </blockquote>
          {block.cite && (
            <figcaption className="mt-3 text-xs uppercase tracking-[0.2em] text-gray-500">{block.cite}</figcaption>
          )}
        </figure>
      );
    case 'image':
      return (
        <figure className="my-6 md:-mx-12">
          <Image
            src={block.src}
            alt={block.alt}
            width={block.width}
            height={block.height}
            quality={75}
            sizes="(max-width: 768px) 92vw, 780px"
            className="w-full h-auto max-h-[85vh] object-contain"
          />
          {block.caption && (
            <figcaption className="mt-3 text-sm text-gray-500 text-center">{block.caption}</figcaption>
          )}
        </figure>
      );
    case 'p':
    default:
      return <p>{block.text}</p>;
  }
}

export default async function JournalPost({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const posts = getAllPosts();
  const idx = posts.findIndex((p) => p.slug === post.slug);
  const newer = posts[idx - 1];
  const older = posts[idx + 1];

  return (
    <div className="overflow-x-clip bg-[#F3F0ED] min-h-screen">
      <article className="px-6 md:px-20 pt-28 md:pt-36 pb-20" style={{ fontFamily: 'Optima' }}>
        <header className="max-w-3xl mx-auto">
          <JournalLink
            href="/journal"
            label="Journal"
            className="inline-flex items-center gap-2 text-[12px] md:text-[13px] uppercase tracking-widest text-[#3c597B] hover:text-gray-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3c597B] rounded-sm"
          >
            <span aria-hidden="true">←</span> Journal
          </JournalLink>
          <p className="mt-10 text-xs uppercase tracking-[0.25em] text-gray-500">
            <time dateTime={post.date}>{post.dateLabel}</time>
            {post.author && <span> · {post.author}</span>}
          </p>
          <h1
            className="mt-4 text-4xl md:text-6xl leading-[1.1] text-[#3c597B]"
            style={{ fontFamily: 'Rofane' }}
          >
            {post.title}
          </h1>
          <p className="mt-6 text-lg md:text-xl leading-relaxed text-[#1e1e1e]">{post.summary}</p>
        </header>

        <figure className="max-w-5xl mx-auto mt-12 md:mt-16">
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            width={post.cover.width}
            height={post.cover.height}
            quality={75}
            priority
            sizes="(max-width: 768px) 92vw, 1024px"
            className="w-full h-auto"
          />
        </figure>

        <div className="max-w-2xl mx-auto mt-12 md:mt-16 space-y-6 text-base md:text-lg leading-[1.8] text-[#1e1e1e]">
          {post.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>

        {post.related && (
          <div className="max-w-2xl mx-auto mt-14">
            <JournalLink
              href={post.related.href}
              label={post.related.label}
              className="inline-flex border border-[#3c597B] text-[#3c597B] rounded-[25px] px-7 py-2.5 text-[12px] md:text-[13px] uppercase tracking-wide transition-colors hover:bg-[#3c597B] hover:text-[#F3F0ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3c597B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F0ED]"
            >
              {post.related.label}
            </JournalLink>
          </div>
        )}
      </article>

      <section className="">
        <Footer
          prevPage={
            newer
              ? { label: newer.title, href: `/journal/${newer.slug}` }
              : { label: 'Journal', href: '/journal' }
          }
          nextPage={older ? { label: older.title, href: `/journal/${older.slug}` } : nextAfter('/journal')}
        />
      </section>
    </div>
  );
}
