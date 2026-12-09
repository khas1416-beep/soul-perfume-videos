import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** «لا» — office props (new for this episode): folders, paper stacks, desk + monitor, office wall, promotion board, heart. */

export const Folder: React.FC<{ x: number; y: number; s?: number; r?: number; color?: string; label?: string; labelColor?: string; open?: number }> = ({
  x, y, s = 1, r = 0, color = "#f2b632", label, labelColor = INK, open = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-80,-52 L-80,-64 Q-80,-70 -74,-70 L-30,-70 L-20,-58 L74,-58 Q80,-58 80,-52 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-74} y={-60 - open * 30} width={148} height={96} rx={4} fill="#fff" stroke={INK} strokeWidth={4} transform={`rotate(${-open * 8})`} />
    <rect x={-80} y={-52} width={160} height={104} rx={8} fill={color} stroke={INK} strokeWidth={5} />
    <path d="M-80,-40 L80,-40" stroke="rgba(0,0,0,0.12)" strokeWidth={6} />
    {label && (
      <g>
        <rect x={-58} y={-18} width={116} height={42} rx={6} fill="#fff" stroke={INK} strokeWidth={4} />
        <text x={0} y={13} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={30} fill={labelColor} direction="rtl">{label}</text>
      </g>
    )}
  </g>
);

const FCOL = ["#f2b632", "#4f8fd8", "#e5394b", "#2fbf71", "#b05bd6", "#ff7a29"];

/** pile of folders seen from the side; n can be fractional (top one drops in) */
export const PaperStack: React.FC<{ x: number; y: number; s?: number; n: number; seed?: number; sway?: number }> = ({ x, y, s = 1, n, seed = 0, sway = 0 }) => {
  const full = Math.floor(n);
  const frac = n - full;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: full + (frac > 0 ? 1 : 0) }, (_, i) => {
        const top = i === full;
        const dy = top ? -(1 - frac) * 260 : 0;
        const off = Math.sin(i * 1.7 + seed) * 10 + sway * Math.sin(i * 0.5) * i * 0.6;
        return (
          <g key={i} transform={`translate(${off} ${-i * 24 + dy}) rotate(${Math.sin(i * 2.3 + seed) * 3})`} opacity={top ? Math.min(1, frac * 3) : 1}>
            <rect x={-95} y={-22} width={190} height={24} rx={4} fill={FCOL[(i + seed) % FCOL.length]} stroke={INK} strokeWidth={4} />
            <rect x={-88} y={-28} width={160} height={8} fill="#fff" stroke={INK} strokeWidth={2} />
          </g>
        );
      })}
    </g>
  );
};

/** office desk with a monitor; glow 0..1 lights the screen (night) */
export const Desk: React.FC<{ x: number; y: number; s?: number; glow?: number; sec?: number; typing?: boolean; lamp?: number; color?: string; bare?: boolean }> = ({ x, y, s = 1, glow = 0, sec = 0, typing, lamp = 0, color = "#8a5a33", bare }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lamp > 0 && <path d="M150,-330 L40,-150 L330,-150 Z" fill="#ffe8a0" opacity={0.35 * lamp} />}
    <rect x={-240} y={-160} width={480} height={34} rx={8} fill={color} stroke={INK} strokeWidth={6} />
    <rect x={-220} y={-126} width={24} height={126} fill={color} stroke={INK} strokeWidth={5} />
    <rect x={196} y={-126} width={24} height={126} fill={color} stroke={INK} strokeWidth={5} />
    <rect x={60} y={-126} width={140} height={90} fill={color} stroke={INK} strokeWidth={5} />
    <line x1={80} y1={-82} x2={180} y2={-82} stroke={INK} strokeWidth={4} />
    {/* monitor */}
    <rect x={-150} y={-340} width={230} height={150} rx={12} fill="#2b2f3a" stroke={INK} strokeWidth={6} />
    <rect x={-138} y={-328} width={206} height={126} rx={6} fill={glow > 0 ? "#9fe6ff" : "#5ec5e8"} />
    {Array.from({ length: 5 }, (_, i) => (
      <rect key={i} x={-124} y={-314 + i * 22} width={typing ? 40 + ((Math.floor(sec * 8) + i * 3) % 7) * 20 : 60 + (i * 37) % 110} height={10} rx={5} fill="#1d6f8c" opacity={0.7} />
    ))}
    <rect x={-50} y={-190} width={30} height={30} fill="#2b2f3a" stroke={INK} strokeWidth={5} />
    <rect x={-100} y={-170} width={130} height={14} rx={5} fill="#3a3f4c" stroke={INK} strokeWidth={4} />
    {glow > 0 && <ellipse cx={-35} cy={-265} rx={260} ry={200} fill="#9fe6ff" opacity={0.18 * glow} />}
    {!bare && <g>
    <path d="M190,-160 L170,-260 L120,-290" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M90,-310 L160,-280 L130,-250 Z" fill="#e5394b" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={130} y={-200} width={36} height={40} rx={6} fill="#fff" stroke={INK} strokeWidth={4} />
    </g>}
  </g>
);

