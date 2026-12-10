import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** «الكناش» palette: chocolate night, raspberry, pistachio, cream, caramel */
export const CHOC = "#2a1712";
export const CHOC2 = "#4a2a1f";
export const RASP = "#e8336d";
export const PIST = "#8fd16a";
export const CREAM = "#fff1dc";
export const CARAMEL = "#f2a541";
export const SKY = "#6ec6ff";
export const BANK = "#1f3b6b";
export const GOLD = "#ffd23f";

/** big banknote with a large 500 */
export const Bill500: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-200} y={-100} width={400} height={200} rx={18} fill="#c98a4b" stroke={INK} strokeWidth={9} />
    <rect x={-178} y={-78} width={356} height={156} rx={12} fill="none" stroke="#8a5a2b" strokeWidth={5} strokeDasharray="14 8" />
    <circle cx={-110} cy={0} r={52} fill="#e8b877" stroke={INK} strokeWidth={5} />
    <path d="M-135,10 q25,-45 50,0 Z" fill="#8a5a2b" />
    <text x={70} y={34} textAnchor="middle" fontFamily="Anton" fontSize={110} fill={INK}>500</text>
  </g>
);

export const ThoughtCloud: React.FC<{ x: number; y: number; s: number; w?: number; h?: number; fill?: string; children?: React.ReactNode; tailX?: number; tailY?: number }> = ({
  x, y, s, w = 380, h = 300, fill = "#fff", children, tailX = -260, tailY = 380,
}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[tailX * 0.45, tailY * 0.55, 34], [tailX * 0.75, tailY * 0.8, 22], [tailX, tailY, 14]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth={7} />
      ))}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * w * 0.86} cy={Math.sin(a) * h * 0.86} r={110} fill={fill} stroke={INK} strokeWidth={8} />;
      })}
      <ellipse cx={0} cy={0} rx={w} ry={h} fill={fill} />
      {children}
    </g>
  );

export const PriceTag: React.FC<{ x: number; y: number; s?: number; r?: number; text: string; c?: string }> = ({ x, y, s = 1, r = 0, text, c = CARAMEL }) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-150,-55 L120,-55 L170,0 L120,55 L-150,55 Q-170,55 -170,35 L-170,-35 Q-170,-55 -150,-55 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <circle cx={130} cy={0} r={12} fill={CREAM} stroke={INK} strokeWidth={5} />
      <text x={-20} y={22} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={62} fill={INK} direction="rtl">{text}</text>
    </g>
  );

