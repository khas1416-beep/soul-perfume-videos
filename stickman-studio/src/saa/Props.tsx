import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** «الساعة» props — brass & plum palette */
export const PLUM = "#2c1838";
export const PLUM2 = "#4a2a5e";
export const BRASS = "#e0a84a";
export const BRASS2 = "#b07a2a";
export const MINT = "#6fe3c1";
export const CORAL = "#ff6b5a";
export const IVORY = "#fff6e6";

const hand = (len: number, ang: number, w: number, c = INK) => (
  <line x1={0} y1={0} x2={Math.sin((ang * Math.PI) / 180) * len} y2={-Math.cos((ang * Math.PI) / 180) * len} stroke={c} strokeWidth={w} strokeLinecap="round" />
);

/** grandpa's pocket watch; `run` = seconds the hands have been moving (0 = stopped) */
export const PocketWatch: React.FC<{ x: number; y: number; s?: number; r?: number; run?: number; glow?: number; chain?: boolean }> = ({ x, y, s = 1, r = 0, run = 0, glow = 0, chain = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <circle r={150} fill="#ffe9a8" opacity={0.35 * glow} />}
    {glow > 0 && Array.from({ length: 12 }, (_, i) => (
      <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.5236) * 190} y2={Math.sin(i * 0.5236) * 190} stroke="#fff1b8" strokeWidth={10} opacity={0.35 * glow} transform={`rotate(${run * 20})`} />
    ))}
    {chain && <path d="M0,-108 q-40,-60 -90,-50 q-40,10 -50,60" fill="none" stroke={BRASS2} strokeWidth={7} strokeDasharray="10 6" />}
    <rect x={-16} y={-118} width={32} height={26} rx={6} fill={BRASS} stroke={INK} strokeWidth={6} />
    <circle cy={-124} r={12} fill="none" stroke={BRASS} strokeWidth={7} />
    <circle r={100} fill={BRASS} stroke={INK} strokeWidth={8} />
    <circle r={84} fill={IVORY} stroke={BRASS2} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, i) => (
      <line key={i} x1={0} y1={-72} x2={0} y2={i % 3 ? -64 : -58} stroke={INK} strokeWidth={i % 3 ? 4 : 7} transform={`rotate(${i * 30})`} />
    ))}
    {hand(40, 300 + run * 3, 8)}
    {hand(60, 60 + run * 36, 6)}
    {hand(66, 180 + run * 360, 3, CORAL)}
    <circle r={7} fill={INK} />
    <path d="M-60,-50 q20,-30 60,-36" stroke="#fff" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);

/** a wall clock for the watchmaker's shop */
export const ShopClock: React.FC<{ x: number; y: number; s?: number; sec: number; kind?: 0 | 1 | 2; c?: string; speed?: number; off?: number }> = ({ x, y, s = 1, sec, kind = 0, c = BRASS, speed = 1, off = 0 }) => {
  const a = off + sec * 360 * speed * 0.25;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {kind === 1 && <path d="M-70,-70 L0,-130 L70,-70 Z" fill="#8a4a2a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
      {kind === 2 && (
        <g>
          <rect x={-8} y={60} width={16} height={120} fill={c} stroke={INK} strokeWidth={4} />
          <g transform={`rotate(${Math.sin(sec * 3.2 + off) * 22} 0 60)`}>
            <line x1={0} y1={60} x2={0} y2={190} stroke={INK} strokeWidth={5} />
            <circle cy={200} r={22} fill={c} stroke={INK} strokeWidth={5} />
          </g>
        </g>
      )}
      {kind === 1 ? <rect x={-70} y={-70} width={140} height={140} rx={14} fill="#a65b33" stroke={INK} strokeWidth={6} /> : <circle r={72} fill={c} stroke={INK} strokeWidth={6} />}
      <circle r={54} fill={IVORY} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={0} cy={-44} r={i % 3 ? 2.5 : 4.5} fill={INK} transform={`rotate(${i * 30})`} />)}
      {hand(26, a / 12 + off, 6)}
      {hand(40, a, 4)}
      <circle r={5} fill={INK} />
    </g>
  );
};

/** wooden counter with a glass top (watchmaker) */
export const Counter: React.FC<{ x: number; y: number; w?: number; s?: number }> = ({ x, y, w = 700, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-w / 2} y={0} width={w} height={300} fill="#7a3f24" stroke={INK} strokeWidth={8} />
    {Array.from({ length: Math.floor(w / 140) }, (_, i) => <rect key={i} x={-w / 2 + 25 + i * 140} y={40} width={110} height={220} rx={10} fill="#8f4d2d" stroke={INK} strokeWidth={4} />)}
    <rect x={-w / 2 - 20} y={-24} width={w + 40} height={30} rx={6} fill="#a7e3ea" stroke={INK} strokeWidth={6} opacity={0.95} />
    <line x1={-w / 2} y1={-14} x2={-w / 2 + 120} y2={-14} stroke="#fff" strokeWidth={5} />
  </g>
);

