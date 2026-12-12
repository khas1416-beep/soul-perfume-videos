import React from "react";
import { INK } from "../almokalama/Toon";
import { FONT_AR } from "../fonts";

/* «الرخص» palette — sunny corniche: ocean blues, orange juice, sunset coral, deep navy night */
export const OCEAN = "#1594b8";
export const OCEAN2 = "#0e6f94";
export const AQUA = "#56d3e0";
export const SANDY = "#f7d98f";
export const ORANGE = "#ff8a1c";
export const ORANGE2 = "#ffb347";
export const SUNSET = "#ff5e62";
export const DEEP = "#0d1b3d";
export const DEEP2 = "#1b2f5e";
export const LEAF = "#3fae5a";
export const CREAM = "#fff6e3";
export const SEP = "#d9b48a";
export const SEP2 = "#8a6440";
export const GOLD = "#ffd23f";

export const Orange: React.FC<{ x: number; y: number; s?: number; r?: number; dull?: number }> = ({ x, y, s = 1, r = 0, dull = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle r={32} fill={dull ? "#c9a46b" : ORANGE} stroke={INK} strokeWidth={5} />
    <circle cx={-10} cy={-10} r={8} fill="#fff" opacity={0.45} />
    <path d="M0,-32 Q10,-46 24,-44 Q16,-32 0,-32 Z" fill={LEAF} stroke={INK} strokeWidth={4} />
  </g>
);

/** glass of juice; water>0 makes it pale */
export const Glass: React.FC<{ x: number; y: number; s?: number; r?: number; fill?: number; water?: number; straw?: boolean; glow?: number }> = ({ x, y, s = 1, r = 0, fill = 0.85, water = 0, straw = true, glow = 0 }) => {
  const h = 150 * fill;
  const c = water > 0.5 ? "#ffe0b0" : water > 0 ? ORANGE2 : ORANGE;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {glow > 0 && <circle cx={0} cy={-80} r={150} fill={GOLD} opacity={0.35 * glow} />}
      <clipPath id={`gl${Math.round(x)}${Math.round(y)}`}><path d="M-52,-160 L52,-160 L40,0 L-40,0 Z" /></clipPath>
      <path d="M-52,-160 L52,-160 L40,0 L-40,0 Z" fill="#e8f8ff" opacity={0.7} />
      <rect x={-60} y={-h} width={120} height={h} fill={c} clipPath={`url(#gl${Math.round(x)}${Math.round(y)})`} />
      {straw && <path d="M10,-120 L34,-210 L60,-214" fill="none" stroke={SUNSET} strokeWidth={12} strokeLinecap="round" />}
      <path d="M-52,-160 L52,-160 L40,0 L-40,0 Z" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-36,-140 L-28,-24" stroke="#fff" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
      <circle cx={46} cy={-160} r={24} fill={ORANGE} stroke={INK} strokeWidth={4} />
      <path d="M46,-184 L46,-136 M22,-160 L70,-160" stroke={ORANGE2} strokeWidth={3} />
    </g>
  );
};

/** hanging price board */
export const PriceSign: React.FC<{ x: number; y: number; s?: number; r?: number; text: string; c?: string; fg?: string; strike?: number; w?: number }> = ({ x, y, s = 1, r = 0, text, c = GOLD, fg = INK, strike = 0, w = 300 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-w / 2} y={-80} width={w} height={150} rx={24} fill={c} stroke={INK} strokeWidth={8} />
    <text x={0} y={30} textAnchor="middle" direction="rtl" fontFamily={FONT_AR.title} fontSize={96} fill={fg}>{text}</text>
    {strike > 0 && <path d={`M${-w / 2 + 20},40 L${-w / 2 + 20 + (w - 40) * strike},${40 - 90 * strike}`} stroke={SUNSET} strokeWidth={18} strokeLinecap="round" />}
  </g>
);

