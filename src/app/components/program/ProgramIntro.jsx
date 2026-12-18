// The program's existing introduction paragraph(s), kept word for word, on the page colour.

export default function ProgramIntro({ program }) {
  const light = program.theme === 'light';
  return (
    <section
      aria-label={`About ${program.name}`}
      className={`snap-start w-full min-h-[100svh] flex items-center justify-center px-6 sm:px-10 py-24 md:py-28 ${
        light ? 'text-[#1e1e1e]' : 'text-white/85'
      }`}
      style={{ backgroundColor: program.color }}
    >
      <div className="w-full max-w-3xl">
        <p
          className={`mb-8 text-[11px] sm:text-xs uppercase tracking-[0.35em] ${light ? 'text-[#2B3730]/60' : 'text-white/55'}`}
          style={{ fontFamily: 'Optima' }}
        >
          About {program.name}
        </p>
        <div className="space-y-6 text-base md:text-lg lg:text-xl leading-relaxed md:text-justify" style={{ fontFamily: 'Optima' }}>
          {program.intro.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
