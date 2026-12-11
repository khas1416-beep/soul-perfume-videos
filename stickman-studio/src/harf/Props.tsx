import React from "react";
import { INK } from "../almokalama/Toon";
import { FONT_AR } from "../fonts";

/** «حرف واحد» palette: night teal + terracotta + saffron + coral */
export const NIGHT = "#10203a";
export const TEAL = "#0f4c5c";
export const TEAL2 = "#1a6f7a";
export const TERRA = "#c8553d";
export const SAND = "#f2d0a4";
export const SAFF = "#ffb627";
export const CORAL = "#ff6f59";
export const OLIVE = "#5b8c5a";
export const PLUM = "#3d2c5e";
export const SKY = "#8fd3ff";
export const CREAM = "#fff4dc";
export const INKBLUE = "#1d3fa6";

/** tear-off day calendar block with a big Arabic day name */
export const DayPage: React.FC<{ x: number; y: number; s?: number; r?: number; day: string; head?: string; c?: string; stamp?: number }> = ({ x, y, s = 1, r = 0, day, head = "النهار", c = CORAL, stamp = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-170} width={300} height={340} rx={24} fill="#000" opacity={0.25} transform="translate(10 14)" />
    <rect x={-150} y={-170} width={300} height={340} rx={24} fill={CREAM} stroke={INK} strokeWidth={8} />
    <path d="M-150,-90 L-150,-146 Q-150,-170 -126,-170 L126,-170 Q150,-170 150,-146 L150,-90 Z" fill={c} stroke={INK} strokeWidth={8} />
    {[-80, 0, 80].map((rx) => <rect key={rx} x={rx - 10} y={-196} width={20} height={50} rx={10} fill="#ddd" stroke={INK} strokeWidth={5} />)}
    <text x={0} y={-112} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={40} fill="#fff" direction="rtl">{head}</text>
    <text x={0} y={60} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={day.length > 6 ? 70 : 86} fill={INK} direction="rtl">{day}</text>
    {stamp > 0 && (
      <g transform={`rotate(-16) scale(${0.6 + 0.4 * stamp})`} opacity={stamp}>
        <circle r={112} fill="none" stroke="#e23b3b" strokeWidth={12} />
        <line x1={-80} y1={80} x2={80} y2={-80} stroke="#e23b3b" strokeWidth={16} strokeLinecap="round" />
      </g>
    )}
  </g>
);

export const Dumbbell: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#3a3f4b" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-10} width={180} height={20} rx={8} fill="#b9c0cc" stroke={INK} strokeWidth={5} />
    {[-1, 1].map((k) => (
      <g key={k}>
        <rect x={k * 70 - 18} y={-46} width={36} height={92} rx={10} fill={c} stroke={INK} strokeWidth={6} />
        <rect x={k * 100 - 12} y={-32} width={24} height={64} rx={8} fill={c} stroke={INK} strokeWidth={6} />
      </g>
    ))}
  </g>
);

