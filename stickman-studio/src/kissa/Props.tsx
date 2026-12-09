import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** «الكيسة» palette: night-market navy + tomato + mustard + cream + cyan, neighbour in teal */
export const NAVY = "#14213d";
export const NAVY2 = "#23345e";
export const TOMATO = "#e63946";
export const MUSTARD = "#ffb703";
export const CREAM = "#fdf0d5";
export const CYAN = "#8ecae6";
export const TEAL = "#2a9d8f";

/** cash register («الكيسة»): drawer slides out, bills inside shrink with `fill` */
export const Register: React.FC<{ x: number; y: number; s?: number; open?: number; fill?: number; display?: string; glow?: number; r?: number }> = ({
  x, y, s = 1, open = 0, fill = 1, display = "0.00", glow = 0, r = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <circle cx={0} cy={-60} r={320} fill={MUSTARD} opacity={0.25 * glow} />}
    {/* drawer */}
    <g transform={`translate(0 ${open * 110})`}>
      <rect x={-200} y={40} width={400} height={110} rx={12} fill="#c9ccd6" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 4 }, (_, i) => {
        const h = 70 * Math.max(0, Math.min(1, fill * 4 - i * 0.6));
        return <rect key={i} x={-176 + i * 92} y={140 - h - 8} width={76} height={h} rx={6} fill={i % 2 ? "#7fd18b" : "#4f8fd8"} stroke={INK} strokeWidth={4} />;
      })}
      <rect x={-40} y={128} width={80} height={14} rx={7} fill={INK} />
    </g>
    {/* body */}
    <path d="M-230,60 L-200,-120 L200,-120 L230,60 Z" fill={TOMATO} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    {Array.from({ length: 3 }, (_, rr) => Array.from({ length: 5 }, (_, c) => (
      <rect key={`${rr}-${c}`} x={-150 + c * 62} y={-90 + rr * 46} width={46} height={32} rx={6} fill={rr === 2 && c === 4 ? MUSTARD : CREAM} stroke={INK} strokeWidth={4} />
    )))}
    {/* display */}
    <rect x={-120} y={-240} width={240} height={110} rx={14} fill={NAVY} stroke={INK} strokeWidth={8} />
    <rect x={-100} y={-222} width={200} height={74} rx={8} fill="#0b3b2e" />
    <text x={0} y={-168} textAnchor="middle" fontFamily="Anton" fontSize={52} fill="#6cff9e">{display}</text>
    <rect x={-20} y={-130} width={40} height={14} fill={INK} />
  </g>
);

/** snack front with striped awning, price board and rolling shutter */
export const Snack: React.FC<{ x: number; y: number; s?: number; name?: string; price?: string; shut?: number; stripe?: string; wall?: string; night?: number; glow?: number; priceRed?: boolean }> = ({
  x, y, s = 1, name = "سناك حمزة", price = "25", shut = 0, stripe = TOMATO, wall = CREAM, night = 0, glow = 1, priceRed,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-340} y={-860} width={680} height={860} fill={wall} stroke={INK} strokeWidth={9} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-340} y={-860 + i * 54} width={680} height={5} fill="#000" opacity={0.05} />)}
    {glow > 0 && night > 0 && <ellipse cx={0} cy={-250} rx={420} ry={330} fill="#ffd98a" opacity={0.28 * glow * night} />}
    {/* sign */}
    <rect x={-300} y={-830} width={600} height={140} rx={22} fill={INK} stroke={MUSTARD} strokeWidth={7} />
    <text x={0} y={-730} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={92} fill={MUSTARD} direction="rtl">{name}</text>
    {/* awning */}
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d={`M${-360 + i * 90},-660 l90,0 l0,74 q-45,44 -90,0 Z`} fill={i % 2 ? "#fff" : stripe} stroke={INK} strokeWidth={6} />
    ))}
    {/* opening */}
    <rect x={-270} y={-540} width={540} height={540} fill={night > 0.5 ? "#3a2a1a" : "#6b4428"} stroke={INK} strokeWidth={8} />
    {/* grill + hanging lamps */}
    {[-150, 0, 150].map((lx, i) => (
      <g key={i}><line x1={lx} y1={-540} x2={lx} y2={-470} stroke={INK} strokeWidth={5} /><path d={`M${lx - 34},-440 Q${lx},-490 ${lx + 34},-440 Z`} fill={MUSTARD} stroke={INK} strokeWidth={5} /></g>
    ))}
    <rect x={-240} y={-260} width={480} height={34} fill="#9aa4ad" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-220 + i * 76} y={-292} width={56} height={30} rx={12} fill="#c8632f" stroke={INK} strokeWidth={4} />)}
    {/* counter */}
    <rect x={-300} y={-200} width={600} height={200} fill={stripe} stroke={INK} strokeWidth={8} />
    <rect x={-300} y={-215} width={600} height={30} fill="#d9d2c0" stroke={INK} strokeWidth={6} />
    {/* rolling shutter */}
    <rect x={-272} y={-540} width={544} height={540 * shut} fill="#8d98a3" stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.floor((shut * 540) / 30) }, (_, i) => <line key={i} x1={-272} y1={-540 + 30 + i * 30} x2={272} y2={-540 + 30 + i * 30} stroke="#66717c" strokeWidth={5} />)}
    {/* price board */}
    <g transform="translate(260 -470) rotate(6)">
      <rect x={-90} y={-70} width={180} height={150} rx={14} fill="#fff" stroke={INK} strokeWidth={7} />
      <text x={0} y={10} textAnchor="middle" fontFamily="Anton" fontSize={84} fill={priceRed ? TOMATO : INK}>{price}</text>
      <text x={0} y={60} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={40} fill={INK} direction="rtl">درهم</text>
    </g>
  </g>
);