/** hourglass: k = 0 full top … 1 all sand fell */
export const Hourglass: React.FC<{ x: number; y: number; s?: number; k: number; sec: number; label?: string }> = ({ x, y, s = 1, k, sec, label }) => {
  const top = 1 - k;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-190} y={-330} width={380} height={40} rx={12} fill="#7a3f24" stroke={INK} strokeWidth={8} />
      <rect x={-190} y={290} width={380} height={40} rx={12} fill="#7a3f24" stroke={INK} strokeWidth={8} />
      <line x1={-170} y1={-290} x2={-170} y2={290} stroke="#7a3f24" strokeWidth={16} />
      <line x1={170} y1={-290} x2={170} y2={290} stroke="#7a3f24" strokeWidth={16} />
      <defs>
        <clipPath id="hgTop"><path d="M-140,-290 L140,-290 Q140,-110 12,0 L-12,0 Q-140,-110 -140,-290 Z" /></clipPath>
        <clipPath id="hgBot"><path d="M-12,0 L12,0 Q140,110 140,290 L-140,290 Q-140,110 -12,0 Z" /></clipPath>
      </defs>
      <path d="M-140,-290 L140,-290 Q140,-110 12,0 L-12,0 Q-140,-110 -140,-290 Z" fill="#dff4f7" opacity={0.6} />
      <path d="M-12,0 L12,0 Q140,110 140,290 L-140,290 Q-140,110 -12,0 Z" fill="#dff4f7" opacity={0.6} />
      <rect x={-150} y={-290 + 290 * (1 - top)} width={300} height={290} fill={BRASS} clipPath="url(#hgTop)" />
      <path d={`M-150,290 L-150,${290 - 250 * k} Q0,${290 - 330 * k} 150,${290 - 250 * k} L150,290 Z`} fill={BRASS} clipPath="url(#hgBot)" />
      {k < 0.99 && <line x1={0} y1={0} x2={0} y2={290 - 300 * k} stroke={BRASS} strokeWidth={8} strokeDasharray="14 8" strokeDashoffset={-sec * 200} />}
      <path d="M-140,-290 L140,-290 Q140,-110 12,0 L-12,0 Q-140,-110 -140,-290 Z M-12,0 L12,0 Q140,110 140,290 L-140,290 Q-140,110 -12,0 Z" fill="none" stroke={INK} strokeWidth={8} />
      <path d="M-110,-260 Q-100,-150 -40,-80" stroke="#fff" strokeWidth={10} fill="none" opacity={0.7} strokeLinecap="round" />
      {label && <text x={0} y={-180} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={70} fill={INK} direction="rtl" opacity={top > 0.25 ? 1 : 0}>{label}</text>}
    </g>
  );
};

/** big phone with the "screen time" page; prog 0..1 fills bars; hours shown */
export const ScreenTime: React.FC<{ x: number; y: number; s?: number; r?: number; prog: number; hours: number; sec: number; off?: number }> = ({ x, y, s = 1, r = 0, prog, hours, sec, off = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-210} y={-400} width={420} height={800} rx={60} fill="#121216" stroke="#000" strokeWidth={8} />
    <rect x={-188} y={-372} width={376} height={744} rx={42} fill={off > 0 ? "#050507" : "#1c1530"} />
    {off < 1 && (
      <g opacity={1 - off}>
        <text x={0} y={-290} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={46} fill="#cfc3e8" direction="rtl">وقت الشاشة · البارح</text>
        <text x={0} y={-120} textAnchor="middle" fontFamily="Anton" fontSize={190} fill={CORAL}>{`${Math.floor(hours)}`}<tspan fontSize={80} fill="#fff">h</tspan></text>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const h = [60, 140, 90, 200, 260, 120, 300][i] * Math.min(1, Math.max(0, prog * 1.4 - i * 0.06));
          return <rect key={i} x={-150 + i * 46} y={200 - h} width={30} height={h} rx={8} fill={i === 6 ? CORAL : MINT} />;
        })}
        <line x1={-160} y1={204} x2={160} y2={204} stroke="#6b5a8a" strokeWidth={4} />
        {[["سوشيال", 0.45], ["ريلز", 0.3], ["فيديوهات", 0.25]].map(([n, w], i) => (
          <g key={i} transform={`translate(0 ${260 + i * 46})`}>
            <rect x={-150} y={-16} width={300 * (w as number) * Math.min(1, prog * 1.2)} height={22} rx={10} fill={[CORAL, BRASS, MINT][i]} />
            <text x={150} y={2} textAnchor="end" fontFamily={FONT_AR.body} fontWeight={800} fontSize={26} fill="#fff" direction="rtl">{n as string}</text>
          </g>
        ))}
      </g>
    )}
    <rect x={-50} y={-360} width={100} height={22} rx={11} fill="#000" />
    {off > 0 && off < 1 && <rect x={-188} y={-4 * (1 - off)} width={376} height={8 * (1 - off) + 2} fill="#fff" opacity={1 - off} />}
  </g>
);

