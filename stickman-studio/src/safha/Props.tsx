import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** «الصفحة 7» palette: deep petrol teal + coral + sunflower + paper (office noir) */
export const DEEP = "#0b2730";
export const DEEP2 = "#123d48";
export const PETROL = "#1d5c68";
export const CORAL = "#ff5e5b";
export const SUN = "#ffd23f";
export const PAPER = "#fdf6e9";
export const MINT = "#bfeee0";
export const GLASS = "#bfe9f2";
export const NAVY = "#26355d";
export const TURQ = "#2ec4b6";

/** a loose report page (flying/spinning) */
export const Page: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number; o?: number }> = ({ x, y, s = 1, r = 0, n, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-70,-95 L45,-95 L70,-70 L70,95 L-70,95 Z" fill={PAPER} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M45,-95 L45,-70 L70,-70" fill="#e8dcc4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-55, -30, -5, 20].map((yy, i) => <rect key={yy} x={-50} y={yy} width={i % 2 ? 70 : 100} height={9} rx={4} fill="#c9bfae" />)}
    <rect x={-50} y={42} width={22} height={34} fill={TURQ} stroke={INK} strokeWidth={3} />
    <rect x={-20} y={28} width={22} height={48} fill={CORAL} stroke={INK} strokeWidth={3} />
    <rect x={10} y={52} width={22} height={24} fill={SUN} stroke={INK} strokeWidth={3} />
    {n !== undefined && <text x={50} y={86} textAnchor="middle" fontFamily="Anton" fontSize={26} fill={INK}>{n}</text>}
  </g>
);

/** the report folder with a name label */
export const Report: React.FC<{ x: number; y: number; s?: number; r?: number; name?: string; glow?: number }> = ({ x, y, s = 1, r = 0, name = "حمزة", glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <circle r={170} fill={SUN} opacity={0.3 * glow} />}
    <rect x={-92} y={-120} width={184} height={240} rx={12} fill={TURQ} stroke={INK} strokeWidth={7} />
    <rect x={-92} y={-120} width={30} height={240} rx={8} fill="#1f9e95" stroke={INK} strokeWidth={5} />
    <rect x={-48} y={-80} width={120} height={60} rx={8} fill={PAPER} stroke={INK} strokeWidth={4} />
    <text x={12} y={-40} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={32} fill={INK} direction="rtl">تقرير</text>
    <rect x={-48} y={10} width={120} height={50} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />
    <text x={12} y={46} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={32} fill={CORAL} direction="rtl">{name}</text>
  </g>
);

/** laptop seen from the side-front, progress bar 0..1 */
export const Laptop: React.FC<{ x: number; y: number; s?: number; prog?: number; glow?: number; sec?: number }> = ({ x, y, s = 1, prog = 0, glow = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <path d="M-150,-230 L-420,140 L380,140 L150,-230 Z" fill={GLASS} opacity={0.12 * glow} />}
    <rect x={-160} y={-250} width={320} height={210} rx={16} fill="#2a2f3a" stroke={INK} strokeWidth={8} />
    <rect x={-142} y={-232} width={284} height={174} rx={8} fill={glow > 0 ? "#dff7ff" : "#3a4252"} />
    {glow > 0 && <>
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-122} y={-214 + i * 22} width={(i % 2 ? 160 : 230) * Math.min(1, Math.max(0, prog * 5 - i))} height={10} rx={5} fill="#8aa4b2" />)}
      <rect x={-122} y={-96} width={244} height={22} rx={11} fill="#fff" stroke={INK} strokeWidth={3} />
      <rect x={-122} y={-96} width={244 * prog} height={22} rx={11} fill={TURQ} />
      {Math.sin(sec * 8) > 0 && <rect x={-122 + 230 * Math.min(1, prog * 1.2)} y={-140} width={4} height={22} fill={INK} />}
    </>}
    <path d="M-190,-40 L190,-40 L215,-10 L-215,-10 Z" fill="#9aa4b2" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  </g>
);

