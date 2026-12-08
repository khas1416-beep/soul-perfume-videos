import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** Symbol props for money / life stories (reusable across episodes). */

export const Envelope: React.FC<{ x: number; y: number; s?: number; r?: number; open?: number }> = ({ x, y, s = 1, r = 0, open = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {open > 0 && <rect x={-60} y={-70 - open * 50} width={120} height={70} rx={6} fill="#7ed39a" stroke={INK} strokeWidth={5} />}
    <rect x={-80} y={-50} width={160} height={100} rx={10} fill="#f6e7c8" stroke={INK} strokeWidth={6} />
    <path d={`M-80,-50 L0,${10 - open * 40} L80,-50`} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <text x={0} y={36} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={30} fill="#7a4a1f">الخلصة</text>
  </g>
);

export const Coin: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle r={30} fill="#f5c542" stroke={INK} strokeWidth={5} />
    <circle r={19} fill="none" stroke="#c98f12" strokeWidth={4} />
    <text y={10} textAnchor="middle" fontFamily="Anton" fontSize={26} fill="#a66d00">DH</text>
  </g>
);

/** vertical stack of money: h = 0..1 */
export const MoneyBar: React.FC<{ x: number; y: number; h: number; max?: number; color?: string; cut?: number }> = ({ x, y, h, max = 560, color = "#4fb06d", cut }) => {
  const hh = Math.max(0, h) * max;
  return (
    <g>
      <rect x={x - 80} y={y - max} width={160} height={max} rx={18} fill="rgba(0,0,0,0.06)" stroke={INK} strokeWidth={4} strokeDasharray="12 10" />
      <rect x={x - 80} y={y - hh} width={160} height={hh} rx={18} fill={color} stroke={INK} strokeWidth={6} />
      {Array.from({ length: Math.floor(hh / 46) }, (_, i) => (
        <line key={i} x1={x - 66} y1={y - 23 - i * 46} x2={x + 66} y2={y - 23 - i * 46} stroke="#2e7d46" strokeWidth={4} />
      ))}
      <text x={x} y={y - hh / 2 + 22} textAnchor="middle" fontFamily="Anton" fontSize={64} fill="#fff" stroke={INK} strokeWidth={3} paintOrder="stroke" opacity={hh > 90 ? 1 : 0}>DH</text>
      {cut !== undefined && <line x1={x - 110} y1={y - cut * max} x2={x + 110} y2={y - cut * max} stroke="#e5394b" strokeWidth={8} strokeDasharray="18 10" />}
    </g>
  );
};

export const Jar: React.FC<{ x: number; y: number; s?: number; fill: number; glow?: number; label?: string }> = ({ x, y, s = 1, fill, glow = 0, label = "ليا أنا" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle cx={0} cy={-120} r={190} fill="#ffe17a" opacity={0.35 * glow} />}
    <rect x={-95} y={-250} width={190} height={250} rx={40} fill="#e8f6ff" stroke={INK} strokeWidth={7} opacity={0.95} />
    <clipPath id={`jarc${x}${y}`}><rect x={-89} y={-244} width={178} height={238} rx={36} /></clipPath>
    <g clipPath={`url(#jarc${x}${y})`}>
      <rect x={-95} y={-250 * Math.min(1, fill)} width={190} height={250} fill="#f5c542" />
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={-60 + (i % 4) * 40} cy={-16 - Math.floor(i / 4) * 30} r={18} fill="#ffd95e" stroke="#c98f12" strokeWidth={3} opacity={fill > i * 0.08 ? 1 : 0} />
      ))}
    </g>
    <rect x={-80} y={-290} width={160} height={46} rx={12} fill="#c98f12" stroke={INK} strokeWidth={6} />
    <rect x={-80} y={-170} width={160} height={60} rx={10} fill="#fff" stroke={INK} strokeWidth={4} />
    <text x={0} y={-128} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={label.length > 8 ? 30 : 40} fill={INK}>{label}</text>
  </g>
);

