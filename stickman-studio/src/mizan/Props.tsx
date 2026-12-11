import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** «الميزان» — new props: olive souk, dial scale, olive stalls, plastic bags, hotel order, the lady's ledger. */
export const OLIVE = "#6b8e23";
export const OLIVE2 = "#4b6a1a";
export const OLIVED = "#2c3a14";
export const BLACKO = "#3a2a3e";
export const TERRA = "#c8553d";
export const TERRA2 = "#8f3a2a";
export const SAFFRON = "#f4b400";
export const SAND = "#f3e2c0";
export const DUSK = "#2a1f3d";
export const DUSK2 = "#45305e";
export const NEON = "#ff3fa4";
export const GREEN = "#2fbf71";
export const RED = "#e63946";

const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** a single olive */
export const Olive: React.FC<{ x: number; y: number; s?: number; r?: number; black?: boolean }> = ({ x, y, s = 1, r = 0, black }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={20} ry={14} fill={black ? BLACKO : OLIVE} stroke={INK} strokeWidth={4} />
    <ellipse cx={-6} cy={-5} rx={6} ry={3} fill="#fff" opacity={0.45} />
  </g>
);

/** a mound of olives in a clay bowl */
export const OliveBowl: React.FC<{ x: number; y: number; s?: number; c?: string; black?: boolean; seed?: number }> = ({ x, y, s = 1, c = TERRA, black, seed = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 16 }, (_, i) => {
      const a = rnd(i + seed * 20);
      const row = Math.floor(i / 6);
      const ox = -90 + (i % 6) * 36 + row * 18 + a * 8;
      const oy = -20 - row * 22 - (row === 2 ? 4 : 0);
      if (row === 2 && (i % 6) > 3) return null;
      return <Olive key={i} x={ox} y={oy} s={0.9} r={a * 60} black={black ? (i % 5 !== 0) : (i % 7 === 0)} />;
    })}
    <path d="M-120,-10 L120,-10 Q110,60 0,66 Q-110,60 -120,-10 Z" fill={c} stroke={INK} strokeWidth={7} />
    <path d="M-104,16 Q0,30 104,16" stroke="#fff" strokeWidth={5} opacity={0.4} fill="none" />
  </g>
);

/** shop dial scale with a big readout. shown: number on the display; real: number revealed by the x-ray (if given) */
export const DialScale: React.FC<{ x: number; y: number; s?: number; shown: string; needle: number; real?: string; xray?: number; c?: string; load?: number; glow?: number; glowC?: string }> = ({
  x, y, s = 1, shown, needle, real, xray = 0, c = "#e8e2d4", load = 0, glow = 0, glowC = GREEN,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle cy={-230} r={300} fill={glowC} opacity={0.3 * glow} />}
    {/* pan */}
    <path d="M-200,-420 Q0,-370 200,-420 L180,-440 L-180,-440 Z" fill="#cfd6dc" stroke={INK} strokeWidth={8} />
    {load > 0 && (
      <g transform={`translate(0 ${-440})`}>
        <path d={`M-120,0 Q-130,${-140 * load} -60,${-160 * load} L60,${-160 * load} Q130,${-140 * load} 120,0 Z`} fill="rgba(255,255,255,0.75)" stroke={INK} strokeWidth={5} />
        {Array.from({ length: Math.round(load * 10) }, (_, i) => <Olive key={i} x={-70 + (i % 5) * 35} y={-26 - Math.floor(i / 5) * 30} s={0.8} r={i * 30} black={i % 3 === 0} />)}
      </g>
    )}
    <rect x={-30} y={-380} width={60} height={60} fill="#9aa5b1" stroke={INK} strokeWidth={7} />
    {/* body */}
    <rect x={-210} y={-330} width={420} height={330} rx={50} fill={c} stroke={INK} strokeWidth={9} />
    <circle cx={0} cy={-190} r={130} fill="#fffdf6" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 21 }, (_, i) => {
      const a = (-120 + i * 12) * (Math.PI / 180);
      const L = i % 5 === 0 ? 30 : 16;
      return <line key={i} x1={Math.sin(a) * 118} y1={-190 - Math.cos(a) * 118} x2={Math.sin(a) * (118 - L)} y2={-190 - Math.cos(a) * (118 - L)} stroke={INK} strokeWidth={i % 5 === 0 ? 6 : 3} />;
    })}
    <g transform={`translate(0 -190) rotate(${-120 + needle * 240})`}>
      <line x1={0} y1={14} x2={0} y2={-105} stroke={RED} strokeWidth={9} strokeLinecap="round" />
    </g>
    <circle cx={0} cy={-190} r={14} fill={INK} />
    <rect x={-120} y={-60} width={240} height={46} rx={8} fill="#1d2a1d" stroke={INK} strokeWidth={5} />
    <text x={0} y={-25} textAnchor="middle" fontFamily="Anton" fontSize={36} fill="#9dff8a">{shown}</text>
    {/* x-ray: the truth */}
    {xray > 0 && real && (
      <g opacity={xray}>
        <rect x={-230} y={-350} width={460} height={370} rx={50} fill="rgba(20,40,90,0.82)" stroke="#7fd4ff" strokeWidth={8} />
        {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-230} y1={-330 + i * 46} x2={230} y2={-330 + i * 46} stroke="#7fd4ff" strokeWidth={2} opacity={0.35} />)}
        <text x={0} y={-150} textAnchor="middle" fontFamily="Anton" fontSize={130} fill="#fff" stroke={RED} strokeWidth={6} paintOrder="stroke">{real}</text>
        <text x={0} y={-60} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={58} fill="#7fd4ff" direction="rtl">الوزن الحقيقي</text>
      </g>
    )}
  </g>
);

