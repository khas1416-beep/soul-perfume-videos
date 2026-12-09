import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** «الألف» props: riad courtyard, zellige, fountain, souk stall, gift envelope, fez, pockets, notebook, sun. */

const ZCOL = ["#1f8a70", "#f2b632", "#2b5fa8", "#c8432b"];

/** zellige band: repeated eight-point stars */
export const Zellige: React.FC<{ x0?: number; w?: number; y: number; h?: number; seed?: number }> = ({ x0 = -300, w = 1700, y, h = 120, seed = 0 }) => {
  const n = Math.ceil(w / h);
  return (
    <g>
      <rect x={x0} y={y} width={w} height={h} fill="#f6ecd6" stroke={INK} strokeWidth={5} />
      {Array.from({ length: n }, (_, i) => {
        const cx = x0 + i * h + h / 2, cy = y + h / 2, r = h * 0.38;
        const c = ZCOL[(i + seed) % ZCOL.length];
        return (
          <g key={i}>
            <rect x={cx - r * 0.72} y={cy - r * 0.72} width={r * 1.44} height={r * 1.44} fill={c} stroke={INK} strokeWidth={3} />
            <rect x={cx - r * 0.72} y={cy - r * 0.72} width={r * 1.44} height={r * 1.44} fill={c} stroke={INK} strokeWidth={3} transform={`rotate(45 ${cx} ${cy})`} />
            <circle cx={cx} cy={cy} r={r * 0.32} fill="#f6ecd6" stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
    </g>
  );
};

/** riad courtyard: arches, zellige skirting, fountain, plants, lanterns */
export const Riad: React.FC<{ G: number; sec: number; wall?: string; dusk?: number }> = ({ G, sec, wall = "#f1d7b0", dusk = 0 }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={G + 300} fill={wall} />
    {[-140, 270, 680, 1090].map((x, i) => (
      <g key={i}>
        <path d={`M${x},${G - 160} L${x},${G - 820} Q${x + 170},${G - 1080} ${x + 340},${G - 820} L${x + 340},${G - 160} Z`} fill={dusk > 0.5 ? "#2b2d4f" : "#7fc8d9"} stroke={INK} strokeWidth={7} />
        <path d={`M${x + 30},${G - 160} L${x + 30},${G - 800} Q${x + 170},${G - 1020} ${x + 310},${G - 800} L${x + 310},${G - 160}`} fill="none" stroke="#c98f4a" strokeWidth={10} />
        {/* hanging lantern */}
        <line x1={x + 170} y1={G - 990} x2={x + 170} y2={G - 900 + Math.sin(sec * 1.5 + i) * 6} stroke={INK} strokeWidth={4} />
        <g transform={`translate(${x + 170} ${G - 880 + Math.sin(sec * 1.5 + i) * 6})`}>
          <circle r={70} fill="#ffcf5a" opacity={0.25} />
          <path d="M-22,-24 L22,-24 L30,10 L0,34 L-30,10 Z" fill="#e0a03a" stroke={INK} strokeWidth={4} />
          <path d="M-12,-14 L12,-14 L16,8 L0,22 L-16,8 Z" fill="#fff1b0" />
        </g>
      </g>
    ))}
    <Zellige y={G - 170} h={150} />
    <rect x={-300} y={G - 20} width={1700} height={900} fill="#d9b48a" />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-300 + i * 160} y1={G - 20} x2={-500 + i * 200} y2={G + 900} stroke="#c49b6e" strokeWidth={5} />)}
    {/* plants */}
    {[60, 1020].map((x, i) => (
      <g key={i} transform={`translate(${x} ${G - 20})`}>
        <path d="M-50,0 L-40,-110 L40,-110 L50,0 Z" fill="#c8432b" stroke={INK} strokeWidth={6} />
        {[-50, -20, 10, 40].map((a, k) => (
          <path key={k} d={`M0,-110 Q${a},-220 ${a * 2.2},-${260 + (k % 2) * 50}`} stroke="#2f7d4a" strokeWidth={16} fill="none" strokeLinecap="round"
            transform={`rotate(${Math.sin(sec * 1.2 + k) * 3} 0 -110)`} />
        ))}
      </g>
    ))}
  </g>
);

export const Fountain: React.FC<{ x: number; y: number; sec: number; s?: number }> = ({ x, y, sec, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={190} ry={40} fill="#2b5fa8" stroke={INK} strokeWidth={6} />
    <path d="M-190,0 L-190,-60 Q0,-100 190,-60 L190,0 Q0,40 -190,0 Z" fill="#1f8a70" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-62} rx={170} ry={30} fill="#7fd3f0" stroke={INK} strokeWidth={5} />
    <rect x={-14} y={-170} width={28} height={110} fill="#f6ecd6" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, i) => {
      const d = ((sec * 1.4 + i / 8) % 1);
      const side = i % 2 ? 1 : -1;
      return <circle key={i} cx={side * d * 110} cy={-175 - Math.sin(d * Math.PI) * 60 + d * 110} r={7} fill="#cdeffd" opacity={1 - d * 0.6} />;
    })}
  </g>
);