/** juice cart: striped canopy, dispenser jar, oranges, sign, a side panel where an old carved name hides under the paint */
export const JuiceCart: React.FC<{ x: number; y: number; s?: number; sign?: string; signC?: string; body?: string; juice?: number; water?: number; oranges?: number; wheel?: number; scratch?: number; sepia?: boolean; glow?: number }> = ({
  x, y, s = 1, sign = "عصير", signC = GOLD, body = "#2f80ed", juice = 0.8, water = 0, oranges = 7, wheel = 0, scratch = 0, sepia = false, glow = 0,
}) => {
  const B = sepia ? SEP2 : body;
  const stripeA = sepia ? SEP : SUNSET;
  const stripeB = sepia ? "#f2e2c6" : "#fff";
  const jc = water > 0.5 ? "#ffe0b0" : water > 0 ? ORANGE2 : ORANGE;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0 && <ellipse cx={0} cy={-200} rx={340} ry={260} fill={GOLD} opacity={0.3 * glow} />}
      {/* poles */}
      <rect x={-210} y={-520} width={14} height={340} fill="#ddd" stroke={INK} strokeWidth={5} />
      <rect x={196} y={-520} width={14} height={340} fill="#ddd" stroke={INK} strokeWidth={5} />
      {/* canopy */}
      <path d="M-260,-520 L260,-520 L240,-600 L-240,-600 Z" fill={stripeB} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {[-200, -100, 0, 100].map((sx, i) => <path key={i} d={`M${sx - 40},-600 L${sx + 10},-600 L${sx + 10},-520 L${sx - 46},-520 Z`} fill={stripeA} />)}
      <path d="M-260,-520 L260,-520 L240,-600 L-240,-600 Z" fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-260 + i * 65},-520 q32,40 65,0`} fill={i % 2 ? stripeA : stripeB} stroke={INK} strokeWidth={5} />)}
      {/* sign */}
      <g transform="translate(0 -655)">
        <rect x={-170} y={-55} width={340} height={100} rx={22} fill={sepia ? "#f2e2c6" : signC} stroke={INK} strokeWidth={7} />
        <text x={0} y={22} textAnchor="middle" direction="rtl" fontFamily={FONT_AR.title} fontSize={70} fill={INK}>{sign}</text>
      </g>
      {/* body */}
      <rect x={-250} y={-190} width={500} height={190} rx={18} fill={B} stroke={INK} strokeWidth={8} />
      <rect x={-250} y={-200} width={500} height={26} rx={8} fill={sepia ? SEP : "#e0e6ee"} stroke={INK} strokeWidth={6} />
      {/* side panel with hidden carved name */}
      <g transform="translate(0 -95)">
        <rect x={-190} y={-60} width={380} height={120} rx={14} fill={sepia ? SEP : "#ffffff22"} stroke={INK} strokeWidth={5} />
        {scratch > 0 && (
          <g>
            <clipPath id={`scr${Math.round(x)}`}><rect x={190 - 380 * scratch} y={-60} width={380 * scratch} height={120} /></clipPath>
            <g clipPath={`url(#scr${Math.round(x)})`}>
              <rect x={-190} y={-60} width={380} height={120} rx={14} fill="#8a5a32" />
              {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-190,${-50 + i * 20} Q0,${-56 + i * 20} 190,${-48 + i * 20}`} stroke="#6b4425" strokeWidth={3} fill="none" />)}
              <text x={0} y={30} textAnchor="middle" direction="rtl" fontFamily={FONT_AR.title} fontSize={84} fill="#3a2210" stroke="#c99a5e" strokeWidth={2}>إبراهيم</text>
            </g>
          </g>
        )}
        {sepia && <text x={0} y={30} textAnchor="middle" direction="rtl" fontFamily={FONT_AR.title} fontSize={84} fill="#3a2210">إبراهيم</text>}
      </g>
      {/* dispenser jar */}
      <g transform="translate(-110 -200)">
        <rect x={-70} y={-250} width={140} height={250} rx={26} fill="#e8f8ff" opacity={0.8} />
        <rect x={-62} y={-242 + 234 * (1 - juice)} width={124} height={234 * juice} rx={20} fill={jc} />
        <rect x={-70} y={-250} width={140} height={250} rx={26} fill="none" stroke={INK} strokeWidth={6} />
        <rect x={-82} y={-268} width={164} height={26} rx={10} fill="#c9d3dd" stroke={INK} strokeWidth={5} />
        {juice > 0.1 && !water && <><circle cx={-20} cy={-90} r={10} fill={ORANGE2} /><circle cx={20} cy={-150} r={8} fill={ORANGE2} /></>}
      </g>
      {/* orange pile */}
      {Array.from({ length: Math.round(oranges) }, (_, i) => {
        const row = i < 4 ? 0 : i < 7 ? 1 : 2;
        const k = row === 0 ? i : row === 1 ? i - 4 : i - 7;
        return <Orange key={i} x={60 + k * 62 + row * 31} y={-232 - row * 52} s={0.95} r={i * 40} dull={sepia ? 1 : 0} />;
      })}
      {/* wheels */}
      {[-150, 150].map((wx) => (
        <g key={wx} transform={`translate(${wx} 0) rotate(${wheel})`}>
          <circle r={60} fill="#2a2a30" stroke={INK} strokeWidth={7} />
          <circle r={26} fill="#c9d3dd" stroke={INK} strokeWidth={5} />
          <path d="M-56,0 L56,0 M0,-56 L0,56" stroke="#c9d3dd" strokeWidth={6} />
        </g>
      ))}
    </g>
  );
};

/** speech bubble with RTL text */
export const Bubble: React.FC<{ x: number; y: number; s?: number; text: string; c?: string; fg?: string; tail?: number; w?: number }> = ({ x, y, s = 1, text, c = "#fff", fg = INK, tail = -1, w = 420 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M${tail * 40},50 L${tail * 90},120 L${tail * 100},46 Z`} fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-w / 2} y={-62} width={w} height={124} rx={60} fill={c} stroke={INK} strokeWidth={7} />
    <rect x={tail * 40 - 30} y={36} width={90} height={22} fill={c} />
    <text x={0} y={22} textAnchor="middle" direction="rtl" fontFamily={FONT_AR.title} fontSize={62} fill={fg}>{text}</text>
  </g>
);