/** tray of Moroccan pastries (ghriba rounds + horn crescents) */
export const Tray: React.FC<{ x: number; y: number; s?: number; n?: number; steam?: number; sec?: number }> = ({ x, y, s = 1, n = 12, steam = 0, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={230} ry={40} fill="#c7c9cf" stroke={INK} strokeWidth={8} />
    <ellipse cx={0} cy={-6} rx={200} ry={28} fill="#e3e5ea" />
    {Array.from({ length: Math.min(12, n) }, (_, i) => {
      const row = i < 6 ? 0 : 1;
      const cx = -150 + (i % 6) * 60 + row * 30;
      const cy = -22 - row * 34;
      return i % 2 ? (
        <path key={i} d={`M${cx - 26},${cy} q26,-40 52,0 q-26,-16 -52,0 Z`} fill="#f3d29a" stroke={INK} strokeWidth={5} />
      ) : (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx={26} ry={18} fill="#e9b86c" stroke={INK} strokeWidth={5} />
          <path d={`M${cx - 12},${cy - 4} l8,4 M${cx + 4},${cy - 8} l8,5`} stroke="#a8703a" strokeWidth={3} />
        </g>
      );
    })}
    {steam > 0 && [0, 1, 2].map((k) => (
      <path key={k} d={`M${-80 + k * 80},-90 q20,-30 0,-60 q-20,-30 0,-60`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={steam * (0.5 + 0.4 * Math.sin(sec * 4 + k))} transform={`translate(0 ${-((sec * 40 + k * 20) % 30)})`} />
    ))}
  </g>
);

export const Oven: React.FC<{ x: number; y: number; s?: number; glow?: number; open?: number }> = ({ x, y, s = 1, glow = 0, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-190} y={-420} width={380} height={420} rx={16} fill="#d9dde3" stroke={INK} strokeWidth={9} />
    <rect x={-170} y={-400} width={340} height={70} rx={8} fill="#3a3f48" stroke={INK} strokeWidth={5} />
    {[-110, -40, 30, 100].map((cx) => <circle key={cx} cx={cx} cy={-365} r={18} fill="#cfd3da" stroke={INK} strokeWidth={4} />)}
    <rect x={-160} y={-300} width={320} height={250} rx={12} fill="#22252b" stroke={INK} strokeWidth={7} />
    <rect x={-130} y={-270} width={260} height={190} rx={10} fill={`rgba(255,${140 + 60 * glow},60,${0.25 + 0.65 * glow})`} />
    {glow > 0 && <circle cx={0} cy={-175} r={260} fill={CARAMEL} opacity={0.18 * glow} />}
    <rect x={-120} y={-325} width={240} height={16} rx={8} fill="#9aa1ab" stroke={INK} strokeWidth={4} transform={`translate(0 ${open * 30})`} />
  </g>
);

const NAMES: [string, string][] = [["سعاد", "غريبة"], ["خالد", "كعب غزال"], ["مينة", "بريوات"], ["رضى", "غريبة"], ["نادية", "فقاص"], ["عمر", "كعب غزال"], ["حياة", "شباكية"], ["ياسين", "غريبة"]];
/** «الكناش»: the open notebook with customers' names, a hidden number and what they liked */
export const Kenash: React.FC<{ x: number; y: number; s?: number; r?: number; rows: number; glow?: number; sec?: number }> = ({ x, y, s = 1, r = 0, rows, glow = 0, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && (
      <g opacity={glow}>
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M0,0 L-70,-560 L70,-560 Z" fill={GOLD} opacity={0.22} transform={`rotate(${i * 30 + sec * 18})`} />
        ))}
        <circle r={430} fill={GOLD} opacity={0.18} />
      </g>
    )}
    <rect x={-345} y={-245} width={690} height={490} rx={18} fill="#2f6b4f" stroke={INK} strokeWidth={10} />
    <rect x={-325} y={-228} width={315} height={456} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
    <rect x={10} y={-228} width={315} height={456} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
    <line x1={0} y1={-228} x2={0} y2={228} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 8 }, (_, i) => {
      const col = i < 4 ? 1 : 0;
      const row = i % 4;
      const cx = col ? 168 : -168;
      const cy = -150 + row * 100;
      const k = Math.max(0, Math.min(1, rows - i));
      if (k <= 0) return <line key={i} x1={cx - 140} y1={cy + 30} x2={cx + 140} y2={cy + 30} stroke="#e0caa4" strokeWidth={3} />;
      return (
        <g key={i} opacity={Math.min(1, k * 2)}>
          <text x={cx + 135} y={cy} textAnchor="start" fontFamily={FONT_AR.title} fontSize={46} fill={INK} direction="rtl">{NAMES[i][0]}</text>
          <text x={cx - 135} y={cy} textAnchor="start" fontFamily="Inter" fontWeight={800} fontSize={26} fill="#2b5fa8">06•• ••</text>
          <text x={cx + 135} y={cy + 34} textAnchor="start" fontFamily={FONT_AR.body} fontWeight={800} fontSize={28} fill={RASP} direction="rtl">{`♥ ${NAMES[i][1]}`}</text>
          <line x1={cx - 140} y1={cy + 48} x2={cx - 140 + 280 * k} y2={cy + 48} stroke="#e0caa4" strokeWidth={3} />
        </g>
      );
    })}
  </g>
);

