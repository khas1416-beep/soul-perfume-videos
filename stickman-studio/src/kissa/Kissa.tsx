import React from "react";
import { AbsoluteFill, Audio, Easing, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SNAP, SMOOTH, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Bill, Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import { Coin } from "../salary/Props";
import { Notebook } from "../alf/Props";
import { Rain } from "../karrossa/Props";
import { Lights } from "../sahab/Props";
import { Stars, Moon } from "../tasleef/Props";
import { NoStamp } from "../la/Props";
import { Calculator, Carnet, CREAM, CYAN, MUSTARD, Mirror, NAVY, NAVY2, Receipt, Register, Sandwich, Snack, Tap, Tape, TEAL, TOMATO, Wallet } from "./Props";

/** «الكيسة» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps. Money & trade: who killed Hamza's snack? */
export const KIS_DURATION = 40 * FPS;
const A = "kissa";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const HAMZA: Ch = { shirt: MUSTARD, pants: NAVY, acc: ["cap"] };
const F1: Ch = { shirt: CYAN, pants: "#3b3f4a", acc: ["hair"] };
const F2: Ch = { shirt: "#c77dff", pants: "#2d2a3a", acc: ["beard"] };
const NEIGH: Ch = { shirt: TEAL, pants: "#22313a", acc: ["mustache"] };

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
const laugh = (tt: number, p: Pose, seed = 0): Pose => {
  const b = Math.sin(tt * 0.9 + seed);
  return { ...p, y: p.y - Math.abs(b) * 6, head: -12 + b * 6, lean: -5 + b * 3 };
};
const SHOCK = { la1: -120, la2: -40, ra1: 120, ra2: 40, head: -10, lean: -6 };
const CHEEKS = { la1: -150, la2: -150, ra1: 150, ra2: 150, head: -4 };
const SIT = { ll1: 82, ll2: -82, rl1: 88, rl2: -84 };
const POINT = { ra1: 95, ra2: -5, la1: -20, la2: 10 };
const pop = (sec: number, at: number) => interpolate(sec - at, [0, 0.12, 0.2], [0, 1.12, 1], cl);

const Guy: React.FC<{ ch: Ch; t: number; x: number; y: number; s?: number; facing?: number; seed?: number; expr: Expr | ((tt: number) => Expr); talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; base?: Partial<Pose>; mod?: (tt: number, p: Pose) => Pose; look?: number | ((tt: number) => number); children?: (j: any) => React.ReactNode }> = ({
  ch, t, x, y, s = 1.9, facing = 1, seed = 1, expr, talk, keys, base, mod, look = 0.8, children,
}) => (
  <Toon t={t} s={s} shirt={ch.shirt} pants={ch.pants} acc={ch.acc} base={{ x, y, ...base }} facing={facing} seed={seed} expr={expr} talk={talk} look={look} keys={keys} mod={mod ?? ((tt, p) => breathe(tt, p, seed))}>
    {children ? (j) => children(j) : undefined}
  </Toon>
);

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; rot?: number; font?: string; until?: number; children: React.ReactNode }> = ({ sec, at, x, y, size, color = MUSTARD, rot = -4, font, until, children }) => {
  const d = sec - at;
  if (d < 0 || (until !== undefined && sec > until)) return null;
  const s = interpolate(d, [0, 0.09, 0.15, 0.22], [3, 0.9, 1.06, 1], cl);
  const o = interpolate(d, [0, 0.05], [0, 1], cl);
  return (
    <div dir={font === "Anton" ? "ltr" : "rtl"} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`, opacity: o, fontFamily: font ?? FONT_AR.title, fontSize: size, color,
      WebkitTextStroke: `${size * 0.1}px ${INK}`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 10px 0 rgba(0,0,0,0.3)", lineHeight: 1 }}>
      {children}
    </div>
  );
};

const Bubble: React.FC<{ x: number; y: number; s: number; text: string; tail?: 1 | -1; w?: number; fill?: string; color?: string; size?: number }> = ({ x, y, s, text, tail = 1, w = 300, fill = "#fff", color = INK, size = 76 }) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M${-w},-100 Q${-w},-160 ${-w + 60},-160 L${w - 60},-160 Q${w},-160 ${w},-100 L${w},30 Q${w},90 ${w - 60},90 L${tail * 90},90 L${tail * 40},165 L${tail * -10},90 L${-w + 60},90 Q${-w},90 ${-w},30 Z`}
        fill={fill} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <text x={0} y={-10} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={size} fill={color} direction="rtl">{text}</text>
    </g>
  );

const Sky: React.FC<{ a: string; b: string; id: string; w?: number }> = ({ a, b, id, w = 1700 }) => (
  <>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect x={-300} y={-300} width={w + 600} height={H + 600} fill={`url(#${id})`} />
  </>
);

const Rays: React.FC<{ sec: number; a: string; b: string; cx?: number; cy?: number; speed?: number; o?: number }> = ({ sec, a, b, cx = 540, cy = 950, speed = -22, o = 0.55 }) => (
  <g transform={`rotate(${sec * speed} ${cx} ${cy})`}>
    {Array.from({ length: 16 }, (_, i) => (
      <path key={i} d={`M${cx},${cy} L${cx - 1140},${cy - 1030} L${cx - 790},${cy - 1470} Z`} fill={i % 2 ? a : b} opacity={o} transform={`rotate(${i * 22.5} ${cx} ${cy})`} />
    ))}
  </g>
);

/** NEW transition: a metal shutter rolls down over the cut, then rolls up (dir=-1 starts from the bottom) */
const ShutterWipe: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.6 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d < dur / 2 ? Easing.bezier(0.6, 0, 1, 1)(d / (dur / 2)) : 1 - Easing.bezier(0, 0, 0.4, 1)((d - dur / 2) / (dur / 2));
  const h = k * (H + 40);
  return (
    <Svg>
      <rect x={0} y={0} width={W} height={h} fill="#8d98a3" />
      {Array.from({ length: Math.ceil(h / 48) }, (_, i) => <rect key={i} x={0} y={h - 48 * (i + 1)} width={W} height={10} fill="#66717c" />)}
      <rect x={0} y={h - 40} width={W} height={40} fill="#555f68" />
      <rect x={W / 2 - 70} y={h - 34} width={140} height={22} rx={8} fill={MUSTARD} stroke={INK} strokeWidth={5} />
    </Svg>
  );
};

