import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** «الخدمة» palette — electric indigo nights, tangerine delivery jacket, lime + mint accents */
export const INDIGO = "#1a1033";
export const INDIGO2 = "#2c1a5a";
export const TANGER = "#ff7a1a";
export const LIME = "#c6f04a";
export const BLUE = "#2b6cff";
export const CREAM = "#fff4e0";
export const ROSE = "#ff4d6d";
export const MINT = "#5ce1c6";
export const SEPIA = "#d8b98a";
export const SEPIA2 = "#8a6a43";
export const GOLD = "#ffd23f";

/** delivery scooter, ground at y=0, facing right; seat top ≈ -200, handlebar ≈ (150,-300) */
export const Moto: React.FC<{ x: number; y: number; s?: number; wheel?: number; color?: string; box?: boolean; tag?: string; flip?: boolean; sepia?: boolean; bounce?: number }> = ({
  x, y, s = 1, wheel = 0, color = TANGER, box = true, tag, flip, sepia, bounce = 0,
}) => {
  const c = sepia ? SEPIA2 : color;
  const tire = sepia ? "#5a4630" : "#23202b";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={6} rx={240} ry={18} fill="#000" opacity={0.22} />
      {[-165, 175].map((cx) => (
        <g key={cx} transform={`translate(${cx} -58) rotate(${wheel})`}>
          <circle r={58} fill={tire} stroke={INK} strokeWidth={8} />
          <circle r={26} fill={sepia ? SEPIA : "#c9cbd6"} stroke={INK} strokeWidth={6} />
          {[0, 60, 120].map((a) => <line key={a} x1={0} y1={0} x2={0} y2={-24} stroke={INK} strokeWidth={5} transform={`rotate(${a})`} />)}
        </g>
      ))}
      <g transform={`translate(0 ${bounce})`}>
        {/* body */}
        <path d="M-230,-80 Q-240,-170 -150,-190 L-10,-190 Q20,-120 90,-110 L140,-110 L175,-60 L-120,-60 Q-150,-60 -165,-90 Z" fill={c} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M-60,-110 L90,-110 L120,-70 L-80,-70 Z" fill="#000" opacity={0.15} />
        {/* seat */}
        <rect x={-190} y={-218} width={180} height={36} rx={18} fill={sepia ? "#4a3a28" : "#2b2433"} stroke={INK} strokeWidth={7} />
        {/* front column + handlebar */}
        <path d="M175,-60 L140,-250 L120,-300" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M175,-60 L140,-250 L120,-300" stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M150,-150 Q190,-170 210,-120 L178,-70" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <line x1={95} y1={-302} x2={165} y2={-300} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <circle cx={160} cy={-250} r={16} fill={GOLD} stroke={INK} strokeWidth={6} />
        {/* delivery box */}
        {box && (
          <g transform="translate(-215 -360)">
            <rect x={0} y={0} width={150} height={140} rx={14} fill={sepia ? SEPIA : LIME} stroke={INK} strokeWidth={8} />
            <rect x={0} y={0} width={150} height={30} rx={10} fill="#000" opacity={0.12} />
            <text x={75} y={98} transform={flip ? "translate(150 0) scale(-1 1)" : undefined} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={tag && tag.length > 3 ? 34 : 50} fill={INK} direction="rtl">{tag ?? "توصيل"}</text>
          </g>
        )}
      </g>
    </g>
  );
};