/** sandwich (bocadillo) */
export const Sandwich: React.FC<{ x: number; y: number; s?: number; r?: number; bite?: number }> = ({ x, y, s = 1, r = 0, bite = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-110,0 Q-110,-50 0,-52 Q110,-50 110,0 Z" fill="#e0a458" stroke={INK} strokeWidth={6} />
    <path d="M-104,2 L104,2 L96,18 L-96,18 Z" fill="#7fd34e" stroke={INK} strokeWidth={4} />
    <path d="M-100,18 L100,18 L92,34 L-92,34 Z" fill={TOMATO} stroke={INK} strokeWidth={4} />
    <path d="M-110,34 Q-110,62 0,64 Q110,62 110,34 Z" fill="#e0a458" stroke={INK} strokeWidth={6} />
    {bite > 0 && <circle cx={110} cy={0} r={46 * bite} fill="#fff" opacity={0} />}
  </g>
);

/** the red credit notebook («الكارني»), open, with names + amounts written in */
export const Carnet: React.FC<{ x: number; y: number; s?: number; r?: number; rows?: number; thick?: number; glow?: number; total?: string; mine?: number }> = ({
  x, y, s = 1, r = 0, rows = 4, thick = 0, glow = 0, total, mine = 0,
}) => {
  const names: [string, string][] = [["سمير", "45"], ["العربي", "60"], ["يونس", "30"], ["رشيد", "80"], ["أنا", "؟"], ["حميد", "25"]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {glow > 0 && <circle r={520} fill={MUSTARD} opacity={0.22 * glow} />}
      {Array.from({ length: Math.round(thick * 10) }, (_, i) => <rect key={i} x={-330 + i * 2} y={-230 + i * 9} width={660} height={460} rx={14} fill={i % 2 ? CREAM : "#efe0c2"} stroke={INK} strokeWidth={4} />)}
      <rect x={-340} y={-240} width={680} height={470} rx={16} fill="#b3202c" stroke={INK} strokeWidth={9} />
      <rect x={-320} y={-222} width={310} height={434} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
      <rect x={10} y={-222} width={310} height={434} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
      <text x={165} y={-160} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={52} fill="#b3202c" direction="rtl">الكريدي</text>
      {names.slice(0, Math.max(0, Math.min(6, Math.floor(rows)))).map(([n, a], i) => {
        const col = i < 3 ? 1 : 0;
        const row = i < 3 ? i : i - 3;
        const cx = col ? 165 : -165;
        const cy = (col ? -80 : -140) + row * 80;
        const me = n === "أنا";
        return (
          <g key={i} opacity={me ? mine : 1}>
            <text x={cx + 120} y={cy} textAnchor="start" fontFamily={FONT_AR.title} fontSize={50} fill={me ? TOMATO : INK} direction="rtl">{n}</text>
            <text x={cx - 120} y={cy} textAnchor="start" fontFamily="Permanent Marker" fontSize={46} fill={me ? TOMATO : "#2b5fa8"}>{a}</text>
            <line x1={cx - 130} y1={cy + 16} x2={cx + 130} y2={cy + 16} stroke="#c9b28a" strokeWidth={3} />
          </g>
        );
      })}
      {total && <text x={-165} y={170} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={58} fill={TOMATO} direction="rtl">{total}</text>}
    </g>
  );
};

/** oval mirror; reflection drawn by children */
export const Mirror: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; id: string; crack?: number }> = ({ x, y, s = 1, children, id, crack = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id={id}><ellipse cx={0} cy={0} rx={300} ry={400} /></clipPath></defs>
    <ellipse cx={0} cy={0} rx={340} ry={440} fill={MUSTARD} stroke={INK} strokeWidth={10} />
    <ellipse cx={0} cy={0} rx={300} ry={400} fill="#cfe8f2" stroke={INK} strokeWidth={6} />
    <g clipPath={`url(#${id})`}>
      {children}
      <path d="M-260,-200 L-120,-380 L-80,-380 L-220,-200 Z" fill="#fff" opacity={0.45} />
      <path d="M150,300 L240,180 L260,200 L170,320 Z" fill="#fff" opacity={0.35} />
    </g>
    {crack > 0 && <path d={`M40,-60 L${40 + 120 * crack},${-180 * crack} M40,-60 L${40 - 140 * crack},${-120 * crack} M40,-60 L${40 + 60 * crack},${200 * crack}`} stroke="#fff" strokeWidth={6} />}
  </g>
);

export const Wallet: React.FC<{ x: number; y: number; s?: number; r?: number; label?: string }> = ({ x, y, s = 1, r = 0, label }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-130} y={-90} width={260} height={180} rx={24} fill="#6b3f22" stroke={INK} strokeWidth={8} />
    <rect x={-120} y={-110} width={200} height={50} rx={6} fill="#7fd18b" stroke={INK} strokeWidth={5} />
    <rect x={30} y={-40} width={110} height={80} rx={20} fill="#8a5530" stroke={INK} strokeWidth={6} />
    <circle cx={100} cy={0} r={12} fill={MUSTARD} stroke={INK} strokeWidth={4} />
    {label && <text x={0} y={160} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={64} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke" direction="rtl">{label}</text>}
  </g>
);

/** brass tap with falling drops (the «تقطار») */
export const Tap: React.FC<{ x: number; y: number; s?: number; sec: number; rate?: number; fall?: number }> = ({ x, y, s = 1, sec, rate = 1.4, fall = 420 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-120} width={80} height={70} rx={10} fill="#d9a441" stroke={INK} strokeWidth={7} />
    <rect x={-90} y={-150} width={180} height={34} rx={14} fill="#d9a441" stroke={INK} strokeWidth={7} />
    <path d="M-30,-50 L-30,10 Q-30,40 0,40 Q30,40 30,10 L30,-50 Z" fill="#d9a441" stroke={INK} strokeWidth={7} />
    {[0, 1, 2].map((k) => {
      const p = ((sec * rate + k / 3) % 1);
      const yy = 50 + p * p * fall;
      const grow = Math.min(1, p * 6);
      return <path key={k} d={`M0,${yy - 26 * grow} Q16,${yy} 0,${yy + 10} Q-16,${yy} 0,${yy - 26 * grow} Z`} fill="#5ad1ff" stroke={INK} strokeWidth={4} opacity={p < 0.95 ? 1 : 0} />;
    })}
  </g>
);

/** crime-scene style tape */
export const Tape: React.FC<{ y: number; r?: number; text?: string; off?: number; x0?: number; w?: number }> = ({ y, r = -8, text = "مسدود", off = 0, x0 = -400, w = 1900 }) => (
  <g transform={`rotate(${r} 540 ${y})`}>
    <rect x={x0} y={y - 46} width={w} height={92} fill={MUSTARD} stroke={INK} strokeWidth={7} />
    {Array.from({ length: 9 }, (_, i) => (
      <text key={i} x={x0 + ((i * 300 + off) % (w + 300)) - 150} y={y + 22} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={62} fill={INK} direction="rtl">{text}</text>
    ))}
  </g>
);

export const Receipt: React.FC<{ x: number; y: number; s?: number; r?: number; len?: number }> = ({ x, y, s = 1, r = 0, len = 260 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={`M-60,0 L60,0 L60,${len} ${Array.from({ length: 6 }, (_, i) => `L${60 - (i * 2 + 1) * 10},${len + 12} L${60 - (i * 2 + 2) * 10},${len}`).join(" ")} Z`} fill="#fff" stroke={INK} strokeWidth={5} />
    {Array.from({ length: Math.floor(len / 40) }, (_, i) => <line key={i} x1={-40} y1={30 + i * 40} x2={20 + (i % 3) * 10} y2={30 + i * 40} stroke="#888" strokeWidth={6} />)}
  </g>
);

export const Calculator: React.FC<{ x: number; y: number; s?: number; r?: number; text?: string }> = ({ x, y, s = 1, r = 0, text = "0" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-100} y={-150} width={200} height={300} rx={20} fill="#3a4258" stroke={INK} strokeWidth={8} />
    <rect x={-80} y={-130} width={160} height={70} rx={8} fill="#c9e7b0" />
    <text x={70} y={-78} textAnchor="end" fontFamily="Anton" fontSize={48} fill={INK}>{text}</text>
    {Array.from({ length: 4 }, (_, rr) => Array.from({ length: 3 }, (_, c) => <rect key={`${rr}${c}`} x={-78 + c * 56} y={-40 + rr * 46} width={44} height={36} rx={8} fill={rr === 3 && c === 2 ? TOMATO : CREAM} />))}
  </g>
);
