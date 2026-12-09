import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** «الطيحة» props — citrus palette: orange, lime, deep teal, cream, cherry */
export const OR = "#ff8c1a";
export const LIME = "#9bd13a";
export const TEAL = "#0f3b3f";
export const CREAM = "#fff3d6";
export const CHERRY = "#e23d4f";

export const Orange: React.FC<{ x: number; y: number; s?: number; r?: number; slice?: boolean }> = ({ x, y, s = 1, r = 0, slice }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {slice ? (
      <>
        <circle r={40} fill={OR} stroke={INK} strokeWidth={5} />
        <circle r={31} fill="#ffd27a" />
        {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos((i * Math.PI) / 4) * 30} y2={Math.sin((i * Math.PI) / 4) * 30} stroke="#fff3d6" strokeWidth={4} />)}
      </>
    ) : (
      <>
        <circle r={36} fill={OR} stroke={INK} strokeWidth={5} />
        <circle cx={-12} cy={-12} r={9} fill="#ffc06b" />
        <path d="M0,-36 q10,-16 26,-14 q-8,14 -26,14" fill={LIME} stroke={INK} strokeWidth={4} />
      </>
    )}
  </g>
);

/** juice bar; shut 0..1 rolls the shutter down, fresh 0..1 = renovated look */
export const JuiceShop: React.FC<{ x: number; y: number; s?: number; shut?: number; fresh?: number; name?: string; sec?: number; dusty?: number }> = ({ x, y, s = 1, shut = 0, fresh = 0, name = "عصير أنس", sec = 0, dusty = 0 }) => {
  const wall = fresh > 0.5 ? "#fff3d6" : dusty > 0.5 ? "#c9bba4" : "#f2dcb8";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-360} y={-860} width={720} height={860} fill={wall} stroke={INK} strokeWidth={9} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-360} y={-860 + i * 50} width={720} height={4} fill={fresh > 0.5 ? "#ffe2ae" : "#e0c79e"} />)}
      {dusty > 0.5 && [[-250, -620], [200, -300], [-100, -760]].map(([cx, cy], i) => <path key={i} d={`M${cx},${cy} l30,40 l-14,20 l26,36`} stroke="#8a7b66" strokeWidth={5} fill="none" />)}
      {fresh > 0.5 && <circle cx={0} cy={-740} r={300} fill="#ffe17a" opacity={0.3 + 0.1 * Math.sin(sec * 4)} />}
      {/* sign */}
      <g transform={`translate(0 -740) rotate(${dusty > 0.5 ? 5 : 0})`}>
        <rect x={-300} y={-74} width={600} height={148} rx={74} fill={fresh > 0.5 ? OR : dusty > 0.5 ? "#8c7a63" : LIME} stroke={INK} strokeWidth={8} />
        <text y={34} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={96} fill={fresh > 0.5 ? "#fff" : INK} direction="rtl">{name}</text>
        {fresh > 0.5 && <><Orange x={-250} y={0} s={0.9} slice r={sec * 60} /><Orange x={250} y={0} s={0.9} slice r={-sec * 60} /></>}
      </g>
      {/* awning */}
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M${-380 + i * 95},-600 l95,0 l0,74 q-47.5,44 -95,0 Z`} fill={i % 2 ? "#fff" : fresh > 0.5 ? OR : dusty > 0.5 ? "#9c8f7c" : "#ff9f40"} stroke={INK} strokeWidth={6} />
      ))}
      {/* opening */}
      <rect x={-290} y={-510} width={580} height={510} fill={fresh > 0.5 ? "#ffe9c2" : "#5a3a24"} stroke={INK} strokeWidth={8} />
      {/* counter + orange pyramid + juicer */}
      <rect x={-290} y={-190} width={580} height={190} fill={fresh > 0.5 ? LIME : "#a8743f"} stroke={INK} strokeWidth={8} />
      {[0, 1, 2].map((r) => Array.from({ length: 4 - r }, (_, k) => <Orange key={`${r}-${k}`} x={-200 + k * 62 + r * 31} y={-222 - r * 52} s={0.85} r={(k * 37) % 40} />))}
      <g transform="translate(170 -230)">
        <rect x={-50} y={-110} width={100} height={110} rx={14} fill="#dfe6ea" stroke={INK} strokeWidth={6} />
        <rect x={-36} y={-90} width={72} height={60} rx={8} fill={OR} opacity={0.85} />
      </g>
      {fresh > 0.5 && [0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${-60 + i * 70} ${-300}) `}>
          <path d="M-20,-50 L20,-50 L14,20 L-14,20 Z" fill="#ffb347" stroke={INK} strokeWidth={4} />
          <rect x={4} y={-80} width={6} height={40} fill={CHERRY} transform="rotate(12)" />
        </g>
      ))}
      {/* shutter */}
      <rect x={-292} y={-510} width={584} height={510 * shut} fill={dusty > 0.5 ? "#7d8790" : "#9aa4ad"} stroke={INK} strokeWidth={6} />
      {Array.from({ length: Math.floor((shut * 510) / 30) }, (_, i) => <line key={i} x1={-292} y1={-510 + 30 + i * 30} x2={292} y2={-510 + 30 + i * 30} stroke="#6f7a84" strokeWidth={5} />)}
      {shut > 0.06 && <rect x={-44} y={-510 + 510 * shut - 20} width={88} height={14} rx={6} fill="#555f68" />}
      {shut > 0.9 && (
        <g transform="translate(0 -250) rotate(-6)">
          <rect x={-150} y={-50} width={300} height={100} rx={10} fill="#fff" stroke={INK} strokeWidth={6} />
          <text y={22} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={64} fill={CHERRY} direction="rtl">مسدود</text>
        </g>
      )}
    </g>
  );
};