export const Icon: React.FC<{ kind: "coffee" | "shirt" | "burger" | "phone" | "ticket" | "house" | "food" | "bulb"; x: number; y: number; s?: number }> = ({ kind, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={78} fill="#fff" stroke={INK} strokeWidth={6} />
    {kind === "coffee" && (<><rect x={-34} y={-24} width={56} height={56} rx={10} fill="#8a5a33" stroke={INK} strokeWidth={5} /><path d="M22,-10 q26,0 22,22 q-4,14 -22,12" fill="none" stroke={INK} strokeWidth={6} /><path d="M-20,-36 q8,-12 0,-22 M0,-36 q8,-12 0,-22" stroke="#999" strokeWidth={5} fill="none" /></>)}
    {kind === "shirt" && <path d="M-45,-35 L-20,-48 Q0,-34 20,-48 L45,-35 L58,-5 L36,2 L36,45 L-36,45 L-36,2 L-58,-5 Z" fill="#e5394b" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
    {kind === "burger" && (<><path d="M-48,-6 Q-48,-48 0,-48 Q48,-48 48,-6 Z" fill="#e8a33d" stroke={INK} strokeWidth={5} /><rect x={-52} y={-6} width={104} height={14} rx={6} fill="#5a8f3c" stroke={INK} strokeWidth={4} /><rect x={-50} y={8} width={100} height={18} rx={6} fill="#7a3b1f" stroke={INK} strokeWidth={4} /><path d="M-48,26 L48,26 Q48,46 0,46 Q-48,46 -48,26 Z" fill="#e8a33d" stroke={INK} strokeWidth={5} /></>)}
    {kind === "phone" && (<><rect x={-28} y={-50} width={56} height={100} rx={10} fill="#222" stroke={INK} strokeWidth={5} /><rect x={-20} y={-40} width={40} height={70} rx={4} fill="#5ad1ff" /></>)}
    {kind === "ticket" && (<><rect x={-52} y={-28} width={104} height={56} rx={8} fill="#9b59d0" stroke={INK} strokeWidth={5} /><text y={12} textAnchor="middle" fontFamily="Anton" fontSize={30} fill="#fff">VIP</text></>)}
    {kind === "house" && (<><polygon points="-50,-5 0,-50 50,-5" fill="#e5394b" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><rect x={-38} y={-5} width={76} height={50} fill="#f6e7c8" stroke={INK} strokeWidth={5} /><rect x={-10} y={15} width={20} height={30} fill="#8a5a33" /></>)}
    {kind === "food" && (<><path d="M-50,0 Q0,60 50,0 Z" fill="#f0f0f0" stroke={INK} strokeWidth={5} /><circle cx={-14} cy={-6} r={14} fill="#e5394b" /><circle cx={12} cy={-10} r={12} fill="#5a8f3c" /><circle cx={0} cy={6} r={10} fill="#f5c542" /></>)}
    {kind === "bulb" && (<><circle cy={-10} r={32} fill="#ffe17a" stroke={INK} strokeWidth={5} /><rect x={-14} y={20} width={28} height={22} fill="#bbb" stroke={INK} strokeWidth={4} /></>)}
  </g>
);

export const Car: React.FC<{ x: number; y: number; s?: number; color?: string; wheel?: number }> = ({ x, y, s = 1, color = "#e5394b", wheel = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-190,-30 L-170,-80 Q-150,-120 -90,-125 L70,-125 Q120,-120 150,-80 L200,-70 Q220,-60 220,-30 L220,10 L-190,10 Z" fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-140,-80 Q-120,-110 -80,-110 L-10,-110 L-10,-75 Z" fill="#bfe6ff" stroke={INK} strokeWidth={5} />
    <path d="M10,-110 L60,-110 Q100,-108 125,-75 L10,-75 Z" fill="#bfe6ff" stroke={INK} strokeWidth={5} />
    <rect x={190} y={-50} width={26} height={16} rx={4} fill="#ffe17a" stroke={INK} strokeWidth={3} />
    {[-110, 130].map((wx) => (
      <g key={wx} transform={`translate(${wx} 10) rotate(${wheel})`}>
        <circle r={44} fill={INK} />
        <circle r={20} fill="#ccc" />
        <rect x={-3} y={-20} width={6} height={40} fill={INK} />
      </g>
    ))}
  </g>
);

export const Calendar: React.FC<{ x: number; y: number; s?: number; page: number; label?: string }> = ({ x, y, s = 1, page, label }) => {
  const months = ["يناير", "فبراير", "مارس", "أبريل", "ماي", "يونيو", "يوليوز", "غشت", "شتنبر", "أكتوبر", "نونبر", "دجنبر"];
  const i = Math.floor(page);
  const flip = page - i;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-110} y={-120} width={220} height={240} rx={18} fill="#fff" stroke={INK} strokeWidth={7} />
      <rect x={-110} y={-120} width={220} height={70} rx={18} fill="#e5394b" stroke={INK} strokeWidth={7} />
      {[-60, 60].map((cx) => <rect key={cx} x={cx - 8} y={-140} width={16} height={40} rx={8} fill={INK} />)}
      <text y={-72} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={40} fill="#fff">{label ?? months[i % 12]}</text>
      <text y={60} textAnchor="middle" fontFamily="Anton" fontSize={110} fill={INK}>{(i % 28) + 1}</text>
      {flip > 0.05 && (
        <g transform={`translate(0 -50) scale(1 ${1 - flip}) translate(0 50)`} opacity={1 - flip * 0.5}>
          <rect x={-110} y={-50} width={220} height={170} fill="#f4f4f4" stroke={INK} strokeWidth={5} />
        </g>
      )}
    </g>
  );
};

/** red "credit" paper */
export const Debt: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-75} width={120} height={150} rx={6} fill="#fff" stroke={INK} strokeWidth={5} />
    <rect x={-60} y={-75} width={120} height={40} rx={6} fill="#e5394b" stroke={INK} strokeWidth={5} />
    <text y={-45} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={30} fill="#fff">كريدي</text>
    {[-5, 18, 41].map((yy) => <rect key={yy} x={-42} y={yy} width={84} height={10} rx={5} fill="#ddd" />)}
  </g>
);

