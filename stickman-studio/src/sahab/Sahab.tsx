import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SMOOTH, SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Bill, Cam, Captions, Flash, FPS, H, Iris, Phone, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT, BACK } from "../almokalama/lib";
import { Car } from "../salary/Props";
import { Bag, CafeTable, Crutch, Door, Frame, Lights, PhoneUI, RainWindow, Sofa, WallClock } from "./Props";

/** «الصاحب» — SOUL STICKMAN STUDIO. 30 s, 1080x1920, 60 fps. Psychology & relationships. */
export const SAH_DURATION = 30 * FPS;
const A = "sahab";
const SFXDIR = "almokalama";
const CAP_Y = 1655;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const YAS: Ch = { shirt: "#3d7cff", pants: "#2b2f3a", acc: ["hair"] };
const HAM: Ch = { shirt: "#ffb000", pants: "#4a3b2a", acc: ["cap", "mustache"] };
const RED: Ch = { shirt: "#2fa36b", pants: "#34404d", acc: ["beard"] };
const CROWD = ["#ff5d8f", "#9d7bff", "#ff9f40", "#5ee0c1", "#e5394b", "#f5c542", "#7fd34e", "#4fc3f7"];
const CROWD_ACC: Acc[][] = [["hair"], ["cap"], ["glasses"], [], ["hair", "glasses"], ["mustache"], ["beard"], ["hood"]];

