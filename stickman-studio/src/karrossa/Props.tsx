import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** «الكروسة» props: potato cart, corner shop with rolling shutter, golden key, pickup truck,
 *  street lamp, medina houses, sun/moon, rain, laugh bubbles. */

export const Potato: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={26} ry={19} fill="#c99a5b" stroke={INK} strokeWidth={4} />
    <circle cx={-8} cy={-4} r={2.6} fill="#8a6330" />
    <circle cx={9} cy={3} r={2.2} fill="#8a6330" />
  </g>
);

/** hand cart (karrossa) piled with potatoes; wheel = rotation in degrees */
export const Cart: React.FC<{ x: number; y: number; s?: number; wheel?: number; load?: number; tilt?: number; sign?: boolean; flip?: number }> = ({ x, y, s = 1, wheel = 0, load = 1, tilt = 0, sign = true, flip = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${tilt})`}>
    {/* handles */}
    <path d="M-200,-150 L-300,-190" stroke={INK} strokeWidth={22} strokeLinecap="round" />
    <path d="M-200,-150 L-300,-190" stroke="#a0662f" strokeWidth={13} strokeLinecap="round" />
    {/* box */}
    <path d="M-210,-250 L210,-250 L190,-90 L-190,-90 Z" fill="#2d9c8f" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {[-120, -40, 40, 120].map((px) => <line key={px} x1={px} y1={-245} x2={px * 0.92} y2={-95} stroke="#22796f" strokeWidth={6} />)}
    <rect x={-222} y={-262} width={444} height={26} rx={8} fill="#f2b632" stroke={INK} strokeWidth={6} />
    {/* potatoes pile */}
    {load > 0 && Array.from({ length: 14 }, (_, i) => {
      const row = i < 6 ? 0 : i < 11 ? 1 : 2;
      const k = row === 0 ? i : row === 1 ? i - 6 : i - 11;
      const n = [6, 5, 3][row];
      const px = (k - (n - 1) / 2) * 62;
      return i / 14 < load ? <Potato key={i} x={px} y={-282 - row * 34} r={(i * 47) % 40 - 20} s={1.05} /> : null;
    })}
    {sign && (
      <g transform={`translate(0 -168) scale(${flip} 1)`}>
        <rect x={-120} y={-34} width={240} height={64} rx={12} fill="#fff6e0" stroke={INK} strokeWidth={5} />
        <text y={16} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={44} fill="#b4441f">بطاطا</text>
      </g>
    )}
    {/* wheels */}
    {[-120, 120].map((wx) => (
      <g key={wx} transform={`translate(${wx} -40) rotate(${wheel})`}>
        <circle r={52} fill="#3b2e28" stroke={INK} strokeWidth={7} />
        <circle r={36} fill="none" stroke="#8b6b4a" strokeWidth={6} />
        {[0, 60, 120].map((a) => <rect key={a} x={-4} y={-36} width={8} height={72} fill="#8b6b4a" transform={`rotate(${a})`} />)}
        <circle r={10} fill="#f2b632" stroke={INK} strokeWidth={4} />
      </g>
    ))}
    <path d="M150,-90 L170,-10" stroke={INK} strokeWidth={14} strokeLinecap="round" />
  </g>
);

/** corner shop: shut 0 = open, 1 = shutter fully down. sign text switchable */
export const Shop: React.FC<{ x: number; y: number; s?: number; shut?: number; name?: string; signFlip?: number; glow?: number; night?: number }> = ({
  x, y, s = 1, shut = 0, name = "حانوت الحاج", signFlip = 1, glow = 0, night = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-330} y={-820} width={660} height={820} fill="#f4e3c3" stroke={INK} strokeWidth={9} />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-330} y={-820 + i * 46} width={660} height={4} fill="#e6cfa4" />)}
    {glow > 0 && <circle cx={0} cy={-700} r={320} fill="#ffe17a" opacity={0.35 * glow} />}
    {/* sign */}
    <g transform={`translate(0 -700) scale(1 ${Math.max(0.02, Math.abs(signFlip))})`}>
      <rect x={-280} y={-70} width={560} height={140} rx={20} fill={INK} stroke="#c9a14a" strokeWidth={6} />
      <text y={30} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={90} fill={glow > 0.5 ? "#ffd23f" : "#f4e3c3"} direction="rtl">{name}</text>
    </g>
    {/* awning */}
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d={`M${-350 + i * 87.5},-560 l87.5,0 l0,70 q-43.75,42 -87.5,0 Z`} fill={i % 2 ? "#fff" : "#2f8a4c"} stroke={INK} strokeWidth={6} />
    ))}
    {/* opening */}
    <rect x={-260} y={-470} width={520} height={470} fill={night > 0.5 ? "#2a2430" : "#5a3a24"} stroke={INK} strokeWidth={8} />
    {/* shelves with goods */}
    {[0, 1, 2].map((r) => (
      <g key={r}>
        <rect x={-240} y={-400 + r * 130} width={480} height={14} fill="#8a5a33" />
        {Array.from({ length: 7 }, (_, k) => (
          <rect key={k} x={-225 + k * 66} y={-450 + r * 130} width={44} height={50} rx={6} fill={["#e5394b", "#f5c542", "#4fc3f7", "#7fd34e", "#ff9f40", "#9d7bff", "#fff"][(k + r * 3) % 7]} stroke={INK} strokeWidth={3} />
        ))}
      </g>
    ))}
    {/* rolling shutter */}
    <rect x={-262} y={-470} width={524} height={470 * shut} fill="#9aa4ad" stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.floor(shut * 470 / 28) }, (_, i) => <line key={i} x1={-262} y1={-470 + 28 + i * 28} x2={262} y2={-470 + 28 + i * 28} stroke="#6f7a84" strokeWidth={5} />)}
    {shut > 0.06 && <rect x={-40} y={-470 + 470 * shut - 18} width={80} height={14} rx={6} fill="#555f68" />}
  </g>
);

export const Key: React.FC<{ x: number; y: number; s?: number; r?: number; shine?: number; t?: number }> = ({ x, y, s = 1, r = 0, shine = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {shine > 0 && (
      <g opacity={shine}>
        <circle r={150} fill="#fff1a8" opacity={0.45} />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={-6} y={-230} width={12} height={70} rx={6} fill="#ffe17a" transform={`rotate(${i * 30 + t * 40})`} />
        ))}
      </g>
    )}
    <circle cx={0} cy={-60} r={50} fill="#f5c542" stroke={INK} strokeWidth={8} />
    <circle cx={0} cy={-60} r={20} fill="#fff6d0" stroke={INK} strokeWidth={6} />
    <rect x={-13} y={-14} width={26} height={150} rx={8} fill="#f5c542" stroke={INK} strokeWidth={8} />
    <path d="M13,80 L48,80 L48,100 L13,100 M13,112 L38,112 L38,132 L13,132" fill="#f5c542" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  </g>
);

/** small municipal pickup truck */
export const Truck: React.FC<{ x: number; y: number; s?: number; wheel?: number; facing?: number }> = ({ x, y, s = 1, wheel = 0, facing = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
    <rect x={-330} y={-200} width={400} height={150} rx={10} fill="#eef2f5" stroke={INK} strokeWidth={8} />
    <rect x={-330} y={-130} width={400} height={26} fill="#2f8a4c" />
    <path d="M70,-50 L70,-290 L200,-290 Q260,-285 290,-200 L330,-180 Q345,-170 345,-140 L345,-50 Z" fill="#eef2f5" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M100,-265 L195,-265 Q235,-260 258,-200 L100,-200 Z" fill="#bfe6ff" stroke={INK} strokeWidth={6} />
    <rect x={315} y={-160} width={26} height={22} rx={5} fill="#ffe17a" stroke={INK} strokeWidth={4} />
    <rect x={120} y={-330} width={60} height={30} rx={6} fill="#ff9f40" stroke={INK} strokeWidth={5} />
    {[-220, 230].map((wx) => (
      <g key={wx} transform={`translate(${wx} -40) rotate(${wheel})`}>
        <circle r={56} fill={INK} />
        <circle r={26} fill="#c9ccd1" />
        <rect x={-4} y={-26} width={8} height={52} fill={INK} />
      </g>
    ))}
  </g>
);

export const Lamp: React.FC<{ x: number; y: number; on?: number; h?: number }> = ({ x, y, on = 0, h = 900 }) => (
  <g transform={`translate(${x} ${y})`}>
    {on > 0 && <polygon points={`-30,${-h + 70} 30,${-h + 70} 220,0 -220,0`} fill="#ffe6a3" opacity={0.22 * on} />}
    <rect x={-12} y={-h} width={24} height={h} fill="#2c3140" stroke={INK} strokeWidth={4} />
    <path d={`M0,${-h} q0,-50 60,-50 l20,0`} stroke="#2c3140" strokeWidth={18} fill="none" />
    <path d={`M50,${-h - 30} l60,0 l-10,40 l-40,0 Z`} fill={on > 0.3 ? "#ffe17a" : "#5b6170"} stroke={INK} strokeWidth={5} transform="translate(-60 30)" />
  </g>
);

/** medina facade strip: ochre / pink walls with blue doors and arched windows */
export const Medina: React.FC<{ x0?: number; w?: number; y: number; palette?: string[]; seed?: number }> = ({ x0 = 0, w = 2160, y, palette = ["#f2b5a0", "#f4cf86", "#e9a07a", "#f7dcc0", "#d98b6b"], seed = 0 }) => {
  const n = Math.ceil(w / 300);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const bw = 300, bh = 520 + ((i * 131 + seed * 53) % 260);
        const bx = x0 + i * bw;
        const c = palette[(i + seed) % palette.length];
        return (
          <g key={i}>
            <rect x={bx} y={y - bh} width={bw + 2} height={bh} fill={c} stroke={INK} strokeWidth={5} />
            <path d={`M${bx + 95},${y} l0,-190 q55,-70 110,0 l0,190 Z`} fill={i % 2 ? "#2b6cb0" : "#1f9e95"} stroke={INK} strokeWidth={5} />
            <path d={`M${bx + 60},${y - bh + 170} l0,-60 q30,-40 60,0 l0,60 Z M${bx + 180},${y - bh + 170} l0,-60 q30,-40 60,0 l0,60 Z`} fill="#3a2b3f" stroke={INK} strokeWidth={4} />
            {i % 3 === 1 && <path d={`M${bx + 40},${y - bh + 230} l220,0`} stroke="#3a7d44" strokeWidth={10} />}
          </g>
        );
      })}
    </g>
  );
};

export const Rain: React.FC<{ sec: number; n?: number; o?: number }> = ({ sec, n = 80, o = 1 }) => (
  <g opacity={o}>
    {Array.from({ length: n }, (_, i) => {
      const x = (i * 97) % 1100, y = ((sec * 1700 + i * 151) % 2100) - 100;
      return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 60} stroke="#cfe3f5" strokeWidth={4} opacity={0.6} />;
    })}
  </g>
);

export const LaughBubble: React.FC<{ x: number; y: number; s?: number; text?: string; r?: number }> = ({ x, y, s = 1, text = "ههههه", r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-120,-60 Q-120,-95 -85,-95 L85,-95 Q120,-95 120,-60 L120,15 Q120,50 85,50 L-10,50 L-40,90 L-40,50 L-85,50 Q-120,50 -120,15 Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <text y={-2} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={54} fill="#e5394b" direction="rtl">{text}</text>
  </g>
);

export const Cane: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0,0 L0,-260 q0,-40 -36,-40 q-30,0 -30,26" stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d="M0,0 L0,-260 q0,-40 -36,-40 q-30,0 -30,26" stroke="#8a5a33" strokeWidth={11} fill="none" strokeLinecap="round" />
  </g>
);
