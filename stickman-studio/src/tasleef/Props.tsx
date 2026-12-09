import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** «السلف» props: night city, school yard, story screen, sneakers, bracelet, table, bills. */

export const Note: React.FC<{ x: number; y: number; r?: number; s?: number; c?: string }> = ({ x, y, r = 0, s = 1, c = "#7fd18b" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-40} width={160} height={80} rx={8} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-66} y={-28} width={132} height={56} rx={6} fill="none" stroke="#2e7d46" strokeWidth={3} />
    <circle r={20} fill="#c8f0cf" stroke={INK} strokeWidth={3} />
    <text y={9} textAnchor="middle" fontFamily="Anton" fontSize={24} fill={INK}>DH</text>
  </g>
);

export const Stack: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${(i % 2) * 6 - 3} ${-i * 14})`}>
        <rect x={-90} y={-22} width={180} height={44} rx={6} fill="#7fd18b" stroke={INK} strokeWidth={5} />
        <rect x={-14} y={-22} width={28} height={44} fill="#f2e4b8" stroke={INK} strokeWidth={3} />
      </g>
    ))}
  </g>
);

/** night skyline with lit windows */
export const NightCity: React.FC<{ y: number; w?: number; x0?: number; sec: number; tint?: string; seed?: number }> = ({ y, w = 1300, x0 = -100, sec, tint = "#221a46", seed = 0 }) => {
  const bs: React.ReactNode[] = [];
  let x = x0, i = 0;
  while (x < x0 + w) {
    const bw = 120 + ((i * 53 + seed * 31) % 90);
    const bh = 260 + ((i * 97 + seed * 17) % 420);
    bs.push(
      <g key={i}>
        <rect x={x} y={y - bh} width={bw} height={bh + 10} fill={tint} stroke="#0f0b24" strokeWidth={4} />
        {Array.from({ length: Math.floor(bh / 70) * 2 }, (_, k) => {
          const on = Math.sin(k * 7.1 + i * 3.3 + seed) > -0.1;
          const flick = Math.sin(sec * 1.3 + k + i) > 0.97 ? 0.4 : 1;
          return <rect key={k} x={x + 22 + (k % 2) * (bw / 2 - 10)} y={y - bh + 30 + Math.floor(k / 2) * 70} width={bw / 2 - 40} height={34} rx={4}
            fill={on ? "#ffcf6b" : "#2f2766"} opacity={on ? 0.9 * flick : 1} />;
        })}
      </g>
    );
    x += bw + 8; i++;
  }
  return <g>{bs}</g>;
};

export const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 80 }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.2} fill="#fff5d6" opacity={0.08} />
    <circle cx={x} cy={y} r={r} fill="#fff3c4" />
    <circle cx={x + r * 0.35} cy={y - r * 0.2} r={r * 0.85} fill="#2a1f5c" opacity={0.0} />
    <circle cx={x - r * 0.3} cy={y + r * 0.2} r={r * 0.14} fill="#eadba0" />
    <circle cx={x + r * 0.25} cy={y - r * 0.3} r={r * 0.1} fill="#eadba0" />
  </g>
);

export const Stars: React.FC<{ sec: number; n?: number; h?: number }> = ({ sec, n = 40, h = 900 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <circle key={i} cx={(i * 211) % 1100} cy={40 + ((i * 137) % h)} r={2 + (i % 3)} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(sec * 1.5 + i))} />
    ))}
  </g>
);

/** school yard: chalkboard on a wall + hopscotch */
export const SchoolWall: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={-100} y={y - 760} width={1300} height={760} fill="#f4d6a0" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-100 + i * 150} y={y - 760} width={150} height={70} fill={i % 2 ? "#3f8f7a" : "#e9c27e"} />)}
    <rect x={180} y={y - 620} width={720} height={360} rx={14} fill="#2f5d4e" stroke="#8a5a33" strokeWidth={22} />
    <text x={540} y={y - 470} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill="#f3f1e6" direction="rtl" opacity={0.92}>صحاب ديما</text>
    <path d={`M330,${y - 380} q60,-40 120,0 t120,0 t120,0`} stroke="#f3f1e6" strokeWidth={6} fill="none" opacity={0.7} />
    <rect x={-100} y={y} width={1300} height={700} fill="#c9c2b6" />
    {[0, 1, 2].map((i) => <rect key={i} x={420 + i * 0} y={y + 60 + i * 110} width={110} height={100} fill="none" stroke="#fff" strokeWidth={6} opacity={0.75} />)}
  </g>
);

/** phone "story" screen with a selfie of the friend and a new phone */
export const StoryScreen: React.FC<{ x: number; y: number; s?: number; sec: number; shirt: string; prog: number }> = ({ x, y, s = 1, sec, shirt, prog }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-540} width={600} height={1080} rx={80} fill="#0d0d12" stroke="#000" strokeWidth={8} />
    <defs>
      <linearGradient id="stg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff5fa2" /><stop offset="1" stopColor="#ffb347" /></linearGradient>
    </defs>
    <rect x={-272} y={-510} width={544} height={1020} rx={56} fill="url(#stg)" />
    {[0, 1, 2].map((k) => <rect key={k} x={-250 + k * 170} y={-490} width={160} height={10} rx={5} fill="#fff" opacity={k === 0 ? 1 : k === 1 ? 0.95 * Math.min(1, prog) + 0.3 : 0.35} />)}
    <circle cx={190} cy={-420} r={34} fill="#fff" stroke={INK} strokeWidth={4} />
    <text x={140} y={-408} textAnchor="end" fontFamily={FONT_AR.title} fontSize={40} fill="#fff" direction="rtl">هشام</text>
    {/* selfie: big head + peace sign + new phone */}
    <circle cx={0} cy={-80} r={170} fill="#fbfaf6" stroke={INK} strokeWidth={10} />
    <path d="M-160,-130 Q-150,-270 0,-262 Q150,-260 162,-140 Q90,-200 0,-196 Q-90,-196 -160,-130 Z" fill={INK} />
    <rect x={-120} y={-110} width={100} height={56} rx={20} fill={INK} />
    <rect x={20} y={-110} width={100} height={56} rx={20} fill={INK} />
    <line x1={-20} y1={-90} x2={20} y2={-90} stroke={INK} strokeWidth={8} />
    <path d="M-70,10 Q0,80 70,10 Z" fill={INK} />
    <path d="M-170,330 Q-170,120 0,110 Q170,120 170,330 Z" fill={shirt} stroke={INK} strokeWidth={10} />
    <g transform={`translate(200 140) rotate(${-12 + Math.sin(sec * 3) * 4})`}>
      <rect x={-58} y={-110} width={116} height={220} rx={20} fill="#c9a14a" stroke={INK} strokeWidth={8} />
      {[[-24, -76], [12, -76], [-24, -40]].map(([a, b2], i) => <circle key={i} cx={a} cy={b2} r={16} fill="#1b1b1f" stroke="#555" strokeWidth={4} />)}
      <text x={0} y={60} textAnchor="middle" fontFamily="Anton" fontSize={30} fill={INK}>NEW</text>
    </g>
    <g transform="translate(-150 380) rotate(-6)">
      <rect x={-110} y={-40} width={220} height={80} rx={18} fill="#fff" opacity={0.9} />
      <text x={0} y={16} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={44} fill="#e5394b" direction="rtl">جديد 🔥</text>
    </g>
    {Array.from({ length: 8 }, (_, i) => {
      const a = sec * 2 + i * 0.8;
      return <path key={i} d="M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5 Z" fill="#fff" transform={`translate(${Math.cos(a) * 240} ${-60 + Math.sin(a * 1.3) * 300}) scale(${0.6 + 0.5 * Math.abs(Math.sin(sec * 4 + i))})`} />;
    })}
  </g>
);

export const Sneaker: React.FC<{ x: number; y: number; s?: number; r?: number; shine?: number }> = ({ x, y, s = 1, r = 0, shine = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {shine > 0 && <circle r={120} fill="#fff6b0" opacity={0.35 * shine} />}
    <path d="M-90,20 L-90,-30 Q-60,-50 -20,-40 L20,-10 Q70,-10 95,10 L95,30 L-90,30 Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-40,-30 L-10,0 M-55,-20 L-25,8" stroke="#e5394b" strokeWidth={6} />
    <path d="M-10,0 Q30,-10 60,12" stroke="#3d7cff" strokeWidth={8} fill="none" />
    <rect x={-92} y={26} width={190} height={14} rx={6} fill="#e5394b" stroke={INK} strokeWidth={4} />
  </g>
);

export const Bracelet: React.FC<{ x: number; y: number; s?: number; shine?: number; t?: number }> = ({ x, y, s = 1, shine = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {shine > 0 && <circle r={90} fill="#ffe17a" opacity={0.35 * shine} />}
    <ellipse rx={62} ry={30} fill="none" stroke={INK} strokeWidth={22} />
    <ellipse rx={62} ry={30} fill="none" stroke="#e8b923" strokeWidth={14} />
    {[-40, 0, 40].map((d) => <circle key={d} cx={d} cy={-26 + Math.abs(d) * 0.1} r={6} fill="#fff6c9" />)}
    {shine > 0 && <path d="M0,-18 L4,-4 L18,0 L4,4 L0,18 L-4,4 L-18,0 L-4,-4 Z" fill="#fff" transform={`translate(40 -30) scale(${0.8 + Math.sin(t * 8) * 0.3})`} />}
  </g>
);

export const Table: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 420, c = "#8a5a33" }) => (
  <g>
    <rect x={x - w / 2} y={y - 18} width={w} height={26} rx={8} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={x - w / 2 + 30} y={y + 8} width={18} height={200} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={x + w / 2 - 48} y={y + 8} width={18} height={200} fill={c} stroke={INK} strokeWidth={5} />
  </g>
);

/** moroccan room wall with zellige band + arch window */
export const RoomWall: React.FC<{ y: number; wall?: string; band?: string[]; night?: number }> = ({ y, wall = "#3d2f6b", band = ["#2fa39a", "#f2b632", "#e5394b"], night = 1 }) => (
  <g>
    <rect x={-150} y={-150} width={1400} height={y + 150} fill={wall} />
    <rect x={-150} y={y - 140} width={1400} height={140} fill="#2a1f4d" />
    {Array.from({ length: 22 }, (_, i) => (
      <path key={i} d={`M${-150 + i * 66},${y - 70} l33,-33 l33,33 l-33,33 Z`} fill={band[i % 3]} stroke="#1a1333" strokeWidth={4} />
    ))}
    <rect x={-150} y={y} width={1400} height={900} fill="#6b4a3a" />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-150 + i * 130} y1={y} x2={-150 + i * 130 - 80} y2={y + 700} stroke="#5a3d30" strokeWidth={5} />)}
    {night > 0 && <rect x={-150} y={-150} width={1400} height={y + 1050} fill="#0a0620" opacity={0.15 * night} />}
  </g>
);

export const ArchWindow: React.FC<{ x: number; y: number; sec: number; moon?: boolean; s?: number }> = ({ x, y, sec, moon = true, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <clipPath id={`aw${x}${y}`}><path d="M-130,200 L-130,-60 Q-130,-200 0,-200 Q130,-200 130,-60 L130,200 Z" /></clipPath>
    <path d="M-130,200 L-130,-60 Q-130,-200 0,-200 Q130,-200 130,-60 L130,200 Z" fill="#14104a" />
    <g clipPath={`url(#aw${x}${y})`}>
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-120 + ((i * 47) % 240)} cy={-180 + ((i * 71) % 300)} r={3} fill="#fff" opacity={0.5 + 0.5 * Math.sin(sec * 2 + i)} />)}
      {moon && <circle cx={50} cy={-90} r={46} fill="#fff3c4" />}
    </g>
    <path d="M-130,200 L-130,-60 Q-130,-200 0,-200 Q130,-200 130,-60 L130,200 Z" fill="none" stroke="#e9c27e" strokeWidth={16} />
    <line x1={0} y1={-200} x2={0} y2={200} stroke="#e9c27e" strokeWidth={8} />
    <rect x={-150} y={196} width={300} height={22} fill="#e9c27e" stroke={INK} strokeWidth={4} />
  </g>
);