/** a French learning book */
export const Book: React.FC<{ x: number; y: number; s?: number; r?: number; open?: number; c?: string; title?: string }> = ({ x, y, s = 1, r = 0, open = 1, c = "#2f6fd6", title = "Bonjour!" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {open > 0.5 ? (
      <g>
        <path d="M0,-90 Q-80,-120 -170,-100 L-170,90 Q-80,70 0,100 Z" fill={CREAM} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M0,-90 Q80,-120 170,-100 L170,90 Q80,70 0,100 Z" fill={CREAM} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <text x={-86} y={-24} textAnchor="middle" fontFamily="Permanent Marker" fontSize={34} fill={c}>{title}</text>
        {[10, 40, 70].map((ly) => <line key={ly} x1={-140} y1={ly - 20} x2={-30} y2={ly - 24} stroke="#9aa" strokeWidth={5} strokeLinecap="round" />)}
        {[-60, -30, 0, 30, 60].map((ly) => <line key={ly} x1={30} y1={ly} x2={140} y2={ly - 4} stroke="#9aa" strokeWidth={5} strokeLinecap="round" />)}
      </g>
    ) : (
      <g>
        <rect x={-110} y={-140} width={220} height={280} rx={14} fill={c} stroke={INK} strokeWidth={8} />
        <rect x={-110} y={110} width={220} height={30} fill="#fff" stroke={INK} strokeWidth={6} />
        <text x={0} y={-20} textAnchor="middle" fontFamily="Permanent Marker" fontSize={40} fill="#fff">{title}</text>
      </g>
    )}
  </g>
);

/** wall fountain (السقاية) with zellige niche, brass tap and a stone under it; hole 0..1 */
export const Saqaya: React.FC<{ x: number; y: number; s?: number; sec: number; hole: number; drip?: number; glow?: number }> = ({ x, y, s = 1, sec, hole, drip = 1, glow = 0 }) => {
  const period = 0.9;
  const k = (sec % period) / period;
  const dropY = -330 + k * k * 300;
  const splash = k > 0.85 ? (k - 0.85) / 0.15 : 0;
  const zc = ["#1a6f7a", "#ffb627", "#c8553d", "#2b7a4b"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* niche */}
      <path d="M-230,0 L-230,-560 Q0,-820 230,-560 L230,0 Z" fill="#e9c79a" stroke={INK} strokeWidth={9} />
      <path d="M-180,-40 L-180,-540 Q0,-740 180,-540 L180,-40 Z" fill="#cfa877" stroke={INK} strokeWidth={6} />
      {/* zellige band */}
      <clipPath id="sqz"><path d="M-180,-40 L-180,-540 Q0,-740 180,-540 L180,-40 Z" /></clipPath>
      <g clipPath="url(#sqz)">
        {Array.from({ length: 30 }, (_, i) => {
          const cx = -180 + (i % 6) * 72 + 36, cy = -720 + Math.floor(i / 6) * 72 + 36;
          return (
            <g key={i}>
              <rect x={cx - 24} y={cy - 24} width={48} height={48} fill={zc[i % 4]} stroke={INK} strokeWidth={3} />
              <rect x={cx - 24} y={cy - 24} width={48} height={48} fill={zc[(i + 2) % 4]} stroke={INK} strokeWidth={3} transform={`rotate(45 ${cx} ${cy})`} opacity={0.85} />
              <circle cx={cx} cy={cy} r={9} fill={CREAM} stroke={INK} strokeWidth={2} />
            </g>
          );
        })}
      </g>
      {/* basin ledge */}
      <rect x={-200} y={-60} width={400} height={60} rx={10} fill="#b98e5c" stroke={INK} strokeWidth={7} />
      {/* brass tap */}
      <rect x={-18} y={-400} width={36} height={60} rx={8} fill="#d8a23a" stroke={INK} strokeWidth={6} />
      <path d="M-10,-345 L-10,-330 L10,-330 L10,-345 Z" fill="#b07d22" stroke={INK} strokeWidth={4} />
      <rect x={-50} y={-430} width={100} height={26} rx={12} fill="#d8a23a" stroke={INK} strokeWidth={6} />
      {/* stone */}
      {glow > 0 && <ellipse cx={0} cy={-70} rx={200} ry={110} fill="#ffe28a" opacity={0.45 * glow} />}
      <path d="M-120,-60 Q-130,-110 -70,-125 Q0,-140 70,-122 Q130,-108 120,-60 Z" fill="#8d8b86" stroke={INK} strokeWidth={7} />
      <path d="M-80,-110 Q-40,-124 10,-120" stroke="#b5b3ad" strokeWidth={8} fill="none" strokeLinecap="round" />
      {hole > 0 && <ellipse cx={0} cy={-118} rx={10 + 26 * hole} ry={5 + 10 * hole} fill="#2a2a2e" stroke={INK} strokeWidth={4} />}
      {hole > 0.6 && <ellipse cx={0} cy={-116} rx={(10 + 26 * hole) * 0.55} ry={(5 + 10 * hole) * 0.45} fill="#5fc4e8" opacity={0.8} />}
      {/* drop */}
      {drip > 0 && k < 0.88 && <path d="M0,-16 Q-12,4 0,12 Q12,4 0,-16 Z" transform={`translate(0 ${dropY}) scale(1.5)`} fill="#7fd3f0" stroke={INK} strokeWidth={3} opacity={drip} />}
      {drip > 0 && splash > 0 && [-1, 1].map((d) => (
        <circle key={d} cx={d * (10 + splash * 40)} cy={-128 - Math.sin(splash * Math.PI) * 30} r={6 * (1 - splash) + 2} fill="#7fd3f0" stroke={INK} strokeWidth={2} opacity={drip} />
      ))}
    </g>
  );
};