/** an olive stall facing the alley: awning colour, sign, bowls, optional neon + shutter */
export const OliveStall: React.FC<{ x: number; y: number; s?: number; name: string; awn?: [string, string]; wall?: string; neon?: number; shut?: number; sec?: number; dim?: number; rent?: number; small?: boolean }> = ({
  x, y, s = 1, name, awn = [OLIVE, SAND], wall = "#e9c89a", neon = 0, shut = 0, sec = 0, dim = 0, rent = 0, small,
}) => {
  const w = small ? 520 : 680;
  const hw = w / 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-hw} y={-860} width={w} height={860} fill={wall} stroke={INK} strokeWidth={9} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-hw} y={-860 + i * 52} width={w} height={4} fill="#000" opacity={0.06} />)}
      {/* sign */}
      <g transform="translate(0 -760)">
        {neon > 0 && <rect x={-hw + 10} y={-90} width={w - 20} height={180} rx={30} fill={NEON} opacity={0.35 * neon * (0.75 + 0.25 * Math.sin(sec * 18))} />}
        <rect x={-hw + 40} y={-66} width={w - 80} height={132} rx={22} fill={neon > 0 ? "#200a24" : OLIVED} stroke={neon > 0 ? NEON : "#c9a14a"} strokeWidth={neon > 0 ? 10 : 6} />
        <text y={28} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={small ? 70 : 84} fill={neon > 0 ? "#ffe3f3" : SAFFRON} direction="rtl">{name}</text>
        {neon > 0 && Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={-hw + 60 + i * ((w - 120) / 11)} cy={-82} r={10} fill={(i + Math.floor(sec * 8)) % 2 ? "#fff36b" : "#5a3a10"} stroke={INK} strokeWidth={3} />
        ))}
      </g>
      {/* awning */}
      {Array.from({ length: small ? 6 : 8 }, (_, i) => (
        <path key={i} d={`M${-hw - 20 + i * ((w + 40) / (small ? 6 : 8))},-600 l${(w + 40) / (small ? 6 : 8)},0 l0,76 q${-(w + 40) / (small ? 12 : 16)},44 ${-(w + 40) / (small ? 6 : 8)},0 Z`} fill={i % 2 ? awn[1] : awn[0]} stroke={INK} strokeWidth={6} />
      ))}
      {/* opening */}
      <rect x={-hw + 60} y={-500} width={w - 120} height={500} fill="#4a2e1c" stroke={INK} strokeWidth={8} />
      {[0, 1].map((r) => <rect key={r} x={-hw + 72} y={-360 + r * 150} width={w - 144} height={14} fill="#8a5a33" />)}
      {Array.from({ length: small ? 4 : 5 }, (_, k) => (
        <g key={k}>
          <rect x={-hw + 90 + k * ((w - 180) / (small ? 4 : 5))} y={-430} width={50} height={70} rx={10} fill={["#d9e8a8", "#f2d16b", "#b9d47a", "#e9b04a", "#cde39b"][k]} stroke={INK} strokeWidth={4} opacity={0.95} />
          <rect x={-hw + 100 + k * ((w - 180) / (small ? 4 : 5))} y={-280} width={40} height={64} rx={8} fill={["#7a9a2e", "#3a2a3e", "#c8553d", "#6b8e23", "#f4b400"][k]} stroke={INK} strokeWidth={4} />
        </g>
      ))}
      {/* counter with bowls */}
      <rect x={-hw + 30} y={-150} width={w - 60} height={150} fill="#7a4a2a" stroke={INK} strokeWidth={8} />
      {Array.from({ length: small ? 3 : 4 }, (_, k) => (
        <OliveBowl key={k} x={-hw + 110 + k * ((w - 220) / ((small ? 3 : 4) - 1))} y={-160} s={0.62} c={[TERRA, "#2f6fd6", SAFFRON, "#1f9e95"][k]} black={k % 2 === 1} seed={k} />
      ))}
      {/* shutter */}
      {shut > 0 && (
        <g>
          <rect x={-hw + 58} y={-502} width={w - 116} height={502 * shut} fill="#8e979f" stroke={INK} strokeWidth={6} />
          {Array.from({ length: Math.floor((shut * 502) / 30) }, (_, i) => <line key={i} x1={-hw + 58} y1={-502 + 30 + i * 30} x2={hw - 58} y2={-502 + 30 + i * 30} stroke="#6b737b" strokeWidth={5} />)}
        </g>
      )}
      {rent > 0 && (
        <g transform={`translate(0 -250) rotate(-6) scale(${rent})`}>
          <rect x={-170} y={-70} width={340} height={140} rx={10} fill="#fff" stroke={INK} strokeWidth={7} />
          <text y={30} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill={RED} direction="rtl">للكراء</text>
        </g>
      )}
      {dim > 0 && <rect x={-hw} y={-860} width={w} height={860} fill="#0b0b14" opacity={0.45 * dim} />}
    </g>
  );
};