/** NEW transition: a long till receipt scrolls up across the screen */
const ReceiptWipe: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.6 }) => {
  const sec = useCurrentFrame() / FPS;
  const k = interpolate(sec, [at - dur / 2, at + dur / 2], [0, 1], { ...cl, easing: Easing.bezier(0.7, 0, 0.3, 1) });
  if (k <= 0 || k >= 1) return null;
  const y = interpolate(k, [0, 1], [H + 200, -H - 400]);
  return (
    <Svg>
      <g transform={`translate(0 ${y}) rotate(-6 540 0)`}>
        <rect x={-200} y={0} width={W + 400} height={H + 200} fill="#fffdf6" />
        {Array.from({ length: 22 }, (_, i) => <rect key={i} x={160 + (i % 3) * 40} y={80 + i * 90} width={420 + ((i * 97) % 300)} height={18} rx={9} fill="#bdb6a6" />)}
        {Array.from({ length: 22 }, (_, i) => <text key={`n${i}`} x={W - 150} y={100 + i * 90} textAnchor="end" fontFamily="Anton" fontSize={44} fill="#8a8476">{(((i * 37) % 90) + 5).toFixed(2)}</text>)}
        <path d={`M-200,${H + 200} ${Array.from({ length: 30 }, (_, i) => `L${-200 + i * 50 + 25},${H + 240} L${-200 + (i + 1) * 50},${H + 200}`).join(" ")}`} fill="#fffdf6" />
      </g>
    </Svg>
  );
};

const Street: React.FC<{ w?: number; G: number; night?: number }> = ({ w = 1700, G, night = 1 }) => (
  <g>
    <rect x={-300} y={G} width={w + 600} height={900} fill={night > 0.5 ? "#2a2f45" : "#b8a690"} />
    {Array.from({ length: Math.ceil((w + 600) / 160) }, (_, i) => <rect key={i} x={-300 + i * 160} y={G} width={150} height={36} fill={night > 0.5 ? "#3a4060" : "#cdbba3"} stroke={INK} strokeWidth={4} />)}
  </g>
);

/* ======================= A. HOOK 0–2.05 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  const burst = (at: number, n: number, seed: number) =>
    Array.from({ length: n }, (_, i) => {
      const d = sec - at;
      if (d < 0) return null;
      const a = (i / n) * Math.PI * 2 + seed;
      const v = 950 + ((i * 131) % 500);
      const x = 540 + Math.cos(a) * v * d;
      const y = 820 + Math.sin(a) * v * d * 0.8 + 600 * d * d;
      return i % 3 === 0 ? <Coin key={`${seed}-${i}`} x={x} y={y} s={1.3} r={d * 500} /> : i % 3 === 1 ? <Bill key={`${seed}-${i}`} x={x} y={y} r={d * 400 * (i % 2 ? 1 : -1) + i * 20} s={1.15} /> : <Receipt key={`${seed}-${i}`} x={x} y={y} s={0.7} r={d * 300 + i * 30} len={200} />;
    });
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 2.05], [960, 930])} z={kf(sec, [0, 0.25, 1.0, 1.1, 2.05], [1.4, 1.0, 1.04, 1.16, 1.22], OUT)} sec={sec} r={kf(sec, [1.0, 1.15], [0, 3])}
        shake={sec < 0.3 || (sec > 1.0 && sec < 1.3) ? 16 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#1b0f1e" />
          <Rays sec={sec} a={TOMATO} b="#7a1420" o={0.55} cy={820} />
          <circle cx={540} cy={820} r={480} fill={MUSTARD} opacity={0.14} />
          {burst(0.02, 15, 0.3)}
          <Guy ch={HAMZA} t={t} x={540} y={1640} s={5.0} look={0}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.0, "panic"]])}
            keys={[K(0, CHEEKS), K(0.95, CHEEKS), K(1.05, SHOCK, SNAP)]} />
          {burst(1.0, 12, 0.9)}
          <g transform={`translate(${kf(sec, [1.0, 1.2], [-1400, 0], OUT)} 0)`}>
            <Tape y={1300} r={-9} text="مسدود" off={sec * 200} />
          </g>
        </Svg>
      </Cam>
      <Slam sec={sec} at={0.05} x={540} y={270} size={170} color="#fff" rot={-5}>شكون قتلو؟</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. BUSY SNACK 2.05–4.75 ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 2.05;
  const G = 1560;
  const ct = G - 200; // counter top of the snack (s=1)
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 2.7], [620, 540])} cy={kf(sec, [0, 1.3, 2.7], [760, 1080, 1120])} z={kf(sec, [0, 1.3, 2.7], [1.25, 1.0, 1.08], OUT)} sec={sec}>
        <Svg>
          <Sky a="#1d2b55" b="#e86a4a" id="kisSkyB" />
          <Stars sec={sec} n={30} h={600} />
          <Street G={G} />
          <Lights x1={-100} x2={1180} y={560} sag={120} on={1} t={t} n={14} />
          <Snack x={600} y={G} s={1.0} night={0.8} />
          <Guy ch={HAMZA} t={t} x={620} y={ct - 40} s={1.6} facing={-1} look={0.6}
            expr="happy" talk={(tt) => false}
            keys={[K(0, { ra1: 60, ra2: 70, la1: -60, la2: -70 }), K(0.6, { ra1: 110, ra2: -10 }, SNAP), K(1.2, { ra1: 60, ra2: 70 }), K(1.8, { ra1: 110, ra2: -10 }, SNAP), K(2.4, { ra1: 60, ra2: 70 })]}>
            {(j) => (Math.floor(sec / 0.6) % 2 === 1 ? <Sandwich x={j.rHand[0] - 20} y={j.rHand[1]} s={0.5} r={-10} /> : null)}
          </Guy>
          {/* counter redrawn in front of Hamza */}
          <rect x={300} y={G - 200} width={600} height={200} fill={TOMATO} stroke={INK} strokeWidth={8} />
          <rect x={300} y={G - 215} width={600} height={30} fill="#d9d2c0" stroke={INK} strokeWidth={6} />
          <Register x={810} y={G - 300} s={0.42} fill={1} open={kf(g, [2.3, 2.45, 3.3, 3.45], [0, 1, 1, 0])} display="125.00" />
          {/* the queue */}
          {[0, 1, 2, 3].map((i) => (
            <Guy key={i} ch={[F1, F2, NEIGH, F1][i]} t={t + i * 13} x={180 - i * 150 + kf(sec, [0, 2.7], [0, 60])} y={groundY(1.25, G + 40)} s={1.25} seed={i + 3} facing={1}
              expr={i === 0 ? "happy" : "neutral"} look={0.7} keys={[K(0, {})]} mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.12), y: p.y })} />
          ))}
          {g > 2.3 && Array.from({ length: 6 }, (_, i) => {
            const d = g - 2.3 - i * 0.35;
            if (d < 0 || d > 0.9) return null;
            return <Coin key={i} x={810 + Math.sin(i) * 40} y={G - 520 - d * 260} s={0.7 * (1 - d * 0.5)} r={d * 400} />;
          })}
        </Svg>
      </Cam>
      <div dir="rtl" style={{ position: "absolute", left: 540, top: 320, transform: `translate(-50%,-50%) scale(${pop(g, 2.2)}) rotate(-3deg)`, background: MUSTARD, border: `9px solid ${INK}`, borderRadius: 40,
        padding: "4px 50px", fontFamily: FONT_AR.title, fontSize: 120, color: "#fff", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", boxShadow: "0 12px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>حمزة</div>
    </AbsoluteFill>
  );
};

