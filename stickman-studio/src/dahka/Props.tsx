import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** «الضحكة» palette: Chefchaouen blues + kraft cardboard + hot pink laughter + lemon */
export const NIGHT = "#140e2b";
export const NIGHT2 = "#251a4d";
export const BLUE = "#3d7fd1";
export const SKY = "#9cc5f0";
export const PINK = "#ff4f8b";
export const LEMON = "#ffd23f";
export const KRAFT = "#c99a5e";
export const KRAFT2 = "#a77a43";
export const CHALK = "#f7f3ea";
export const MINT = "#56d6a8";

/** smartphone (optionally cracked / opened / glowing screen) */
export const Smartphone: React.FC<{ x: number; y: number; s?: number; r?: number; crack?: number; open?: number; on?: number; fixed?: number }> = ({
  x, y, s = 1, r = 0, crack = 0, open = 0, on = 0, fixed = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {fixed > 0 && <circle cx={0} cy={0} r={190} fill={MINT} opacity={0.28 * fixed} />}
    <rect x={-80} y={-150} width={160} height={300} rx={26} fill="#22232b" stroke={INK} strokeWidth={8} />
    <rect x={-66} y={-132} width={132} height={262} rx={14} fill={on > 0.5 ? "#7fd8ff" : "#2f3646"} />
    {on > 0.5 && <>
      {[0, 1, 2].map((i) => [0, 1, 2].map((k) => <rect key={`${i}${k}`} x={-50 + k * 38} y={-110 + i * 44} width={26} height={26} rx={7} fill={[PINK, LEMON, MINT, "#fff"][(i + k) % 4]} />))}
    </>}
    {open > 0 && (
      <g transform={`translate(${open * 120} ${-open * 30}) rotate(${open * 25})`}>
        <rect x={-66} y={-132} width={132} height={262} rx={14} fill="#3c4458" stroke={INK} strokeWidth={6} opacity={0.95} />
      </g>
    )}
    {open > 0 && <g opacity={open}>
      <rect x={-50} y={-100} width={100} height={70} rx={6} fill="#2e8b57" stroke={INK} strokeWidth={4} />
      <rect x={-30} y={-88} width={28} height={28} fill="#1b1b1f" />
      <rect x={6} y={-86} width={34} height={12} fill={LEMON} />
      <rect x={-50} y={0} width={100} height={110} rx={10} fill="#5a6478" stroke={INK} strokeWidth={4} />
      <text y={64} textAnchor="middle" fontFamily="Anton" fontSize={34} fill="#fff">+  -</text>
    </g>}
    {crack > 0 && (
      <g stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={crack}>
        <path d="M-20,-40 L-60,-120 M-20,-40 L40,-110 M-20,-40 L-62,20 M-20,-40 L30,10 L60,90 M30,10 L-10,110 M-62,20 L-40,80" />
      </g>
    )}
    <circle cx={0} cy={-140} r={5} fill="#555" />
  </g>
);

export const Screwdriver: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-6} y={-150} width={12} height={110} fill="#c9ced6" stroke={INK} strokeWidth={4} />
    <rect x={-20} y={-44} width={40} height={100} rx={16} fill={PINK} stroke={INK} strokeWidth={6} />
    <rect x={-8} y={-30} width={6} height={70} fill="#fff" opacity={0.5} />
  </g>
);

/** the hand-written cardboard sign "مصلح الهواتف" (optionally framed / torn) */
export const Cardboard: React.FC<{ x: number; y: number; s?: number; r?: number; write?: number; frame?: number; glow?: number; text?: string }> = ({
  x, y, s = 1, r = 0, write = 1, frame = 0, glow = 0, text = "مصلح الهواتف",
}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <circle r={420} fill={LEMON} opacity={0.22 * glow} />}
    {frame > 0 && <g opacity={frame}>
      <rect x={-330} y={-200} width={660} height={400} rx={10} fill="#8a5a2b" stroke={INK} strokeWidth={10} />
      <rect x={-300} y={-170} width={600} height={340} fill="#5c3a1a" />
      <rect x={-330} y={-200} width={660} height={22} fill="#d9a066" opacity={0.6} />
    </g>}
    <path d="M-270,-140 L262,-150 L275,138 L-262,146 Z" fill={KRAFT} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-150,-144 L-140,142 M110,-148 L120,140" stroke={KRAFT2} strokeWidth={5} opacity={0.6} />
    <path d="M200,-148 L272,-60 L270,-150 Z" fill={KRAFT2} opacity={0.5} />
    <g clipPath={undefined}>
      <text x={0} y={30} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={96} fill={INK} direction="rtl"
        style={{ clipPath: `inset(0 0 0 ${(1 - write) * 100}%)` }}>{text}</text>
    </g>
    <path d="M-200,80 Q0,110 200,76" stroke={PINK} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={`${write * 420} 420`} />
  </g>
);