/** gift envelope with a label */
export const Gift: React.FC<{ x: number; y: number; s?: number; r?: number; open?: number; label?: string; fat?: number }> = ({ x, y, s = 1, r = 0, open = 0, label = "1000", fat = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {open > 0 && [0, 1, 2].map((k) => (
      <rect key={k} x={-62 + k * 6} y={-70 - open * (40 + k * 14)} width={120} height={64} rx={6} fill={["#7ed39a", "#5cbf7d", "#9ce0b2"][k]} stroke={INK} strokeWidth={5} />
    ))}
    <rect x={-85} y={-55 - fat * 10} width={170} height={110 + fat * 20} rx={12} fill="#fff4dc" stroke={INK} strokeWidth={6} />
    <path d={`M-85,${-55 - fat * 10} L0,${8 - open * 40} L85,${-55 - fat * 10}`} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={0} cy={6} r={16} fill="#c8432b" stroke={INK} strokeWidth={4} />
    <text x={0} y={46 + fat * 6} textAnchor="middle" fontFamily="Anton" fontSize={30} fill="#1f8a70">{label}</text>
  </g>
);

/** red fez (tarbouche) drawn on a head (hx, hy, R, angle) */
export const Fez: React.FC<{ hx: number; hy: number; R: number; tilt?: number }> = ({ hx, hy, R, tilt = 0 }) => (
  <g transform={`translate(${hx} ${hy}) rotate(${tilt})`}>
    <path d={`M${-R * 0.62},${-R * 0.72} L${-R * 0.5},${-R * 1.42} L${R * 0.5},${-R * 1.42} L${R * 0.62},${-R * 0.72} Z`} fill="#c8232c" stroke={INK} strokeWidth={R * 0.09} strokeLinejoin="round" />
    <path d={`M0,${-R * 1.42} q${R * 0.35},${R * 0.1} ${R * 0.42},${R * 0.55}`} stroke={INK} strokeWidth={R * 0.07} fill="none" />
    <circle cx={R * 0.42} cy={-R * 0.85} r={R * 0.09} fill={INK} />
  </g>
);

/** inside-out empty pockets at the hip */
export const Pockets: React.FC<{ x: number; y: number; s?: number; out: number; t?: number }> = ({ x, y, s = 1, out, t = 0 }) =>
  out <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-1, 1].map((k) => (
        <path key={k} d={`M${k * 34},0 q${k * 28},${8 * out} ${k * 26},${44 * out} q${-k * 18},${12 * out} ${-k * 30},0 Z`} fill="#f4f0e6" stroke={INK} strokeWidth={4} />
      ))}
      {out > 0.8 && [0, 1].map((k) => {
        const d = ((t * 0.02 + k * 0.5) % 1);
        return <circle key={k} cx={-20 + k * 40 + Math.sin(d * 12) * 8} cy={-20 - d * 120} r={4} fill="#9b9b9b" opacity={1 - d} />;
      })}
    </g>
  );