/* ======================= C. HAND IN THE TILL 4.75–9.05 ======================= */
const SC: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 4.75;
  const G = 1520;
  const cyc = 1.05; // one "evening" per cycle
  const ph = ((sec - 0.2) % cyc) / cyc;
  const nEve = Math.max(0, Math.floor((sec - 0.2) / cyc)) + 1;
  const fill = kf(g, [4.9, 8.9], [1, 0.12], (x) => x);
  const sunA = (sec / cyc) * Math.PI * 2;
  const keys: ReturnType<typeof K>[] = [];
  for (let i = 0; i < 5; i++) {
    const b = 0.2 + i * cyc;
    keys.push(K(b, { ra1: 20, ra2: 70, la1: -30, la2: -20 }), K(b + 0.3, { ra1: 105, ra2: -15, la1: -30, la2: -20 }, SNAP), K(b + 0.55, { ra1: 105, ra2: -15 }), K(b + 0.8, { ra1: -10, ra2: 80, la1: -30, la2: -20 }, SNAP));
  }
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 4.3], [560, 600])} cy={kf(sec, [0, 4.3], [1000, 1060])} z={kf(sec, [0, 2.8, 4.3], [1.0, 1.08, 1.22])} r={kf(sec, [0, 4.3], [-2, 2])} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={NAVY} />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-300 + i * 200} y={-300} width={100} height={2000} fill={NAVY2} opacity={0.5} />)}
          {/* window time-lapse: sun → moon each evening */}
          <g>
            <rect x={120} y={260} width={360} height={420} fill={Math.cos(sunA) > 0 ? "#ffb48a" : "#101a3a"} stroke={INK} strokeWidth={12} />
            <g clipPath="url(#kisWin)">
              <defs><clipPath id="kisWin"><rect x={120} y={260} width={360} height={420} /></clipPath></defs>
              <circle cx={300 + Math.sin(sunA) * 140} cy={560 - Math.cos(sunA) * 200} r={50} fill={MUSTARD} />
              <Moon x={300 - Math.sin(sunA) * 140} y={560 + Math.cos(sunA) * 200} r={40} />
            </g>
            <line x1={300} y1={260} x2={300} y2={680} stroke={INK} strokeWidth={10} />
          </g>
          {/* evening counter */}
          <g transform="translate(880 640) rotate(4)">
            <rect x={-130} y={-80} width={260} height={160} rx={20} fill={CREAM} stroke={INK} strokeWidth={8} />
            <text x={0} y={-12} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={48} fill={INK} direction="rtl">عشية</text>
            <text x={0} y={60} textAnchor="middle" fontFamily="Anton" fontSize={64} fill={TOMATO}>{nEve}</text>
          </g>
          <rect x={-300} y={G - 210} width={1700} height={1100} fill={TOMATO} stroke={INK} strokeWidth={8} />
          <rect x={-300} y={G - 226} width={1700} height={34} fill="#d9d2c0" stroke={INK} strokeWidth={6} />
          <Guy ch={HAMZA} t={t} x={330} y={G - 260} s={2.0} facing={1} look={(tt) => (ph > 0.6 ? -0.8 : 0.8)}
            expr={(tt) => pick<Expr>(tt / 30 + 4.75, [[0, "happy"], [6.5, "evil"], [8.0, "happy"]])} keys={keys}>
            {(j) => (ph > 0.5 && ph < 0.85 ? <Bill x={j.rHand[0]} y={j.rHand[1] - 10} s={0.7} r={-20} /> : null)}
          </Guy>
          <Register x={720} y={G - 360} s={1.0} fill={fill} open={ph > 0.15 && ph < 0.75 ? 1 : kf(ph, [0, 0.15], [0, 1])} display={(fill * 900).toFixed(0) + ".00"} />
        </Svg>
      </Cam>
      <Slam sec={g} at={7.6} x={540} y={280} size={150} color={MUSTARD} rot={-4}>بلا حساب!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= D. FRIENDS: "WRITE IT DOWN" 9.05–12.8 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 9.05;
  const G = 1560;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 1.5, 3.75], [420, 520, 640])} cy={kf(sec, [0, 3.75], [1020, 1060])} z={kf(sec, [0, 1.5, 3.75], [1.12, 1.0, 1.1])} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#24315c" />
          {Array.from({ length: 6 }, (_, i) => Array.from({ length: 5 }, (_, j) => <rect key={`${i}-${j}`} x={-200 + i * 260} y={200 + j * 200} width={240} height={180} fill={(i + j) % 2 ? "#2b3a6b" : "#24315c"} />))}
          <Lights x1={-200} x2={1300} y={260} sag={90} on={1} t={t} n={12} />
          <Guy ch={F1} t={t} x={170} y={groundY(1.8, G)} s={1.8} seed={3} facing={1} look={0.7}
            expr={(tt) => pick<Expr>(tt / 30 + 9.05, [[0, "happy"], [10.6, "evil"]])}
            talk={(tt) => { const x = tt / 30 + 9.05; return x > 10.6 && x < 11.5; }}
            keys={[K(0, { ra1: 40, ra2: 110 }), K(1.6, { ra1: 40, ra2: 110 }), K(1.75, { ra1: 100, ra2: 30 }, SNAP)]} mod={(tt, p) => (g < 10.5 ? laugh(tt, p, 3) : breathe(tt, p, 3))}>
            {(j) => <Sandwich x={j.rHand[0] + 10} y={j.rHand[1] - 10} s={0.5} r={-20} />}
          </Guy>
          <Guy ch={F2} t={t} x={410} y={groundY(1.8, G)} s={1.8} seed={5} facing={1} look={0.7}
            expr={(tt) => pick<Expr>(tt / 30 + 9.05, [[0, "happy"], [11.4, "relief"]])}
            talk={(tt) => { const x = tt / 30 + 9.05; return x > 11.5 && x < 12.6; }}
            keys={[K(0, { ra1: 40, ra2: 110 }), K(2.45, { ra1: 40, ra2: 110 }), K(2.6, { ra1: 130, ra2: 20, la1: -20 }, SNAP)]} mod={(tt, p) => laugh(tt, p, 5)}>
            {(j) => <Sandwich x={j.rHand[0] + 10} y={j.rHand[1] - 10} s={0.5} r={-20} />}
          </Guy>
          <Guy ch={HAMZA} t={t} x={820} y={G - 240} s={1.8} facing={-1} look={0.5}
            expr={(tt) => pick<Expr>(tt / 30 + 9.05, [[0, "happy"], [10.6, "neutral"], [11.5, "worried"]])}
            keys={[K(0, { ra1: 60, ra2: 80, la1: -50, la2: -80 }), ...Array.from({ length: 8 }, (_, i) => K(1.6 + i * 0.25, { ra1: 60 + (i % 2) * 14, ra2: 80, la1: -50, la2: -80 }))]}>
            {(j) => <Notebook x={j.lHand[0] - 10} y={j.lHand[1] - 20} s={0.45} r={-10} lines={kf(g, [10.6, 12.6], [0, 5])} />}
          </Guy>
          <rect x={640} y={G - 210} width={800} height={260} fill={TOMATO} stroke={INK} strokeWidth={8} />
          <rect x={640} y={G - 226} width={800} height={34} fill="#d9d2c0" stroke={INK} strokeWidth={6} />
          <Bubble x={330} y={600} s={pop(g, 10.6) * 0.82 * (g < 11.45 ? 1 : 0)} text="كتبها عليّا!" tail={-1} w={330} fill="#fff" size={84} />
          <Bubble x={470} y={600} s={pop(g, 11.5) * 0.82} text="من بعد نخلّصك 😉" tail={-1} w={400} fill={CYAN} size={74} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= E. THE CREDIT BOOK SWELLS 12.8–15.45 ======================= */