const useT = () => {
  const f = useCurrentFrame();
  return { sec: f / FPS, t: f / 2 };
};
const pick = <T,>(sec: number, list: [number, T][]): T => {
  let v = list[0][1];
  for (const [a, x] of list) if (sec >= a) v = x;
  return v;
};
const breathe = (tt: number, p: Pose, seed = 0): Pose => ({ ...p, y: p.y + Math.sin(tt * 0.12 + seed) * 2, head: p.head + Math.sin(tt * 0.07 + seed) * 3 });
const dance = (tt: number, p: Pose, seed = 0): Pose => {
  const b = Math.sin(tt * 0.42 + seed);
  return { ...p, y: p.y - Math.abs(b) * 14, la1: -140 + b * 25, la2: -30, ra1: 140 + b * 25, ra2: 30, head: b * 8, ll1: -14 + b * 10, rl1: 14 + b * 10 };
};
const SIT = { ll1: 82, ll2: -82, rl1: 88, rl2: -84 };

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; stroke?: string; rot?: number; children: React.ReactNode; out?: number }> = ({
  sec, at, x, y, size, color = "#ffd23f", stroke = INK, rot = -4, children, out,
}) => {
  const d = sec - at;
  if (d < 0) return null;
  const s = interpolate(d, [0, 0.09, 0.15, 0.22], [3, 0.9, 1.06, 1], cl);
  let o = interpolate(d, [0, 0.05], [0, 1], cl);
  if (out !== undefined) o *= interpolate(sec, [out, out + 0.15], [1, 0], cl);
  return (
    <div dir="rtl" style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`, opacity: o, fontFamily: FONT_AR.title, fontSize: size, color,
      WebkitTextStroke: `${size * 0.1}px ${stroke}`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 10px 0 rgba(0,0,0,0.3)", lineHeight: 1 }}>
      {children}
    </div>
  );
};

const Heart: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#ff4d6d" }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0,30 C-60,-10 -40,-60 0,-30 C40,-60 60,-10 0,30 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
);

const Poof: React.FC<{ x: number; y: number; d: number }> = ({ x, y, d }) => {
  if (d < 0 || d > 0.45) return null;
  const k = d / 0.45;
  return (
    <g opacity={1 - k}>
      {Array.from({ length: 7 }, (_, i) => {
        const a = (i / 7) * Math.PI * 2;
        return <circle key={i} cx={x + Math.cos(a) * 70 * k} cy={y + Math.sin(a) * 70 * k} r={30 * (1 - k * 0.6)} fill="#e9e3f5" stroke={INK} strokeWidth={4} />;
      })}
    </g>
  );
};

/* ======================= A. HOOK 0–3.0 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  const G = 1450;
  const dark = kf(sec, [1.62, 1.85], [0, 1]);
  const back: [number, number][] = [[175, 0], [385, 1], [700, 2], [905, 3]];
  const front: [number, number][] = [[95, 4], [295, 5], [790, 6], [985, 7]];
  const gone = (i: number) => 1.72 + [3, 6, 1, 4, 0, 7, 2, 5][i] * 0.1;
  const left = Array.from({ length: 8 }, (_, i): number => (sec < gone(i) ? 1 : 0)).reduce((a, b) => a + b, 0);
  const count = sec < 1.72 ? 20 : Math.round((left / 8) * 20);
  const friend = ([x, i]: [number, number], s: number, g: number) => {
    const d = sec - gone(i);
    const sc = d < 0 ? 1 : Math.max(0, 1 - d * 9);
    return (
      <g key={i}>
        {sc > 0 && (
          <g transform={`translate(${x} ${g}) scale(${sc}) translate(${-x} ${-g})`}>
            <Toon t={t + i * 7} s={s} shirt={CROWD[i]} pants="#3b3f4a" acc={CROWD_ACC[i]} base={{ x, y: groundY(s, g) }} facing={x < 540 ? 1 : -1} expr="happy" look={0.6} seed={i}
              keys={[K(0, {})]} mod={(tt, p) => dance(tt, p, i * 1.3)} />
          </g>
        )}
        <Poof x={x} y={g - 170 * s * 0.6} d={d} />
      </g>
    );
  };
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 0.6, 3], [1080, 1000, 1010])} z={kf(sec, [0, 0.6, 1.7, 3.0], [1.3, 1.0, 1.0, 1.12], OUT)} sec={sec} shake={sec > 1.62 && sec < 1.9 ? 10 : 0}>
        <Svg>
          <defs>
            <linearGradient id="sahSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7b54" /><stop offset="1" stopColor="#ffd56b" /></linearGradient>
            <radialGradient id="sahSpot" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff6d0" stopOpacity="0.55" /><stop offset="1" stopColor="#fff6d0" stopOpacity="0" /></radialGradient>
          </defs>
          <rect width={W} height={H} fill="url(#sahSun)" />
          <circle cx={540} cy={760} r={230} fill="#fff1b8" opacity={0.7} />
          {[[0, 980, 260], [230, 900, 200], [760, 940, 220], [930, 880, 180]].map(([x, y, w], i) => (
            <rect key={i} x={x} y={y} width={w} height={H} fill="#e8604a" opacity={0.55} />
          ))}
          <rect y={G} width={W} height={H - G} fill="#c4513f" />
          <rect y={G} width={W} height={12} fill="#9a3a2c" />
          <Lights x1={-20} x2={1100} y={430} sag={70} on={1 - dark} t={sec} n={14} />
          {/* night falls */}
          <rect width={W} height={H} fill="#141a33" opacity={dark * 0.86} />
          {dark > 0 && <ellipse cx={540} cy={1180} rx={330} ry={520} fill="url(#sahSpot)" opacity={dark} />}
          {back.map((b) => friend(b, 1.25, 1345))}
          <Toon t={t} s={2.2} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 540, y: groundY(2.2, G) }} facing={1}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "happy"], [1.66, "shock"], [2.3, "sad"]])} look={(tt) => (tt / 30 < 1.66 ? 0.3 : tt / 30 < 2.3 ? -0.9 : 0)}
            keys={[K(1.62, {}), K(1.8, { la1: -60, la2: -90, ra1: 60, ra2: 90, head: -8 }, SNAP), K(2.4, { la1: -12, la2: 0, ra1: 12, ra2: 0, head: 22, lean: 6 }, SMOOTH)]}
            mod={(tt, p) => (tt / 30 < 1.62 ? dance(tt, p, 0.5) : breathe(tt, p))} />
          {front.map((b) => friend(b, 1.5, 1475))}
        </Svg>
      </Cam>
      {/* friends counter */}
      <div style={{ position: "absolute", left: 540, top: 330, transform: `translate(-50%,-50%) scale(${sec > 2.5 ? interpolate(sec - 2.5, [0, 0.1, 0.18], [1.8, 0.92, 1], cl) : 1})`,
        display: "flex", alignItems: "center", gap: 22, padding: "14px 40px", borderRadius: 40, background: count === 0 ? "#e5394b" : "rgba(255,255,255,0.92)", border: `7px solid ${INK}` }}>
        <svg width={86} height={86} viewBox="-50 -50 100 100">
          <circle cx={-14} cy={-16} r={16} fill={count === 0 ? "#fff" : INK} /><path d="M-42,40 Q-14,-6 14,40 Z" fill={count === 0 ? "#fff" : INK} />
          <circle cx={18} cy={-20} r={13} fill={count === 0 ? "#fff" : INK} opacity={0.7} /><path d="M0,36 Q18,0 44,36 Z" fill={count === 0 ? "#fff" : INK} opacity={0.7} />
        </svg>
        <div style={{ fontFamily: "Anton", fontSize: 110, lineHeight: 1, color: count === 0 ? "#fff" : INK, minWidth: 120, textAlign: "center" }}>{count}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ======================= B. PROBLEM 3.0–9.85 ======================= */
const Cafe: React.FC<{ x0?: number; G: number }> = ({ x0 = 0, G }) => (
  <g transform={`translate(${x0} 0)`}>
    <rect width={1080} height={H} fill="#fff1dc" />
    <rect x={60} y={480} width={960} height={560} rx={20} fill="#f7d9a8" stroke={INK} strokeWidth={7} />
    {[0, 1, 2].map((i) => <rect key={i} x={110 + i * 310} y={540} width={240} height={420} rx={14} fill="#bfe6ff" stroke={INK} strokeWidth={6} />)}
    <rect x={0} y={250} width={1080} height={120} fill="#e5394b" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 120},370 l120,0 l0,30 q-60,50 -120,0 Z`} fill={i % 2 ? "#fff" : "#e5394b"} stroke={INK} strokeWidth={5} />)}
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 120} y={250} width={60} height={120} fill="#fff" />)}
    <rect x={0} y={250} width={1080} height={120} fill="none" stroke={INK} strokeWidth={7} />
    <rect x={300} y={170} width={480} height={90} rx={16} fill={INK} />
    <text x={540} y={234} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={62} fill="#ffd23f">مقهى الحومة</text>
    <rect y={G} width={1080} height={H - G} fill="#d9b892" />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 130} y1={G} x2={i * 130 - 80} y2={H} stroke="#bf9b72" strokeWidth={4} />)}
  </g>
);

