'use client';

// The one standard details block (point 28), used on /arthakya, /navankalpa and /works/[id].
// Order: Title (heading), Artist, Medium, Size, Year, Status, then the caption.
// Rows without a value are left out rather than filled with placeholders.

const statusClass = (status) => {
  switch (status) {
    case 'Sold':
      return 'bg-[#3c597B] text-[#F3F0ED] border border-[#3c597B]';
    case 'For Enquiry':
    case 'Commissioned':
      return 'border border-gray-400 text-gray-600';
    case 'For Sale':
    default:
      return 'border border-[#3c597B] text-[#3c597B]';
  }
};

export default function WorkDetails({
  work,
  align = 'left',
  as: Heading = 'h2',
  headingId,
  className = '',
}) {
  const centred = align === 'center';
  const rows = [
    ['Artist', work.artist],
    ['Medium', work.medium],
    ['Size', work.size],
    ['Year', work.year],
  ].filter(([, v]) => v);

  return (
    <div className={`${centred ? 'text-center mx-auto' : ''} ${className}`} style={{ fontFamily: 'Optima' }}>
      <Heading
        id={headingId}
        className="text-[26px] md:text-[34px] leading-tight text-[#3c597B]"
        style={{ fontFamily: 'Rofane' }}
      >
        {work.title || 'Untitled'}
      </Heading>

      <dl
        className={`mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[14px] md:text-[15px] ${
          centred ? 'max-w-md mx-auto text-left' : ''
        }`}
      >
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="uppercase tracking-[0.18em] text-[11px] md:text-[12px] text-gray-500 pt-[3px]">{label}</dt>
            <dd className="text-[#1e1e1e]">{value}</dd>
          </div>
        ))}
        {work.status && (
          <div className="contents">
            <dt className="uppercase tracking-[0.18em] text-[11px] md:text-[12px] text-gray-500 pt-[5px]">Status</dt>
            <dd>
              <span className={`inline-flex rounded-[25px] px-3 py-[2px] text-[11px] md:text-[12px] uppercase tracking-wide ${statusClass(work.status)}`}>
                {work.status}
              </span>
            </dd>
          </div>
        )}
      </dl>

      {work.caption && (
        <p
          className={`mt-6 text-[14px] md:text-[15px] leading-relaxed text-[#1e1e1e] max-w-prose ${
            centred ? 'mx-auto' : ''
          }`}
        >
          {work.caption}
        </p>
      )}
    </div>
  );
}
