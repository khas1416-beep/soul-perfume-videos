import React from "react";
import { INK } from "../almokalama/Toon";
import { FONT_AR } from "../fonts";

/* «الصوت» palette: night-garage teal + amber neon + coral */
export const NIGHT = "#0b2430";
export const NIGHT2 = "#123847";
export const TEAL = "#139a8f";
export const TEAL2 = "#0d6e67";
export const AMBER = "#ffb020";
export const CORAL = "#ff5e5b";
export const CREAM = "#fff3d6";
export const GREASE = "#1d1f24";
export const VIOLET = "#6c4ab6";
export const SKY = "#8fd3ff";

/** moroccan tea glass with mint */
export const TeaGlass: React.FC<{ x: number; y: number; s?: number; steam?: number; sec?: number }> = ({ x, y, s = 1, steam = 0, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {steam > 0 && [0, 1].map((k) => (
      <path key={k} d={`M${-8 + k * 16},-70 q${10 * Math.sin(sec * 3 + k)},-20 0,-40 q${-10 * Math.sin(sec * 3 + k)},-20 0,-40`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.5 * steam} strokeLinecap="round" />
    ))}
    <path d="M-26,-64 L26,-64 L20,0 L-20,0 Z" fill="#f6d36b" stroke={INK} strokeWidth={5} opacity={0.95} />
    <path d="M-24,-44 L24,-44 L20,0 L-20,0 Z" fill="#c9861a" opacity={0.8} />
    <path d="M-4,-70 q14,-12 22,4 q-12,6 -22,-4 Z" fill="#3cb371" stroke={INK} strokeWidth={3} />
    <path d="M-26,-64 L26,-64" stroke="#fff" strokeWidth={4} opacity={0.6} />
  </g>
);

/** wall pegboard with tool silhouettes */
export const Pegboard: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 600, h = 360 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx={12} fill="#d8a35a" stroke={INK} strokeWidth={7} />
    {Array.from({ length: Math.floor(w / 36) * Math.floor(h / 36) }, (_, i) => {
      const c = Math.floor(w / 36);
      return <circle key={i} cx={18 + (i % c) * 36} cy={18 + Math.floor(i / c) * 36} r={4} fill="#9b6a2c" />;
    })}
    {[0.12, 0.3, 0.5, 0.7, 0.88].map((k, i) => (
      <g key={i} transform={`translate(${k * w} ${h * 0.5}) rotate(${i * 13 - 20})`}>
        {i % 2 === 0 ? (
          <>
            <rect x={-9} y={-90} width={18} height={160} rx={8} fill="#c9d3dd" stroke={INK} strokeWidth={5} />
            <circle cx={0} cy={-96} r={26} fill="#c9d3dd" stroke={INK} strokeWidth={5} />
            <rect x={-10} y={-124} width={20} height={30} fill="#d8a35a" />
          </>
        ) : (
          <>
            <rect x={-12} y={-20} width={24} height={110} rx={8} fill={i === 1 ? CORAL : TEAL} stroke={INK} strokeWidth={5} />
            <rect x={-5} y={-110} width={10} height={95} fill="#c9d3dd" stroke={INK} strokeWidth={4} />
          </>
        )}
      </g>
    ))}
  </g>
);

/** hanging work bulb with light cone */
export const HangBulb: React.FC<{ x: number; y: number; len?: number; sec: number; on?: number; c?: string }> = ({ x, y, len = 200, sec, on = 1, c = AMBER }) => {
  const sw = Math.sin(sec * 1.6) * 4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sw})`}>
      {on > 0 && <path d={`M-30,${len + 30} L-420,${len + 1300} L420,${len + 1300} L30,${len + 30} Z`} fill={c} opacity={0.12 * on} />}
      <line x1={0} y1={0} x2={0} y2={len} stroke={INK} strokeWidth={6} />
      <rect x={-22} y={len - 10} width={44} height={30} rx={6} fill="#555" stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={len + 46} r={34} fill={on > 0 ? "#fff2b3" : "#aaa"} stroke={INK} strokeWidth={6} />
      {on > 0 && <circle cx={0} cy={len + 46} r={70} fill={c} opacity={0.25 * on} />}
    </g>
  );
};

export const Tire: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={90} ry={34} fill={GREASE} stroke={INK} strokeWidth={6} />
    <ellipse rx={40} ry={14} fill="#555" stroke={INK} strokeWidth={4} />
  </g>
);

/** chalkboard with an engine sketch drawn progressively */
export const Chalkboard: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-380} y={-240} width={760} height={480} rx={16} fill="#24443a" stroke="#7a5230" strokeWidth={22} />
    <g stroke="#f4f1e6" strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={1600} strokeDashoffset={1600 * (1 - Math.min(1, k))} opacity={0.9}>
      <rect x={-220} y={-120} width={260} height={180} rx={10} />
      <rect x={-180} y={-170} width={60} height={50} />
      <rect x={-80} y={-170} width={60} height={50} />
      <circle cx={-90} cy={-30} r={50} />
      <path d="M40,-40 L140,-40 L180,-90 M40,20 L160,20" />
      <path d="M-260,110 L260,110" />
    </g>
    <text x={200} y={-150} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={58} fill={AMBER} opacity={Math.min(1, k * 2)} direction="rtl">الموتور</text>
  </g>
);

/** big hand-held mirror frame (oval) */
export const WallMirror: React.FC<{ x: number; y: number; s?: number; id: string; children?: React.ReactNode; glow?: number }> = ({ x, y, s = 1, id, children, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <ellipse rx={420} ry={520} fill={CORAL} opacity={0.25 * glow} />}
    <defs><clipPath id={id}><ellipse rx={300} ry={400} /></clipPath></defs>
    <ellipse rx={345} ry={445} fill={AMBER} stroke={INK} strokeWidth={10} />
    <ellipse rx={300} ry={400} fill="#bfe3ee" stroke={INK} strokeWidth={6} />
    <g clipPath={`url(#${id})`}>
      {children}
      <path d="M-250,-220 L-110,-400 L-70,-400 L-210,-220 Z" fill="#fff" opacity={0.4} />
    </g>
  </g>
);

/** street sign board over the shop */
export const GarageSign: React.FC<{ x: number; y: number; s?: number; text: string; on?: number; sec?: number }> = ({ x, y, s = 1, text, on = 1, sec = 0 }) => {
  const fl = on * (0.85 + 0.15 * Math.sin(sec * 23) * Math.sin(sec * 7));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-330} y={-80} width={660} height={160} rx={24} fill={GREASE} stroke={INK} strokeWidth={10} />
      <rect x={-310} y={-60} width={620} height={120} rx={16} fill="none" stroke={AMBER} strokeWidth={6} opacity={0.4 + 0.6 * fl} />
      <text y={26} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill={AMBER} opacity={0.35 + 0.65 * fl} direction="rtl">{text}</text>
    </g>
  );
};

export const Spark: React.FC<{ x: number; y: number; sec: number; on?: number; seed?: number }> = ({ x, y, sec, on = 1, seed = 0 }) =>
  on <= 0 ? null : (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 10 }, (_, i) => {
        const p = (sec * 3 + i * 0.13 + seed) % 1;
        const a = i * 0.7 + seed;
        return <circle key={i} cx={Math.cos(a) * p * 120} cy={Math.sin(a) * p * 80 - p * 40 + p * p * 120} r={6 * (1 - p)} fill={i % 2 ? AMBER : "#fff"} opacity={on} />;
      })}
    </g>
  );