const SB: React.FC = () => {
  const { sec, t } = useT();
  const G = 1450;
  if (sec < 3.4) {
    const cx = kf(sec, [0, 0.82, 1.02, 1.42, 1.62, 3.4], [540, 540, 1620, 1620, 2700, 2720]);
    const bill = kf(sec, [0.25, 0.65], [0, 1], SMOOTH);
    return (
      <AbsoluteFill>
        <Cam cx={cx} cy={kf(sec, [0, 3.4], [1000, 980])} z={kf(sec, [0, 0.82, 1.42, 3.4], [1.0, 1.06, 1.04, 1.1])} sec={sec} ww={3240}>
          <Svg>
            {/* café */}
            <Cafe G={G} />
            <CafeTable x={560} y={G} s={1.1} />
            {[[800, 0], [940, 2]].map(([x, i]) => (
              <Toon key={i} t={t + i * 5} s={1.9} shirt={CROWD[i]} pants="#3b3f4a" acc={CROWD_ACC[i]} base={{ x, y: groundY(1.9, G) }} facing={-1} expr="happy" look={0.7} seed={i}
                keys={[K(0, { la1: -40, la2: -90, ra1: 40, ra2: 90 })]} mod={(tt, p) => ({ ...p, y: p.y - Math.abs(Math.sin(tt * 0.5 + i)) * 8, head: Math.sin(tt * 0.5 + i) * 10 })} />
            ))}
            <Toon t={t} s={2.0} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 300, y: groundY(2.0, G) }} facing={1} expr="happy" look={0.8}
              keys={[K(0, { ra1: 40, ra2: 20 }), K(0.25, { ra1: 100, ra2: -10, lean: 6 }, SNAP), K(0.7, { ra1: 40, ra2: 30, la1: -30, lean: 0 })]} mod={(tt, p) => breathe(tt, p)} />
            {bill > 0 && bill < 1 && <Bill x={400 + 160 * bill} y={1100 - Math.sin(bill * Math.PI) * 180 + 120 * bill} r={bill * 380} s={0.8} />}
            {bill >= 1 && <Bill x={560} y={1218} r={-8} s={0.7} />}
            {/* wedding */}
            <g transform="translate(1080 0)">
              <rect width={1080} height={H} fill="#3b1f5c" />
              {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={150 + ((i * 137) % 700)} r={4 + (i % 3) * 2} fill="#ffd23f" opacity={0.5 + 0.5 * Math.sin(sec * 5 + i)} />)}
              <Lights x1={-30} x2={1110} y={300} sag={60} t={sec} n={14} />
              <Lights x1={-30} x2={1110} y={520} sag={50} t={sec + 1} n={12} />
              <rect y={G} width={1080} height={H - G} fill="#2a1640" />
              {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 135} y={G} width={135} height={150} fill={["#ff5d8f", "#5ee0c1", "#ffd23f", "#9d7bff"][(i + Math.floor(sec * 4)) % 4]} opacity={0.5} />)}
              {Array.from({ length: 22 }, (_, i) => {
                const y = ((sec * 420 + i * 97) % 1300) + 150;
                return <rect key={i} x={(i * 151) % 1080 + Math.sin(sec * 3 + i) * 20} y={y} width={16} height={26} fill={CROWD[i % 8]} transform={`rotate(${sec * 200 + i * 40} ${(i * 151) % 1080} ${y})`} />;
              })}
            </g>
            {[[1290, 3], [1440, 5], [1810, 1], [1960, 7]].map(([x, i]) => (
              <Toon key={i} t={t + i * 9} s={1.6} shirt={CROWD[i]} pants="#3b3f4a" acc={CROWD_ACC[i]} base={{ x, y: groundY(1.6, G - 20) }} facing={x < 1620 ? 1 : -1} expr="happy" look={0.4} seed={i}
                keys={[K(0, {})]} mod={(tt, p) => dance(tt, p, i)} />
            ))}
            <Toon t={t} s={2.0} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 1620, y: groundY(2.0, G) }} facing={1} expr="happy" look={0.2}
              keys={[K(0, {})]} mod={(tt, p) => dance(tt, p, 2)} />
            {/* trip */}
            <g transform="translate(2160 0)">
              <rect width={1080} height={H} fill="#8fd3ff" />
              <circle cx={820} cy={420} r={120} fill="#ffe17a" stroke="#ffb000" strokeWidth={10} />
              {[0, 1, 2].map((i) => <path key={i} d={`M${120 + i * 260},${300 + (i % 2) * 70} q40,-40 80,0 q40,-40 80,0`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" />)}
              <rect y={1050} width={1080} height={300} fill="#2f8fd8" />
              {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${((i * 170 + sec * 60) % 1240) - 120},${1110 + (i % 3) * 70} q30,-20 60,0 q30,-20 60,0`} stroke="#bfe6ff" strokeWidth={6} fill="none" />)}
              <rect y={1340} width={1080} height={H - 1340} fill="#f2d49b" />
            </g>
            <Car x={2760} y={1430} s={1.05} color="#ff7b54" />
            {[[2960, 4], [3100, 6]].map(([x, i]) => (
              <Toon key={i} t={t + i * 4} s={1.7} shirt={CROWD[i]} pants="#3b3f4a" acc={CROWD_ACC[i]} base={{ x, y: groundY(1.7, G + 20) }} facing={-1} expr="happy" look={0.6} seed={i}
                keys={[K(0, { la1: -150, la2: -20, ra1: 40 })]} mod={(tt, p) => breathe(tt, p, i)} />
            ))}
            <Toon t={t} s={2.0} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 2400, y: groundY(2.0, G + 20) }} facing={1} expr="happy" look={0.5} seed={2}
              keys={[K(1.6, { la1: -20, ra1: 20 }), K(1.9, { ra1: 150, ra2: 20, la1: -150, la2: -20 }, SNAP)]} mod={(tt, p) => breathe(tt, p, 2)} />
          </Svg>
        </Cam>
      </AbsoluteFill>
    );
  }
  // Hamza close-up
  const s = sec - 3.4;
  const bub1 = interpolate(s, [1.35, 1.5], [0, 1], { ...cl, easing: BACK });
  return (
    <AbsoluteFill>
      <Cam cx={kf(s, [0, 3.45], [540, 520])} cy={kf(s, [0, 3.45], [1040, 980])} z={kf(s, [0, 2.0, 3.45], [1.0, 1.08, 1.24])} sec={sec}>
        <Svg>
          <rect width={W} height={H} fill="#f2a0ad" />
          {Array.from({ length: 22 }, (_, r) => Array.from({ length: 7 }, (_, c) => (
            <rect key={`${r}-${c}`} x={c * 180 - (r % 2) * 90} y={r * 72} width={170} height={62} rx={6} fill="#ee8e9d" opacity={0.7} />
          )))}
          <rect y={1450} width={W} height={H - 1450} fill="#7a4b6e" />
          <Toon t={t} s={2.25} shirt={HAM.shirt} pants={HAM.pants} acc={HAM.acc} base={{ x: 390, y: groundY(2.25, 1450) }} facing={1} seed={3}
            expr={(tt) => pick<Expr>(tt / 30 - 3.4, [[0, "happy"], [2.1, "evil"], [2.45, "happy"]])} look={0.8}
            talk={(tt) => { const g = tt / 30 + 3.0; return (g > 7.6 && g < 8.45) || (g > 8.55 && g < 9.45); }}
            keys={[K(3.4, { ra1: 40, la1: -20 }), K(3.75, { ra1: 108, ra2: -12, la1: -20 }, SNAP), K(5.4, { ra1: 108, ra2: -12, la1: -60, la2: -100 }), K(5.7, { la1: -150, la2: -40 }, SNAP)]}
            mod={(tt, p) => breathe(tt, p, 3)} />
          <Toon t={t} s={2.15} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 600, y: groundY(2.15, 1450) }} facing={-1} seed={1}
            expr="happy" look={0.9} keys={[K(3.4, { head: 0 }), K(3.75, { head: -10, lean: -4 }, SNAP)]} mod={(tt, p) => breathe(tt, p, 1)} />
          {bub1 > 0 && (
            <g transform={`translate(380 520) scale(${bub1})`}>
              <path d="M-230,-110 Q-230,-170 -170,-170 L170,-170 Q230,-170 230,-110 L230,40 Q230,100 170,100 L-20,100 L-70,170 L-60,100 L-170,100 Q-230,100 -230,40 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
              <text x={30} y={-10} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={88} fill={INK} direction="rtl">{s > 2.15 ? "ديما!" : "خويا!"}</text>
              {s > 2.15 && <Heart x={-165} y={-40} s={1.1 + Math.sin(s * 12) * 0.08} />}
            </g>
          )}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= C+D. THE ROOM 9.85–26.65 ======================= */
const RoomSet: React.FC<{ sec: number; flash?: number; grey?: number; clock?: number; door?: number; knock?: number; warm?: number }> = ({ sec, flash = 0, grey = 0, clock = 1, door = 0, knock = 0, warm = 0 }) => {
  const G = 1500;
  return (
    <g>
      <rect width={W} height={H} fill={warm > 0 ? "#4a2f2a" : "#1d3b4a"} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 96} y={0} width={44} height={G} fill={warm > 0 ? "#553630" : "#21445a"} />)}
      <RainWindow x={240} y={620} sec={sec} flash={flash} />
      <WallClock x={600} y={340} sec={sec} speed={clock} s={0.9} />
      <Frame x={540} y={620} color="#ffb000" grey={grey} />
      <Frame x={680} y={560} color="#ff5d8f" grey={grey} />
      <Door x={930} y={G} open={door} knock={knock} />
      <rect y={G} width={W} height={H - G} fill={warm > 0 ? "#6b3f2c" : "#2a2430"} />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={0} y1={G + 40 + i * 70} x2={W} y2={G + 40 + i * 70} stroke={warm > 0 ? "#5a3424" : "#221d27"} strokeWidth={6} />)}
      <rect y={G} width={W} height={14} fill={warm > 0 ? "#3a2219" : "#151218"} />
      <Sofa x={430} y={G} s={0.78} color="#c2553f" />
      <rect x={640} y={G - 110} width={120} height={110} rx={18} fill="#7a6bd0" stroke={INK} strokeWidth={6} />
    </g>
  );
};
const SEAT = 1500 - 0.78 * 160 - 6;

const SC: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const yas = (expr: ToonExpr, keys: ReturnType<typeof K>[], phone: boolean, opts: { look?: number } = {}) => (
    <Toon t={t} s={2.0} shirt={YAS.shirt} pants={YAS.pants} acc={phone ? [...YAS.acc, "phoneR"] : YAS.acc} base={{ x: 420, y: SEAT - 2, ...SIT, rl1: 92, rl2: -2 }} facing={1}
      expr={expr} look={opts.look ?? 0.3} keys={keys} mod={(tt, p) => breathe(tt, p, 1)}>
      {(j) => (
        <g>
          <line x1={j.rKnee[0] + 6} y1={j.rKnee[1]} x2={j.rFoot[0]} y2={j.rFoot[1]} stroke={INK} strokeWidth={50} strokeLinecap="round" />
          <line x1={j.rKnee[0] + 6} y1={j.rKnee[1]} x2={j.rFoot[0]} y2={j.rFoot[1]} stroke="#f7f7f2" strokeWidth={40} strokeLinecap="round" />
          {[0.3, 0.55, 0.8].map((k) => {
            const x = j.rKnee[0] + (j.rFoot[0] - j.rKnee[0]) * k;
            return <line key={k} x1={x} y1={j.rKnee[1] - 18} x2={x - 6} y2={j.rKnee[1] + 18} stroke="#d8d4c8" strokeWidth={4} />;
          })}
        </g>
      )}
    </Toon>
  );
  if (sec < 3.0) {
    return (
      <AbsoluteFill>
        <Cam cx={kf(sec, [0, 3], [540, 470])} cy={kf(sec, [0, 3], [980, 1140])} z={kf(sec, [0, 3], [1.0, 1.28])} r={kf(sec, [0, 3], [0, -3])} sec={sec} shake={sec > 0.2 && sec < 0.45 ? 8 : 0}>
          <Svg>
            <RoomSet sec={sec} flash={kf(sec, [0.18, 0.24, 0.4], [0, 1, 0])} />
            <Crutch x={820} y={G} r={-14} />
            {yas((tt) => pick<Expr>(tt / 30, [[0, "sad"], [1.5, "worried"]]), [K(0, { la1: -30, la2: -40, ra1: 40, ra2: 40, head: 16 }), K(1.5, { head: 4 }), K(2.2, { ra1: 120, ra2: 60, head: 8 }, SNAP)], sec > 2.2, { look: -0.2 })}
          </Svg>
        </Cam>
      </AbsoluteFill>
    );
  }
  if (sec < 6.65) {
    const s = sec - 3.0;
    const list = s > 1.4;
    const names = ["كريم", "أنس", "مهدي", "سفيان", "عادل", "نبيل"];
    return (
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #1e3550, #070b12 75%)" }}>
        <Cam cx={540} cy={900} z={kf(s, [0, 0.3, 3.65], [1.25, 1.0, 1.06], OUT)} r={Math.sin(s * 1.3) * 1.5} sec={sec} shake={s > 0.62 && s < 0.85 ? 10 : 0}>
          <Svg>
            {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(i * 173) % W} cy={(i * 331 + sec * 40) % H} r={30 + (i % 4) * 14} fill="#5c7fa8" opacity={0.12} />)}
            <PhoneUI x={540} y={880} s={1.0} sec={s} title={list ? "آخر المكالمات" : "كيتعيط…"} calling={list ? undefined : "حمزة"} status="مشغول" statusAt={0.62}
              rows={list ? names.map((n, i) => ({ name: n, note: "✕ ما جاوبش", at: 1.45 + i * 0.32, bad: true })) : []} glow={1} />
          </Svg>
        </Cam>
      </AbsoluteFill>
    );
  }
  const s = sec - 6.65;
  return (
    <AbsoluteFill>
      <Cam cx={kf(s, [0, 3], [440, 540])} cy={kf(s, [0, 3], [1180, 960])} z={kf(s, [0, 3], [1.45, 1.0], OUT)} sec={sec}>
        <Svg>
          <RoomSet sec={sec} clock={kf(s, [0, 0.5], [1, 14])} grey={kf(s, [0.4, 2.0], [0, 1])} />
          <Crutch x={820} y={G} r={-14} />
          {yas((tt) => pick<Expr>(tt / 30 - 6.65, [[0, "sad"], [1.6, "cry"]]), [K(6.65, { la1: -30, la2: -40, ra1: 120, ra2: 60, head: 8 }), K(7.4, { ra1: 50, ra2: 40, head: 22 }, SMOOTH)], true, { look: -0.4 })}
          <rect width={W} height={H} fill="#0a0f1a" opacity={kf(s, [0, 3], [0, 0.35])} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};
type ToonExpr = Expr | ((t: number) => Expr);

/* ======================= D. TWIST 19.5–26.65 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  if (sec < 3.2) {
    const knock = sec < 0.6 ? Math.sin(sec * 90) * 6 * (Math.sin(sec * 14.3) > 0 ? 1 : 0) : 0;
    const open = kf(sec, [1.2, 1.6], [0, 1], OUT);
    const rx = kf(sec, [1.5, 2.4], [960, 840]);
    return (
      <AbsoluteFill>
        <Cam cx={kf(sec, [0, 0.9, 1.4, 3.2], [560, 560, 700, 680])} cy={kf(sec, [0, 3.2], [1060, 1020])} z={kf(sec, [0, 0.9, 1.4, 3.2], [1.05, 1.05, 1.12, 1.18])} sec={sec} shake={knock !== 0 ? 4 : 0}>
          <Svg>
            <RoomSet sec={sec + 9.65} grey={1} door={open} knock={knock} />
            <Crutch x={820} y={G} r={-14} />
            {open > 0.2 && (
              <Toon t={t} s={2.0} shirt={RED.shirt} pants={RED.pants} acc={RED.acc} base={{ x: rx, y: groundY(2.0, G) }} facing={-1} expr="happy" look={0.7} seed={5}
                keys={[K(1.5, { ra1: 30, la1: -20 }), K(2.4, { ra1: 70, ra2: 30, la1: -20 }), K(2.6, { la1: -150, la2: -20 }, SNAP)]}
                mod={(tt, p) => (tt / 30 > 1.5 && tt / 30 < 2.4 ? { ...p, ...walkCycle(tt, 0.25), ra1: 70, ra2: 30 } : breathe(tt, p, 5))}>
                {(j) => <Bag x={j.rHand[0] - 10} y={j.rHand[1] + 50} s={0.85} />}
              </Toon>
            )}
            <Toon t={t} s={2.0} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 420, y: SEAT - 2, ...SIT, rl1: 92, rl2: -2 }} facing={1}
              expr={(tt) => pick<Expr>(tt / 30, [[0, "sad"], [0.15, "shock"], [1.7, "happy"]])} look={(tt) => (tt / 30 < 0.15 ? -0.4 : 1)}
              keys={[K(0, { la1: -30, la2: -40, ra1: 50, ra2: 40, head: 22 }), K(0.25, { head: -8, lean: 4 }, SNAP), K(1.7, { ra1: 140, ra2: 20, la1: -40 }, SNAP)]}
              mod={(tt, p) => breathe(tt, p, 1)}>
              {(j) => (
                <g>
                  <line x1={j.rKnee[0] + 6} y1={j.rKnee[1]} x2={j.rFoot[0]} y2={j.rFoot[1]} stroke={INK} strokeWidth={50} strokeLinecap="round" />
                  <line x1={j.rKnee[0] + 6} y1={j.rKnee[1]} x2={j.rFoot[0]} y2={j.rFoot[1]} stroke="#f7f7f2" strokeWidth={40} strokeLinecap="round" />
                </g>
              )}
            </Toon>
            {sec < 0.7 && [0, 0.22, 0.44].map((a, i) => sec > a && sec < a + 0.2 ? (
              <text key={i} x={880 - i * 30} y={1000 - i * 60} fontFamily="Bangers" fontSize={90} fill="#ffd23f" stroke={INK} strokeWidth={5} paintOrder="stroke" transform={`rotate(-12 ${880 - i * 30} ${1000 - i * 60})`}>KNOCK</text>
            ) : null)}
          </Svg>
        </Cam>
      </AbsoluteFill>
    );
  }
  if (sec < 4.35) {
    const s = sec - 3.2;
    return (
      <AbsoluteFill>
        <Cam cx={kf(s, [0, 1.15], [470, 450])} cy={kf(s, [0, 1.15], [1060, 1040])} z={kf(s, [0, 1.15], [1.6, 1.8])} r={-2} sec={sec}>
          <Svg>
            <RoomSet sec={sec + 9.65} door={1} />
            <rect width={W} height={H} fill="#ffe6a3" opacity={0.12} />
            <Toon t={t} s={2.0} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 420, y: SEAT - 2, ...SIT, rl1: 92, rl2: -2 }} facing={1}
              expr={(tt) => pick<Expr>(tt / 30 - 3.2, [[0, "happy"], [0.25, "worried"], [0.7, "sad"]])} look={(tt) => (tt / 30 - 3.2 < 0.25 ? 1 : -0.6)}
              keys={[K(3.2, { ra1: 140, ra2: 20, la1: -40, head: -8 }), K(3.5, { ra1: 30, ra2: 140, la1: -30, la2: 0, head: 24, lean: 8 }, SMOOTH)]}
              mod={(tt, p) => breathe(tt, p, 1)} />
          </Svg>
        </Cam>
      </AbsoluteFill>
    );
  }
  if (sec < 5.9) {
    // flashback 1: Reda alone in the rain, calling
    const s = sec - 4.35;
    return (
      <AbsoluteFill style={{ filter: "sepia(0.75) saturate(0.8) contrast(1.05)" }}>
        <Cam cx={540} cy={kf(s, [0, 1.55], [900, 1000])} z={kf(s, [0, 1.55], [1.2, 1.05])} sec={sec}>
          <Svg>
            <rect width={W} height={H} fill="#2b3442" />
            {[[0, 700, 300], [330, 560, 240], [620, 760, 220], [860, 620, 260]].map(([x, y, w], i) => (
              <g key={i}>
                <rect x={x} y={y} width={w} height={H} fill="#3c4757" />
                {Array.from({ length: 6 }, (_, k) => <rect key={k} x={x + 30 + (k % 2) * (w / 2 - 20)} y={y + 40 + Math.floor(k / 2) * 120} width={w / 2 - 60} height={70} fill={(i + k) % 3 ? "#59657a" : "#c9a95a"} />)}
              </g>
            ))}
            <rect y={1500} width={W} height={H - 1500} fill="#232a35" />
            <rect x={760} y={700} width={20} height={800} fill="#1a1f27" />
            <path d="M770,700 q0,-60 -90,-60" stroke="#1a1f27" strokeWidth={20} fill="none" />
            <polygon points="690,650 600,1500 840,1500 700,650" fill="#ffe6a3" opacity={0.18} />
            {Array.from({ length: 70 }, (_, i) => {
              const x = (i * 97) % W, y = ((sec * 1500 + i * 131) % 2000) - 80;
              return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 50} stroke="#c3cfdc" strokeWidth={3} opacity={0.5} />;
            })}
            <Toon t={t} s={2.1} shirt={RED.shirt} pants={RED.pants} acc={[...RED.acc, "phoneR"]} base={{ x: 640, y: groundY(2.1, 1500) }} facing={-1} expr="worried" look={-0.3} seed={5}
              keys={[K(0, { ra1: 150, ra2: 150, la1: -30, la2: -60, head: 12, lean: 6 })]} mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 1.1) * 1.5, head: p.head + Math.sin(tt * 0.3) * 4 })} />
            <g transform={`translate(330 560) scale(${interpolate(s, [0.1, 0.25], [0, 1], { ...cl, easing: BACK })})`}>
              <Phone x={0} y={0} s={0.55} sec={sec} ringing label="ياسين" sub="" />
            </g>
          </Svg>
        </Cam>
        <AbsoluteFill style={{ boxShadow: "inset 0 0 220px 60px rgba(0,0,0,0.75)" }} />
      </AbsoluteFill>
    );
  }
  // flashback 2: Yassine at the café ignores the call
  const s = sec - 5.9;
  const flip = kf(s, [0.35, 0.55], [0, 1], SNAP);
  return (
    <AbsoluteFill style={{ filter: "sepia(0.75) saturate(0.8) contrast(1.05)" }}>
      <Cam cx={kf(s, [0, 1.25], [560, 600])} cy={kf(s, [0, 1.25], [1080, 1120])} z={kf(s, [0, 1.25], [1.15, 1.3])} sec={sec}>
        <Svg>
          <Cafe G={1450} />
          <CafeTable x={600} y={1450} s={1.1} />
          <Toon t={t} s={2.0} shirt={HAM.shirt} pants={HAM.pants} acc={HAM.acc} base={{ x: 860, y: groundY(2.0, 1450) }} facing={-1} expr="happy" look={0.5} seed={3}
            keys={[K(0, { la1: -40, la2: -90, ra1: 40, ra2: 90 })]} mod={(tt, p) => ({ ...p, y: p.y - Math.abs(Math.sin(tt * 0.5)) * 8, head: Math.sin(tt * 0.5) * 10 })} />
          <Toon t={t} s={2.0} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 340, y: groundY(2.0, 1450) }} facing={1} expr="happy" look={0.9} seed={1}
            keys={[K(5.9, { ra1: 40, ra2: 30 }), K(6.25, { ra1: 100, ra2: -10, lean: 8 }, SNAP), K(6.6, { ra1: 30, ra2: 30, lean: 0 })]}
            mod={(tt, p) => ({ ...p, y: p.y - Math.abs(Math.sin(tt * 0.5)) * 6 })} />
          <g transform={`translate(560 1205) scale(1 ${1 - flip * 0.75})`}>
            <Phone x={0} y={0} s={0.28} r={90} sec={sec} ringing={flip < 0.5} label="رضا" sub="" />
          </g>
          {s > 0.6 && (
            <g transform={`translate(560 1060) scale(${interpolate(s - 0.6, [0, 0.1, 0.18], [2.6, 0.9, 1], cl)})`}>
              <path d="M-110,-110 L110,110 M110,-110 L-110,110" stroke="#e5394b" strokeWidth={30} strokeLinecap="round" />
            </g>
          )}
        </Svg>
      </Cam>
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px 60px rgba(0,0,0,0.75)" }} />
    </AbsoluteFill>
  );
};

/* ======================= E. MESSAGE 26.65–30 ======================= */
const SE: React.FC = () => {
  const { sec, t } = useT();
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 3.35], [1120, 1060])} z={kf(sec, [0, 3.35], [1.2, 1.08], OUT)} sec={sec}>
        <Svg>
          <RoomSet sec={sec} warm={1} door={0} />
          <circle cx={240} cy={560} r={60} fill="#fff6d0" opacity={0.9} />
          <circle cx={900} cy={900} r={340} fill="#ffcf70" opacity={0.18} />
          <Toon t={t} s={2.0} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 300, y: SEAT - 2, ...SIT }} facing={1} expr="happy" look={0.9} seed={1}
            keys={[K(0, { ra1: 70, ra2: 60, head: -4 }), K(1.2, { ra1: 110, ra2: 30 }, SNAP)]} mod={(tt, p) => breathe(tt, p, 1)}>
            {(j) => <rect x={j.rHand[0] - 14} y={j.rHand[1] - 40} width={28} height={40} rx={4} fill="#ffe9b8" stroke={INK} strokeWidth={4} />}
          </Toon>
          <Toon t={t} s={2.0} shirt={RED.shirt} pants={RED.pants} acc={RED.acc} base={{ x: 600, y: SEAT - 2, ...SIT }} facing={-1} expr="happy" look={0.9} seed={5}
            keys={[K(0, { ra1: 70, ra2: 60, head: 4 }), K(1.2, { ra1: 110, ra2: 30 }, SNAP)]} mod={(tt, p) => breathe(tt, p, 5)}>
            {(j) => <rect x={j.rHand[0] - 14} y={j.rHand[1] - 40} width={28} height={40} rx={4} fill="#ffe9b8" stroke={INK} strokeWidth={4} />}
          </Toon>
          <Bag x={780} y={1500} s={0.9} />
          {sec > 1.25 && Array.from({ length: 6 }, (_, i) => {
            const d = (sec - 1.25 + i * 0.35) % 2.1;
            return <Heart key={i} x={450 + Math.sin(d * 3 + i) * 50} y={880 - d * 260} s={0.5 + (i % 3) * 0.12} color={i % 2 ? "#ff4d6d" : "#ffd23f"} />;
          })}
        </Svg>
      </Cam>
      <Slam sec={sec} at={0.55} x={540} y={360} size={120} color="#ffd23f" rot={-3}>الصاحب الحقيقي</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [[0, 3.0, SA], [3.0, 9.85, SB], [9.85, 19.5, SC], [19.5, 26.65, SD], [26.65, 30, SE]];

const VO: [string, number, number][] = [
  ["l1", 0.1, 2.7], ["l2", 3.2, 3.14], ["l3", 6.6, 2.89], ["l4", 9.9, 2.73],
  ["l5", 12.9, 3.6], ["l6", 19.6, 3.1], ["l7", 22.95, 3.56], ["l8", 26.75, 3.0],
];

export const SAH_PHRASES: Phrase[] = [
  { a: 0.1, b: 0.85, text: "عشرين صاحب…", hl: ["صاحب…"], big: true },
  { a: 1.03, b: 2.7, text: "ونهار طاح، ما بقا حتى واحد!", hl: ["طاح،", "واحد!"] },
  { a: 3.2, b: 4.97, text: "فالقهوة، فالعرس، فالسفر…" },
  { a: 5.15, b: 6.34, text: "ديما محاطين بيه.", hl: ["محاطين"] },
  { a: 6.6, b: 7.47, text: "وخصوصا حمزة:", hl: ["حمزة:"] },
  { a: 7.76, b: 9.42, text: "«خويا ياسين، أنا معاك ديما!»", hl: ["ديما!»"] },
  { a: 9.9, b: 11.32, text: "حتى نهار تهرسات ليه رجلو،", hl: ["تهرسات"] },
  { a: 11.45, b: 12.63, text: "وبقا بوحدو فالدار.", hl: ["بوحدو"] },
  { a: 12.9, b: 13.95, text: "حمزة: مشغول.", hl: ["مشغول."], big: true },
  { a: 14.1, b: 16.45, text: "الآخرين؟ حتى واحد ما جاوب.", hl: ["واحد"] },
  { a: 19.6, b: 20.88, text: "دق الباب…" },
  { a: 21.22, b: 22.7, text: "رضا! الصاحب اللي نساه من شحال.", hl: ["رضا!", "نساه"] },
  { a: 22.95, b: 23.68, text: "وياسين حشم…", hl: ["حشم…"] },
  { a: 23.88, b: 25.27, text: "حيت نهار رضا كان محتاجو،", hl: ["محتاجو،"] },
  { a: 25.49, b: 26.51, text: "ياسين ما جاوبش.", hl: ["جاوبش."], big: true },
  { a: 26.75, b: 28.55, text: "ما تقلبش غير على الصاحب الحقيقي…", hl: ["الحقيقي…"] },
  { a: 28.67, b: 29.76, text: "كون نتا هو!", hl: ["نتا", "هو!"], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/whoosh_long", 0.4), S(0.12, "sfx/gold", 0.3), S(0.6, "sfx/pop", 0.3), S(1.62, "sfx/freeze", 0.45),
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => S(1.72 + i * 0.1, "sfx/pop", 0.28)), S(2.5, "sfx/slam", 0.55),
  S(2.92, "sfx/whoosh", 0.45), S(3.3, "sfx/swish", 0.4), S(3.65, "sfx/kaching", 0.35), S(3.84, "sfx/whoosh", 0.4), S(4.0, "sfx/ding", 0.25),
  S(4.44, "sfx/whoosh", 0.4), S(4.62, "sfx/horn", 0.3), S(4.95, "sfx/boing", 0.25),
  S(6.34, "sfx/swish", 0.45), S(6.75, "sfx/punch", 0.25), S(7.75, "sfx/pop", 0.4), S(8.55, "sfx/ding", 0.4), S(8.57, "sfx/gold", 0.25), S(8.85, "sfx/swirl", 0.2),
  S(9.8, "sfx/whoosh_long", 0.4), S(10.05, "sfx/impact", 0.35), S(10.1, "sfx/thud", 0.25), S(12.05, "sfx/swish", 0.3),
  S(12.82, "sfx/whoosh", 0.4), S(12.95, "fx/ring", 0.35), S(13.47, "sfx/stamp", 0.55), S(13.5, "sfx/buzz", 0.25),
  ...[0, 1, 2, 3, 4, 5].map((i) => S(14.3 + i * 0.32, "fx/tap", 0.45)), S(14.25, "sfx/page", 0.3),
  S(16.45, "sfx/whoosh", 0.35), ...Array.from({ length: 6 }, (_, i) => S(16.9 + i * 0.42, "sfx/tick", 0.3)), S(17.3, "sfx/swirl", 0.25), S(18.8, "fx/heart", 0.35),
  S(19.5, "sfx/thud", 0.5), S(19.72, "sfx/thud", 0.5), S(19.94, "sfx/thud", 0.5), S(20.7, "fx/door", 0.45), S(21.15, "sfx/ding", 0.4), S(21.17, "sfx/gold", 0.25),
  ...[0, 1, 2].map((i) => S(21.05 + i * 0.3, "fx/step", 0.25)),
  S(22.65, "sfx/swish", 0.35), S(23.0, "fx/heart", 0.3), S(23.8, "sfx/whoosh_long", 0.35), S(23.95, "fx/ring", 0.25),
  S(25.35, "sfx/whoosh", 0.4), S(25.6, "sfx/clink", 0.3), S(25.95, "sfx/slam", 0.3), S(26.5, "sfx/stamp", 0.5),
  S(26.6, "sfx/whoosh", 0.4), S(27.15, "sfx/slam", 0.45), S(27.9, "sfx/clink", 0.4), S(28.67, "sfx/ding", 0.4), S(28.7, "sfx/gold", 0.3),
];
const voiceAt = (sec: number) => VO.some(([, a, d]) => sec > a - 0.15 && sec < a + d + 0.1);

export const Sahab: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <Iris at={3.0} x={540} y={1000} color="#3b1f5c" />
    <Whip at={3.92} dir={-1} />
    <Whip at={4.52} dir={-1} />
    <Wipe at={6.4} color="#ffb000" edge="#3d7cff" dir={-1} />
    <Iris at={9.85} x={540} y={960} color="#0b1622" dur={0.6} />
    <Flash at={12.85} color="#7cc8ff" dur={0.25} />
    <Iris at={16.5} x={540} y={880} color="#0b1622" />
    <Flash at={22.7} color="#ffe6a3" dur={0.3} />
    <Flash at={23.85} color="#e8c890" dur={0.35} />
    <Whip at={25.4} dir={1} />
    <Iris at={26.65} x={450} y={1000} color="#ffb347" />
    <Captions phrases={SAH_PHRASES} y={CAP_Y} />
    <Sequence from={0} durationInFrames={Math.round(26.65 * FPS)}>
      <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
      <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    </Sequence>
    <Sequence from={Math.round(27.3 * FPS)}>
      <SoulMark x={540} y={1830} scale={1.0} opacity={0.95} />
    </Sequence>
    <Audio src={staticFile(`${A}/score.wav`)} volume={(f) => 0.5 * (voiceAt(f / FPS) ? 0.42 : 1)} />
    {VO.map(([n, a]) => (
      <Sequence key={n} from={Math.round(a * FPS)} layout="none">
        <Audio src={staticFile(`${A}/vo/${n}.wav`)} />
      </Sequence>
    ))}
    {SFX.map(([s, n, v], i) => (
      <Sequence key={i} from={Math.round(s * FPS)} layout="none">
        <Audio src={staticFile(`${SFXDIR}/${n}.wav`)} volume={v * 0.72} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

/** cover / thumbnail (still) */
export const SahabCover: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Freeze frame={Math.round(2.9 * FPS)}><SA /></Freeze>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.0) 50%, rgba(0,0,0,0.6) 100%)" }} />
    <div dir="rtl" style={{ position: "absolute", left: 50, right: 50, top: 1500, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 112, lineHeight: 1.15, color: "#fff",
      WebkitTextStroke: `14px ${INK}`, paintOrder: "stroke fill", textShadow: "0 12px 0 rgba(0,0,0,0.4)" }}>
      <span style={{ color: "#ffd23f" }}>20 صاحب</span>…<br />ونهار طاح؟ <span style={{ color: "#ff4d5e" }}>والو</span>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