/** big water jug */
export const WaterJug: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60,-200 L60,-200 L70,-160 Q90,-130 90,-90 L90,0 Q90,20 70,20 L-70,20 Q-90,20 -90,0 L-90,-90 Q-90,-130 -70,-160 Z" fill="#bfe9ff" stroke={INK} strokeWidth={7} strokeLinejoin="round" opacity={0.95} />
    <rect x={-40} y={-240} width={80} height={44} rx={10} fill="#2f80ed" stroke={INK} strokeWidth={6} />
    <path d="M-60,-60 L60,-60" stroke="#7fd3f0" strokeWidth={10} />
    <text x={0} y={-80} textAnchor="middle" fontFamily="Anton" fontSize={40} fill="#2f80ed">H₂O</text>
  </g>
);

/** fruit crate with a price tag */
export const Crate: React.FC<{ x: number; y: number; s?: number; price?: string; n?: number }> = ({ x, y, s = 1, price, n = 5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => <Orange key={i} x={-110 + (i % 5) * 55} y={-130 - Math.floor(i / 5) * 40} s={0.85} r={i * 50} />)}
    <rect x={-150} y={-130} width={300} height={130} rx={8} fill="#c98a4a" stroke={INK} strokeWidth={7} />
    <path d="M-150,-88 L150,-88 M-150,-44 L150,-44" stroke={INK} strokeWidth={5} />
    {price && (
      <g transform="translate(120 -150) rotate(12)">
        <rect x={-70} y={-40} width={140} height={80} rx={14} fill="#fff" stroke={INK} strokeWidth={6} />
        <text x={0} y={22} textAnchor="middle" fontFamily="Anton" fontSize={52} fill={SUNSET}>{price}</text>
      </g>
    )}
  </g>
);

/** rising arrow chart */
export const UpArrow: React.FC<{ x: number; y: number; s?: number; k: number; c?: string }> = ({ x, y, s = 1, k, c = SUNSET }) => {
  const pts = [[0, 0], [120, -60], [200, -30], [320, -180], [420, -150], [540, -320]];
  const n = Math.max(1, Math.floor(k * (pts.length - 1)) + 1);
  const p = pts.slice(0, n + 1).map(([a, b]) => `${a},${b}`).join(" ");
  const last = pts[Math.min(n, pts.length - 1)];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <polyline points={p} fill="none" stroke={INK} strokeWidth={34} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={p} fill="none" stroke={c} strokeWidth={20} strokeLinejoin="round" strokeLinecap="round" />
      {k >= 0.98 && <path d={`M${last[0] - 40},${last[1] - 10} L${last[0] + 30},${last[1] - 30} L${last[0] + 10},${last[1] + 40} Z`} fill={c} stroke={INK} strokeWidth={6} />}
    </g>
  );
};

