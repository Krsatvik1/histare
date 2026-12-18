// CSS-only velvet surface in a program's colour (revision point 8: concept note on velvet).
// Layers, bottom to top: base colour -> soft raised "pile" highlights (radial gradients, lighter
// tints of the base) -> deep folds and a vignette (darker shades) -> a diagonal sheen -> fine
// fibre noise (SVG feTurbulence data URI at low opacity, blended over the colour).
// No image files and no JS: it is the same on every page and costs nothing to load.

function clamp(n) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

// amount > 0 mixes towards white, < 0 towards black.
export function shade(hex, amount) {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const t = amount > 0 ? 255 : 0;
  const p = Math.abs(amount);
  const mix = (c) => clamp(c + (t - c) * p);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

function alpha(rgb, a) {
  return rgb.replace('rgb(', 'rgba(').replace(')', `, ${a})`);
}

const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";


export function velvetStyle(base) {
  const light = shade(base, 0.22);
  const lighter = shade(base, 0.38);
  const dark = shade(base, -0.45);
  const darker = shade(base, -0.7);
  return {
    backgroundColor: base,
    backgroundImage: [
      // sheen across the pile
      `linear-gradient(115deg, transparent 0%, transparent 38%, ${alpha(lighter, 0.16)} 50%, transparent 62%, transparent 100%)`,
      // raised pile catching the light
      `radial-gradient(ellipse 60% 45% at 28% 30%, ${alpha(light, 0.55)} 0%, transparent 70%)`,
      `radial-gradient(ellipse 45% 35% at 78% 68%, ${alpha(light, 0.4)} 0%, transparent 70%)`,
      `radial-gradient(ellipse 30% 25% at 62% 22%, ${alpha(lighter, 0.22)} 0%, transparent 70%)`,
      // folds in shadow
      `radial-gradient(ellipse 50% 40% at 85% 15%, ${alpha(dark, 0.6)} 0%, transparent 70%)`,
      `radial-gradient(ellipse 55% 40% at 12% 85%, ${alpha(dark, 0.7)} 0%, transparent 70%)`,
      // vignette
      `radial-gradient(ellipse 120% 90% at 50% 50%, transparent 45%, ${alpha(darker, 0.75)} 100%)`,
    ].join(', '),
  };
}

export default function Velvet({ color, className = '', children, as: Tag = 'section', ...rest }) {
  const uid = color.replace('#', '');
  return (
    <Tag className={`relative isolate overflow-hidden ${className}`} style={velvetStyle(color)} {...rest}>
      {/* crushed folds */}
      {/* Inline SVG sized to the section: no tiling seams and no stretching. */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        style={{ opacity: 0.4, mixBlendMode: 'soft-light' }}
      >
        <filter id={`velvet-folds-${uid}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="3" seed="7" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#velvet-folds-${uid})`} />
      </svg>
      {/* fibre grain */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ backgroundImage: NOISE, backgroundSize: '220px 220px', opacity: 0.26, mixBlendMode: 'overlay' }}
      />
      {children}
    </Tag>
  );
}
