import Velvet from './Velvet';

// Concept note on a velvet ground (revision point 8): explains the program's logo and tagline.
// Velvet sections always carry light text (the Now and Beyond velvet is a deep indigo too).

export default function ConceptNote({ program }) {
  return (
    <Velvet
      color={program.velvet}
      id="concept-note"
      aria-labelledby="concept-note-title"
      className="snap-start w-full min-h-[100svh] flex items-center justify-center px-6 sm:px-10 py-28 text-white"
    >
      <div className="w-full max-w-2xl text-center">
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.35em] text-white/60" style={{ fontFamily: 'Optima' }}>
          Concept Note
        </p>
        <h2
          id="concept-note-title"
          className="mt-6 text-2xl sm:text-3xl md:text-4xl leading-tight text-white/95 italic"
          style={{ fontFamily: 'Playfair Display' }}
        >
          {program.tagline.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </h2>
        <span aria-hidden="true" className="mx-auto mt-8 mb-10 block h-px w-16 bg-white/35" />
        <div className="space-y-6 text-[15px] sm:text-base md:text-lg leading-relaxed text-white/85 text-left sm:text-center" style={{ fontFamily: 'Optima' }}>
          {program.conceptNote.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </Velvet>
  );
}