/** open-plan office wall: big windows on a city (day/night), ceiling lights, plants */
export const OfficeWall: React.FC<{ G: number; sec: number; night?: number; wall?: string; floor?: string; x0?: number; w?: number }> = ({
  G, sec, night = 0, wall = "#e6eef2", floor = "#9aa9b8", x0 = -300, w = 1700,
}) => {
  const sky = night > 0.5 ? "#141a3a" : "#8fd3f0";
  return (
    <g>
      <rect x={x0} y={-300} width={w} height={G + 300} fill={wall} />
      {/* windows */}
      {Array.from({ length: Math.ceil(w / 420) }, (_, i) => {
        const wx = x0 + 60 + i * 420;
        return (
          <g key={i}>
            <rect x={wx} y={360} width={320} height={560} fill={sky} stroke={INK} strokeWidth={8} />
            {Array.from({ length: 4 }, (_, k) => {
              const bx = wx + 20 + k * 75;
              const bh = 180 + ((i * 7 + k * 13) % 5) * 60;
              return (
                <g key={k}>
                  <rect x={bx} y={920 - bh} width={60} height={bh} fill={night > 0.5 ? "#252c55" : "#b8cfdc"} />
                  {night > 0.5 && Array.from({ length: Math.floor(bh / 50) }, (_, m) => (
                    <rect key={m} x={bx + 14 + (m % 2) * 20} y={920 - bh + 20 + m * 45} width={10} height={14} fill="#ffd96b" opacity={(m + k + i) % 3 ? 0.9 : 0.2} />
                  ))}
                </g>
              );
            })}
            <line x1={wx + 160} y1={360} x2={wx + 160} y2={920} stroke={INK} strokeWidth={6} />
            <line x1={wx} y1={640} x2={wx + 320} y2={640} stroke={INK} strokeWidth={6} />
          </g>
        );
      })}
      {/* ceiling lights */}
      {Array.from({ length: Math.ceil(w / 360) }, (_, i) => (
        <g key={i}>
          <rect x={x0 + 120 + i * 360} y={120} width={200} height={22} rx={8} fill={night > 0.5 && i % 3 ? "#5a6078" : "#fffbe0"} stroke={INK} strokeWidth={5} />
        </g>
      ))}
      <rect x={x0} y={G} width={w} height={900} fill={floor} />
      {Array.from({ length: Math.ceil(w / 160) }, (_, i) => <line key={i} x1={x0 + i * 160} y1={G} x2={x0 + i * 160 - 220} y2={G + 600} stroke="rgba(0,0,0,0.1)" strokeWidth={5} />)}
      {night > 0 && <rect x={x0} y={-300} width={w} height={G + 1200} fill="#0b0f2a" opacity={0.45 * night} />}
    </g>
  );
};