/** plastic shopping bag (ميكة) full of olives */
export const Mika: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; tag?: string; tagC?: string }> = ({ x, y, s = 1, r = 0, c = "#f7f7f2", tag, tagC = RED }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-40,-90 q0,-40 20,-40 q20,0 20,40 M0,-90 q0,-40 20,-40 q20,0 20,40" stroke={INK} strokeWidth={6} fill="none" />
    <path d="M-70,-90 L70,-90 L82,60 Q0,84 -82,60 Z" fill={c} stroke={INK} strokeWidth={6} opacity={0.95} />
    {Array.from({ length: 7 }, (_, i) => <Olive key={i} x={-48 + (i % 4) * 32} y={20 + Math.floor(i / 4) * 26} s={0.7} r={i * 40} black={i % 3 === 1} />)}
    {tag && (
      <g transform="translate(0 -40)">
        <rect x={-66} y={-26} width={132} height={52} rx={10} fill={tagC} stroke={INK} strokeWidth={5} />
        <text y={14} textAnchor="middle" fontFamily="Anton" fontSize={36} fill="#fff">{tag}</text>
      </g>
    )}
  </g>
);

/** big hotel order sheet with a stamp */
export const OrderSheet: React.FC<{ x: number; y: number; s?: number; r?: number; stamp?: number; glow?: number }> = ({ x, y, s = 1, r = 0, stamp = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <circle r={420} fill={SAFFRON} opacity={0.3 * glow} />}
    <rect x={-260} y={-340} width={520} height={680} rx={16} fill="#fffdf4" stroke={INK} strokeWidth={10} />
    <rect x={-260} y={-340} width={520} height={130} rx={16} fill={DUSK} stroke={INK} strokeWidth={10} />
    {/* hotel icon */}
    <g transform="translate(-170 -275)">
      <rect x={-34} y={-40} width={68} height={80} fill={SAFFRON} stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((r2) => [0, 1].map((c2) => <rect key={`${r2}${c2}`} x={-24 + c2 * 28} y={-32 + r2 * 24} width={18} height={14} fill={DUSK} />))}
    </g>
    <text x={40} y={-258} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={70} fill="#fff" direction="rtl">طلبية أوطيل</text>
    {["زيتون أخضر", "زيتون كحل", "زيتون محرحر", "زيت العود"].map((t, i) => (
      <g key={i} transform={`translate(0 ${-140 + i * 92})`}>
        <text x={210} y={0} textAnchor="start" fontFamily={FONT_AR.body} fontWeight={800} fontSize={44} fill={INK} direction="rtl">{t}</text>
        <rect x={-220} y={-34} width={160} height={46} rx={8} fill={i % 2 ? "#e6f6d8" : "#fff2c6"} stroke={INK} strokeWidth={4} />
        <text x={-140} y={0} textAnchor="middle" fontFamily="Anton" fontSize={36} fill={OLIVE2}>{["50 KG", "40 KG", "30 KG", "20 L"][i]}</text>
      </g>
    ))}
    <line x1={-210} y1={250} x2={60} y2={250} stroke={INK} strokeWidth={4} strokeDasharray="12 10" />
    {stamp > 0 && (
      <g transform={`translate(140 230) rotate(-14) scale(${1 + (1 - Math.min(1, stamp)) * 1.6})`} opacity={Math.min(1, stamp * 1.4)}>
        <rect x={-120} y={-60} width={240} height={120} rx={20} fill="none" stroke={GREEN} strokeWidth={12} />
        <text y={24} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={70} fill={GREEN} direction="rtl">مقبول</text>
      </g>
    )}
  </g>
);

