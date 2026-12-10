import React from "react";
import { INK } from "../almokalama/Toon";
import { FONT_AR } from "../fonts";

/** «عشرة ثواني» — garage palette + props */
export const OIL = "#15171e";
export const STEEL = "#34475c";
export const STEEL2 = "#4b6178";
export const SAFETY = "#ff7a00";
export const HAZ = "#ffd23f";
export const TEAL = "#17a398";
export const CONCRETE = "#9aa5b1";
export const RED = "#e63946";
export const BLUEOVR = "#2f6fd6";
export const SEPIA = "#d9b98a";

/** hazard stripe band */
export const Hazard: React.FC<{ x: number; y: number; w: number; h?: number; id: string }> = ({ x, y, w, h = 40, id }) => (
  <g>
    <defs>
      <pattern id={id} width={60} height={60} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width={30} height={60} fill={HAZ} />
        <rect x={30} width={30} height={60} fill={INK} />
      </pattern>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} stroke={INK} strokeWidth={5} />
  </g>
);

export const Wrench: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#c9d3dd" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-10} y={-70} width={20} height={130} rx={8} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M-28,-70 a28,28 0 1,1 56,0 l-14,0 l0,-18 l-28,0 l0,18 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

/** pegboard wall of tools */
export const ToolWall: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 520 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w} height={300} rx={10} fill="#c79a62" stroke={INK} strokeWidth={7} />
    {Array.from({ length: Math.floor(w / 40) * 7 }, (_, i) => <circle key={i} cx={20 + (i % Math.floor(w / 40)) * 40} cy={22 + Math.floor(i / Math.floor(w / 40)) * 40} r={4} fill="#8a6a40" />)}
    {[0, 1, 2, 3, 4].map((i) => <Wrench key={i} x={60 + i * ((w - 120) / 4)} y={150} s={0.8 + (i % 2) * 0.2} r={(i % 2 ? 10 : -8)} c={["#c9d3dd", RED, "#c9d3dd", TEAL, SAFETY][i]} />)}
  </g>
);

/** car lift with a car */
export const Lift: React.FC<{ x: number; y: number; h: number; children?: React.ReactNode }> = ({ x, y, h, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-260} y={-h - 30} width={26} height={h + 30} fill={SAFETY} stroke={INK} strokeWidth={6} />
    <rect x={234} y={-h - 30} width={26} height={h + 30} fill={SAFETY} stroke={INK} strokeWidth={6} />
    <rect x={-280} y={-h} width={560} height={24} rx={6} fill={STEEL2} stroke={INK} strokeWidth={6} />
    <g transform={`translate(0 ${-h})`}>{children}</g>
  </g>
);

/** big stopwatch showing a number */
export const Stopwatch: React.FC<{ x: number; y: number; s?: number; n: string | number; k?: number; c?: string; r?: number }> = ({ x, y, s = 1, n, k = 0, c = RED, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-34} y={-250} width={68} height={50} rx={10} fill={STEEL2} stroke={INK} strokeWidth={8} />
    <rect x={150} y={-200} width={40} height={60} rx={8} fill={STEEL2} stroke={INK} strokeWidth={8} transform="rotate(40 170 -170)" />
    <circle r={210} fill="#fff" stroke={INK} strokeWidth={14} />
    <circle r={190} fill="none" stroke={c} strokeWidth={22} strokeDasharray={`${2 * Math.PI * 190 * (1 - k)} 2000`} transform="rotate(-90)" />
    {Array.from({ length: 10 }, (_, i) => <line key={i} x1={0} y1={-170} x2={0} y2={-150} stroke={INK} strokeWidth={8} transform={`rotate(${i * 36})`} />)}
    <text y={62} textAnchor="middle" fontFamily="Anton" fontSize={190} fill={INK}>{n}</text>
    <line x1={0} y1={0} x2={0} y2={-140} stroke={c} strokeWidth={10} strokeLinecap="round" transform={`rotate(${k * 360})`} opacity={0.5} />
  </g>
);

