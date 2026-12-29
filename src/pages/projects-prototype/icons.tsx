// PROTOTYPE: fine-line etchings, one per project id. Thin contours, tone built from hatching and stipple, realistic subjects.
import { ReactNode } from 'react';

const INK = '#111';
const PAPER = '#fff';
const T = 1.3; // contour weight
let uid = 0;

// Parallel hatching clipped to a shape; vary gap and angle for tone.
const Hatch = ({ d, gap = 3, angle = 45, w = 0.9 }: { d: string; gap?: number; angle?: number; w?: number }) => {
  const id = `hc-${uid++}`;
  const ys = Array.from({ length: Math.ceil(420 / gap) }, (_, i) => -110 + i * gap);
  return (
    <>
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`rotate(${angle} 106 100)`} stroke={INK} strokeWidth={w}>
          {ys.map((y) => <path key={y} d={`M-120 ${y} H340`} />)}
        </g>
      </g>
    </>
  );
};

// Stipple: dots denser toward the centre of an ellipse, deterministic.
const Stipple = ({ cx, cy, rx, ry, n = 260, seed = 1 }: { cx: number; cy: number; rx: number; ry: number; n?: number; seed?: number }) => {
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const dots: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd());
    if (rnd() < r * r) continue;
    dots.push(<circle key={i} cx={cx + Math.cos(a) * r * rx} cy={cy + Math.sin(a) * r * ry} r={0.55 + (1 - r) * 0.7} fill={INK} />);
  }
  return <>{dots}</>;
};