/** coffee mug */
export const Mug: React.FC<{ x: number; y: number; s?: number; c?: string; steam?: number; sec?: number }> = ({ x, y, s = 1, c = CORAL, steam = 0, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {steam > 0 && [0, 1].map((i) => <path key={i} d={`M${-12 + i * 24},-70 q12,-18 0,-34 q-12,-16 0,-34`} stroke="#cfd8dc" strokeWidth={6} fill="none" opacity={0.5 + 0.4 * Math.sin(sec * 4 + i)} />)}
    <rect x={-34} y={-56} width={68} height={60} rx={10} fill={c} stroke={INK} strokeWidth={6} />
    <path d="M34,-42 q28,0 24,22 q-4,14 -24,12" fill="none" stroke={INK} strokeWidth={7} />
  </g>
);

/** night skyline for the window */
export const Skyline: React.FC<{ w?: number; base: number; sec: number; day?: boolean }> = ({ w = 1100, base, sec, day = false }) => (
  <g>
    {Array.from({ length: Math.ceil(w / 120) + 1 }, (_, i) => {
      const h = 220 + ((i * 173) % 300);
      const x = -40 + i * 120;
      return (
        <g key={i}>
          <rect x={x} y={base - h} width={110} height={h} fill={day ? (i % 2 ? "#8fb8c6" : "#a7cbd6") : (i % 2 ? "#163947" : "#1b4555")} stroke={day ? "#6d97a6" : "#0a1e26"} strokeWidth={4} />
          {Array.from({ length: Math.floor(h / 50) }, (_, r) => [0, 1, 2].map((c) => {
            const on = !day && Math.sin(i * 7 + r * 3 + c * 5 + Math.floor(sec * 0.7)) > 0.1;
            return <rect key={`${r}${c}`} x={x + 14 + c * 32} y={base - h + 18 + r * 50} width={18} height={24} fill={day ? "#d9eef5" : on ? SUN : "#0f2a35"} opacity={day ? 0.8 : on ? 0.9 : 1} />;
          }))}
        </g>
      );
    })}
  </g>
);

/** office cubicle partition with pinned notes */
export const Cubicle: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 420, c = "#7fb3a8" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-300} width={w} height={300} rx={10} fill={c} stroke={INK} strokeWidth={7} />
    <rect x={-w / 2} y={-312} width={w} height={22} rx={8} fill="#5d8f85" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => <rect key={i} x={-w / 2 + 40 + i * 80} y={-250 + (i % 2) * 30} width={56} height={56} fill={[SUN, CORAL, MINT][i]} stroke={INK} strokeWidth={4} transform={`rotate(${(i - 1) * 6} ${-w / 2 + 68 + i * 80} ${-222})`} />)}
  </g>
);

/** projector screen: mode 0 cover with name, 1 page 7 with question, 2 bar chart growing */
export const Screen: React.FC<{ x: number; y: number; s?: number; mode: number; name?: string; grow?: number; flip?: number }> = ({ x, y, s = 1, mode, name = "كريم", grow = 1, flip = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-330} y={-250} width={660} height={20} rx={8} fill="#5a6478" stroke={INK} strokeWidth={5} />
    <rect x={-310} y={-232} width={620} height={410} fill="#fff" stroke={INK} strokeWidth={8} />
    {mode === 0 && (
      <g>
        <rect x={-270} y={-190} width={540} height={110} rx={14} fill={TURQ} stroke={INK} strokeWidth={5} />
        <text x={0} y={-112} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={74} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke" direction="rtl">التقرير</text>
        <text x={0} y={10} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={52} fill={INK} direction="rtl">من إعداد:</text>
        <g transform={`translate(0 95) scale(1 ${Math.max(0.02, Math.abs(1 - 2 * flip))}) translate(0 -95)`}>
          <rect x={-170} y={40} width={340} height={110} rx={16} fill={flip > 0.5 ? TURQ : CORAL} stroke={INK} strokeWidth={6} />
          <text x={0} y={122} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke" direction="rtl">{name}</text>
        </g>
      </g>
    )}
    {mode === 1 && (
      <g>
        <text x={-170} y={60} textAnchor="middle" fontFamily="Anton" fontSize={300} fill={CORAL} stroke={INK} strokeWidth={10} paintOrder="stroke">7</text>
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-20} y={-170 + i * 50} width={i % 2 ? 180 : 260} height={18} rx={9} fill="#c9bfae" />)}
        <circle cx={150} cy={95} r={50} fill="none" stroke={CORAL} strokeWidth={8} />
      </g>
    )}
    {mode === 2 && (
      <g>
        <line x1={-250} y1={140} x2={260} y2={140} stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => {
          const h = [120, 190, 250, 330][i] * Math.min(1, Math.max(0, grow * 4 - i));
          return <rect key={i} x={-220 + i * 120} y={140 - h} width={80} height={h} fill={[TURQ, SUN, CORAL, TURQ][i]} stroke={INK} strokeWidth={5} />;
        })}
        <path d={`M-180,${80} L-60,${20} L60,${-40} L180,${-120}`} stroke={INK} strokeWidth={8} fill="none" strokeDasharray={`${grow * 520} 520`} strokeLinecap="round" />
      </g>
    )}
  </g>
);