export const Plant: React.FC<{ x: number; y: number; s?: number; sec?: number }> = ({ x, y, s = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-40, -15, 10, 35].map((a, i) => (
      <path key={i} d={`M0,-70 Q${a * 1.5},-170 ${a * 2.2 + Math.sin(sec * 2 + i) * 6},-230`} stroke="#2f8f4e" strokeWidth={22} strokeLinecap="round" fill="none" />
    ))}
    <path d="M-50,-80 L50,-80 L38,0 L-38,0 Z" fill="#d9774a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

/** board with a star: "ترقية" and a name card that flips in (reveal 0..1) */
export const PromoBoard: React.FC<{ x: number; y: number; s?: number; reveal?: number; name?: string; sec?: number }> = ({ x, y, s = 1, reveal = 0, name = "؟", sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-200} width={600} height={400} rx={20} fill="#1f2a44" stroke={INK} strokeWidth={10} />
    <rect x={-280} y={-180} width={560} height={360} rx={12} fill="#263559" />
    <g transform={`translate(0 -80) rotate(${Math.sin(sec * 2) * 6}) scale(${1 + Math.sin(sec * 5) * 0.04})`}>
      <path d="M0,-70 L20,-22 L70,-20 L30,12 L44,62 L0,34 L-44,62 L-30,12 L-70,-20 L-20,-22 Z" fill="#ffd23f" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    </g>
    <text x={0} y={40} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={70} fill="#fff" direction="rtl">ترقية</text>
    <g transform={`translate(0 120) scale(1 ${Math.max(0.02, Math.abs(Math.cos((1 - reveal) * Math.PI / 2 * (reveal > 0 ? 1 : 0))))})`}>
      <rect x={-200} y={-42} width={400} height={84} rx={14} fill={reveal > 0.5 ? "#e5394b" : "#3a4a74"} stroke={INK} strokeWidth={6} />
      <text x={0} y={22} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={58} fill="#fff" direction="rtl">{reveal > 0.5 ? name : "؟ ؟ ؟"}</text>
    </g>
  </g>
);

export const Heart: React.FC<{ x: number; y: number; s?: number; beat?: number; color?: string }> = ({ x, y, s = 1, beat = 0, color = "#e5394b" }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + beat * 0.18)})`}>
    <path d="M0,60 C-90,0 -110,-60 -60,-85 C-30,-100 -5,-80 0,-55 C5,-80 30,-100 60,-85 C110,-60 90,0 0,60 Z" fill={color} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-50,-60 Q-70,-40 -60,-20" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.6} />
  </g>
);

export const Chair: React.FC<{ x: number; y: number; s?: number; color?: string; facing?: number }> = ({ x, y, s = 1, color = "#3a4258", facing = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
    <rect x={-60} y={-250} width={26} height={170} rx={10} fill={color} stroke={INK} strokeWidth={5} />
    <rect x={-66} y={-100} width={140} height={28} rx={10} fill={color} stroke={INK} strokeWidth={5} />
    <rect x={-6} y={-72} width={14} height={52} fill="#777" stroke={INK} strokeWidth={4} />
    <path d="M-50,-12 L60,-12" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <circle cx={-50} cy={-6} r={8} fill={INK} /><circle cx={60} cy={-6} r={8} fill={INK} />
  </g>
);

/** red "لا" stamp, round */
export const NoStamp: React.FC<{ x: number; y: number; s?: number; r?: number; strike?: number }> = ({ x, y, s = 1, r = -12, strike = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle r={120} fill="#fff" stroke="#e5394b" strokeWidth={16} />
    <circle r={96} fill="none" stroke="#e5394b" strokeWidth={5} strokeDasharray="12 10" />
    <text x={0} y={40} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={130} fill="#e5394b" direction="rtl">لا</text>
    {strike > 0 && <line x1={-130} y1={130 * 0} x2={-130 + 260 * strike} y2={0} stroke={INK} strokeWidth={26} strokeLinecap="round" transform="rotate(-35)" />}
  </g>
);