const SE: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 12.8;
  const rows = kf(g, [12.9, 14.9], [1, 6.99], (x) => x);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 2.65], [900, 960])} z={kf(sec, [0, 2.65], [1.0, 1.12])} r={kf(sec, [0, 2.65], [3, -3])} sec={sec} shake={g > 14.4 && g < 14.6 ? 8 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#fbe3b8" />
          <g transform={`rotate(-18 540 960) translate(${(sec * 80) % 240} 0)`}>
            {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-1300 + i * 240} y={-600} width={120} height={3200} fill="#f6d39a" />)}
          </g>
          {Array.from({ length: 8 }, (_, i) => {
            const d = g - 12.9 - i * 0.28;
            if (d < 0) return null;
            return <g key={i} transform={`translate(${540 + Math.cos(i * 1.7) * (200 + d * 260)} ${880 + Math.sin(i * 1.7) * (160 + d * 200)}) rotate(${d * 200 + i * 40})`} opacity={Math.max(0, 1 - d * 0.6)}>
              <rect x={-60} y={-40} width={120} height={80} fill={CREAM} stroke={INK} strokeWidth={4} />
              <text y={14} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={36} fill={TOMATO} direction="rtl">كريدي</text>
            </g>;
          })}
          <Carnet x={540} y={860} s={kf(g, [12.9, 15.4], [0.9, 1.08])} r={-4} rows={rows} thick={kf(g, [12.9, 15.3], [0, 1])} glow={0.5} />
          <Register x={860} y={1330} s={0.55} fill={0.12} display="12.00" r={6} />
          <Guy ch={HAMZA} t={t} x={260} y={groundY(1.7, 1500)} s={1.7} facing={1} look={0.6}
            expr={(tt) => pick<Expr>(tt / 30 + 12.8, [[0, "worried"], [14.4, "scared"]])}
            keys={[K(0, { ra1: 150, ra2: 150, la1: -30 })]} mod={(tt, p) => breathe(tt, { ...p, ra2: 150 + Math.sin(tt * 0.8) * 20 }, 1)} />
        </Svg>
      </Cam>
      <Slam sec={g} at={14.4} x={540} y={260} size={150} color={TOMATO} rot={4}>كيغلاض!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= F. PRICE WAR 15.45–20.75 ======================= */