/** meeting table (side) */
export const MeetTable: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 700 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={34} rx={10} fill="#e9e2d2" stroke={INK} strokeWidth={7} />
    <rect x={-w / 2 + 40} y={34} width={30} height={240} fill="#5a6478" stroke={INK} strokeWidth={5} />
    <rect x={w / 2 - 70} y={34} width={30} height={240} fill="#5a6478" stroke={INK} strokeWidth={5} />
  </g>
);

/** sticky note */
export const Sticky: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; text?: string }> = ({ x, y, s = 1, r = 0, c = SUN, text = "عاجل" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-60} width={120} height={120} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M30,60 L60,30 L60,60 Z" fill="rgba(0,0,0,0.15)" />
    <text y={14} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={40} fill={INK} direction="rtl">{text}</text>
  </g>
);

/** glowing bulb (idea in the head) */
export const Bulb: React.FC<{ x: number; y: number; s?: number; glow?: number; sec?: number }> = ({ x, y, s = 1, glow = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={150} fill={SUN} opacity={0.18 * glow * (0.85 + 0.15 * Math.sin(sec * 5))} />
    <circle r={90} fill={SUN} opacity={0.25 * glow} />
    <circle r={54} fill={glow > 0.2 ? "#fff3b0" : "#ddd"} stroke={INK} strokeWidth={7} />
    <path d="M-16,10 L-6,-14 L6,10 L16,-14" stroke={CORAL} strokeWidth={5} fill="none" strokeLinejoin="round" />
    <rect x={-24} y={46} width={48} height={34} rx={6} fill="#9aa4ad" stroke={INK} strokeWidth={6} />
    {glow > 0.2 && Array.from({ length: 8 }, (_, k) => <line key={k} x1={0} y1={-80} x2={0} y2={-112} stroke={SUN} strokeWidth={9} strokeLinecap="round" transform={`rotate(${k * 45})`} />)}
  </g>
);

/** frost/ice crystal for the freeze moment */
export const Frost: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} stroke="#e8fbff" strokeWidth={7} strokeLinecap="round">
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <line x1={0} y1={-60} x2={0} y2={60} />
        <line x1={0} y1={-36} x2={-16} y2={-52} /><line x1={0} y1={-36} x2={16} y2={-52} />
        <line x1={0} y1={36} x2={-16} y2={52} /><line x1={0} y1={36} x2={16} y2={52} />
      </g>
    ))}
  </g>
);

/** office door with a small window */
export const OfficeDoor: React.FC<{ x: number; y: number; c?: string; label?: string }> = ({ x, y, c = PETROL, label }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-110} y={-520} width={220} height={520} fill={c} stroke={INK} strokeWidth={8} />
    <rect x={-60} y={-460} width={120} height={150} rx={8} fill={GLASS} stroke={INK} strokeWidth={6} />
    <circle cx={80} cy={-250} r={12} fill={SUN} stroke={INK} strokeWidth={4} />
    {label && <><rect x={-80} y={-290} width={160} height={50} rx={8} fill={PAPER} stroke={INK} strokeWidth={4} />
      <text y={-254} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={32} fill={INK} direction="rtl">{label}</text></>}
  </g>
);

/** water cooler */
export const Cooler: React.FC<{ x: number; y: number; s?: number; sec?: number }> = ({ x, y, s = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-260} width={120} height={260} rx={12} fill="#e9eef2" stroke={INK} strokeWidth={7} />
    <path d="M-50,-260 Q-60,-420 0,-420 Q60,-420 50,-260 Z" fill="#9fdcf0" stroke={INK} strokeWidth={7} opacity={0.9} />
    <circle cx={-10 + Math.sin(sec * 2) * 8} cy={-330 + ((sec * 60) % 80)} r={8} fill="#fff" opacity={0.8} />
    <rect x={-20} y={-200} width={40} height={20} fill={CORAL} stroke={INK} strokeWidth={4} />
  </g>
);