/** the lady's ledger: two columns of weekly weights */
export const Ledger: React.FC<{ x: number; y: number; s?: number; r?: number; rows: number; hl?: number }> = ({ x, y, s = 1, r = 0, rows, hl = 0 }) => {
  const L = ["-90g", "-120g", "-80g", "-110g", "-100g"];
  const R = ["+40g", "+60g", "+50g", "+45g", "+55g"];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-420} y={-360} width={840} height={720} rx={20} fill="#fbf6e6" stroke={INK} strokeWidth={10} />
      <line x1={0} y1={-340} x2={0} y2={340} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-400} y1={-200 + i * 64} x2={400} y2={-200 + i * 64} stroke="#9cc3e6" strokeWidth={3} />)}
      <rect x={-410} y={-350} width={400} height={120} rx={14} fill={hl > 0 ? "#ffd6d6" : "#f0e6cc"} />
      <rect x={10} y={-350} width={400} height={120} rx={14} fill={hl > 0 ? "#d8f6df" : "#f0e6cc"} />
      <text x={210} y={-262} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={74} fill={RED} direction="rtl">ياسين</text>
      <text x={-210} y={-262} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={74} fill={OLIVE2} direction="rtl">حمزة</text>
      {Array.from({ length: 5 }, (_, i) => {
        const on = Math.min(1, Math.max(0, rows - i));
        return (
          <g key={i} opacity={on}>
            <text x={210} y={-150 + i * 110} textAnchor="middle" fontFamily="Anton" fontSize={80} fill={RED} transform={`translate(0 ${(1 - on) * 20})`}>{L[i]}</text>
            <text x={-210} y={-150 + i * 110} textAnchor="middle" fontFamily="Anton" fontSize={80} fill={GREEN} transform={`translate(0 ${(1 - on) * 20})`}>{R[i]}</text>
          </g>
        );
      })}
    </g>
  );
};

/** souk lantern (fanous) */
export const Fanous: React.FC<{ x: number; y: number; s?: number; sec?: number; c?: string; len?: number }> = ({ x, y, s = 1, sec = 0, c = SAFFRON, len = 80 }) => {
  const sw = Math.sin(sec * 1.6 + x) * 4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sw}) scale(${s})`}>
      <line x1={0} y1={-len} x2={0} y2={0} stroke={INK} strokeWidth={4} />
      <circle cy={60} r={90} fill={c} opacity={0.18} />
      <path d="M-26,0 L26,0 L40,40 L30,110 L-30,110 L-40,40 Z" fill={c} stroke={INK} strokeWidth={6} />
      <path d="M-14,20 L14,20 L20,90 L-20,90 Z" fill="#fff3b0" />
      <path d="M-30,110 L30,110 L0,140 Z" fill="#8a5a33" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** boom-box speaker with notes */
export const Speaker: React.FC<{ x: number; y: number; s?: number; sec: number }> = ({ x, y, s = 1, sec }) => {
  const p = 1 + Math.max(0, Math.sin(sec * 14)) * 0.08;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-80} y={-150} width={160} height={260} rx={18} fill="#25202c" stroke={INK} strokeWidth={7} />
      <circle cy={-80} r={40 * p} fill="#5b5466" stroke={INK} strokeWidth={6} />
      <circle cy={30} r={56 * p} fill="#5b5466" stroke={INK} strokeWidth={6} />
      <circle cy={30} r={18} fill={INK} />
      {[0, 1, 2].map((i) => {
        const k = (sec * 0.9 + i / 3) % 1;
        return (
          <text key={i} x={(i - 1) * 70 + Math.sin(k * 6 + i) * 20} y={-170 - k * 220} textAnchor="middle" fontSize={70} fill={[NEON, SAFFRON, "#7fd4ff"][i]} stroke={INK} strokeWidth={4} paintOrder="stroke" opacity={1 - k}>♪</text>
        );
      })}
    </g>
  );
};

/** kitchen scale (small digital) for the lady at home */
export const KitchenScale: React.FC<{ x: number; y: number; s?: number; text: string; c?: string }> = ({ x, y, s = 1, text, c = "#f2f2f2" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-70} width={300} height={70} rx={18} fill={c} stroke={INK} strokeWidth={7} />
    <rect x={-170} y={-92} width={340} height={26} rx={10} fill="#cfd6dc" stroke={INK} strokeWidth={6} />
    <rect x={-80} y={-52} width={160} height={40} rx={6} fill="#1d2a1d" stroke={INK} strokeWidth={4} />
    <text y={-22} textAnchor="middle" fontFamily="Anton" fontSize={30} fill="#9dff8a">{text}</text>
  </g>
);