const SF: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 15.45;
  const G = 1540;
  const price = pick<string>(g, [[0, "25"], [17.5, "20"], [18.2, "15"], [18.85, "10"]]);
  const open = kf(g, [15.5, 16.1], [1, 0], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [15.45, 16.9, 17.3, 20.75], [420, 420, 1240, 1250], OUT)} cy={kf(g, [15.45, 17.3, 20.75], [1080, 1080, 1060])} z={kf(g, [15.45, 16.9, 17.3, 18.85, 20.75], [1.05, 1.0, 1.08, 1.18, 1.3], OUT)} ww={1700} sec={sec}
        r={kf(g, [18.85, 19.0], [0, -3])} shake={g > 18.85 && g < 19.1 ? 12 : 0}>
        <Svg style={{ width: 1700 }}>
          <Sky a="#2b1b4f" b="#d9576a" id="kisSkyF" />
          <Stars sec={sec} n={40} h={600} />
          <Street G={G} />
          <Lights x1={-200} x2={1900} y={430} sag={100} on={1} t={t} n={20} />
          {/* the neighbour's new snack */}
          <Snack x={420} y={G} s={0.85} name="سناك الجار" price="25" stripe={TEAL} wall="#d8f3ee" night={0.8} shut={open} />
          {g > 15.6 && g < 17 && Array.from({ length: 10 }, (_, i) => {
            const d = g - 15.6;
            const a = i * 0.63;
            return <path key={i} d="M0,-24 L6,-6 L24,0 L6,6 L0,24 L-6,6 L-24,0 L-6,-6 Z" fill={MUSTARD} transform={`translate(${420 + Math.cos(a) * (200 + d * 300)} ${900 + Math.sin(a) * (200 + d * 200)}) scale(${1 - d * 0.6})`} />;
          })}
          <Guy ch={NEIGH} t={t} x={420} y={G - 200} s={1.4} facing={1} seed={7} look={0.7} expr="happy" keys={[K(0, { ra1: 40, ra2: 60, la1: -40, la2: -60 })]} />
          <rect x={165} y={G - 170} width={510} height={170} fill={TEAL} stroke={INK} strokeWidth={7} />
          {/* Hamza's snack */}
          <Snack x={1250} y={G} s={0.85} price={price} priceRed={g > 18.85} night={0.8} />
          <Guy ch={HAMZA} t={t} x={1240} y={G - 200} s={1.4} facing={-1} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 15.45, [[0, "shock"], [17.3, "angry"], [18.85, "panic"]])}
            keys={[K(0, SHOCK), K(1.9, { ra1: 150, ra2: 30 }, SNAP), K(2.3, { ra1: 60, ra2: 60 }), K(2.6, { ra1: 150, ra2: 30 }, SNAP), K(3.0, { ra1: 60, ra2: 60 }), K(3.3, { ra1: 150, ra2: 30 }, SNAP), K(3.6, CHEEKS)]}
            mod={(tt, p) => breathe(tt, { ...p, x: p.x + (g > 18.85 ? Math.sin(tt * 3) * 3 : 0) }, 1)}>
            {(j) => (g > 18.85 ? <g>{[0, 1, 2].map((k) => <path key={k} d={`M${j.headC[0] + 60 + k * 20},${j.headC[1] - 40 + ((g * 120 + k * 30) % 80)} q8,14 0,22 q-8,-8 0,-22`} fill={CYAN} stroke={INK} strokeWidth={3} />)}</g> : null)}
          </Guy>
          <rect x={995} y={G - 170} width={510} height={170} fill={TOMATO} stroke={INK} strokeWidth={7} />
          {/* falling arrow */}
          {g > 17.5 && (
            <g transform={`translate(1500 ${kf(g, [17.5, 20.6], [520, 900])})`}>
              <path d="M-40,-160 L40,-160 L40,0 L90,0 L0,110 L-90,0 L-40,0 Z" fill={TOMATO} stroke={INK} strokeWidth={8} />
            </g>
          )}
        </Svg>
      </Cam>
      <Slam sec={g} at={15.6} x={540} y={300} size={120} color={CYAN} rot={-3} until={17.3}>جار جديد!</Slam>
      <Slam sec={g} at={18.85} x={540} y={300} size={150} color={TOMATO} rot={4}>بالخسارة!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= G. SHUTTER DOWN, BLAME 20.75–24.35 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 20.75;
  const G = 1560;
  const stand = g > 22.8;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [20.75, 22.8, 24.35], [600, 560, 520])} cy={kf(g, [20.75, 24.35], [1000, 1080])} z={kf(g, [20.75, 22.8, 22.95, 24.35], [1.0, 1.06, 1.2, 1.26], OUT)} r={kf(g, [20.75, 22.8, 23.0], [-3, -3, 4])} sec={sec}
        shake={g > 22.85 && g < 23.1 ? 12 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#0f1530" />
          <Street G={G} />
          <Snack x={600} y={G} s={1.0} night={1} glow={0} shut={kf(g, [20.8, 21.4], [0.1, 1], SMOOTH)} />
          <Tape y={1240} r={-7} text="مسدود" off={sec * 60} />
          {/* the neighbour, glowing far away */}
          <g opacity={stand ? 1 : 0.5}><circle cx={-60} cy={1100} r={220} fill={TEAL} opacity={0.35} /></g>
          <Guy ch={HAMZA} t={t} x={700} y={stand ? groundY(1.8, G + 40) : G - 130} s={1.8} facing={-1} look={stand ? 1 : -0.3}
            base={stand ? {} : SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 20.75, [[0, "sad"], [22.8, "angry"]])}
            talk={(tt) => { const x = tt / 30 + 20.75; return x > 23.1 && x < 24.1; }}
            keys={stand ? [K(0, POINT)] : [K(0, { ...SIT, la1: -40, la2: -120, ra1: 40, ra2: 120, head: 20 })]}
            mod={(tt, p) => (stand ? breathe(tt, p, 1) : breathe(tt, { ...p, ...SIT, head: 22 }, 1))} />
          <Bubble x={560} y={640} s={pop(g, 23.1) * 0.85} text="الجار قتلني!" tail={1} w={360} fill={TOMATO} color="#fff" size={88} />
          <Rain sec={sec} n={90} o={0.7} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= H. THE INVESTIGATION 24.35–27.8 ======================= */