const Ground = ({ y, x1 = 6, x2 = 206 }: { y: number; x1?: number; x2?: number }) => (
  <g stroke={INK} strokeWidth="0.9">
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${x1 + i * 6} ${y + i * 2.4} H${x2 - i * 6}`} />)}
  </g>
);

// A sphere: outline, cast-shadow hatch on one side.
const Sphere = ({ x, y, r }: { x: number; y: number; r: number }) => {
  const shade = `M${x + r * 0.2} ${y - r} A${r} ${r} 0 0 1 ${x + r * 0.2} ${y + r} A${r * 0.75} ${r} 0 0 0 ${x + r * 0.2} ${y - r} Z`;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={PAPER} stroke={INK} strokeWidth="1.1" />
      <Hatch d={shade} gap={1.8} angle={50} w={0.8} />
    </g>
  );
};

const ICONS: Record<string, ReactNode> = {
  // 1930s saloon car in profile.
  'car-identification-app': (
    <>
      <ellipse cx="108" cy="176" rx="92" ry="5" fill="none" />
      <Hatch d="M22 172 Q106 182 196 172 Q106 190 22 172 Z" gap={2} angle={0} />
      {/* body */}
      <path d="M32 142 L30 110 Q31 100 42 96 L58 62 Q62 56 70 56 L108 56 Q116 56 120 62 L130 94 L174 100 Q186 102 190 114 L192 142 Z" fill={PAPER} stroke={INK} strokeWidth={T} />
      <Hatch d="M32 142 L30 118 H192 L192 142 Z" gap={2.2} angle={0} />
      <Hatch d="M130 94 L174 100 Q186 102 190 114 L190 120 H130 Z" gap={3} angle={0} w={0.7} />
      {/* windows */}
      <path d="M62 66 H82 V92 H50 Z" fill={PAPER} stroke={INK} strokeWidth={T} /><Hatch d="M62 66 H82 V92 H50 Z" gap={3.4} angle={55} w={0.6} />
      <path d="M88 66 H108 L118 92 H88 Z" fill={PAPER} stroke={INK} strokeWidth={T} /><Hatch d="M88 66 H108 L118 92 H88 Z" gap={3.4} angle={55} w={0.6} />
      {/* door seams, handles, hood louvres */}
      <path d="M85 66 V132 M122 94 V132 M60 94 H126" stroke={INK} strokeWidth="0.9" fill="none" />
      <path d="M92 104 h8 M70 104 h8" stroke={INK} strokeWidth="1.6" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${138 + i * 7} 106 V116`} stroke={INK} strokeWidth="0.9" />)}
      <path d="M130 94 L172 100" stroke={INK} strokeWidth="1.8" />
      {/* lamp, grille, bumper, running board */}
      <circle cx="182" cy="106" r="8" fill={PAPER} stroke={INK} strokeWidth={T} /><circle cx="182" cy="106" r="4.5" fill="none" stroke={INK} strokeWidth="0.9" /><Hatch d="M174 98 a8 8 0 1 0 16 0 Z" gap={1.6} angle={30} w={0.6} />
      <path d="M192 118 H196 Q200 118 200 124 V138 Q200 142 196 142 H192" fill="none" stroke={INK} strokeWidth={T} />
      <path d="M184 140 H204 M184 146 H204" stroke={INK} strokeWidth="1.8" />
      <path d="M92 142 H122 V147 H92 Z" fill={PAPER} stroke={INK} strokeWidth="1" />
      {/* fenders and wheels */}
      {[64, 156].map((x) => (
        <g key={x}>
          <path d={`M${x - 36} 148 Q${x - 36} 112 ${x} 112 Q${x + 36} 112 ${x + 36} 148`} fill={PAPER} stroke={INK} strokeWidth={T} />
          <circle cx={x} cy="150" r="25" fill={INK} /><circle cx={x} cy="150" r="19" fill={PAPER} stroke={INK} strokeWidth="1" />
          <circle cx={x} cy="150" r="12" fill="none" stroke={INK} strokeWidth="1" />
          {Array.from({ length: 14 }, (_, i) => { const a = (i * Math.PI * 2) / 14; return <path key={i} d={`M${x + Math.cos(a) * 4} ${150 + Math.sin(a) * 4} L${x + Math.cos(a) * 12} ${150 + Math.sin(a) * 12}`} stroke={INK} strokeWidth="0.7" />; })}
          <circle cx={x} cy="150" r="3.6" fill={INK} />
          <path d={`M${x - 36} 148 H${x + 36}`} stroke={PAPER} strokeWidth="0" />
        </g>
      ))}
    </>
  ),
  // Conifer hillside with a burning front and smoke.
  'california-wildfire-detection': (
    <>
      <Stipple cx={112} cy={74} rx={86} ry={36} n={560} seed={3} />
      <Stipple cx={70} cy={52} rx={40} ry={18} n={160} seed={5} />
      {/* hill */}
      <path d="M0 170 Q50 128 106 138 Q160 146 212 124 V200 H0 Z" fill={PAPER} stroke={INK} strokeWidth={T} />
      <Hatch d="M0 170 Q50 128 106 138 Q160 146 212 124 V200 H0 Z" gap={2.6} angle={20} w={0.8} />
      {/* flames along the ridge */}
      {[[92, 138, 34], [112, 140, 46], [132, 142, 30], [74, 138, 24], [150, 142, 22]].map(([x, y, h], i) => (
        <g key={i}>
          <path d={`M${x - 11} ${y} C${x - 14} ${y - h * 0.5} ${x - 2} ${y - h * 0.6} ${x - 2} ${y - h * 0.95} C${x + 2} ${y - h * 0.65} ${x + 14} ${y - h * 0.5} ${x + 11} ${y} Z`} fill={PAPER} stroke={INK} strokeWidth={T} />
          <path d={`M${x} ${y} C${x - 5} ${y - h * 0.3} ${x} ${y - h * 0.4} ${x} ${y - h * 0.62} C${x + 4} ${y - h * 0.4} ${x + 6} ${y - h * 0.25} ${x} ${y}`} fill="none" stroke={INK} strokeWidth="0.9" />
          <Hatch d={`M${x - 11} ${y} C${x - 14} ${y - h * 0.5} ${x - 2} ${y - h * 0.6} ${x - 2} ${y - h * 0.95} C${x + 2} ${y - h * 0.65} ${x + 14} ${y - h * 0.5} ${x + 11} ${y} Z`} gap={2} angle={70} w={0.6} />
        </g>
      ))}
      {/* conifers: tiered, hatched on the shaded side */}
      {[[22, 176, 62], [46, 164, 50], [176, 150, 58], [198, 160, 46], [158, 160, 38], [68, 156, 34]].map(([x, y, h], i) => {
        const w = h * 0.34;
        const d = `M${x} ${y - h} L${x - w * 0.55} ${y - h * 0.62} H${x - w * 0.3} L${x - w * 0.8} ${y - h * 0.3} H${x - w * 0.45} L${x - w} ${y - 6} H${x + w} L${x + w * 0.45} ${y - h * 0.3} H${x + w * 0.8} L${x + w * 0.3} ${y - h * 0.62} H${x + w * 0.55} Z`;
        const shade = `M${x} ${y - h} L${x + w} ${y - 6} H${x} Z`;
        return (
          <g key={i}>
            <path d={d} fill={PAPER} stroke={INK} strokeWidth="1.2" /><Hatch d={shade} gap={1.8} angle={75} w={0.8} />
            <path d={`M${x} ${y - 6} V${y + 6}`} stroke={INK} strokeWidth="2" />
          </g>
        );
      })}
    </>
  ),
  // An engraved chart plate: fine grid, hatched confidence band, open data points.
  'least-squares-curve-fitting': (
    <>
      <rect x="24" y="14" width="176" height="160" fill="none" stroke={INK} strokeWidth={T} />
      <rect x="28" y="18" width="168" height="152" fill="none" stroke={INK} strokeWidth="0.6" />
      {[44, 70, 96, 122, 148].map((y) => <path key={y} d={`M28 ${y} H196`} stroke={INK} strokeWidth="0.4" strokeDasharray="1 3" />)}
      {[58, 90, 122, 154].map((x) => <path key={x} d={`M${x} 18 V170`} stroke={INK} strokeWidth="0.4" strokeDasharray="1 3" />)}
      <path d="M30 150 C70 144 92 90 128 76 C150 68 172 50 194 34 V58 C172 74 152 92 128 100 C92 112 72 166 30 168 Z" fill={PAPER} />
      <Hatch d="M30 150 C70 144 92 90 128 76 C150 68 172 50 194 34 V58 C172 74 152 92 128 100 C92 112 72 166 30 168 Z" gap={2.4} angle={62} w={0.7} />
      <path d="M30 159 C70 155 92 101 128 88 C150 80 172 62 194 46" fill="none" stroke={INK} strokeWidth="2" />
      {[[40, 142], [54, 160], [68, 148], [82, 122], [96, 108], [110, 104], [124, 84], [140, 88], [156, 66], [170, 62], [184, 46]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="3.2" fill={PAPER} stroke={INK} strokeWidth="1.1" /><circle cx={x} cy={y} r="0.9" fill={INK} />
        </g>
      ))}
      {[54, 90, 126, 162].map((x) => <path key={x} d={`M${x} 170 v5`} stroke={INK} strokeWidth="1" />)}
      {[46, 82, 118, 154].map((y) => <path key={y} d={`M24 ${y} h-5`} stroke={INK} strokeWidth="1" />)}
    </>
  ),
  // A market stall: striped awning, posts, crates of fruit, a barrel.
  'e-commerce-marketplace': (
    <>
      {/* awning: alternating hatched and plain panels with a scalloped valance */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x0 = 30 + i * 25, d = `M${x0 + 4} 36 H${x0 + 29 - 4} L${x0 + 29 + 1} 70 H${x0 - 2} Z`;
        return <g key={i}><path d={d} fill={PAPER} stroke={INK} strokeWidth="1.2" />{i % 2 === 0 && <Hatch d={d} gap={1.7} angle={90} w={0.9} />}</g>;
      })}
      <path d="M28 70 Q40 86 53 70 Q65 86 78 70 Q90 86 103 70 Q115 86 128 70 Q140 86 153 70 Q165 86 178 70" fill={PAPER} stroke={INK} strokeWidth="1.2" />
      <path d="M30 36 H176" stroke={INK} strokeWidth="2" />
      {/* posts and counter */}
      <path d="M36 74 V176 M44 74 V176 M170 74 V176 M178 74 V176" stroke={INK} strokeWidth="1.1" />
      <rect x="36" y="130" width="142" height="46" fill={PAPER} stroke={INK} strokeWidth={T} />
      <Hatch d="M36 130 H178 V176 H36 Z" gap={3} angle={0} w={0.8} />
      <path d="M36 130 H178" stroke={INK} strokeWidth="2.2" />
      {/* crates and fruit */}
      <rect x="50" y="108" width="60" height="22" fill={PAPER} stroke={INK} strokeWidth="1.2" /><path d="M50 114 H110 M50 120 H110" stroke={INK} strokeWidth="0.8" />
      {[[60, 100], [74, 100], [88, 100], [102, 100], [67, 90], [81, 90], [95, 90], [74, 80], [88, 80]].map(([x, y], i) => <Sphere key={i} x={x} y={y} r={7.2} />)}
      <rect x="122" y="104" width="44" height="26" fill={PAPER} stroke={INK} strokeWidth="1.2" /><path d="M122 112 H166 M122 120 H166" stroke={INK} strokeWidth="0.8" />
      {[[130, 98], [142, 98], [154, 98], [136, 88], [148, 88]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx="5.4" ry="7" fill={PAPER} stroke={INK} strokeWidth="1" /><Hatch d={`M${x} ${y - 7} A5.4 7 0 0 1 ${x} ${y + 7} Z`} gap={1.6} angle={20} w={0.6} /></g>)}
      <path d="M100 74 V86 M84 74 V84" stroke={INK} strokeWidth="0.8" />
      <rect x="86" y="84" width="14" height="10" fill={PAPER} stroke={INK} strokeWidth="0.9" />
      <Ground y={178} x1={14} x2={198} />
    </>
  ),
  // Nails on a wooden board with a stretched band around them: a physical convex hull.
  'convex-hull-visualizer': (
    <>
      <rect x="14" y="22" width="184" height="156" fill={PAPER} stroke={INK} strokeWidth={T} />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M14 ${32 + i * 9.2} Q${70 + (i % 3) * 10} ${30 + i * 9.2 + (i % 2 ? 2 : -2)} 120 ${32 + i * 9.2} T198 ${32 + i * 9.2}`} fill="none" stroke={INK} strokeWidth="0.45" />)}
      <ellipse cx="62" cy="86" rx="10" ry="4" fill="none" stroke={INK} strokeWidth="0.5" /><ellipse cx="62" cy="86" rx="5" ry="2" fill="none" stroke={INK} strokeWidth="0.5" />
      <ellipse cx="150" cy="140" rx="12" ry="5" fill="none" stroke={INK} strokeWidth="0.5" />
      {/* band */}
      <path d="M40 120 L64 50 L124 36 L176 74 L154 152 L84 164 Z" fill="none" stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
      <path d="M40 120 L64 50 L124 36 L176 74 L154 152 L84 164 Z" fill="none" stroke={PAPER} strokeWidth="1.4" strokeLinejoin="round" />
      {/* nails: shadow, shaft, head */}
      {[[40, 120], [64, 50], [124, 36], [176, 74], [154, 152], [84, 164], [92, 92], [118, 110], [104, 130], [136, 80], [76, 118]].map(([x, y], i) => {
        const big = i < 6;
        return (
          <g key={i}>
            <ellipse cx={x + 4} cy={y + 5} rx={big ? 6 : 4.6} ry={big ? 2.6 : 2} fill={INK} opacity="0.55" />
            <circle cx={x} cy={y} r={big ? 6.2 : 4.6} fill={PAPER} stroke={INK} strokeWidth="1.2" />
            <Hatch d={`M${x + 1} ${y - 6} A6.2 6.2 0 0 1 ${x + 1} ${y + 6} Z`} gap={1.4} angle={45} w={0.6} />
            <circle cx={x - 1.6} cy={y - 1.6} r="1.2" fill={PAPER} />
          </g>
        );
      })}
    </>
  ),
  // Almanac-style weather: radiant sun, cumulus shaded from below, fine rain.
  'weather-app': (
    <>
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i * Math.PI * 2) / 24, x = 70, y = 62, long = i % 2 === 0;
        const r1 = 30, r2 = long ? 58 : 44, wob = long ? 4 : 0;
        const mx = x + Math.cos(a) * ((r1 + r2) / 2) + Math.cos(a + Math.PI / 2) * wob, my = y + Math.sin(a) * ((r1 + r2) / 2) + Math.sin(a + Math.PI / 2) * wob;
        return <path key={i} d={`M${x + Math.cos(a) * r1} ${y + Math.sin(a) * r1} Q${mx} ${my} ${x + Math.cos(a) * r2} ${y + Math.sin(a) * r2}`} fill="none" stroke={INK} strokeWidth={long ? 1.3 : 0.9} />;
      })}
      <circle cx="70" cy="62" r="27" fill={PAPER} stroke={INK} strokeWidth={T} />
      <Hatch d="M70 35 A27 27 0 0 1 70 89 A18 27 0 0 0 70 35 Z" gap={1.8} angle={40} w={0.7} />
      <circle cx="70" cy="62" r="21" fill="none" stroke={INK} strokeWidth="0.5" />
      {/* cumulus */}
      {(() => {
        const d = 'M52 154 C28 154 26 128 46 124 C46 104 70 98 82 110 C88 90 118 88 126 106 C146 96 168 108 164 126 C186 126 190 154 166 154 Z';
        return (
          <>
            <path d={d} fill={PAPER} stroke={INK} strokeWidth={T} />
            <Hatch d="M30 140 H190 V154 H30 Z" gap={1.7} angle={0} w={0.8} />
            <Hatch d="M30 128 H190 V140 H30 Z" gap={3.6} angle={0} w={0.6} />
            <Hatch d="M126 106 C146 96 168 108 164 126 C150 120 138 112 126 106 Z" gap={2.2} angle={60} w={0.6} />
            <path d="M56 112 C64 106 74 108 80 114 M96 100 C106 96 116 100 120 108" fill="none" stroke={INK} strokeWidth="0.8" />
          </>
        );
      })()}
      {/* rain: tapered strokes */}
      {[[56, 164], [72, 160], [88, 166], [104, 160], [120, 166], [136, 160], [152, 166]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l-6 ${22 + (i % 3) * 5}`} stroke={INK} strokeWidth="0.9" />)}
      {[[64, 172], [96, 174], [128, 174]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l-5 14`} stroke={INK} strokeWidth="0.9" />)}
    </>
  ),
  // A torch throwing a fan of fine rays onto a padlock.
  'password-revealer': (
    <>
      {/* rays */}
      {Array.from({ length: 22 }, (_, i) => {
        const a = ((-18 + i * 3.4) * Math.PI) / 180, x0 = 98, y0 = 62;
        return <path key={i} d={`M${x0 + Math.cos(a + 0.5) * 8} ${y0 + Math.sin(a + 0.5) * 8} L${x0 + Math.cos(a + 0.5) * (96 + (i % 3) * 8)} ${y0 + Math.sin(a + 0.5) * (96 + (i % 3) * 8)}`} stroke={INK} strokeWidth={i % 4 === 0 ? 1 : 0.6} strokeDasharray={i % 2 ? '1 0' : '14 3'} />;
      })}
      {/* torch, drawn level then turned */}
      <g transform="rotate(30 60 56)">
        <path d="M16 46 H96 V70 H16 Z" fill={PAPER} stroke={INK} strokeWidth={T} />
        <Hatch d="M16 46 H96 V70 H16 Z" gap={1.8} angle={90} w={0.7} />
        <path d="M16 52 H96 M16 64 H96" stroke={PAPER} strokeWidth="1" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${28 + i * 5} 46 V70`} stroke={PAPER} strokeWidth="1.6" />)}
        <path d="M96 40 L126 32 V84 L96 76 Z" fill={PAPER} stroke={INK} strokeWidth={T} />
        <Hatch d="M96 40 L126 32 V84 L96 76 Z" gap={2.4} angle={90} w={0.6} />
        <ellipse cx="126" cy="58" rx="6" ry="26" fill={PAPER} stroke={INK} strokeWidth={T} /><ellipse cx="126" cy="58" rx="3" ry="15" fill="none" stroke={INK} strokeWidth="0.7" />
        <path d="M16 46 H8 Q4 58 8 70 H16" fill={PAPER} stroke={INK} strokeWidth={T} /><circle cx="52" cy="46" r="0" />
        <rect x="46" y="38" width="12" height="8" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.1" />
      </g>
      {/* padlock */}
      <path d="M138 132 V114 A18 18 0 0 1 174 114 V132" fill="none" stroke={INK} strokeWidth="6" /><path d="M138 132 V114 A18 18 0 0 1 174 114 V132" fill="none" stroke={PAPER} strokeWidth="2.6" />
      <rect x="126" y="130" width="60" height="46" rx="4" fill={PAPER} stroke={INK} strokeWidth={T} />
      <Hatch d="M126 130 H186 V176 H126 Z" gap={2} angle={90} w={0.7} />
      <rect x="132" y="136" width="48" height="34" rx="2" fill={PAPER} stroke={INK} strokeWidth="0.8" />
      <circle cx="156" cy="150" r="5" fill={INK} /><path d="M154 152 L152 164 H160 L158 152 Z" fill={INK} />
      <Stipple cx={150} cy={140} rx={20} ry={12} n={90} seed={2} />
    </>
  ),
};

export default function Icon({ id }: { id: string }) {
  uid = 0; // stable clip ids per render
  return (
    <svg className="pp-art" viewBox="0 0 212 200" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[id] ?? <circle cx="106" cy="100" r="50" fill="none" stroke={INK} />}
    </svg>
  );
}