/** souk stall with striped awning and a crate of goods */
export const Stall: React.FC<{ x: number; y: number; s?: number; goods?: number; wet?: number; sign?: string; t?: number }> = ({ x, y, s = 1, goods = 1, wet = 0, sign = "ياسين", t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-210, 210].map((px) => <rect key={px} x={px - 9} y={-460} width={18} height={460} fill="#7a4a2a" stroke={INK} strokeWidth={5} />)}
    <g transform={`translate(0 ${-460}) rotate(${Math.sin(t * 2) * 1.2})`}>
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M${-250 + i * 71.4},0 L${-250 + (i + 1) * 71.4},0 L${-250 + (i + 1) * 71.4},70 Q${-250 + (i + 0.5) * 71.4},100 ${-250 + i * 71.4},70 Z`} fill={i % 2 ? "#fff4dc" : "#1f8a70"} stroke={INK} strokeWidth={5} />
      ))}
    </g>
    <rect x={-240} y={-200} width={480} height={200} fill="#b5733f" stroke={INK} strokeWidth={6} />
    {[-160, 0, 160].map((d) => <line key={d} x1={d} y1={-200} x2={d} y2={0} stroke="#8a5530" strokeWidth={5} />)}
    {/* goods: folded scarves / socks */}
    {Array.from({ length: 8 }, (_, i) => {
      const on = goods > i / 8;
      const c = ["#e5394b", "#f2b632", "#2b5fa8", "#7d4ac9", "#1f8a70", "#ff7a29", "#e5394b", "#2b5fa8"][i];
      return on ? (
        <rect key={i} x={-220 + (i % 4) * 110} y={-250 - Math.floor(i / 4) * 44} width={96} height={40} rx={8} fill={wet > 0.5 && i % 2 ? "#6b6f7c" : c} stroke={INK} strokeWidth={4}
          transform={wet > 0.5 && i % 2 ? `rotate(${(i % 3) * 6 - 6} ${-172 + (i % 4) * 110} ${-230 - Math.floor(i / 4) * 44})` : undefined} />
      ) : null;
    })}
    <rect x={-120} y={-150} width={240} height={80} rx={12} fill="#fff4dc" stroke={INK} strokeWidth={5} />
    <text x={0} y={-96} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={50} fill="#1f8a70" direction="rtl">{sign}</text>
  </g>
);

export const Notebook: React.FC<{ x: number; y: number; s?: number; r?: number; lines?: number }> = ({ x, y, s = 1, r = 0, lines = 4 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-120} width={180} height={240} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={6} />
    <rect x={-90} y={-120} width={26} height={240} fill="#c8432b" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => (
      <line key={i} x1={-50} y1={-80 + i * 36} x2={-50 + Math.min(1, Math.max(0, lines - i)) * 120} y2={-80 + i * 36} stroke={i % 2 ? "#1f8a70" : "#2b5fa8"} strokeWidth={7} strokeLinecap="round" />
    ))}
  </g>
);

export const Sun: React.FC<{ x: number; y: number; r?: number; sec: number; c?: string }> = ({ x, y, r = 120, sec, c = "#ffd23f" }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: 12 }, (_, i) => (
      <rect key={i} x={-8} y={-r * 1.9} width={16} height={r * 0.55} rx={8} fill={c} transform={`rotate(${i * 30 + sec * 12})`} />
    ))}
    <circle r={r} fill={c} stroke={INK} strokeWidth={6} />
  </g>
);

/** big bill used for money rain / hook */
export const Bill1000: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-40} width={160} height={80} rx={8} fill="#7ed39a" stroke={INK} strokeWidth={5} />
    <rect x={-66} y={-28} width={132} height={56} rx={6} fill="none" stroke="#2e7d46" strokeWidth={3} />
    <circle cx={0} cy={0} r={20} fill="#c4f0d2" stroke="#2e7d46" strokeWidth={3} />
    <text x={-48} y={-8} textAnchor="middle" fontFamily="Anton" fontSize={18} fill="#2e7d46">200</text>
    <text x={48} y={24} textAnchor="middle" fontFamily="Anton" fontSize={18} fill="#2e7d46">DH</text>
  </g>
);