/** the corniche: sky, sun, sea, railing, palms, lamp posts, tiled promenade */
export const Corniche: React.FC<{ w: number; G: number; sec: number; dusk?: number; night?: number; sepia?: boolean }> = ({ w, G, sec, dusk = 0, night = 0, sepia = false }) => {
  const sky = sepia ? "#e9d3b0" : night ? DEEP : dusk ? "#ff9a6b" : "#7fd6f5";
  const sky2 = sepia ? "#d9b48a" : night ? DEEP2 : dusk ? "#ffcf7a" : "#c8f1ff";
  const sea = sepia ? "#b8936a" : night ? "#132a55" : dusk ? "#c9566e" : OCEAN;
  const id = `sk${w}${dusk}${night}${sepia ? 1 : 0}`;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky} /><stop offset="1" stopColor={sky2} /></linearGradient>
      </defs>
      <rect x={-400} y={-400} width={w + 800} height={G + 400} fill={`url(#${id})`} />
      {/* sun / moon */}
      <circle cx={w * 0.72} cy={G - 820 + dusk * 300} r={night ? 70 : 120} fill={night ? "#fff7d6" : sepia ? "#f2e2c6" : "#ffe066"} stroke={INK} strokeWidth={6} />
      {night > 0 && Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 197) % w} cy={(i * 131) % (G - 700)} r={3 + (i % 3)} fill="#fff" opacity={0.4 + 0.4 * Math.sin(sec * 2 + i)} />)}
      {/* gulls */}
      {!night && Array.from({ length: 3 }, (_, i) => {
        const gx = ((sec * 80 + i * 400) % (w + 200)) - 100;
        return <path key={i} d={`M${gx - 30},${G - 1000 + i * 70} q15,-18 30,0 q15,-18 30,0`} fill="none" stroke={INK} strokeWidth={5} />;
      })}
      {/* sea */}
      <rect x={-400} y={G - 520} width={w + 800} height={300} fill={sea} />
      {Array.from({ length: 5 }, (_, r) => (
        <path key={r} d={Array.from({ length: Math.ceil((w + 800) / 120) }, (_, i) => `${i === 0 ? "M" : "L"}${-400 + i * 120 + ((sec * 40 * (r % 2 ? 1 : -1)) % 120)},${G - 490 + r * 55 + (i % 2) * 10}`).join(" ")}
          fill="none" stroke="#fff" strokeWidth={5} opacity={0.35} />
      ))}
      {/* wall + railing */}
      <rect x={-400} y={G - 230} width={w + 800} height={60} fill={sepia ? SEP : "#f1e4c8"} stroke={INK} strokeWidth={6} />
      {Array.from({ length: Math.ceil((w + 800) / 70) }, (_, i) => <rect key={i} x={-400 + i * 70} y={G - 330} width={12} height={100} fill={sepia ? SEP2 : "#2b3a55"} />)}
      <rect x={-400} y={G - 340} width={w + 800} height={16} rx={8} fill={sepia ? SEP2 : "#2b3a55"} />
      {/* palms + lamps */}
      {Array.from({ length: Math.ceil(w / 700) + 1 }, (_, i) => {
        const px = 120 + i * 700;
        return (
          <g key={i}>
            <path d={`M${px},${G - 170} Q${px + 30},${G - 450} ${px + 10},${G - 700}`} stroke={sepia ? SEP2 : "#8a5a32"} strokeWidth={34} fill="none" strokeLinecap="round" />
            {[-60, -20, 20, 60, 100].map((a, k) => (
              <path key={k} d={`M${px + 10},${G - 700} q${Math.cos((a * Math.PI) / 180) * 120},${-60 + Math.abs(a)} ${Math.cos((a * Math.PI) / 180) * 220 * (k % 2 ? 1 : -1)},${60 + Math.abs(a) * 0.8}`}
                stroke={sepia ? SEP2 : LEAF} strokeWidth={26} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(sec * 1.5 + k) * 3} ${px + 10} ${G - 700})`} />
            ))}
            <rect x={px + 340} y={G - 640} width={14} height={470} fill="#2b3a55" />
            <circle cx={px + 347} cy={G - 650} r={28} fill={night || dusk ? "#ffe9a8" : "#e8f0f8"} stroke={INK} strokeWidth={5} />
            {(night || dusk) ? <circle cx={px + 347} cy={G - 650} r={90} fill="#ffe9a8" opacity={0.25} /> : null}
          </g>
        );
      })}
      {/* promenade tiles */}
      <rect x={-400} y={G - 170} width={w + 800} height={1200} fill={sepia ? "#c9a27a" : night ? "#3a3550" : "#e9b97a"} />
      {Array.from({ length: Math.ceil((w + 800) / 110) }, (_, i) => <path key={i} d={`M${-400 + i * 110},${G - 170} L${-500 + i * 110 - 60},${G + 800}`} stroke={INK} strokeWidth={3} opacity={0.15} />)}
      {[G - 60, G + 80, G + 260].map((yy, i) => <rect key={i} x={-400} y={yy} width={w + 800} height={4} fill={INK} opacity={0.12} />)}
      <rect x={-400} y={G - 176} width={w + 800} height={10} fill={INK} />
    </g>
  );
};