const SH: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 24.35;
  const found = g > 26.75;
  const sum = Math.floor(kf(g, [24.6, 26.4], [0, 240]));
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [24.35, 26.75, 26.9, 27.8], [540, 560, 460, 450], OUT)} cy={kf(g, [24.35, 26.75, 26.9, 27.8], [1000, 1060, 1180, 1180], OUT)} z={kf(g, [24.35, 26.75, 26.9, 27.8], [1.0, 1.1, 1.75, 1.85], OUT)} sec={sec}
        shake={found && g < 27.0 ? 12 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#0b0d18" />
          <path d="M540,250 L1040,1500 L40,1500 Z" fill="#ffe7a3" opacity={0.18} />
          <line x1={540} y1={-300} x2={540} y2={200} stroke={INK} strokeWidth={8} />
          <path d="M470,250 Q540,170 610,250 Z" fill={MUSTARD} stroke={INK} strokeWidth={6} />
          <rect x={60} y={1380} width={960} height={40} fill="#6b4428" stroke={INK} strokeWidth={8} />
          <rect x={100} y={1420} width={40} height={300} fill="#6b4428" stroke={INK} strokeWidth={6} />
          <rect x={940} y={1420} width={40} height={300} fill="#6b4428" stroke={INK} strokeWidth={6} />
          <Carnet x={440} y={1180} s={0.62} r={-3} rows={6} thick={0.6} mine={kf(g, [25.4, 26.2], [0, 1])} total={g > 26.4 ? `${sum}+؟` : undefined} glow={found ? 1 : 0} />
          {found && <circle cx={393} cy={1135} r={70} fill="none" stroke={TOMATO} strokeWidth={10} strokeDasharray={`${kf(g, [26.75, 27.1], [0, 440])} 440`} />}
          <Guy ch={HAMZA} t={t} x={850} y={1290} s={1.7} facing={-1} look={0.7} base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 24.35, [[0, "focus"], [26.75, "shock"]])}
            keys={[K(0, { ...SIT, ra1: 70, ra2: 60, la1: -40, la2: -40 }), K(2.4, { ...SIT, ra1: 70, ra2: 60 }), K(2.5, { ...SIT, ...SHOCK }, SNAP)]} mod={(tt, p) => breathe(tt, { ...p, ...SIT, lean: -10 }, 1)}>
            {(j) => (!found ? <Calculator x={j.rHand[0] - 20} y={j.rHand[1] - 40} s={0.5} r={-8} text={String(sum)} /> : null)}
          </Guy>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#000" opacity={0.15} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= I. TWIST: THE MIRROR 27.8–30.45 ======================= */
const SI: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 27.8;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [27.8, 30.45], [900, 940])} z={kf(g, [27.8, 28.1, 28.8, 28.9, 30.45], [1.35, 1.0, 1.02, 1.12, 1.16], OUT)} sec={sec} r={kf(g, [28.8, 28.95], [0, 2])}
        shake={(g > 27.8 && g < 28.05) || (g > 28.8 && g < 29.0) ? 14 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#1a0a12" />
          <Rays sec={sec} a="#3a1020" b="#24101a" speed={10} o={1} cy={820} />
          <circle cx={540} cy={820} r={560} fill={TOMATO} opacity={0.16} />
          <Mirror x={540} y={800} s={1.05} id="kisMir" crack={kf(g, [28.8, 28.95], [0, 1])}>
            <rect x={-320} y={-420} width={640} height={840} fill="#bfdde9" />
            <Guy ch={HAMZA} t={t} x={0} y={460} s={3.2} facing={1} look={0}
              expr={(tt) => pick<Expr>(tt / 30 + 27.8, [[0, "shock"], [28.8, "evil"]])}
              keys={[K(0, SHOCK), K(0.9, SHOCK), K(1.0, { ra1: -30, ra2: 20, la1: 30, la2: -20 }, SNAP)]} />
          </Mirror>
          {/* wanted-style tag */}
          <g transform={`translate(540 ${1300}) rotate(-6) scale(${pop(g, 28.8) * 1.0})`}>
            <rect x={-280} y={-90} width={560} height={180} rx={18} fill={TOMATO} stroke={INK} strokeWidth={10} />
            <text x={0} y={42} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={120} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke" direction="rtl">القاتل</text>
          </g>
          {/* the real Hamza, small, in front, pointing at himself */}
          <Guy ch={HAMZA} t={t} x={230} y={groundY(1.5, 1560)} s={1.5} facing={1} look={0.9}
            expr={(tt) => pick<Expr>(tt / 30 + 27.8, [[0, "shock"], [28.8, "cry"]])}
            keys={[K(0, SHOCK), K(0.9, SHOCK), K(1.0, { ra1: 150, ra2: 150, la1: -20 }, SNAP)]} />
        </Svg>
      </Cam>
      <Slam sec={g} at={27.9} x={540} y={250} size={140} color="#fff" rot={-3} until={28.75}>ماشي الجار…</Slam>
      <Slam sec={g} at={28.8} x={540} y={250} size={150} color={MUSTARD} rot={3}>هو براسو!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= J. REOPENING WITH 3 RULES 30.45–34.75 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 30.45;
  const G = 1580;
  const card = (at: number, x: number, node: React.ReactNode, ok: boolean) => {
    const s = pop(g, at);
    if (s <= 0) return null;
    return (
      <g transform={`translate(${x} 560) scale(${s}) rotate(${ok ? -3 : 3})`}>
        <rect x={-150} y={-170} width={300} height={340} rx={30} fill={ok ? "#fff" : "#ffe1e1"} stroke={INK} strokeWidth={9} />
        {node}
      </g>
    );
  };
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [30.45, 34.75], [540, 540])} cy={kf(g, [30.45, 31.6, 34.75], [1250, 980, 900], OUT)} z={kf(g, [30.45, 31.6, 34.75], [1.2, 1.0, 1.02], OUT)} sec={sec}>
        <Svg>
          <Sky a={CYAN} b="#fff1d0" id="kisSkyJ" />
          <circle cx={900} cy={250} r={90} fill={MUSTARD} />
          <Street G={G} night={0} />
          <Snack x={540} y={G} s={1.0} night={0} glow={0} shut={kf(g, [30.5, 31.3], [1, 0], OUT)} name="سناك حمزة" />
          <Guy ch={HAMZA} t={t} x={kf(g, [30.45, 31.4], [-100, 300])} y={groundY(1.8, G + 60)} s={1.8} facing={1} look={0.6}
            expr={(tt) => pick<Expr>(tt / 30 + 30.45, [[0, "focus"], [31.4, "happy"]])}
            keys={[K(0, {}), K(1.0, { ra1: 150, ra2: 40, la1: -30 }, SNAP), K(1.6, { ra1: 60, ra2: 40 }), K(2.15, { ra1: 150, ra2: 40 }, SNAP), K(2.6, { ra1: 60, ra2: 40 }), K(3.05, { ra1: 150, ra2: 40 }, SNAP)]}
            mod={(tt, p) => (g < 31.4 ? { ...p, ...walkCycle(tt, 0.3) } : breathe(tt, p, 1))} />
          {card(31.7, 820, <><Wallet x={0} y={-30} s={0.9} /><text x={0} y={130} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={60} fill={INK} direction="rtl">جيبو</text></>, true)}
          {card(32.58, 540, <><Register x={0} y={-10} s={0.5} fill={0.7} display="OK" /><text x={0} y={130} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={60} fill={INK} direction="rtl">الكيسة</text></>, true)}
          {card(33.5, 260, <><Carnet x={0} y={-30} s={0.32} rows={3} /><NoStamp x={0} y={-30} s={0.75} r={-12} strike={0} /><text x={0} y={130} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={60} fill={TOMATO} direction="rtl">كريدي</text></>, false)}
          {g > 32.3 && <line x1={680} y1={kf(g, [32.3, 32.55], [560, 390])} x2={680} y2={kf(g, [32.3, 32.55], [560, 730])} stroke={MUSTARD} strokeWidth={14} strokeLinecap="round" />}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= K. MESSAGE: THE DRIP 34.75–40 ======================= */