/** contract paper; name1 crossed when strike>0, name2 written in */
export const Contract: React.FC<{ x: number; y: number; s?: number; r?: number; name: string; strike?: number; name2?: string; sign?: number; glow?: number; sepia?: boolean }> = ({
  x, y, s = 1, r = 0, name, strike = 0, name2, sign = 0, glow = 0, sepia = false,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <circle r={420} fill={HAZ} opacity={0.25 * glow} />}
    <rect x={-250} y={-330} width={500} height={660} rx={14} fill={sepia ? "#f2dfbf" : "#fffdf6"} stroke={INK} strokeWidth={9} />
    <text y={-240} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={70} fill={INK} direction="rtl">عقد شراكة</text>
    <rect x={-170} y={-210} width={340} height={8} rx={4} fill={SAFETY} />
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-190} y={-170 + i * 38} width={380 - (i % 2) * 70} height={12} rx={6} fill="#cfd5dc" />)}
    <text x={190} y={40} textAnchor="end" fontFamily={FONT_AR.body} fontWeight={900} fontSize={44} fill="#6b7480" direction="rtl">الشريك:</text>
    <text y={130} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={92} fill={BLUEOVR} direction="rtl">{name}</text>
    {strike > 0 && <line x1={-150} y1={100} x2={-150 + 300 * strike} y2={100} stroke={RED} strokeWidth={16} strokeLinecap="round" />}
    {name2 && strike >= 1 && <text y={225} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={92} fill="#2a9d5c" direction="rtl" transform="rotate(-4 0 210)">{name2}</text>}
    <line x1={-200} y1={280} x2={-20} y2={280} stroke={INK} strokeWidth={4} />
    {sign > 0 && <path d={`M-190,270 q30,-50 50,-5 t50,-10 t50,5`} fill="none" stroke="#1d4fa0" strokeWidth={7} strokeLinecap="round" strokeDasharray={`${260 * sign} 400`} />}
    <circle cx={150} cy={260} r={50} fill="none" stroke={RED} strokeWidth={7} opacity={sign > 0 ? 0.85 : 0.25} />
    <text x={150} y={272} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={30} fill={RED} opacity={sign > 0 ? 0.85 : 0.25}>ختم</text>
  </g>
);

/** garage front: shutter door + sign */
export const GarageFront: React.FC<{ x: number; y: number; s?: number; name: string; shut?: number; night?: number; glow?: number }> = ({ x, y, s = 1, name, shut = 0, night = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-420} y={-760} width={840} height={760} fill={night ? "#3a4656" : "#dfe5ea"} stroke={INK} strokeWidth={10} />
    <rect x={-440} y={-860} width={880} height={130} rx={14} fill={STEEL} stroke={INK} strokeWidth={10} />
    {glow > 0 && <rect x={-440} y={-860} width={880} height={130} rx={14} fill={HAZ} opacity={0.25 * glow} />}
    <text y={-772} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={74} fill={HAZ} direction="rtl">{name}</text>
    <rect x={-340} y={-640} width={680} height={640} fill="#20262f" stroke={INK} strokeWidth={8} />
    <g>
      <rect x={-340} y={-640} width={680} height={640 * shut} fill="#9aa4ad" stroke={INK} strokeWidth={6} />
      {Array.from({ length: Math.floor(16 * shut) }, (_, i) => <line key={i} x1={-340} y1={-640 + 20 + i * 40} x2={340} y2={-640 + 20 + i * 40} stroke="#6f7a84" strokeWidth={7} />)}
    </g>
    <Hazard x={-420} y={-20} w={840} h={20} id={`hz${name.length}${shut}`} />
  </g>
);

/** office desk with a drawer that slides out */
export const DrawerDesk: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-300} width={600} height={34} rx={8} fill="#8b5a33" stroke={INK} strokeWidth={8} />
    <rect x={-280} y={-266} width={30} height={266} fill="#7a4d2b" stroke={INK} strokeWidth={6} />
    <rect x={40} y={-266} width={240} height={266} fill="#7a4d2b" stroke={INK} strokeWidth={7} />
    <g transform={`translate(${-open * 150} 0)`}>
      <rect x={50} y={-250} width={220} height={100} rx={6} fill="#a26a3e" stroke={INK} strokeWidth={7} />
      <rect x={130} y={-210} width={60} height={16} rx={8} fill={HAZ} stroke={INK} strokeWidth={4} />
    </g>
    <rect x={50} y={-130} width={220} height={100} rx={6} fill="#a26a3e" stroke={INK} strokeWidth={7} />
    <rect x={130} y={-90} width={60} height={16} rx={8} fill={HAZ} stroke={INK} strokeWidth={4} />
  </g>
);