/** phone with stacked order notifications */
export const OrderPhone: React.FC<{ x: number; y: number; s?: number; r?: number; n: number; sec: number; buzz?: number }> = ({ x, y, s = 1, r = 0, n, sec, buzz = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r + buzz * Math.sin(sec * 70) * 4}) scale(${s})`}>
    <rect x={-150} y={-280} width={300} height={560} rx={46} fill="#18181d" stroke={INK} strokeWidth={8} />
    <rect x={-132} y={-258} width={264} height={516} rx={32} fill="#2a2140" />
    <rect x={-40} y={-248} width={80} height={14} rx={7} fill="#000" />
    {Array.from({ length: Math.min(5, n) }, (_, i) => (
      <g key={i} transform={`translate(0 ${-170 + i * 96})`}>
        <rect x={-118} y={-38} width={236} height={78} rx={16} fill={CREAM} stroke={INK} strokeWidth={4} />
        <circle cx={82} cy={0} r={22} fill={PIST} stroke={INK} strokeWidth={3} />
        <path d="M72,0 l8,8 l14,-16" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        <text x={50} y={12} textAnchor="end" fontFamily={FONT_AR.title} fontSize={34} fill={INK} direction="rtl">طلب جديد</text>
      </g>
    ))}
    {n > 0 && (
      <g transform="translate(130 -260)">
        <circle r={46} fill={RASP} stroke={INK} strokeWidth={6} />
        <text y={16} textAnchor="middle" fontFamily="Anton" fontSize={46} fill="#fff">{n}</text>
      </g>
    )}
  </g>
);

/** shopping basket (ingredients) */
export const Basket: React.FC<{ x: number; y: number; s?: number; fill?: number; cross?: number }> = ({ x, y, s = 1, fill = 0, cross = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-120,-120 Q0,-260 120,-120" fill="none" stroke={INK} strokeWidth={12} />
    {fill > 0 && (
      <g transform={`translate(0 ${(1 - fill) * 80})`}>
        <rect x={-90} y={-200} width={70} height={110} rx={8} fill="#f4efe6" stroke={INK} strokeWidth={5} />
        <text x={-55} y={-130} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={26} fill={INK}>فرينة</text>
        {[0, 1, 2].map((i) => <ellipse key={i} cx={10 + i * 34} cy={-125} rx={20} ry={26} fill="#fff8ea" stroke={INK} strokeWidth={4} />)}
        <rect x={40} y={-190} width={50} height={80} rx={8} fill={GOLD} stroke={INK} strokeWidth={4} />
      </g>
    )}
    <path d="M-150,-120 L150,-120 L115,40 L-115,40 Z" fill={CARAMEL} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {[-80, 0, 80].map((d) => <line key={d} x1={d} y1={-110} x2={d * 0.8} y2={30} stroke="#b06f22" strokeWidth={6} />)}
    {cross > 0 && (
      <g opacity={cross}>
        <path d="M-170,-210 L170,90 M170,-210 L-170,90" stroke={RASP} strokeWidth={30} strokeLinecap="round" />
      </g>
    )}
  </g>
);

/** balance scale: left pan money bag, right pan notebook; tilt >0 means the right side is heavier */
export const Balance: React.FC<{ x: number; y: number; s?: number; tilt: number; glow?: number; sec?: number }> = ({ x, y, s = 1, tilt, glow = 0, sec = 0 }) => {
  const a = tilt * 16;
  const rad = (a * Math.PI) / 180;
  const L = 330;
  const lx = -Math.cos(rad) * L, ly = -Math.sin(rad) * L;
  const rx = Math.cos(rad) * L, ry = Math.sin(rad) * L;
  const pan = (px: number, py: number, child: React.ReactNode) => (
    <g transform={`translate(${px} ${py})`}>
      <path d="M0,0 L-110,190 M0,0 L110,190" stroke={INK} strokeWidth={6} />
      <path d="M-150,190 Q0,260 150,190 Z" fill="#c9a14a" stroke={INK} strokeWidth={8} />
      {child}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-22} y={0} width={44} height={560} fill="#c9a14a" stroke={INK} strokeWidth={8} />
      <path d="M-170,600 L170,600 L120,540 L-120,540 Z" fill="#c9a14a" stroke={INK} strokeWidth={8} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#e3bd5f" strokeWidth={18} strokeLinecap="round" />
      <circle r={34} fill="#e3bd5f" stroke={INK} strokeWidth={8} />
      {pan(lx, ly, (
        <g transform="translate(0 120)">
          <path d="M-80,60 Q-110,-20 -40,-50 L-50,-80 L50,-80 L40,-50 Q110,-20 80,60 Z" fill="#7c5a3a" stroke={INK} strokeWidth={7} />
          <text y={36} textAnchor="middle" fontFamily="Anton" fontSize={50} fill={GOLD}>DH</text>
        </g>
      ))}
      {pan(rx, ry, (
        <g transform="translate(0 135)">
          {glow > 0 && <circle r={150} fill={GOLD} opacity={0.35 * glow * (0.8 + 0.2 * Math.sin(sec * 6))} />}
          <rect x={-95} y={-60} width={190} height={120} rx={10} fill="#2f6b4f" stroke={INK} strokeWidth={7} />
          <rect x={-80} y={-48} width={160} height={96} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} />
          {[0, 1, 2].map((i) => <line key={i} x1={-60} y1={-22 + i * 24} x2={60} y2={-22 + i * 24} stroke="#2b5fa8" strokeWidth={6} strokeLinecap="round" />)}
        </g>
      ))}
    </g>
  );
};

/** bank front: blue wall, sign, glass counter */
export const BankSet: React.FC<{ G: number; x0?: number; w?: number }> = ({ G, x0 = -300, w = 1500 }) => (
  <g>
    <rect x={x0} y={-300} width={w} height={G + 300} fill="#d9e6f5" />
    {Array.from({ length: Math.ceil(w / 120) }, (_, i) => <rect key={i} x={x0 + i * 120} y={-300} width={60} height={G + 300} fill="#cfdff0" />)}
    <rect x={60} y={300} width={900} height={150} rx={20} fill={BANK} stroke={INK} strokeWidth={10} />
    <text x={510} y={410} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={110} fill="#fff" direction="rtl">البنكة</text>
    <rect x={x0} y={G} width={w} height={700} fill="#9fb3c8" />
    {Array.from({ length: Math.ceil(w / 160) }, (_, i) => <rect key={i} x={x0 + i * 160} y={G} width={150} height={18} fill="#8da2b8" />)}
  </g>
);

export const BankCounter: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 560 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={340} fill={BANK} stroke={INK} strokeWidth={9} />
    <rect x={-w / 2 - 20} y={-24} width={w + 40} height={30} rx={8} fill="#e8eef6" stroke={INK} strokeWidth={7} />
    <rect x={-w / 2 + 20} y={-330} width={w - 40} height={300} fill="#bfe1f5" opacity={0.35} stroke={INK} strokeWidth={6} />
  </g>
);

/** night sky of contacts lighting up after the message */
export const Contacts: React.FC<{ sec: number; k: number; cx: number; cy: number }> = ({ sec, k, cx, cy }) => {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const a = -Math.PI * 0.95 + (i / 15) * Math.PI * 0.9;
    const r = 420 + ((i * 97) % 5) * 70;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.9] as [number, number];
  });
  return (
    <g>
      {pts.map(([px, py], i) => {
        const t0 = i / 16;
        const p = Math.max(0, Math.min(1, (k - t0) * 4));
        const on = k > t0 + 0.2;
        const ex = cx + (px - cx) * p, ey = cy + (py - cy) * p;
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={ex} y2={ey} stroke={GOLD} strokeWidth={4} strokeDasharray="10 12" opacity={p > 0 ? 0.55 : 0} />
            <circle cx={px} cy={py} r={on ? 30 + 3 * Math.sin(sec * 5 + i) : 22} fill={on ? GOLD : "#3a2c52"} stroke={INK} strokeWidth={5} />
            {on && <circle cx={px} cy={py} r={60} fill={GOLD} opacity={0.18} />}
            {p > 0 && p < 1 && (
              <g transform={`translate(${ex} ${ey}) scale(0.9)`}>
                <rect x={-26} y={-18} width={52} height={36} rx={4} fill="#fff" stroke={INK} strokeWidth={4} />
                <path d="M-26,-18 L0,4 L26,-18" fill="none" stroke={INK} strokeWidth={4} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};