const SK: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 34.75;
  const fill = kf(g, [34.8, 39.5], [0.9, 0.15], (x) => x);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [34.75, 40], [540, 550])} cy={kf(g, [34.75, 40], [1000, 970])} z={kf(g, [34.75, 37.9, 40], [1.12, 1.03, 1.0], OUT)} sec={sec} r={kf(g, [34.75, 40], [2, -1])}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={NAVY} />
          <Rays sec={sec} a={NAVY2} b={NAVY} speed={-8} o={1} cy={1000} />
          <circle cx={540} cy={960} r={500} fill={MUSTARD} opacity={0.1} />
          <Register x={520} y={960} s={1.25} fill={fill} open={1} display={(fill * 900).toFixed(0) + ".00"} glow={0.4} />
          {/* tap on the drawer side */}
          <Tap x={850} y={1190} s={1.0} sec={sec} rate={1.6} fall={220} />
          {/* bucket */}
          <g transform="translate(850 1520)">
            <path d="M-110,-110 L110,-110 L85,60 L-85,60 Z" fill="#9aa4ad" stroke={INK} strokeWidth={8} />
            <rect x={-100} y={-104} width={200} height={20} fill="#5ad1ff" opacity={0.8} />
          </g>
          <Guy ch={HAMZA} t={t} x={200} y={groundY(1.5, 1580)} s={1.5} facing={1} look={0.7} expr={(tt) => pick<Expr>(tt / 30 + 34.75, [[0, "focus"], [37.93, "happy"]])}
            keys={[K(0, { ra1: 95, ra2: -5 })]} />
        </Svg>
      </Cam>
      <Slam sec={g} at={34.95} x={540} y={270} size={118} color="#fff" rot={-3}>ما كيموتش بضربة…</Slam>
      <Slam sec={g} at={37.93} x={540} y={430} size={140} color={MUSTARD} rot={3}>كيموت بالتقطار</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.05, SA], [2.05, 4.75, SB], [4.75, 9.05, SC], [9.05, 12.8, SD], [12.8, 15.45, SE], [15.45, 20.75, SF],
  [20.75, 24.35, SG], [24.35, 27.8, SH], [27.8, 30.45, SI], [30.45, 34.75, SJ], [34.75, 40, SK],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 2.15], ["l4", 4.85], ["l5", 9.15], ["l6", 12.9], ["l7", 15.55], ["l8", 20.9], ["l9", 24.4], ["l10", 27.85], ["l11", 30.5], ["l12", 34.8],
];
const VOD: Record<string, number> = { l1: 1.69, l2: 2.43, l4: 4.08, l5: 3.49, l6: 2.41, l7: 5.13, l8: 3.24, l9: 3.19, l10: 2.4, l11: 4.01, l12: 4.16 };