/** old hanging lamp (قنديل) with a warm glow */
export const Qandil: React.FC<{ x: number; y: number; s?: number; sec: number; on?: number }> = ({ x, y, s = 1, sec, on = 1 }) => {
  const fl = 1 + Math.sin(sec * 9) * 0.04 + Math.sin(sec * 13) * 0.03;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={360 * fl} fill="#ffcf6a" opacity={0.12 * on} />
      <circle r={200 * fl} fill="#ffcf6a" opacity={0.18 * on} />
      <line x1={0} y1={-400} x2={0} y2={-60} stroke={INK} strokeWidth={5} />
      <path d="M-40,-60 L40,-60 L30,-40 L-30,-40 Z" fill="#9a6a2a" stroke={INK} strokeWidth={5} />
      <path d="M-34,-40 Q-60,20 -20,60 L20,60 Q60,20 34,-40 Z" fill="#fff1b8" stroke={INK} strokeWidth={5} opacity={0.95} />
      <path d={`M0,${30} Q-10,${10} 0,${-8 * fl} Q10,${10} 0,30 Z`} fill="#ff9d2e" />
      <rect x={-26} y={60} width={52} height={22} rx={6} fill="#9a6a2a" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** a letter on lined paper, handwritten in blue; reveal 0..1 writes the lines in order */
export const Letter: React.FC<{ x: number; y: number; s?: number; r?: number; lines: string[]; reveal?: number; w?: number; h?: number; heart?: number }> = ({ x, y, s = 1, r = 0, lines, reveal = 1, w = 640, h = 760, heart = 0 }) => {
  const n = lines.length;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-w / 2 + 14} y={-h / 2 + 18} width={w} height={h} rx={10} fill="#000" opacity={0.25} />
      <path d={`M${-w / 2},${-h / 2} L${w / 2},${-h / 2} L${w / 2},${h / 2 - 30} L${w / 2 - 40},${h / 2} L${-w / 2},${h / 2} Z`} fill="#fffaf0" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-w / 2 + 30} x2={w / 2 - 30} y1={-h / 2 + 130 + i * 70} y2={-h / 2 + 130 + i * 70} stroke="#bcd3f2" strokeWidth={3} />)}
      <line x1={w / 2 - 70} x2={w / 2 - 70} y1={-h / 2 + 10} y2={h / 2 - 10} stroke="#f2a5a5" strokeWidth={3} />
      {lines.map((ln, i) => {
        const a = i / n, b = (i + 1) / n;
        const k = Math.max(0, Math.min(1, (reveal - a) / (b - a)));
        if (k <= 0) return null;
        const y0 = -h / 2 + 120 + i * 140;
        return (
          <g key={i}>
            <clipPath id={`lc${i}${Math.round(x)}`}><rect x={w / 2 - 80 - (w - 120) * k} y={y0 - 90} width={(w - 120) * k + 10} height={130} /></clipPath>
            <text x={w / 2 - 90} y={y0} textAnchor="end" fontFamily={FONT_AR.title} fontSize={i === n - 1 ? 74 : 62} fill={INKBLUE}
              transform={`rotate(${i % 2 ? -1.5 : 1} ${0} ${y0})`} clipPath={`url(#lc${i}${Math.round(x)})`}>{ln}</text>
          </g>
        );
      })}
      {heart > 0 && (
        <path d="M0,20 C-40,-10 -40,-50 -10,-50 C0,-50 0,-40 0,-34 C0,-40 0,-50 10,-50 C40,-50 40,-10 0,20 Z" transform={`translate(${-w / 2 + 110} ${h / 2 - 90}) scale(${1.3 * heart})`} fill="#e5394b" stroke={INK} strokeWidth={4} />
      )}
    </g>
  );
};