/** glowing bedside digital clock */
export const DigiClock: React.FC<{ x: number; y: number; s?: number; text: string; c?: string }> = ({ x, y, s = 1, text, c = CORAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-70} width={300} height={140} rx={24} fill="#16121e" stroke={INK} strokeWidth={8} />
    <text x={0} y={36} textAnchor="middle" fontFamily="Anton" fontSize={100} fill={c} style={{ filter: `drop-shadow(0 0 12px ${c})` }}>{text}</text>
  </g>
);

/** cobweb growing in a corner; k 0..1 */
export const Cobweb: React.FC<{ x: number; y: number; s?: number; k: number; flip?: number }> = ({ x, y, s = 1, k, flip = 1 }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * flip} ${s})`} opacity={Math.min(1, k * 1.5)}>
      {[0, 22, 45, 68, 90].map((a, i) => <line key={i} x1={0} y1={0} x2={Math.cos((a * Math.PI) / 180) * 260 * k} y2={Math.sin((a * Math.PI) / 180) * 260 * k} stroke="#e8e2f0" strokeWidth={3} />)}
      {[0.3, 0.55, 0.8, 1].map((r, i) => (
        <path key={i} d={[0, 22, 45, 68, 90].map((a, j) => `${j ? "Q" + Math.cos(((a - 11) * Math.PI) / 180) * 240 * r * k * 0.86 + "," + Math.sin(((a - 11) * Math.PI) / 180) * 240 * r * k * 0.86 + " " : "M"}${Math.cos((a * Math.PI) / 180) * 240 * r * k},${Math.sin((a * Math.PI) / 180) * 240 * r * k}`).join(" ")}
          fill="none" stroke="#e8e2f0" strokeWidth={2.5} />
      ))}
    </g>
  );

/** a "غدا" rubber stamp */
export const Stamp: React.FC<{ x: number; y: number; s?: number; r?: number; text?: string; c?: string }> = ({ x, y, s = 1, r = -14, text = "غدا", c = CORAL }) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-130} y={-70} width={260} height={130} rx={18} fill="none" stroke={c} strokeWidth={12} />
      <text x={0} y={30} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={100} fill={c} direction="rtl">{text}</text>
    </g>
  );

/** task card (project / mom) */
export const TaskCard: React.FC<{ x: number; y: number; s?: number; r?: number; title: string; kind: "proj" | "mom" | "gym" }> = ({ x, y, s = 1, r = 0, title, kind }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-190} y={-230} width={380} height={460} rx={30} fill={IVORY} stroke={INK} strokeWidth={9} />
    <rect x={-190} y={-230} width={380} height={90} rx={30} fill={kind === "mom" ? CORAL : kind === "gym" ? MINT : BRASS} stroke={INK} strokeWidth={9} />
    <text x={0} y={-165} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={58} fill={INK} direction="rtl">{title}</text>
    {kind === "proj" && (
      <g>
        <rect x={-120} y={-100} width={240} height={170} rx={10} fill="#fff" stroke={INK} strokeWidth={6} />
        <polyline points="-100,50 -50,10 0,30 50,-40 100,-70" fill="none" stroke={MINT} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M80,-80 L104,-72 L92,-52" fill="none" stroke={MINT} strokeWidth={10} strokeLinecap="round" />
        <rect x={-120} y={100} width={240} height={20} rx={8} fill="#ddd" />
        <rect x={-120} y={140} width={160} height={20} rx={8} fill="#ddd" />
      </g>
    )}
    {kind === "mom" && (
      <g>
        <circle cx={0} cy={-10} r={80} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
        <path d="M-90,-20 Q-95,-110 0,-112 Q95,-110 90,-20 Q60,-80 0,-80 Q-60,-80 -90,-20 Z" fill="#8a3a6a" stroke={INK} strokeWidth={5} />
        <circle cx={-26} cy={-10} r={8} fill={INK} /><circle cx={26} cy={-10} r={8} fill={INK} />
        <path d="M-24,26 Q0,44 24,26" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <g transform="translate(110 120)"><rect x={-34} y={-56} width={68} height={112} rx={12} fill="#222" stroke={INK} strokeWidth={5} /><rect x={-26} y={-46} width={52} height={84} rx={6} fill={CORAL} /><text y={12} textAnchor="middle" fontFamily="Anton" fontSize={40} fill="#fff">3</text></g>
      </g>
    )}
  </g>
);
