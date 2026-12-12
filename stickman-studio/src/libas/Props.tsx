import React from "react";
import { INK } from "../almokalama/Toon";
import { FONT_AR } from "../fonts";

/* «اللباس» palette — marble bank hall: deep teal, brass, wine red; night navy for the hook; chalkboard green + warm sepia for the school flashback */
export const TEAL = "#12706f";
export const TEAL2 = "#0b4f4f";
export const TEAL3 = "#1d8f8c";
export const MARBLE = "#efe9dd";
export const MARBLE2 = "#d6ccb8";
export const BRASS = "#d9a43c";
export const WINE = "#9b1d3d";
export const WINE2 = "#6d1029";
export const NIGHT = "#0f1724";
export const NIGHT2 = "#1c2a40";
export const CHALK = "#2d5a45";
export const WOOD = "#9a6a3c";
export const WOOD2 = "#6e4724";
export const PAPER = "#fff8e6";
export const GOLD = "#ffd23f";
export const RED = "#e63946";
export const DJELLABA = "#8a6a4f";
export const PATCH = "#b89a72";

const ar = { direction: "rtl" as const, fontFamily: FONT_AR.title };

/** wall clock; `a` = minutes elapsed (drives both hands) */
export const WallClock: React.FC<{ x: number; y: number; s?: number; a: number; face?: string }> = ({ x, y, s = 1, a, face = "#fff" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={96} fill={BRASS} stroke={INK} strokeWidth={8} />
    <circle r={80} fill={face} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-68} x2={0} y2={i % 3 ? -60 : -52} stroke={INK} strokeWidth={i % 3 ? 4 : 7} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={0} y2={-40} stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${a * 0.5 + 300})`} />
    <line x1={0} y1={0} x2={0} y2={-62} stroke={RED} strokeWidth={5} strokeLinecap="round" transform={`rotate(${a * 6})`} />
    <circle r={9} fill={INK} />
  </g>
);

/** the bank hall: teal walls, brass cornice, tall arched windows with light shafts, columns, ticket display, marble floor */
export const BankHall: React.FC<{ w: number; G: number; sec: number; minutes?: number; light?: number; num?: number; clockX?: number }> = ({ w, G, sec, minutes = 0, light = 0, num = 47, clockX }) => {
  const cx = clockX ?? w / 2;
  return (
    <g>
      <rect x={-400} y={-400} width={w + 800} height={G + 400} fill={TEAL} />
      {/* wainscot */}
      <rect x={-400} y={G - 360} width={w + 800} height={360} fill={TEAL2} />
      <rect x={-400} y={G - 370} width={w + 800} height={16} fill={BRASS} />
      {/* cornice */}
      <rect x={-400} y={-400} width={w + 800} height={560} fill={TEAL2} />
      <rect x={-400} y={150} width={w + 800} height={22} fill={BRASS} />
      {Array.from({ length: Math.ceil((w + 800) / 60) }, (_, i) => <rect key={i} x={-400 + i * 60} y={172} width={30} height={22} fill={BRASS} opacity={0.7} />)}
      {/* arched windows with light shafts */}
      {Array.from({ length: Math.ceil(w / 520) + 1 }, (_, i) => {
        const x = 130 + i * 520;
        return (
          <g key={i}>
            <path d={`M${x},${G - 420} L${x},420 Q${x + 130},260 ${x + 260},420 L${x + 260},${G - 420} Z`} fill={light > 0.5 ? "#ffcf8a" : "#bfe6f2"} stroke={INK} strokeWidth={8} />
            <line x1={x + 130} y1={300} x2={x + 130} y2={G - 420} stroke={INK} strokeWidth={6} />
            <line x1={x} y1={(G + 420) / 2 - 200} x2={x + 260} y2={(G + 420) / 2 - 200} stroke={INK} strokeWidth={6} />
            <path d={`M${x},${G - 420} L${x + 260},${G - 420} L${x + 520 + light * 200},${G + 300} L${x + 160 + light * 200},${G + 300} Z`} fill={light > 0.5 ? "#ffb35c" : "#fff"} opacity={0.12} />
          </g>
        );
      })}
      {/* columns */}
      {Array.from({ length: Math.ceil(w / 520) + 1 }, (_, i) => {
        const x = 440 + i * 520;
        return (
          <g key={i}>
            <rect x={x - 40} y={190} width={80} height={G - 190} fill={MARBLE} stroke={INK} strokeWidth={7} />
            {[-20, 0, 20].map((d) => <line key={d} x1={x + d} y1={220} x2={x + d} y2={G - 40} stroke={MARBLE2} strokeWidth={6} />)}
            <rect x={x - 58} y={190} width={116} height={40} fill={BRASS} stroke={INK} strokeWidth={6} />
            <rect x={x - 58} y={G - 40} width={116} height={40} fill={BRASS} stroke={INK} strokeWidth={6} />
          </g>
        );
      })}
      {/* bank sign */}
      <rect x={w / 2 - 300} y={20} width={600} height={120} rx={14} fill={WINE} stroke={INK} strokeWidth={8} />
      <text x={w / 2} y={108} textAnchor="middle" {...ar} fontSize={78} fill={GOLD}>البنكة</text>
      {/* clock + ticket display */}
      <WallClock x={cx} y={600} s={1.0} a={minutes} />
      <g transform={`translate(${cx + 260} 600)`}>
        <rect x={-110} y={-60} width={220} height={120} rx={12} fill="#111" stroke={INK} strokeWidth={8} />
        <text x={0} y={28} textAnchor="middle" fontFamily="Anton" fontSize={84} fill="#ff4d4d">{String(num).padStart(3, "0")}</text>
      </g>
      {/* plant */}
      <g transform={`translate(${w - 120} ${G})`}>
        <rect x={-50} y={-110} width={100} height={110} fill={WINE} stroke={INK} strokeWidth={6} />
        {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={Math.sin(i * 1.7 + sec) * 4 + (i - 3) * 22} cy={-180 - (i % 3) * 40} rx={22} ry={70} fill="#2f8f4e" stroke={INK} strokeWidth={4} transform={`rotate(${(i - 3) * 18} ${(i - 3) * 22} -150)`} />)}
      </g>
      {/* marble floor */}
      <rect x={-400} y={G} width={w + 800} height={900} fill={MARBLE} />
      <rect x={-400} y={G - 6} width={w + 800} height={12} fill={INK} />
      {Array.from({ length: Math.ceil((w + 800) / 160) }, (_, i) =>
        [0, 1, 2].map((r) => ((i + r) % 2 ? null : <rect key={`${i}-${r}`} x={-400 + i * 160} y={G + 6 + r * 150} width={160} height={150} fill={MARBLE2} opacity={0.75} />)),
      )}
      {light > 0 && <rect x={-400} y={-400} width={w + 800} height={G + 1300} fill="#ff9a3c" opacity={0.14 * light} />}
    </g>
  );
};

/** counter + glass partition, drawn IN FRONT of the clerk (top at G-330) */
export const Desk: React.FC<{ x: number; G: number; label?: string; glass?: boolean }> = ({ x, G, label = "الكيشي 3", glass = true }) => (
  <g>
    {glass && <rect x={x - 270} y={G - 760} width={540} height={430} fill="#cfefff" opacity={0.22} stroke="#8cc4d6" strokeWidth={6} />}
    <rect x={x - 290} y={G - 350} width={580} height={36} fill={MARBLE} stroke={INK} strokeWidth={7} />
    <rect x={x - 270} y={G - 314} width={540} height={314} fill={WINE} stroke={INK} strokeWidth={7} />
    <rect x={x - 240} y={G - 280} width={480} height={14} fill={BRASS} />
    <rect x={x - 150} y={G - 220} width={300} height={90} rx={12} fill={BRASS} stroke={INK} strokeWidth={6} />
    <text x={x} y={G - 155} textAnchor="middle" {...ar} fontSize={56} fill={WINE2}>{label}</text>
  </g>
);

/** computer monitor standing on the desk */
export const Monitor: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-20} y={-40} width={40} height={40} fill="#444" stroke={INK} strokeWidth={5} />
    <rect x={-110} y={-190} width={220} height={150} rx={10} fill="#222" stroke={INK} strokeWidth={7} />
    <rect x={-96} y={-176} width={192} height={122} rx={4} fill={glow ? "#7fe0ff" : "#3a6d8c"} />
    {[0, 1, 2].map((i) => <rect key={i} x={-80} y={-160 + i * 34} width={120 - i * 30} height={14} rx={7} fill="#fff" opacity={0.5} />)}
  </g>
);

/** row of waiting chairs; seat top at G-seat. Backs are drawn separately (behind the sitter) with `back` */
export const Chairs: React.FC<{ x: number; G: number; n?: number; c?: string; seat?: number; part?: "back" | "seat" | "all" }> = ({ x, G, n = 3, c = WINE, seat = 100, part = "all" }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const cx = x + i * 210;
      return (
        <g key={i}>
          {part !== "seat" && <rect x={cx - 85} y={G - seat - 210} width={170} height={200} rx={18} fill={c} stroke={INK} strokeWidth={6} />}
          {part !== "back" && (
            <g>
              <rect x={cx - 95} y={G - seat - 10} width={190} height={30} rx={10} fill={c} stroke={INK} strokeWidth={6} />
              <line x1={cx - 70} y1={G - seat + 20} x2={cx - 80} y2={G} stroke={INK} strokeWidth={10} />
              <line x1={cx + 70} y1={G - seat + 20} x2={cx + 80} y2={G} stroke={INK} strokeWidth={10} />
            </g>
          )}
        </g>
      );
    })}
  </g>
);

/** coffee cup with steam */
export const Cup: React.FC<{ x: number; y: number; s?: number; sec: number }> = ({ x, y, s = 1, sec }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={60} ry={14} fill="#fff" stroke={INK} strokeWidth={5} />
    <path d="M-40,-60 L40,-60 L32,0 L-32,0 Z" fill="#fff" stroke={INK} strokeWidth={6} />
    <path d="M40,-48 q30,4 22,26 q-6,14 -26,10" fill="none" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-60} rx={40} ry={8} fill="#6b3b1d" stroke={INK} strokeWidth={4} />
    {[0, 1].map((i) => <path key={i} d={`M${-12 + i * 24},-76 q${10 * Math.sin(sec * 5 + i)},-20 0,-40 q${-10 * Math.sin(sec * 5 + i)},-20 0,-40`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.7} strokeLinecap="round" />)}
  </g>
);

/** identity card; reveal 0..1 slides the name in */
export const IdCard: React.FC<{ x: number; y: number; s?: number; r?: number; reveal?: number; glow?: number }> = ({ x, y, s = 1, r = 0, reveal = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <rect x={-300} y={-200} width={600} height={400} rx={60} fill={GOLD} opacity={0.35 * glow} />}
    <rect x={-260} y={-160} width={520} height={320} rx={26} fill="#dff3e4" stroke={INK} strokeWidth={8} />
    <rect x={-260} y={-160} width={520} height={70} rx={26} fill={TEAL} stroke={INK} strokeWidth={8} />
    <text x={0} y={-108} textAnchor="middle" {...ar} fontSize={44} fill="#fff">بطاقة التعريف</text>
    {/* photo */}
    <rect x={110} y={-70} width={120} height={150} rx={10} fill="#fff" stroke={INK} strokeWidth={5} />
    <circle cx={170} cy={-10} r={36} fill="#fff" stroke={INK} strokeWidth={5} />
    <path d="M140,4 Q170,50 200,4 Q170,30 140,4 Z" fill={INK} opacity={0.85} />
    <rect x={140} y={-30} width={60} height={14} rx={7} fill="none" stroke={INK} strokeWidth={4} />
    <path d="M120,80 Q170,30 220,80 Z" fill={DJELLABA} stroke={INK} strokeWidth={4} />
    {/* name */}
    <clipPath id="idname"><rect x={90 - 340 * reveal} y={-70} width={340 * reveal} height={110} /></clipPath>
    <text x={-80} y={20} textAnchor="middle" {...ar} fontSize={62} fill={INK} clipPath="url(#idname)">عبد السلام</text>
    <rect x={-230} y={52} width={300} height={16} rx={8} fill="#9cc7a8" />
    <rect x={-230} y={92} width={220} height={16} rx={8} fill="#9cc7a8" />
  </g>
);

/** school notebook (كناش) */
export const Notebook: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#3d7fd1" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-95} width={140} height={190} rx={8} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-70} y={-95} width={22} height={190} fill="#fff" opacity={0.3} />
    <rect x={-40} y={-40} width={100} height={60} rx={6} fill="#fff" stroke={INK} strokeWidth={4} />
    <text x={10} y={2} textAnchor="middle" {...ar} fontSize={34} fill={INK}>كناش</text>
  </g>
);

/** classroom: chalkboard, school clock, windows, warm walls; `write` reveals the letters */
export const Classroom: React.FC<{ w: number; G: number; sec: number; write?: number }> = ({ w, G, sec, write = 1 }) => {
  const letters = ["أ", "ب", "ت", "ث", "ج"];
  return (
    <g>
      <rect x={-400} y={-400} width={w + 800} height={G + 400} fill="#e9c98f" />
      <rect x={-400} y={G - 300} width={w + 800} height={300} fill="#c9925a" />
      <rect x={-400} y={G - 306} width={w + 800} height={12} fill={WOOD2} />
      {/* chalkboard */}
      <rect x={w / 2 - 420} y={380} width={840} height={520} rx={10} fill={WOOD} stroke={INK} strokeWidth={8} />
      <rect x={w / 2 - 395} y={405} width={790} height={470} fill={CHALK} />
      {letters.map((l, i) => {
        const k = Math.max(0, Math.min(1, write * letters.length - i));
        return <text key={i} x={w / 2 + 300 - i * 150} y={640} textAnchor="middle" {...ar} fontSize={150} fill="#f4f4ea" opacity={k}>{l}</text>;
      })}
      {write > 0.9 && <text x={w / 2} y={820} textAnchor="middle" {...ar} fontSize={90} fill={GOLD}>اقرأ</text>}
      <rect x={w / 2 - 395} y={872} width={790} height={20} fill={WOOD2} />
      {/* window */}
      <rect x={-260} y={420} width={300} height={380} fill="#bfe6f2" stroke={INK} strokeWidth={8} />
      <line x1={-110} y1={420} x2={-110} y2={800} stroke={INK} strokeWidth={6} />
      <circle cx={-170} cy={520} r={40} fill="#fff2b0" opacity={0.9} />
      <WallClock x={w - 60} y={330} s={0.8} a={sec * 2} face="#fff8e6" />
      {/* floor */}
      <rect x={-400} y={G} width={w + 800} height={900} fill="#b07a46" />
      <rect x={-400} y={G - 6} width={w + 800} height={12} fill={INK} />
      {Array.from({ length: Math.ceil((w + 800) / 120) }, (_, i) => <line key={i} x1={-400 + i * 120} y1={G} x2={-400 + i * 120 - 200} y2={G + 900} stroke="#9a683a" strokeWidth={5} />)}
    </g>
  );
};

/** small school desk drawn in front of a seated kid (top at G-190) */
export const SchoolDesk: React.FC<{ x: number; G: number }> = ({ x, G }) => (
  <g>
    <rect x={x - 130} y={G - 200} width={260} height={30} rx={6} fill={WOOD} stroke={INK} strokeWidth={6} />
    <rect x={x - 115} y={G - 170} width={230} height={70} fill={WOOD2} stroke={INK} strokeWidth={6} />
    <line x1={x - 100} y1={G - 100} x2={x - 100} y2={G} stroke={INK} strokeWidth={10} />
    <line x1={x + 100} y1={G - 100} x2={x + 100} y2={G} stroke={INK} strokeWidth={10} />
  </g>
);