/** small notebook on a lap: a giant letter is being drawn */
export const LetterPad: React.FC<{ x: number; y: number; s?: number; r?: number; ch: string; k: number; glow?: number }> = ({ x, y, s = 1, r = 0, ch, k, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <circle r={260} fill="#ffe28a" opacity={0.4 * glow} />}
    <rect x={-190} y={-150} width={380} height={300} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={8} />
    <rect x={-6} y={-150} width={12} height={300} fill="#d9cdb4" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 4 }, (_, i) => <line key={i} x1={-170} x2={-20} y1={-80 + i * 60} y2={-80 + i * 60} stroke="#bcd3f2" strokeWidth={3} />)}
    {/* earlier tries on the left page */}
    {["أ", "أ", "ب"].map((c2, i) => <text key={i} x={-60 - i * 46} y={-30 + (i % 2) * 70} fontFamily={FONT_AR.title} fontSize={54} fill={INKBLUE} opacity={0.55} textAnchor="middle">{c2}</text>)}
    <clipPath id={`lp${Math.round(x)}`}><rect x={160 - 160 * k} y={-140} width={160 * k + 10} height={280} /></clipPath>
    <text x={90} y={70} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={210} fill={INKBLUE} clipPath={`url(#lp${Math.round(x)})`}>{ch}</text>
  </g>
);

export const Pencil: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 30 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-10} y={-120} width={20} height={110} fill={SAFF} stroke={INK} strokeWidth={4} />
    <rect x={-10} y={-136} width={20} height={18} fill="#f28aa0" stroke={INK} strokeWidth={4} />
    <path d="M-10,-10 L10,-10 L0,16 Z" fill="#f3d3a0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-3,8 L3,8 L0,16 Z" fill={INK} />
  </g>
);