/** small business in 3 growth stages: 0 cart, 1 kiosk, 2 shop */
export const Biz: React.FC<{ x: number; y: number; stage: number; s?: number; name?: string }> = ({ x, y, stage, s = 1, name = "سمير" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {stage < 1 && (
      <g>
        <rect x={-110} y={-130} width={220} height={100} rx={10} fill="#1f9e95" stroke={INK} strokeWidth={6} />
        <path d="M-130,-130 L130,-130 L110,-190 L-110,-190 Z" fill="#ffd23f" stroke={INK} strokeWidth={6} />
        {[-70, 70].map((wx) => <circle key={wx} cx={wx} cy={-16} r={26} fill={INK} />)}
        <text y={-65} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={40} fill="#fff">مشروع</text>
      </g>
    )}
    {stage >= 1 && stage < 2 && (
      <g>
        <rect x={-170} y={-300} width={340} height={300} fill="#f6e7c8" stroke={INK} strokeWidth={7} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-190 + i * 63},-300 l63,0 l0,60 q-31,30 -63,0 Z`} fill={i % 2 ? "#fff" : "#1f9e95"} stroke={INK} strokeWidth={5} />)}
        <rect x={-130} y={-200} width={260} height={120} fill="#bfe6ff" stroke={INK} strokeWidth={6} />
        <rect x={-170} y={-80} width={340} height={80} fill="#1f9e95" stroke={INK} strokeWidth={6} />
      </g>
    )}
    {stage >= 2 && (
      <g>
        <rect x={-260} y={-560} width={520} height={560} fill="#fff4dd" stroke={INK} strokeWidth={8} />
        <rect x={-220} y={-540} width={440} height={110} rx={16} fill={INK} />
        <text y={-462} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={86} fill="#ffd23f">{name}</text>
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-280 + i * 70},-420 l70,0 l0,70 q-35,34 -70,0 Z`} fill={i % 2 ? "#fff" : "#1f9e95"} stroke={INK} strokeWidth={5} />)}
        <rect x={-210} y={-320} width={190} height={200} fill="#bfe6ff" stroke={INK} strokeWidth={6} />
        <rect x={20} y={-320} width={190} height={320} fill="#7b4a28" stroke={INK} strokeWidth={6} />
        <circle cx={180} cy={-160} r={10} fill="#ffd23f" />
      </g>
    )}
  </g>
);

/** company tower with a closing shutter (shut 0..1) */
export const Tower: React.FC<{ x: number; y: number; shut: number }> = ({ x, y, shut }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-300} y={-1150} width={600} height={1150} fill="#9fb6c8" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 9 }, (_, r) => Array.from({ length: 4 }, (_, c) => (
      <rect key={`${r}${c}`} x={-250 + c * 128} y={-1100 + r * 100} width={100} height={70} fill={shut > 0.9 ? "#4a5866" : "#dff3ff"} stroke={INK} strokeWidth={4} />
    )))}
    <rect x={-220} y={-1230} width={440} height={100} rx={14} fill="#2b5ea8" stroke={INK} strokeWidth={7} />
    <text y={-1160} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={66} fill="#fff">الشركة</text>
    <rect x={-160} y={-260} width={320} height={260} fill="#3a4a5a" stroke={INK} strokeWidth={7} />
    <rect x={-160} y={-260} width={320} height={260 * shut} fill="#8592a0" stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.floor(shut * 10) }, (_, i) => <line key={i} x1={-160} y1={-260 + i * 26} x2={160} y2={-260 + i * 26} stroke="#5d6b78" strokeWidth={4} />)}
    {shut > 0.95 && (
      <g transform="rotate(-8)">
        <rect x={-210} y={-190} width={420} height={90} rx={10} fill="#e5394b" stroke={INK} strokeWidth={6} />
        <text y={-128} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={60} fill="#fff">مسدودة</text>
      </g>
    )}
  </g>
);
