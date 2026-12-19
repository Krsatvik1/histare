// The one-line subtext under every page title (same style as Arthakya and Navankalpa).
export default function PageSubtitle({ children, className = '' }) {
  return (
    <p
      className={`mt-6 text-xs md:text-[15px] uppercase tracking-[0.25em] text-[#3c597B] text-center ${className}`}
      style={{ fontFamily: 'Optima' }}
    >
      {children}
    </p>
  );
}