/** phone with an angry scribbled message */
export const AngryPhone: React.FC<{ x: number; y: number; s?: number; r?: number; k: number; sent?: number; calls?: number; name?: string }> = ({ x, y, s = 1, r = 0, k, sent = 0, calls = 0, name = "الحاج عمر" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-190} y={-360} width={380} height={720} rx={50} fill="#111318" stroke={INK} strokeWidth={10} />
    <rect x={-166} y={-322} width={332} height={640} rx={26} fill={calls ? "#123b2f" : "#eef1f5"} />
    {calls ? (
      <g>
        <circle cy={-140} r={80} fill="#fff" stroke={INK} strokeWidth={6} />
        <path d="M-40,-150 q40,40 80,0" stroke={INK} strokeWidth={8} fill="none" />
        <circle cx={-26} cy={-170} r={9} fill={INK} /><circle cx={26} cy={-170} r={9} fill={INK} />
        <path d="M-30,-205 l60,0" stroke={INK} strokeWidth={10} />
        <text y={10} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={54} fill="#fff" direction="rtl">{name}</text>
        <text y={70} textAnchor="middle" fontFamily={FONT_AR.body} fontWeight={900} fontSize={36} fill="#9fe8c6" direction="rtl">كيعيط…</text>
        <circle cx={-90} cy={220} r={50} fill={RED} stroke={INK} strokeWidth={6} />
        <circle cx={90} cy={220} r={50} fill="#2ecc71" stroke={INK} strokeWidth={6} />
        <rect x={-110} y={212} width={40} height={16} rx={8} fill="#fff" transform="rotate(-30 -90 220)" />
        <rect x={70} y={212} width={40} height={16} rx={8} fill="#fff" transform="rotate(30 90 220)" />
      </g>
    ) : (
      <g>
        <rect x={-166} y={-322} width={332} height={80} fill={STEEL} />
        <text y={-268} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={40} fill="#fff" direction="rtl">{name}</text>
        <g transform={`translate(0 ${-sent * 260})`}>
          <rect x={-130} y={-120} width={280} height={60 + 200 * Math.min(1, k)} rx={24} fill={RED} stroke={INK} strokeWidth={5} />
          {Array.from({ length: Math.floor(k * 7) }, (_, i) => (
            <text key={i} x={120} y={-75 + i * 32} textAnchor="end" fontFamily="Anton" fontSize={30} fill="#fff">{["#@!%&!", "$#@!!", "%&*#@", "!!#@$", "@#%!&*", "#!!@", "$%#@!"][i]}</text>
          ))}
        </g>
        {sent > 0.5 && <text x={140} y={-20} textAnchor="end" fontFamily={FONT_AR.body} fontWeight={900} fontSize={30} fill="#6b7480" direction="rtl">تصيفط ✓✓</text>}
      </g>
    )}
  </g>
);

/** big key ring */
export const KeyRing: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle r={44} fill="none" stroke="#c9d3dd" strokeWidth={14} />
    <circle r={44} fill="none" stroke={INK} strokeWidth={4} />
    {[[-20, 1], [30, 0]].map(([a, i]) => (
      <g key={a} transform={`rotate(${a}) translate(0 40)`}>
        <rect x={-16} y={0} width={32} height={50} rx={10} fill={i ? HAZ : "#c9d3dd"} stroke={INK} strokeWidth={5} />
        <path d="M-8,50 L-8,140 L4,140 L4,128 L12,128 L12,116 L4,116 L4,104 L12,104 L12,50 Z" fill={i ? HAZ : "#c9d3dd"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      </g>
    ))}
  </g>
);

/** wall calendar showing days crossed out */
export const WeekBoard: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => {
  const days = ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-330} y={-280} width={660} height={560} rx={20} fill="#fff" stroke={INK} strokeWidth={9} />
      <rect x={-330} y={-280} width={660} height={90} rx={20} fill={RED} stroke={INK} strokeWidth={9} />
      <text y={-215} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={56} fill="#fff" direction="rtl">سيمانة</text>
      {days.map((d, i) => {
        const cx = 220 - (i % 4) * 147; const cy = -110 + Math.floor(i / 4) * 200;
        const on = k * 7 > i + 0.3;
        return (
          <g key={i}>
            <rect x={cx - 66} y={cy - 60} width={132} height={170} rx={12} fill="#f3f5f8" stroke={INK} strokeWidth={5} />
            <text x={cx} y={cy - 22} textAnchor="middle" fontFamily={FONT_AR.body} fontWeight={900} fontSize={24} fill="#6b7480" direction="rtl">{d}</text>
            <text x={cx} y={cy + 60} textAnchor="middle" fontFamily="Anton" fontSize={60} fill={INK}>{i + 1}</text>
            {on && <path d={`M${cx - 50},${cy - 40} L${cx + 50},${cy + 90} M${cx + 50},${cy - 40} L${cx - 50},${cy + 90}`} stroke={RED} strokeWidth={12} strokeLinecap="round" />}
          </g>
        );
      })}
    </g>
  );
};

/** split sign "كاراج عمر & …" */
export const PartnerSign: React.FC<{ x: number; y: number; s?: number; second: string; k?: number; c?: string }> = ({ x, y, s = 1, second, k = 1, c = BLUEOVR }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-440} y={-110} width={880} height={220} rx={24} fill={STEEL} stroke={INK} strokeWidth={10} />
    <text x={300} y={30} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill={HAZ} direction="rtl">عمر</text>
    <text x={130} y={30} textAnchor="middle" fontFamily="Anton" fontSize={84} fill="#fff">&amp;</text>
    <g opacity={k} transform={`translate(-150 0) scale(${0.6 + 0.4 * k}) translate(150 0)`}>
      <text x={-150} y={30} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill={c} stroke="#fff" strokeWidth={4} paintOrder="stroke" direction="rtl">{second}</text>
    </g>
  </g>
);
