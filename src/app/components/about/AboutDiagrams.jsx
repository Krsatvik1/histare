// Clean line diagrams for the About pages: navy hairlines on cream,
// Rofane / Optima labels. Each diagram has a wide SVG (tablet and up) and a
// stacked HTML version for phones, so text never shrinks below reading size.
// All labels are lifted from the page copy they illustrate.

const NAVY = '#3c597B';
const INK = '#1e1e1e';
const LINE = { stroke: NAVY, strokeWidth: 1, strokeOpacity: 0.45, fill: 'none' };
const rofane = (size, italic = false) => ({ fontFamily: 'Rofane', fontSize: size, fontStyle: italic ? 'italic' : 'normal' });
const optima = (size) => ({ fontFamily: 'Optima', fontSize: size });
const caps = (size) => ({ fontFamily: 'Optima', fontSize: size, letterSpacing: '0.22em', textTransform: 'uppercase' });

function Dot({ cx, cy, r = 5 }) {
  return <circle cx={cx} cy={cy} r={r} fill="#F3F0ED" stroke={NAVY} strokeWidth="1" />;
}

function VLine({ h = 'h-8' }) {
  return <span aria-hidden="true" className={`block w-px ${h} bg-[#3c597B]/45 mx-auto`} />;
}

function MobileNode({ children, sub }) {
  return (
    <div className="text-center">
      <p className="text-xl text-[#3c597B] leading-tight" style={{ fontFamily: 'Rofane' }}>{children}</p>
      {sub && <p className="mt-1 text-sm text-[#1e1e1e]/75" style={{ fontFamily: 'Optima' }}>{sub}</p>}
    </div>
  );
}