/** spinning barber pole */
export const BarberPole: React.FC<{ x: number; y: number; s?: number; sec: number }> = ({ x, y, s = 1, sec }) => {
  const off = (sec * 90) % 80;
  const id = `bp${Math.round(x)}${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id={id}><rect x={-34} y={-180} width={68} height={300} rx={30} /></clipPath>
      </defs>
      <rect x={-46} y={-205} width={92} height={36} rx={14} fill="#c9cbd6" stroke={INK} strokeWidth={7} />
      <g clipPath={`url(#${id})`}>
        <rect x={-34} y={-180} width={68} height={300} fill="#fff" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M-40,${-240 + i * 80 + off} l80,-50 l0,26 l-80,50 Z`} fill={i % 2 ? BLUE : ROSE} />
        ))}
      </g>
      <rect x={-34} y={-180} width={68} height={300} rx={30} fill="none" stroke={INK} strokeWidth={8} />
      <rect x={-46} y={110} width={92} height={36} rx={14} fill="#c9cbd6" stroke={INK} strokeWidth={7} />
    </g>
  );
};

/** small barber shop facade; ground at y=0 */
export const BarberShop: React.FC<{ x: number; y: number; s?: number; sec: number; name?: string; glow?: number }> = ({ x, y, s = 1, sec, name = "صالون إبراهيم", glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-380} y={-820} width={760} height={820} fill={CREAM} stroke={INK} strokeWidth={10} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-380 + i * 85} y={-160} width={42} height={160} fill={i % 2 ? MINT : BLUE} opacity={0.85} />)}
    <rect x={-330} y={-780} width={660} height={130} rx={20} fill={INDIGO2} stroke={INK} strokeWidth={8} />
    <text x={0} y={-690} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill={GOLD} direction="rtl" opacity={0.85 + glow * 0.15}>{name}</text>
    {/* window */}
    <rect x={-300} y={-600} width={330} height={400} rx={14} fill="#bfe9f2" stroke={INK} strokeWidth={8} />
    <path d="M-280,-580 L-200,-580 L-280,-480 Z" fill="#fff" opacity={0.6} />
    <circle cx={-135} cy={-430} r={70} fill="none" stroke={INK} strokeWidth={6} opacity={0.4} />
    {/* door */}
    <rect x={90} y={-600} width={220} height={600} rx={10} fill={BLUE} stroke={INK} strokeWidth={8} />
    <circle cx={280} cy={-300} r={12} fill={GOLD} stroke={INK} strokeWidth={4} />
    <BarberPole x={-345} y={-330} s={0.8} sec={sec} />
  </g>
);

/** barber chair (side view) ground y=0 */
export const BarberChair: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = ROSE }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-20} y={-120} width={40} height={120} fill="#c9cbd6" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-4} rx={90} ry={16} fill="#c9cbd6" stroke={INK} strokeWidth={6} />
    <rect x={-110} y={-170} width={220} height={60} rx={24} fill={color} stroke={INK} strokeWidth={8} />
    <rect x={-120} y={-380} width={60} height={230} rx={24} fill={color} stroke={INK} strokeWidth={8} />
  </g>
);

/** swivel office chair seen from behind (big back); turn 0 = back to camera, 1 = turned side */
export const SwivelChair: React.FC<{ x: number; y: number; s?: number; turn: number; color?: string }> = ({ x, y, s = 1, turn, color = INDIGO2 }) => {
  const w = 300 * Math.max(0.12, Math.cos(turn * Math.PI / 2));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-14} y={-200} width={28} height={180} fill="#555" stroke={INK} strokeWidth={6} />
      {[-110, -40, 40, 110].map((d) => <circle key={d} cx={d} cy={-10} r={14} fill="#333" stroke={INK} strokeWidth={5} />)}
      <path d="M-120,-20 L120,-20" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <rect x={-w / 2} y={-640} width={w} height={460} rx={60} fill={color} stroke={INK} strokeWidth={10} />
      {w > 150 && <rect x={-w / 2 + 40} y={-600} width={w - 80} height={20} rx={10} fill="#fff" opacity={0.12} />}
    </g>
  );
};

/** bill card flying out (icon + label) */
export const BillCard: React.FC<{ x: number; y: number; s?: number; r?: number; label: string; kind: "moto" | "phone" | "cafe" | "home"; c?: string }> = ({ x, y, s = 1, r = 0, label, kind, c = ROSE }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-190} y={-120} width={380} height={240} rx={26} fill={CREAM} stroke={INK} strokeWidth={9} />
    <rect x={-190} y={-120} width={380} height={64} rx={26} fill={c} stroke={INK} strokeWidth={9} />
    <text x={0} y={-72} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={46} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke" direction="rtl">{label}</text>
    <g transform="translate(0 34)">
      {kind === "moto" && (
        <g transform="scale(0.32) translate(0 120)">
          <Moto x={0} y={0} box={false} />
        </g>
      )}
      {kind === "phone" && (
        <g>
          <rect x={-40} y={-60} width={80} height={130} rx={14} fill="#23202b" stroke={INK} strokeWidth={6} />
          <rect x={-30} y={-48} width={60} height={96} rx={6} fill={BLUE} />
          <text x={0} y={14} textAnchor="middle" fontFamily="Anton" fontSize={34} fill="#fff">%</text>
        </g>
      )}
      {kind === "cafe" && (
        <g>
          <path d="M-44,-40 L44,-40 L36,50 L-36,50 Z" fill="#fff" stroke={INK} strokeWidth={6} />
          <path d="M44,-20 q36,0 30,30 q-4,20 -34,20" fill="none" stroke={INK} strokeWidth={7} />
          <rect x={-40} y={-40} width={80} height={22} fill="#6b3d22" />
        </g>
      )}
      {kind === "home" && (
        <g>
          <path d="M-60,0 L0,-55 L60,0 Z" fill={ROSE} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <rect x={-45} y={0} width={90} height={60} fill="#fff" stroke={INK} strokeWidth={6} />
        </g>
      )}
    </g>
  </g>
);

/** big digital money counter */
export const Counter: React.FC<{ x: number; y: number; s?: number; value: number; c?: string; r?: number }> = ({ x, y, s = 1, value, c = ROSE, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-300} y={-120} width={600} height={240} rx={34} fill="#0d0a1a" stroke={INK} strokeWidth={12} />
    <rect x={-280} y={-100} width={560} height={200} rx={22} fill="#1d1440" />
    <text x={20} y={64} textAnchor="middle" fontFamily="Anton" fontSize={180} fill={c} stroke={INK} strokeWidth={4} paintOrder="stroke">{Math.max(0, Math.round(value))}</text>
    <text x={220} y={60} textAnchor="middle" fontFamily="Anton" fontSize={60} fill="#fff">DH</text>
  </g>
);

/** small "kra" receipt with dirham coin, flowing */
export const Banknote: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#3fae6b" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-40} width={160} height={80} rx={8} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-66} y={-28} width={132} height={56} rx={6} fill="none" stroke="#fff" strokeWidth={3} opacity={0.6} />
    <circle r={20} fill="#fff" opacity={0.5} />
    <text y={10} textAnchor="middle" fontFamily="Anton" fontSize={26} fill={INK}>DH</text>
  </g>
);

/** polaroid / sepia frame for the flashback */
export const Polaroid: React.FC<{ x: number; y: number; w: number; h: number; r?: number; s?: number; id: string; children?: React.ReactNode; label?: string }> = ({ x, y, w, h, r = 0, s = 1, id, children, label }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 130} fill="#fffaf0" stroke={INK} strokeWidth={8} />
    <defs><clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={SEPIA} />
      {children}
    </g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={INK} strokeWidth={5} />
    {label && <text x={0} y={h / 2 + 75} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={52} fill={SEPIA2} direction="rtl">{label}</text>}
  </g>
);

/** rope of coins flowing along a quadratic curve from a to b */
export const CoinFlow: React.FC<{ ax: number; ay: number; bx: number; by: number; k: number; sec: number; n?: number; lift?: number }> = ({ ax, ay, bx, by, k, sec, n = 8, lift = 300 }) => {
  if (k <= 0) return null;
  const cx = (ax + bx) / 2, cy = Math.min(ay, by) - lift;
  return (
    <g>
      <path d={`M${ax},${ay} Q${cx},${cy} ${bx},${by}`} stroke={GOLD} strokeWidth={6} strokeDasharray="4 22" fill="none" opacity={0.6 * k} />
      {Array.from({ length: n }, (_, i) => {
        const p = (sec * 0.7 + i / n) % 1;
        if (p > k) return null;
        const x = (1 - p) * (1 - p) * ax + 2 * (1 - p) * p * cx + p * p * bx;
        const y = (1 - p) * (1 - p) * ay + 2 * (1 - p) * p * cy + p * p * by;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${0.9 + 0.2 * Math.sin(p * 9)})`}>
            <ellipse rx={26 * Math.abs(Math.cos(sec * 6 + i))} ry={26} fill={GOLD} stroke={INK} strokeWidth={5} />
          </g>
        );
      })}
    </g>
  );
};

/** depot sign */
export const DepotSign: React.FC<{ x: number; y: number; s?: number; on?: number; sec?: number }> = ({ x, y, s = 1, on = 1, sec = 0 }) => {
  const fl = on * (0.8 + 0.2 * Math.abs(Math.sin(sec * 13)));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-380} y={-90} width={760} height={180} rx={30} fill="#120a24" stroke={INK} strokeWidth={10} />
      <rect x={-360} y={-70} width={720} height={140} rx={20} fill="none" stroke={LIME} strokeWidth={6} opacity={fl} />
      <text x={0} y={34} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={92} fill={LIME} direction="rtl" opacity={0.35 + 0.65 * fl}
        style={{ filter: `drop-shadow(0 0 ${14 * fl}px ${LIME})` }}>كرا الموطورات</text>
    </g>
  );
};