/** big red X stamp */
export const BigX: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = -8, o = 1 }) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      <path d="M-110,-130 L0,-30 L110,-130 L150,-90 L50,0 L150,90 L110,130 L0,30 L-110,130 L-150,90 L-50,0 L-150,-90 Z" fill={CHERRY} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    </g>
  );

export const CakeStand: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={-60} width={20} height={60} fill="#ddd" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-62} rx={130} ry={18} fill="#eee" stroke={INK} strokeWidth={5} />
    <rect x={-100} y={-190} width={200} height={120} rx={20} fill="#ff9fb8" stroke={INK} strokeWidth={6} />
    <path d="M-100,-150 q25,25 50,0 q25,25 50,0 q25,25 50,0 q25,25 50,0" fill="none" stroke="#fff" strokeWidth={10} />
    {[-60, 0, 60].map((d) => <circle key={d} cx={d} cy={-200} r={16} fill={CHERRY} stroke={INK} strokeWidth={4} />)}
  </g>
);

export const Scooter: React.FC<{ x: number; y: number; s?: number; wheel?: number }> = ({ x, y, s = 1, wheel = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-120,-60 L80,-60 L120,-150 L150,-150" stroke={INK} strokeWidth={14} fill="none" strokeLinejoin="round" />
    <rect x={-170} y={-170} width={120} height={100} rx={12} fill={LIME} stroke={INK} strokeWidth={6} />
    <text x={-110} y={-108} textAnchor="middle" fontFamily="Anton" fontSize={36} fill={INK}>GO</text>
    {[-130, 110].map((cx) => (
      <g key={cx} transform={`translate(${cx} -30) rotate(${wheel})`}>
        <circle r={34} fill="#333" stroke={INK} strokeWidth={6} />
        <line x1={-28} y1={0} x2={28} y2={0} stroke="#999" strokeWidth={5} />
      </g>
    ))}
  </g>
);

export const ClothesRack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-260} width={300} height={10} fill={INK} />
    <rect x={-150} y={-260} width={10} height={260} fill={INK} />
    <rect x={140} y={-260} width={10} height={260} fill={INK} />
    {[-100, -30, 40, 100].map((d, i) => (
      <path key={d} d={`M${d - 30},-235 L${d - 12},-245 Q${d},-238 ${d + 12},-245 L${d + 30},-235 L${d + 36},-210 L${d + 22},-205 L${d + 22},-140 L${d - 22},-140 L${d - 22},-205 L${d - 36},-210 Z`}
        fill={["#4f8fd8", CHERRY, LIME, "#b05bd6"][i]} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    ))}
  </g>
);

/** open notebook page (big) with handwritten lessons */
export const BigPage: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-430} y={-620} width={860} height={1240} rx={20} fill="#fffaf0" stroke={INK} strokeWidth={10} />
    {Array.from({ length: 16 }, (_, i) => <line key={i} x1={-400} y1={-500 + i * 72} x2={400} y2={-500 + i * 72} stroke="#bfd8f0" strokeWidth={4} />)}
    <line x1={-330} y1={-620} x2={-330} y2={620} stroke="#f2a0a8" strokeWidth={5} />
    {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-395} cy={-560 + i * 125} r={14} fill={TEAL} />)}
    {children}
  </g>
);

export const Pen: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 30, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-8} y={-110} width={16} height={100} rx={5} fill={CHERRY} stroke={INK} strokeWidth={4} />
    <path d="M-8,-10 L8,-10 L0,10 Z" fill={INK} />
  </g>
);

/** stairs of failure: 5 cracked steps + glowing 6th */
export const Stairs: React.FC<{ x: number; y: number; s?: number; glow?: number; sec?: number }> = ({ x, y, s = 1, glow = 0, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 6 }, (_, i) => {
      const last = i === 5;
      const sx = -480 + i * 160;
      const h = 110 + i * 110;
      return (
        <g key={i}>
          {last && glow > 0 && <circle cx={sx + 80} cy={-h} r={220 + Math.sin(sec * 4) * 14} fill="#ffe17a" opacity={0.45 * glow} />}
          <rect x={sx} y={-h} width={160} height={h} fill={last ? (glow > 0.5 ? "#ffd23f" : CREAM) : ["#2e6a6e", "#34777b", "#3b8388", "#438f94", "#4c9ba0"][i]} stroke={INK} strokeWidth={7} />
          {!last && <path d={`M${sx + 40},${-h} l20,30 l-14,18 l22,30`} stroke={INK} strokeWidth={5} fill="none" />}
          <text x={sx + 80} y={-h + 80} textAnchor="middle" fontFamily="Anton" fontSize={64} fill={last ? INK : "#fff"} opacity={0.9}>{i + 1}</text>
        </g>
      );
    })}
  </g>
);

export const Lamp: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && <path d="M-40,-150 L-220,120 L220,120 L40,-150 Z" fill="#ffe9a8" opacity={0.25 * on} />}
    <rect x={-6} y={-150} width={12} height={150} fill={INK} />
    <path d="M-60,-150 L60,-150 L35,-210 L-35,-210 Z" fill={OR} stroke={INK} strokeWidth={6} />
    <rect x={-50} y={-10} width={100} height={14} rx={6} fill={INK} />
  </g>
);