export const KIS_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.74, text: "شكون قتل المشروع ديال حمزة؟", hl: ["قتل", "حمزة؟"], big: true },
  { a: 2.15, b: 3.31, text: "حمزة حلّ سناك فالحومة،", hl: ["سناك"] },
  { a: 3.45, b: 4.58, text: "والناس واقفين فالصف.", hl: ["فالصف."] },
  { a: 4.85, b: 6.07, text: "ولكن كل عشية،", hl: ["عشية،"] },
  { a: 6.13, b: 7.28, text: "كيدخّل يدّو للكيسة…", hl: ["للكيسة…"] },
  { a: 7.6, b: 8.93, text: "ويدّي لجيبو بلا حساب.", hl: ["لجيبو", "حساب."], big: true },
  { a: 9.15, b: 10.47, text: "الصحاب كياكلو ويقولو:", hl: ["الصحاب"] },
  { a: 10.6, b: 12.64, text: "«كتبها عليّا، من بعد نخلّصك.»", hl: ["«كتبها", "نخلّصك.»"] },
  { a: 12.9, b: 15.31, text: "والكارني ديال الكريدي كيغلاض نهار على نهار.", hl: ["الكريدي", "كيغلاض"] },
  { a: 15.55, b: 17.32, text: "ملي حلّ الجار سناك قدّامو،", hl: ["الجار"] },
  { a: 17.5, b: 18.58, text: "حمزة نقّص الثمن…", hl: ["نقّص", "الثمن…"] },
  { a: 18.85, b: 20.68, text: "حتى ولّى كيبيع بالخسارة.", hl: ["بالخسارة."], big: true },
  { a: 20.9, b: 22.69, text: "وفالأخير، سدّ الحانوت…", hl: ["سدّ"] },
  { a: 22.85, b: 24.14, text: "وقال: «الجار هو اللي قتلني!»", hl: ["الجار", "قتلني!»"] },
  { a: 24.4, b: 26.5, text: "ولكن ملي حلّ الكارني باش يحسب…", hl: ["الكارني"] },
  { a: 26.75, b: 27.59, text: "لقى القاتل.", hl: ["القاتل."], big: true },
  { a: 27.85, b: 28.6, text: "ماشي الجار…", hl: ["ماشي"], big: true },
  { a: 28.8, b: 30.25, text: "القاتل كان هو براسو.", hl: ["براسو."], big: true },
  { a: 30.5, b: 31.56, text: "عاود حلّ من جديد:", hl: ["جديد:"] },
  { a: 31.7, b: 32.46, text: "جيبو بوحدو،", hl: ["جيبو"], big: true },
  { a: 32.58, b: 33.38, text: "الكيسة بوحدها،", hl: ["الكيسة"], big: true },
  { a: 33.5, b: 34.51, text: "والكريدي لا.", hl: ["لا."], big: true },
  { a: 34.8, b: 37.68, text: "المشروع ما كيموتش بضربة وحدة…", hl: ["بضربة", "وحدة…"] },
  { a: 37.93, b: 38.96, text: "كيموت بالتقطار.", hl: ["بالتقطار."], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.02, "sfx/kaching", 0.35), S(0.05, "sfx/whoosh_long", 0.3), S(1.0, "sfx/slam", 0.45), S(1.02, "sfx/chains", 0.2), S(1.05, "sfx/whoosh", 0.3),
  S(1.75, "sfx/crash", 0.25), S(2.05, "sfx/thud", 0.3), S(2.2, "sfx/pop", 0.35), S(2.3, "sfx/kaching", 0.35), S(3.3, "sfx/ding", 0.25), S(3.45, "sfx/kaching", 0.25),
  S(4.75, "sfx/whoosh", 0.35), ...[0, 1, 2, 3].map((i) => S(4.95 + i * 1.05, "sfx/kaching", 0.22)), ...[0, 1, 2, 3].map((i) => S(5.45 + i * 1.05, "sfx/swish", 0.2)), S(7.6, "sfx/stamp", 0.45),
  S(9.05, "sfx/whoosh_long", 0.25), S(9.2, "sfx/boing", 0.15), S(10.6, "sfx/pop", 0.3), S(10.8, "sfx/scribble", 0.3), S(11.5, "sfx/pop", 0.3), S(11.9, "sfx/scribble", 0.3),
  S(12.8, "sfx/swirl", 0.3), ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => S(12.9 + i * 0.28, "sfx/page", 0.18)), S(14.4, "sfx/slam", 0.35),
  S(15.45, "sfx/whoosh", 0.3), S(15.6, "sfx/gold", 0.3), S(16.9, "sfx/whoosh", 0.35), S(17.5, "sfx/swish", 0.3), S(17.55, "sfx/stamp", 0.3), S(18.2, "sfx/stamp", 0.3), S(18.85, "sfx/stamp", 0.45), S(18.9, "sfx/stinger", 0.25),
  S(20.75, "sfx/chains", 0.3), S(20.85, "sfx/crash", 0.3), S(21.4, "sfx/slam", 0.35), S(22.85, "sfx/punch", 0.3), S(23.1, "sfx/pop", 0.3),
  S(24.35, "sfx/swirl", 0.3), ...[0, 1, 2, 3, 4, 5].map((i) => S(24.6 + i * 0.3, "fx/tap", 0.4)), S(25.4, "sfx/riser", 0.15), S(26.75, "sfx/impact", 0.45), S(26.77, "sfx/stinger", 0.3),
  S(27.8, "sfx/shatter", 0.3), S(27.85, "sfx/whoosh_long", 0.25), S(28.8, "sfx/slam", 0.4), S(28.82, "sfx/shatter", 0.25),
  S(30.45, "sfx/chains", 0.25), S(30.6, "fx/step", 0.25), S(31.0, "fx/step", 0.25), S(31.7, "sfx/pop", 0.35), S(32.3, "sfx/swish", 0.25), S(32.58, "sfx/kaching", 0.35), S(33.5, "sfx/stamp", 0.5),
  S(34.75, "sfx/whoosh_long", 0.3), S(34.95, "sfx/pop", 0.3), S(37.93, "sfx/slam", 0.35), S(37.96, "sfx/gold", 0.3), S(39.3, "sfx/ding", 0.25),
];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const Kissa: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <ShutterWipe at={2.05} />
    <Whip at={4.75} dir={1} />
    <ReceiptWipe at={9.05} />
    <Flash at={12.8} color="#fff" dur={0.25} />
    <Wipe at={15.45} color={NAVY} edge={MUSTARD} dir={-1} />
    <ShutterWipe at={20.75} dur={0.5} />
    <Iris at={24.35} x={540} y={1100} color="#0b0d18" />
    <Flash at={27.8} color={TOMATO} dur={0.35} />
    <ShutterWipe at={30.45} />
    <ReceiptWipe at={34.75} />
    <Captions phrases={KIS_PHRASES} y={CAP_Y} />
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    <Sequence from={Math.round(39.15 * FPS)}>
      <div style={{ position: "absolute", left: 340, top: 1640, width: 400, height: 116, borderRadius: 24, background: "rgba(253,240,213,0.9)" }} />
      <SoulMark x={540} y={1698} scale={0.8} opacity={0.95} dark />
    </Sequence>
    <Audio src={staticFile(`${A}/score.wav`)} volume={(f) => 0.42 * (voiceAt(f / FPS) ? 0.38 : 1)} />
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

/** cover / thumbnail (still): huge shocked face + flying money + tape, hook text in the middle */
export const KissaCover: React.FC = () => (
  <AbsoluteFill style={{ background: "#1b0f1e" }}>
    <AbsoluteFill style={{ transform: "translateY(300px) scale(1.12)", transformOrigin: "50% 50%" }}><Freeze frame={Math.round(1.3 * FPS)}><SA /></Freeze></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,6,14,0.94) 0%, rgba(20,6,14,0.78) 46%, rgba(0,0,0,0) 64%)" }} />
    <Svg>
      {[[150, 1200, -30], [930, 1140, 25], [110, 1560, 15], [980, 1520, -20]].map(([x, y, r], i) => <Bill key={i} x={x} y={y} r={r} s={1.6} />)}
    </Svg>
    <div dir="rtl" style={{ position: "absolute", left: 30, right: 30, top: 300, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 175, lineHeight: 1.2, color: "#fff",
      WebkitTextStroke: `18px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.45)" }}>
      <span style={{ color: "#fff" }}>شكون قتل</span>
      <br />
      <span style={{ color: MUSTARD }}>الحانوت</span>
      <br />
      <span style={{ background: TOMATO, padding: "0 34px", borderRadius: 28 }}>ديالو؟</span>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