/** rolling hills with olive trees and a douar on the right */
export const Hills: React.FC<{ w: number; G: number; sec: number; dusk?: number }> = ({ w, G, sec, dusk = 0 }) => (
  <g>
    <defs>
      <linearGradient id="hsky" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={dusk > 0.5 ? "#4a3a7a" : "#ff9e6d"} />
        <stop offset="1" stopColor={dusk > 0.5 ? "#ff8a6a" : "#ffe0a8"} />
      </linearGradient>
    </defs>
    <rect x={-300} y={-300} width={w + 600} height={G + 600} fill="url(#hsky)" />
    <circle cx={w * 0.62} cy={G - 520} r={150} fill="#ffd36e" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 640 + sec * 22) % (w + 700)) - 300} cy={220 + (i % 2) * 140} rx={170} ry={44} fill="#fff" opacity={0.7} />)}
    <path d={`M-300,${G - 360} Q${w * 0.2},${G - 640} ${w * 0.45},${G - 380} T${w + 300},${G - 420} L${w + 300},${G + 600} L-300,${G + 600} Z`} fill="#b4874f" stroke={INK} strokeWidth={7} />
    <path d={`M-300,${G - 200} Q${w * 0.3},${G - 420} ${w * 0.6},${G - 220} T${w + 300},${G - 260} L${w + 300},${G + 600} L-300,${G + 600} Z`} fill={OLIVE} stroke={INK} strokeWidth={7} />
    {/* douar houses */}
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${w - 700 + i * 150} ${G - 300 - (i % 2) * 40})`}>
        <rect x={0} y={-110} width={130} height={110} fill={i % 2 ? "#e7b98a" : "#d99a6c"} stroke={INK} strokeWidth={6} />
        <rect x={50} y={-60} width={30} height={60} fill="#5a3a2a" />
        <rect x={16} y={-92} width={24} height={22} fill={dusk > 0.5 ? SAFF : "#5a3a2a"} />
      </g>
    ))}
    {/* olive trees */}
    {Array.from({ length: Math.ceil(w / 340) + 1 }, (_, i) => (
      <g key={i} transform={`translate(${-120 + i * 340} ${G - 120 - (i % 3) * 50})`}>
        <rect x={-10} y={-60} width={20} height={70} fill="#6b4a33" stroke={INK} strokeWidth={5} />
        <ellipse cx={0} cy={-90} rx={70} ry={50} fill="#4f7a4a" stroke={INK} strokeWidth={6} />
        <ellipse cx={-30} cy={-110} rx={36} ry={26} fill="#6d9a62" />
      </g>
    ))}
    <rect x={-300} y={G} width={w + 600} height={600} fill="#9b7a4e" />
    <rect x={-300} y={G + 20} width={w + 600} height={120} fill="#5c5a5e" stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.ceil((w + 600) / 220) }, (_, i) => <rect key={i} x={-300 + i * 220} y={G + 74} width={110} height={12} fill="#fff" opacity={0.8} />)}
  </g>
);

/** Rabat-style rooftop: satellite dishes, water tanks, laundry line */
export const Rooftop: React.FC<{ G: number; sec: number }> = ({ G, sec }) => (
  <g>
    <defs>
      <linearGradient id="rsky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5ec8f2" /><stop offset="1" stopColor="#fff1c9" /></linearGradient>
    </defs>
    <rect x={-300} y={-300} width={1700} height={G + 300} fill="url(#rsky)" />
    <circle cx={260} cy={330} r={110} fill="#ffe17a" stroke={INK} strokeWidth={8} />
    {/* far roofs */}
    {Array.from({ length: 8 }, (_, i) => (
      <g key={i}>
        <rect x={-300 + i * 220} y={G - 520 - (i % 3) * 80} width={210} height={600} fill={["#f2c6a0", "#f7e1c4", "#e9a07a", "#fbe6d0"][i % 4]} stroke={INK} strokeWidth={6} />
        <circle cx={-220 + i * 220} cy={G - 560 - (i % 3) * 80} r={28} fill="#eee" stroke={INK} strokeWidth={5} />
      </g>
    ))}
    {/* laundry line */}
    <path d={`M-100,${G - 700} Q540,${G - 620} 1180,${G - 700}`} stroke={INK} strokeWidth={4} fill="none" />
    {[["#ff6f59", 140], ["#2ec4b6", 360], ["#ffb627", 700], ["#8e3b8a", 900]].map(([c, x], i) => (
      <rect key={i} x={Number(x)} y={G - 668 + Math.sin(i) * 6} width={110} height={130} rx={10} fill={String(c)} stroke={INK} strokeWidth={5} transform={`rotate(${Math.sin(sec * 2 + i) * 4} ${Number(x) + 55} ${G - 668})`} />
    ))}
    {/* parapet + floor */}
    <rect x={-300} y={G - 140} width={1700} height={140} fill="#e7d3b3" stroke={INK} strokeWidth={7} />
    <rect x={-300} y={G} width={1700} height={900} fill="#c9a77d" />
    <rect x={-300} y={G} width={1700} height={12} fill={INK} />
    {/* water tank */}
    <rect x={820} y={G - 420} width={200} height={260} rx={30} fill="#f5f5f5" stroke={INK} strokeWidth={7} />
    <rect x={840} y={G - 440} width={160} height={30} rx={10} fill="#cfd8dc" stroke={INK} strokeWidth={6} />
  </g>
);

/** night village room: thick terracotta walls, small window, low cushions */
export const DouarRoom: React.FC<{ G: number; sec: number; day?: number }> = ({ G, sec, day = 0 }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={G + 300} fill={day ? "#e3a979" : "#7a3f30"} />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={(i * 197) % 1300 - 100} cy={(i * 331) % G} r={30 + (i % 4) * 10} fill="#000" opacity={0.05} />)}
    <rect x={-300} y={G - 260} width={1700} height={30} fill={TEAL2} stroke={INK} strokeWidth={5} />
    {/* small arched window */}
    <path d="M740,560 L740,380 Q840,280 940,380 L940,560 Z" fill={day ? SKY : NIGHT} stroke={INK} strokeWidth={9} />
    {!day && <circle cx={870} cy={420} r={40} fill="#fff6d0" stroke={INK} strokeWidth={5} />}
    {!day && <circle cx={890} cy={408} r={36} fill={NIGHT} />}
    <line x1={840} y1={300} x2={840} y2={560} stroke={INK} strokeWidth={6} />
    {/* sedari cushion */}
    <rect x={-300} y={G - 150} width={1700} height={150} rx={20} fill="#2a7a7a" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-260 + i * 180},${G - 150} l40,40 l40,-40`} stroke={SAFF} strokeWidth={6} fill="none" />)}
    <rect x={-300} y={G} width={1700} height={900} fill="#5a2c22" />
    {/* rug */}
    <rect x={-100} y={G + 30} width={1280} height={200} fill="#b83b3b" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-60 + i * 160},${G + 130} l50,-50 l50,50 l-50,50 Z`} fill={SAFF} stroke={INK} strokeWidth={3} />)}
  </g>
);

/** courtyard of the village house (day or night) with the saqaya in the middle */
export const Courtyard: React.FC<{ w: number; G: number; sec: number; night?: number }> = ({ w, G, sec, night = 0 }) => (
  <g>
    <rect x={-300} y={-300} width={w + 600} height={G + 300} fill={night ? "#1c2a4a" : "#ffd9a8"} />
    {night ? <g><circle cx={w * 0.8} cy={200} r={70} fill="#fff6d0" stroke={INK} strokeWidth={6} />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 211) % w} cy={40 + ((i * 97) % 420)} r={3} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(sec * 1.4 + i))} />)}</g>
      : <circle cx={w * 0.2} cy={220} r={110} fill="#ffe17a" stroke={INK} strokeWidth={8} />}
    <rect x={-300} y={G - 1000} width={w + 600} height={1000} fill={night ? "#6b3a2c" : "#d98a5f"} stroke={INK} strokeWidth={7} />
    {Array.from({ length: Math.ceil((w + 600) / 120) }, (_, i) => <rect key={i} x={-300 + i * 120} y={G - 1000} width={60} height={1000} fill="#000" opacity={0.05} />)}
    {/* fig tree */}
    <g transform={`translate(${w - 160} ${G})`}>
      <path d="M-20,0 Q-40,-300 10,-520" stroke="#6b4a33" strokeWidth={40} fill="none" strokeLinecap="round" />
      {[[-120, -560], [40, -640], [120, -520], [-40, -720]].map(([lx, ly], i) => (
        <ellipse key={i} cx={lx} cy={ly} rx={130} ry={90} fill={night ? "#2f5a3a" : "#4d8a4a"} stroke={INK} strokeWidth={6} transform={`rotate(${Math.sin(sec + i) * 3} ${lx} ${ly})`} />
      ))}
    </g>
    <rect x={-300} y={G} width={w + 600} height={900} fill={night ? "#4a3a3a" : "#c9a27a"} />
    {Array.from({ length: Math.ceil((w + 600) / 140) }, (_, i) => <rect key={i} x={-300 + i * 140} y={G} width={4} height={900} fill="#000" opacity={0.12} />)}
    <rect x={-300} y={G} width={w + 600} height={12} fill={INK} />
  </g>
);