/** desk lamp with a cone of warm light */
export const DeskLamp: React.FC<{ x: number; y: number; s?: number; on?: number; flicker?: number }> = ({ x, y, s = 1, on = 1, flicker = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && <path d="M-60,-250 L-330,120 L230,120 L50,-250 Z" fill="#ffd98a" opacity={(0.28 + flicker * 0.05) * on} />}
    <ellipse cx={0} cy={120} rx={80} ry={18} fill="#2c2c36" stroke={INK} strokeWidth={6} />
    <path d="M0,110 L60,-90 L-10,-220" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M0,110 L60,-90 L-10,-220" stroke="#5a6478" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-80,-200 L40,-300 L70,-240 Z" fill={PINK} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={-20} cy={-230} r={16} fill={on > 0 ? "#fff6c8" : "#888"} />
  </g>
);

/** Chefchaouen-blue house front with arched door (sign spot at the left) */
export const BlueHouse: React.FC<{ x: number; y: number; s?: number; tone?: string; door?: string; pots?: boolean }> = ({ x, y, s = 1, tone = BLUE, door = "#1d4f8f", pots = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-380} y={-900} width={760} height={900} fill={tone} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-380} y={-900 + i * 100} width={760} height={6} fill="#fff" opacity={0.08} />)}
    <path d="M-120,0 L-120,-330 Q0,-460 120,-330 L120,0 Z" fill={door} stroke={INK} strokeWidth={8} />
    <path d="M-150,0 L-150,-340 Q0,-500 150,-340 L150,0" fill="none" stroke="#fff" strokeWidth={10} opacity={0.7} />
    <circle cx={70} cy={-170} r={12} fill={LEMON} stroke={INK} strokeWidth={4} />
    <path d="M-300,-700 l0,-80 q60,-70 120,0 l0,80 Z M180,-700 l0,-80 q60,-70 120,0 l0,80 Z" fill={NIGHT2} stroke={INK} strokeWidth={6} />
    {pots && [-330, 330].map((px) => (
      <g key={px} transform={`translate(${px} -560)`}>
        <path d="M-34,0 L34,0 L24,50 L-24,50 Z" fill="#e2703a" stroke={INK} strokeWidth={5} />
        <circle cx={-14} cy={-12} r={16} fill={PINK} stroke={INK} strokeWidth={4} />
        <circle cx={14} cy={-18} r={14} fill={LEMON} stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
);

/** small phone-repair shop with a sign */
export const RepairShop: React.FC<{ x: number; y: number; s?: number; name?: string; glow?: number; phones?: number }> = ({ x, y, s = 1, name = "ياسين للهواتف", glow = 1, phones = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-360} y={-900} width={720} height={900} fill={CHALK} stroke={INK} strokeWidth={9} />
    {glow > 0 && <circle cx={0} cy={-780} r={330} fill={LEMON} opacity={0.3 * glow} />}
    <rect x={-320} y={-860} width={640} height={150} rx={22} fill={NIGHT} stroke={LEMON} strokeWidth={8} />
    <text y={-760} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill={LEMON} direction="rtl">{name}</text>
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d={`M${-380 + i * 95},-680 l95,0 l0,64 q-47.5,40 -95,0 Z`} fill={i % 2 ? "#fff" : BLUE} stroke={INK} strokeWidth={6} />
    ))}
    <rect x={-290} y={-590} width={580} height={590} fill="#2b3550" stroke={INK} strokeWidth={8} />
    {phones > 0 && [0, 1].map((r) => Array.from({ length: 5 }, (_, k) => (
      <rect key={`${r}${k}`} x={-250 + k * 104} y={-540 + r * 150} width={60} height={110} rx={12} fill={["#7fd8ff", PINK, LEMON, MINT, "#fff"][(k + r * 2) % 5]} stroke={INK} strokeWidth={5} />
    )))}
    <rect x={-290} y={-230} width={580} height={230} fill={KRAFT} stroke={INK} strokeWidth={8} />
    <rect x={-300} y={-250} width={600} height={30} fill="#e7d3b0" stroke={INK} strokeWidth={6} />
  </g>
);

/** big hand-drawn laughter text "هههه" (floating, mocking) */
export const Ha: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; o?: number; text?: string }> = ({ x, y, s = 1, r = 0, c = PINK, o = 1, text = "هههه" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <text textAnchor="middle" fontFamily={FONT_AR.title} fontSize={110} fill={c} stroke={INK} strokeWidth={10} paintOrder="stroke" direction="rtl">{text}</text>
  </g>
);

/** pointing hand (mocking finger) */
export const Finger: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#fff" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-90,-40 L60,-40 Q90,-40 90,-20 Q90,0 60,0 L10,0 L10,10 Q10,40 -20,40 L-90,40 Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-30,0 L-30,40 M-60,0 L-60,40" stroke={INK} strokeWidth={5} />
    <rect x={-140} y={-50} width={56} height={100} rx={10} fill={PINK} stroke={INK} strokeWidth={8} />
  </g>
);

/** window with neighbour silhouette frame */
export const Window: React.FC<{ x: number; y: number; w?: number; h?: number; lit?: number }> = ({ x, y, w = 220, h = 260, lit = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${-w / 2},${h / 2} L${-w / 2},${-h / 2 + 60} Q0,${-h / 2 - 50} ${w / 2},${-h / 2 + 60} L${w / 2},${h / 2} Z`} fill={lit ? "#ffe9a8" : NIGHT2} stroke={INK} strokeWidth={8} />
    <rect x={-w / 2 - 20} y={h / 2} width={w + 40} height={20} fill="#fff" stroke={INK} strokeWidth={6} />
  </g>
);