function MobileHub({ title, sub }) {
  return (
    <div className="mx-auto w-40 h-40 rounded-full border border-[#3c597B]/60 flex flex-col items-center justify-center text-center relative">
      <span aria-hidden="true" className="absolute inset-[6px] rounded-full border border-[#3c597B]/20" />
      <span className="text-3xl text-[#3c597B] leading-none" style={{ fontFamily: 'Rofane' }}>{title}</span>
      {sub && <span className="mt-2 px-4 text-sm italic text-[#3c597B] leading-tight" style={{ fontFamily: 'Rofane' }}>{sub}</span>}
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Our Vision in Action (point 34)                                           */
/* ------------------------------------------------------------------------ */
// DRAFT copy — Histare to confirm (diagram labels, condensed from the page copy)
const vision = {
  inputs: ['Diverse artistic viewpoints', "Our patrons' tastes"],
  hubSub: 'tradition & innovation',
  outputs: ['Immersive displays', 'Design innovation', 'Art collections'],
  ground: ['Sustainable practices', 'Strategic partnerships'],
  result: 'Enduring, progressive cultural narratives',
};

export function VisionDiagram() {
  return (
    <figure className="w-full" aria-label="How Histare's vision works in action">
      <svg viewBox="0 0 1000 600" className="hidden md:block w-full h-auto" role="img"
        aria-label={`${vision.inputs.join(' and ')} meet at Histare, a blend of ${vision.hubSub}, which shapes ${vision.outputs.join(', ')}, grounded in ${vision.ground.join(' and ')}, creating ${vision.result.toLowerCase()}.`}>
        {/* inputs */}
        <text x="290" y="40" textAnchor="middle" fill={INK} style={optima(22)}>{vision.inputs[0]}</text>
        <text x="710" y="40" textAnchor="middle" fill={INK} style={optima(22)}>{vision.inputs[1]}</text>
        <Dot cx={290} cy={64} />
        <Dot cx={710} cy={64} />
        <path d="M290 69 C290 120 500 100 500 150" {...LINE} />
        <path d="M710 69 C710 120 500 100 500 150" {...LINE} />

        {/* hub */}
        <circle cx="500" cy="250" r="100" {...LINE} strokeOpacity="0.65" />
        <circle cx="500" cy="250" r="92" {...LINE} strokeOpacity="0.2" />
        <text x="500" y="254" textAnchor="middle" fill={NAVY} style={rofane(40)}>Histare</text>
        <text x="500" y="284" textAnchor="middle" fill={NAVY} style={rofane(16, true)}>{vision.hubSub}</text>

        {/* outputs */}
        <path d="M500 350 C500 385 200 375 200 410" {...LINE} />
        <path d="M500 350 L500 410" {...LINE} />
        <path d="M500 350 C500 385 800 375 800 410" {...LINE} />
        {[200, 500, 800].map((x, i) => (
          <g key={x}>
            <Dot cx={x} cy={415} />
            <text x={x} y="452" textAnchor="middle" fill={NAVY} style={rofane(28)}>{vision.outputs[i]}</text>
          </g>
        ))}

        {/* ground */}
        <line x1="90" y1="500" x2="910" y2="500" {...LINE} />
        <text x="500" y="532" textAnchor="middle" fill={NAVY} style={caps(15)}>
          {vision.ground[0]}  ·  {vision.ground[1]}
        </text>
        <text x="500" y="580" textAnchor="middle" fill={INK} style={rofane(24, true)}>{vision.result}</text>
      </svg>

      {/* phones */}
      <div className="md:hidden">
        <div className="grid grid-cols-2 gap-4 text-center">
          {vision.inputs.map((t) => (
            <p key={t} className="text-base text-[#1e1e1e]" style={{ fontFamily: 'Optima' }}>{t}</p>
          ))}
        </div>
        <VLine h="h-10" />
        <MobileHub title="Histare" sub={vision.hubSub} />
        <VLine h="h-10" />
        <div className="space-y-5">
          {vision.outputs.map((t) => <MobileNode key={t}>{t}</MobileNode>)}
        </div>
        <span aria-hidden="true" className="block h-px w-full bg-[#3c597B]/45 mt-8" />
        <p className="mt-3 text-center text-xs uppercase tracking-[0.22em] text-[#3c597B]" style={{ fontFamily: 'Optima' }}>
          {vision.ground.join(' · ')}
        </p>
        <p className="mt-5 text-center text-lg italic text-[#1e1e1e]" style={{ fontFamily: 'Rofane' }}>{vision.result}</p>
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------------ */
/* The Value of Partnerships (point 35)                                      */
/* ------------------------------------------------------------------------ */
// DRAFT copy — Histare to confirm (diagram labels, condensed from the page copy)
const partnership = {
  top: { title: 'Partners', sub: 'brands · institutions · media' },
  left: { title: 'Creators', sub: 'artisans · designers · visionaries' },
  right: { title: 'Patrons', sub: 'collectors · audiences' },
  linkLeft: 'the old with the new',
  linkRight: 'the local with the global',
  result: 'Tradition evolves, contemporary creativity flourishes',
};

export function PartnershipDiagram() {
  return (
    <figure className="w-full" aria-label="How partnerships work at Histare">
      <svg viewBox="0 0 1000 470" className="hidden md:block w-full h-auto" role="img"
        aria-label={`Partners support Histare, which links creators with patrons: ${partnership.linkLeft}, ${partnership.linkRight}. ${partnership.result}.`}>
        {/* partners feed in from above */}
        <text x="500" y="34" textAnchor="middle" fill={NAVY} style={rofane(30)}>{partnership.top.title}</text>
        <text x="500" y="62" textAnchor="middle" fill={INK} style={optima(17)}>{partnership.top.sub}</text>
        <Dot cx={500} cy={86} />
        <line x1="500" y1="91" x2="500" y2="134" {...LINE} />

        {/* hub */}
        <circle cx="500" cy="230" r="96" {...LINE} strokeOpacity="0.65" />
        <circle cx="500" cy="230" r="88" {...LINE} strokeOpacity="0.2" />
        <text x="500" y="242" textAnchor="middle" fill={NAVY} style={rofane(42)}>Histare</text>

        {/* left and right */}
        {[{ x: 150, n: partnership.left }, { x: 850, n: partnership.right }].map(({ x, n }) => (
          <g key={x}>
            <circle cx={x} cy="230" r="68" {...LINE} strokeOpacity="0.55" />
            <text x={x} y="240" textAnchor="middle" fill={NAVY} style={rofane(28)}>{n.title}</text>
            <text x={x} y="330" textAnchor="middle" fill={INK} style={optima(16)}>{n.sub}</text>
          </g>
        ))}
        <line x1="218" y1="230" x2="404" y2="230" {...LINE} />
        <line x1="596" y1="230" x2="782" y2="230" {...LINE} />
        <text x="311" y="216" textAnchor="middle" fill={NAVY} style={rofane(16, true)}>{partnership.linkLeft}</text>
        <text x="689" y="216" textAnchor="middle" fill={NAVY} style={rofane(16, true)}>{partnership.linkRight}</text>

        {/* outcome */}
        <line x1="500" y1="326" x2="500" y2="390" {...LINE} />
        <Dot cx={500} cy={395} />
        <text x="500" y="445" textAnchor="middle" fill={INK} style={rofane(26, true)}>{partnership.result}</text>
      </svg>

      {/* phones */}
      <div className="md:hidden">
        <MobileNode sub={partnership.top.sub}>{partnership.top.title}</MobileNode>
        <VLine h="h-8" />
        <MobileHub title="Histare" />
        <div className="mt-8 grid grid-cols-2 gap-6">
          <div>
            <MobileNode sub={partnership.left.sub}>{partnership.left.title}</MobileNode>
            <p className="mt-3 text-center text-sm italic text-[#3c597B]" style={{ fontFamily: 'Rofane' }}>{partnership.linkLeft}</p>
          </div>
          <div>
            <MobileNode sub={partnership.right.sub}>{partnership.right.title}</MobileNode>
            <p className="mt-3 text-center text-sm italic text-[#3c597B]" style={{ fontFamily: 'Rofane' }}>{partnership.linkRight}</p>
          </div>
        </div>
        <VLine h="h-8" />
        <p className="mt-2 text-center text-lg italic text-[#1e1e1e]" style={{ fontFamily: 'Rofane' }}>{partnership.result}</p>
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------------ */
/* Unveiling Histare (point 19)                                              */
/* ------------------------------------------------------------------------ */
// DRAFT copy — Histare to confirm (diagram labels, condensed from the page copy)
const unveiling = {
  hubSub: 'a bridge between the past and the future',
  links: [
    ['Between', 'cultures'],
    ['Between creators', 'and admirers'],
    ['Between what has been', 'and what is yet to come'],
  ],
  ends: ['The past', 'The future'],
  values: ['To inspire', 'To heal', 'To connect'],
};

export function UnveilingDiagram() {
  return (
    <figure className="w-full" aria-label="Histare as a bridge between the past and the future">
      <svg viewBox="-110 0 1220 560" className="hidden md:block w-full h-auto" role="img"
        aria-label={`Histare is ${unveiling.hubSub}, cultivating connections: ${unveiling.links.map((l) => l.join(' ')).join('; ')}. ${unveiling.values.join(', ')}.`}>
        {/* the bridge */}
        <path d="M140 440 A360 360 0 0 1 860 440" {...LINE} strokeOpacity="0.6" />
        <path d="M180 440 A320 320 0 0 1 820 440" {...LINE} strokeOpacity="0.2" />
        <line x1="40" y1="440" x2="960" y2="440" {...LINE} />

        {/* three connections on the arch */}
        <Dot cx={188} cy={260} r={6} />
        <text x="164" y="238" textAnchor="end" fill={NAVY} style={rofane(24)}>{unveiling.links[0][0]}</text>
        <text x="164" y="266" textAnchor="end" fill={NAVY} style={rofane(24)}>{unveiling.links[0][1]}</text>

        <Dot cx={500} cy={80} r={6} />
        <text x="500" y="56" textAnchor="middle" fill={NAVY} style={rofane(24)}>
          {unveiling.links[1][0]} {unveiling.links[1][1]}
        </text>

        <Dot cx={812} cy={260} r={6} />
        <text x="836" y="238" textAnchor="start" fill={NAVY} style={rofane(24)}>{unveiling.links[2][0]}</text>
        <text x="836" y="266" textAnchor="start" fill={NAVY} style={rofane(24)}>{unveiling.links[2][1]}</text>

        {/* hub under the arch */}
        <text x="500" y="330" textAnchor="middle" fill={NAVY} style={rofane(56)}>Histare</text>
        <text x="500" y="370" textAnchor="middle" fill={INK} style={rofane(21, true)}>{unveiling.hubSub}</text>

        {/* ends */}
        <text x="140" y="480" textAnchor="middle" fill={NAVY} style={rofane(22, true)}>{unveiling.ends[0]}</text>
        <text x="860" y="480" textAnchor="middle" fill={NAVY} style={rofane(22, true)}>{unveiling.ends[1]}</text>

        <text x="500" y="535" textAnchor="middle" fill={NAVY} style={caps(16)}>
          {unveiling.values.join('  ·  ')}
        </text>
      </svg>

      {/* phones */}
      <div className="md:hidden">
        <p className="text-center text-lg italic text-[#3c597B]" style={{ fontFamily: 'Rofane' }}>{unveiling.ends[0]}</p>
        <VLine h="h-8" />
        <MobileHub title="Histare" sub={unveiling.hubSub} />
        <VLine h="h-8" />
        <ul className="space-y-6">
          {unveiling.links.map((l) => (
            <li key={l[0]} className="text-center">
              <span aria-hidden="true" className="block mx-auto mb-2 w-[11px] h-[11px] rounded-full border border-[#3c597B]" />
              <span className="text-lg text-[#3c597B] leading-snug" style={{ fontFamily: 'Rofane' }}>{l.join(' ')}</span>
            </li>
          ))}
        </ul>
        <VLine h="h-8" />
        <p className="text-center text-lg italic text-[#3c597B]" style={{ fontFamily: 'Rofane' }}>{unveiling.ends[1]}</p>
        <span aria-hidden="true" className="block h-px w-full bg-[#3c597B]/45 mt-8" />
        <p className="mt-3 text-center text-xs uppercase tracking-[0.22em] text-[#3c597B]" style={{ fontFamily: 'Optima' }}>
          {unveiling.values.join(' · ')}
        </p>
      </div>
    </figure>
  );
}
