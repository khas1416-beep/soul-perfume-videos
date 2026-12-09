import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SMOOTH, SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import { Calendar } from "../salary/Props";
import { Medina } from "../karrossa/Props";
import { Sofa } from "../sahab/Props";
import { Moon, Stars, Stack } from "../tasleef/Props";
import { Bill1000, Fez, Sun } from "../alf/Props";
import { Heart } from "../la/Props";
import { BRASS, BRASS2, Cobweb, CORAL, Counter, DigiClock, Hourglass, IVORY, MINT, PLUM, PLUM2, PocketWatch, ScreenTime, ShopClock, Stamp, TaskCard } from "./Props";

/** «الساعة» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps. Life lesson: the time you'd never sell, you give away every day. */
export const SAA_DURATION = 40 * FPS;
const A = "saa";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const YOU: Ch = { shirt: "#3fa7d6", pants: "#2d2a3a", acc: ["hair"] };
const OLD: Ch = { shirt: "#8a5a3a", pants: "#3a2a22", acc: ["mustache", "glasses"] };
const MOM: Ch = { shirt: CORAL, pants: "#3b2f4a", acc: ["hood"] };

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
  return { ...p, y: p.y - Math.abs(b) * 7, head: -14 + b * 7, lean: -6 + b * 3 };
};
const SHOCK = { la1: -120, la2: -40, ra1: 120, ra2: 40, head: -10, lean: -6 };
const CHEEKS = { la1: -150, la2: -150, ra1: 150, ra2: 150, head: -4 };
const SIT = { ll1: 82, ll2: -82, rl1: 88, rl2: -84 };
const PHONE_UP = { ra1: 40, ra2: 110 };
const pop = (sec: number, at: number) => interpolate(sec - at, [0, 0.12, 0.2], [0, 1.12, 1], cl);

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; rot?: number; font?: string; until?: number; children: React.ReactNode }> = ({ sec, at, x, y, size, color = "#ffd23f", rot = -4, font, until, children }) => {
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

const Sky: React.FC<{ a: string; b: string; id: string }> = ({ a, b, id }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
    </defs>
    <rect x={-300} y={-300} width={2800} height={H + 600} fill={`url(#${id})`} />
  </>
);

const Rays: React.FC<{ sec: number; a: string; b: string; cx?: number; cy?: number; speed?: number; o?: number }> = ({ sec, a, b, cx = 540, cy = 950, speed = -22, o = 0.55 }) => (
  <g transform={`rotate(${sec * speed} ${cx} ${cy})`}>
    {Array.from({ length: 16 }, (_, i) => (
      <path key={i} d={`M${cx},${cy} L${cx - 1140},${cy - 1030} L${cx - 790},${cy - 1470} Z`} fill={i % 2 ? a : b} opacity={o} transform={`rotate(${i * 22.5} ${cx} ${cy})`} />
    ))}
  </g>
);

/** NEW transition: a clock-hand sweep paints the screen, then sweeps it away */
const ClockWipe: React.FC<{ at: number; dur?: number; color?: string; hand?: string }> = ({ at, dur = 0.7, color = PLUM, hand = BRASS }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d / dur;
  const cx = W / 2, cy = H / 2, R = 1400;
  const arc = (a0: number, a1: number) => {
    const p = (a: number) => [cx + Math.sin(a) * R, cy - Math.cos(a) * R];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    const large = a1 - a0 > Math.PI ? 1 : 0;
    return `M${cx},${cy} L${x0},${y0} A${R},${R} 0 ${large} 1 ${x1},${y1} Z`;
  };
  const TAU = Math.PI * 2;
  const a = k < 0.5 ? (k / 0.5) * TAU : ((k - 0.5) / 0.5) * TAU;
  const path = k < 0.5 ? arc(0, Math.max(0.001, a)) : arc(a, TAU - 0.0001);
  return (
    <Svg>
      <path d={path} fill={color} />
      <line x1={cx} y1={cy} x2={cx + Math.sin(a) * R} y2={cy - Math.cos(a) * R} stroke={hand} strokeWidth={34} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={50} fill={hand} stroke={INK} strokeWidth={10} />
    </Svg>
  );
};

const You: React.FC<{ t: number; x: number; y: number; s?: number; facing?: number; expr: Expr | ((tt: number) => Expr); talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; base?: Partial<Pose>; mod?: (tt: number, p: Pose) => Pose; look?: number | ((tt: number) => number); phone?: boolean; children?: (j: any) => React.ReactNode }> = ({ t, x, y, s = 1.9, facing = 1, expr, talk, keys, base, mod, look = 0.8, phone, children }) => (
  <Toon t={t} s={s} shirt={YOU.shirt} pants={YOU.pants} acc={phone ? [...YOU.acc, "phoneR"] : YOU.acc} base={{ x, y, ...base }} facing={facing} seed={1} expr={expr} talk={talk} look={look} keys={keys} mod={mod ?? ((tt, p) => breathe(tt, p, 1))}>
    {children ? (j) => children(j) : undefined}
  </Toon>
);

const OldMan: React.FC<{ t: number; x: number; y: number; s?: number; facing?: number; expr: Expr | ((tt: number) => Expr); talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; mod?: (tt: number, p: Pose) => Pose; look?: number; children?: (j: any) => React.ReactNode }> = ({ t, x, y, s = 1.9, facing = 1, expr, talk, keys, mod, look = 0.8, children }) => (
  <Toon t={t} s={s} shirt={OLD.shirt} pants={OLD.pants} acc={OLD.acc} base={{ x, y }} facing={facing} seed={4} expr={expr} talk={talk} look={look} keys={keys} mod={mod ?? ((tt, p) => breathe(tt, p, 4))}>
    {(j, h) => (
      <g>
        <Fez hx={h.hx} hy={h.hy} R={h.R} tilt={-4 * facing} />
        {children?.(j)}
      </g>
    )}
  </Toon>
);

/* ======================= A. HOOK 0–3.0 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  const burst = (at: number, n: number, seed: number) =>
    Array.from({ length: n }, (_, i) => {
      const d = sec - at;
      if (d < 0) return null;
      const a = (i / n) * Math.PI * 2 + seed;
      const v = 900 + ((i * 131) % 500);
      const x = 540 + Math.cos(a) * v * d;
      const y = 760 + Math.sin(a) * v * d * 0.8 + 500 * d * d;
      return <Bill1000 key={`${seed}-${i}`} x={x} y={y} r={d * 400 * (i % 2 ? 1 : -1) + i * 20} s={1.1} />;
    });
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 3], [960, 920])} z={kf(sec, [0, 0.25, 1.9, 2.05, 3], [1.4, 1.0, 1.05, 1.18, 1.24], OUT)} sec={sec} r={kf(sec, [1.9, 2.1], [0, -3])}
        shake={sec < 0.3 || (sec > 1.92 && sec < 2.25) ? 16 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={PLUM} />
          <Rays sec={sec} a={PLUM2} b={CORAL} o={0.5} cy={760} />
          <circle cx={540} cy={760} r={470} fill={BRASS} opacity={0.16} />
          <PocketWatch x={540} y={740} s={3.3} run={sec * 14} glow={1} chain={false} />
          {burst(0.02, 12, 0.2)}
          {burst(1.95, 14, 0.5)}
          <You t={t} x={540} y={1640} s={5.0} look={0}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.95, "panic"]])}
            keys={[K(0, CHEEKS), K(1.9, CHEEKS), K(2.0, SHOCK, SNAP)]} />
        </Svg>
      </Cam>
      <Slam sec={sec} at={0.05} x={540} y={250} size={190} color="#fff" rot={-5} until={1.92}>10 سنين؟</Slam>
      <Slam sec={sec} at={1.95} x={540} y={260} size={150} color="#ffd23f" rot={-4}>مليون درهم!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. YOUSSEF ON THE SOFA 3.0–5.1 ======================= */
const LivingRoom: React.FC<{ sec: number; wall?: string; night?: number }> = ({ wall = PLUM2 }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill={wall} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-300 + i * 220} y={-300} width={110} height={1800} fill="#000" opacity={0.06} />)}
    <rect x={-300} y={1180} width={1700} height={30} fill={BRASS2} />
    <rect x={-300} y={1500} width={1700} height={900} fill="#5a3a2a" />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-260 + i * 240} y={1560} width={200} height={14} fill="#6b4632" />)}
  </g>
);

const SB: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 3.0;
  const G = 1500;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 2.1], [520, 560])} cy={kf(sec, [0, 2.1], [1080, 1040])} z={kf(sec, [0, 1.2, 1.3, 2.1], [1.0, 1.05, 1.16, 1.2], OUT)} sec={sec}>
        <Svg>
          <LivingRoom sec={sec} />
          <ShopClock x={540} y={560} s={1.5} sec={sec} speed={9} c={BRASS} />
          <Sofa x={540} y={G} s={1.0} color={MINT} />
          <You t={t} x={520} y={G - 150} s={1.7} phone look={0.6} base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 3.0, [[0, "happy"], [4.25, "relief"]])}
            talk={(tt) => { const x = tt / 30 + 3.0; return x > 4.25 && x < 5.0; }}
            keys={[K(0, { ...SIT, ...PHONE_UP, la1: -60, la2: -100, lean: -14 })]} mod={(tt, p) => breathe(tt, { ...p, ...SIT, lean: -14 }, 1)} />
          <Bubble x={720} y={820} s={pop(g, 4.25) * 0.85} text="عندي الوقت!" tail={-1} w={330} fill="#ffd23f" size={82} />
        </Svg>
      </Cam>
      <div dir="rtl" style={{ position: "absolute", left: 540, top: 300, transform: `translate(-50%,-50%) scale(${pop(g, 3.15)}) rotate(-3deg)`, background: YOU.shirt, border: `9px solid ${INK}`, borderRadius: 40,
        padding: "4px 50px", fontFamily: FONT_AR.title, fontSize: 120, color: "#fff", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", boxShadow: "0 12px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>يوسف</div>
    </AbsoluteFill>
  );
};

/* ======================= C. "TOMORROW" 5.1–8.35 ======================= */
const SC: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 5.1;
  const G = 1560;
  const c1 = kf(g, [5.2, 5.5], [-500, 290], OUT);
  const c2 = kf(g, [6.45, 6.75], [1600, 790], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 3.25], [520, 560])} cy={kf(sec, [0, 3.25], [960, 1000])} z={kf(sec, [0, 3.25], [1.02, 1.1])} r={kf(sec, [0, 3.25], [-2, 2])} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#f6d9a8" />
          <g transform={`rotate(-20 540 960) translate(${(sec * 90) % 220} 0)`}>
            {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-1200 + i * 220} y={-600} width={110} height={3200} fill="#f0cc92" />)}
          </g>
          <Calendar x={540} y={330} s={0.8} page={kf(g, [5.2, 8.3], [3, 9.9])} />
          <TaskCard x={c1} y={830} s={0.82} r={-6} title="المشروع" kind="proj" />
          <Stamp x={c1} y={880} s={pop(g, 5.95) * 1.05} r={-16} />
          <TaskCard x={c2} y={850} s={0.82} r={5} title="الواليدة" kind="mom" />
          <Stamp x={c2} y={900} s={pop(g, 7.85) * 1.05} r={12} />
          <You t={t} x={540} y={groundY(1.8, G)} s={1.8} phone look={0}
            expr={(tt) => pick<Expr>(tt / 30 + 5.1, [[0, "happy"], [6.45, "neutral"], [7.85, "happy"]])}
            keys={[K(0, { ...PHONE_UP, la1: -40, la2: -20 }), K(0.8, { ...PHONE_UP, la1: -110, la2: -40 }, SNAP), K(1.1, { ...PHONE_UP, la1: -40, la2: -20 }), K(2.7, { ...PHONE_UP, la1: -40, la2: -20 }), K(2.85, { ...PHONE_UP, la1: -110, la2: -40 }, SNAP), K(3.2, { ...PHONE_UP, la1: -60, la2: -30 })]} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= D. NIGHT, PHONE TILL DAWN 8.35–11.3 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 8.35;
  const G = 1500;
  const dawn = kf(g, [10.2, 11.2], [0, 1]);
  const times = ["23:47", "00:58", "02:13", "03:36", "04:52"];
  const ti = Math.min(4, Math.floor(kf(g, [8.5, 10.9], [0, 4.99], (x) => x)));
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 2.95], [520, 480])} cy={kf(sec, [0, 2.95], [1050, 1040])} z={kf(sec, [0, 2.95], [1.0, 1.2])} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#141a33" />
          {/* window: night → dawn */}
          <g>
            <rect x={140} y={380} width={380} height={460} fill={dawn > 0.5 ? "#ff9e6b" : "#0b1026"} stroke={INK} strokeWidth={12} />
            <rect x={140} y={380} width={380} height={460} fill="#ffcf8a" opacity={dawn} />
            {dawn < 0.6 && <Moon x={330 + dawn * 60} y={520 + dawn * 220} r={50} />}
            {dawn > 0.3 && <circle cx={330} cy={kf(dawn, [0.3, 1], [900, 720])} r={70} fill="#fff1b8" />}
            <line x1={330} y1={380} x2={330} y2={840} stroke={INK} strokeWidth={10} />
            <line x1={140} y1={610} x2={520} y2={610} stroke={INK} strokeWidth={10} />
          </g>
          <rect x={-300} y={G} width={1700} height={900} fill="#221b33" />
          {/* bed */}
          <rect x={360} y={1280} width={700} height={240} rx={30} fill="#3a4a8a" stroke={INK} strokeWidth={8} />
          <rect x={900} y={1180} width={160} height={140} rx={30} fill="#e8e2f0" stroke={INK} strokeWidth={8} />
          {/* night table + clock */}
          <rect x={60} y={1260} width={240} height={240} fill="#5a3a2a" stroke={INK} strokeWidth={8} />
          <DigiClock x={180} y={1190} s={0.75} text={times[ti]} />
          <You t={t} x={600} y={1262} s={1.8} phone look={0.4} base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 8.35, [[0, "happy"], [9.6, "focus"], [10.6, "worried"]])}
            keys={[K(0, { ...SIT, ...PHONE_UP, la1: -30, la2: -60 })]} mod={(tt, p) => breathe(tt, { ...p, ...SIT, lean: 8, head: 14 + (g > 10.6 ? Math.sin(tt * 0.4) * 6 : 0) }, 1)}>
            {(j) => <circle cx={j.rHand[0]} cy={j.rHand[1] - 30} r={260} fill="#5ad1ff" opacity={0.18 * (1 - dawn * 0.6)} />}
          </You>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#000" opacity={0.2 * (1 - dawn)} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= E. STUCK IN THE SAME PLACE 11.3–13.0 (locked-off time-lapse) ======================= */
const SE: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 11.3;
  const G = 1500;
  const day = Math.sin(sec * 9);
  const wall = day > 0 ? "#5a3a7a" : "#2a1d3d";
  const web = kf(g, [11.4, 12.9], [0, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={1000} z={1.05} sec={sec}>
        <Svg>
          <LivingRoom sec={sec} wall={wall} />
          <ShopClock x={540} y={560} s={1.5} sec={sec} speed={60} c={BRASS} />
          {Array.from({ length: 7 }, (_, i) => {
            const at = 11.35 + i * 0.22;
            if (g < at) return null;
            const d = g - at;
            return <g key={i} transform={`translate(${200 + d * 900 * (i % 2 ? 1 : -0.4)} ${360 - d * 400 + d * d * 900}) rotate(${d * 300})`}>
              <rect x={-70} y={-80} width={140} height={160} fill="#fff" stroke={INK} strokeWidth={6} />
              <rect x={-70} y={-80} width={140} height={40} fill={CORAL} stroke={INK} strokeWidth={6} />
              <text y={50} textAnchor="middle" fontFamily="Anton" fontSize={70} fill={INK}>{(i * 4 + 3) % 31 + 1}</text>
            </g>;
          })}
          <Sofa x={540} y={G} s={1.0} color={MINT} />
          <You t={0} x={520} y={G - 150} s={1.7} phone look={0.6} base={SIT} expr="neutral"
            keys={[K(0, { ...SIT, ...PHONE_UP, la1: -60, la2: -100, lean: -14 })]} mod={(tt, p) => ({ ...p, ...SIT, lean: -14 })} />
          <Cobweb x={-20} y={-20} s={1.5} k={web} />
          <Cobweb x={1100} y={-20} s={1.3} k={web} flip={-1} />
          <Cobweb x={210} y={1180} s={0.6} k={kf(g, [12.0, 12.9], [0, 1])} />
        </Svg>
      </Cam>
      <Slam sec={g} at={11.45} x={540} y={300} size={130} color="#fff" rot={-3}>نفس البلاصة…</Slam>
    </AbsoluteFill>
  );
};

/* ======================= F. THE WATCHMAKER'S STREET 13.0–16.3 ======================= */
const SF: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 13.0;
  const G = 1500;
  const yx = kf(g, [13.0, 15.6], [200, 1010]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [13.0, 15.4, 16.3], [540, 1000, 1080])} cy={kf(g, [13.0, 15.4, 16.3], [1050, 1060, 1100])} z={kf(g, [13.0, 15.4, 16.3], [1.02, 1.08, 1.45], OUT)} sec={sec} ww={1700}>
        <Svg style={{ width: 1700 }}>
          <Sky a="#7fd3e0" b="#fff1d6" id="saaSkyF" />
          <Sun x={1450} y={360} r={90} sec={sec} c="#fff1b8" />
          <Medina x0={-300} w={2400} y={1500} palette={["#f2c8a0", "#f7dcc0", "#e9b48a", "#fbe7c9"]} seed={7} />
          <rect x={-300} y={G} width={2400} height={900} fill="#cfa77c" />
          {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-300 + i * 180} y={G} width={170} height={900} fill={i % 2 ? "#c09670" : "#cfa77c"} />)}
          {/* watchmaker shop front */}
          <g transform="translate(1180 0)">
            <rect x={-300} y={640} width={600} height={860} fill="#5a2f3e" stroke={INK} strokeWidth={9} />
            <rect x={-260} y={680} width={520} height={110} rx={16} fill={BRASS} stroke={INK} strokeWidth={7} />
            <text x={0} y={762} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill={INK} direction="rtl">الساعاتي</text>
            <ShopClock x={0} y={560} s={1.1} sec={sec} c={BRASS} />
            <rect x={-240} y={860} width={200} height={300} fill="#a7e3ea" stroke={INK} strokeWidth={7} />
            {[0, 1].map((i) => <ShopClock key={i} x={-140} y={940 + i * 140} s={0.6} sec={sec} kind={i ? 1 : 0} off={i * 100} c={MINT} />)}
            <path d="M40,1500 L40,960 Q130,860 220,960 L220,1500 Z" fill="#3a1d28" stroke={INK} strokeWidth={8} />
            <circle cx={190} cy={1240} r={10} fill={BRASS} />
          </g>
          <You t={t} x={yx} y={groundY(1.7, G + 60)} s={1.7} facing={1} look={0.8}
            expr="neutral" keys={[K(0, { ra1: 70, ra2: 70 })]}
            mod={(tt, p) => (g < 15.6 ? { ...p, ...walkCycle(tt, 0.28), ra1: 70, ra2: 70 } : breathe(tt, { ...p, ra1: 70, ra2: 70 }, 1))}>
            {(j) => <PocketWatch x={j.rHand[0] + 10} y={j.rHand[1] - 26} s={0.32} chain={false} />}
          </You>
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= shop interior set ======================= */
const ShopIn: React.FC<{ sec: number; dark?: number }> = ({ sec, dark = 0 }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#4a2232" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-300 + i * 200} y={-300} width={100} height={1600} fill="#55283a" />)}
    {[[170, 330, 0, BRASS], [420, 250, 1, BRASS], [700, 330, 0, MINT], [930, 260, 2, BRASS], [120, 620, 2, MINT], [380, 560, 0, CORAL], [640, 600, 1, BRASS], [900, 640, 0, IVORY]].map(([x, y, k, c], i) => (
      <ShopClock key={i} x={x as number} y={y as number} s={0.95} sec={sec} kind={k as 0 | 1 | 2} c={c as string} off={i * 47} speed={0.8 + (i % 3) * 0.3} />
    ))}
    <rect x={-300} y={1500} width={1700} height={900} fill="#2e1520" />
    <rect x={-300} y={-300} width={1700} height={2600} fill="#000" opacity={dark} />
  </g>
);

/* ======================= G. THE OFFER 16.3–20.5 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 16.3;
  const stack = kf(g, [17.67, 17.95], [-700, 0], OUT);
  const dark = kf(g, [18.9, 19.3], [0, 0.35]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [16.3, 17.6, 18.9, 20.5], [540, 470, 420, 400])} cy={kf(g, [16.3, 18.9, 20.5], [1060, 1000, 960])} z={kf(g, [16.3, 17.6, 18.9, 20.5], [1.0, 1.08, 1.25, 1.3], OUT)}
        r={kf(g, [18.9, 19.2], [0, -4])} sec={sec} shake={g > 18.95 && g < 19.15 ? 10 : 0}>
        <Svg>
          <ShopIn sec={sec} dark={dark} />
          <OldMan t={t} x={330} y={1150} s={1.9} facing={1} look={0.7}
            expr={(tt) => pick<Expr>(tt / 30 + 16.3, [[0, "neutral"], [17.5, "focus"]])}
            talk={(tt) => { const x = tt / 30 + 16.3; return (x > 17.67 && x < 18.5) || (x > 18.95 && x < 20.25); }}
            keys={[K(0, { ra1: 30, la1: -20 }), K(1.3, { ra1: 30 }), K(1.5, { ra1: 100, ra2: -20 }, SNAP), K(2.6, { ra1: 100, ra2: -20 }), K(2.75, { ra1: 150, ra2: 30 }, SNAP)]} />
          <Counter x={420} y={1260} w={760} />
          <g transform={`translate(${520} ${1228 + stack})`} opacity={g > 17.6 ? 1 : 0}>
            <Stack x={-60} y={0} s={1.0} n={7} />
            <Stack x={130} y={0} s={1.0} n={5} />
          </g>
          {g > 18.95 && <Hourglass x={150} y={1120} s={0.32 * pop(g, 18.95)} k={kf(g, [18.95, 20.5], [0.05, 0.3])} sec={sec} />}
          <You t={t} x={740} y={groundY(1.8, 1560)} s={1.8} facing={-1} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 16.3, [[0, "neutral"], [17.7, "shock"], [19.0, "scared"]])}
            keys={[K(0, { ra1: 30, ra2: 20 }), K(1.4, { ra1: 30 }), K(1.5, SHOCK, SNAP), K(2.3, { la1: -40, la2: -90, ra1: 40, ra2: 90 }, SMOOTH)]} />
          <Bubble x={560} y={640} s={pop(g, 17.67) * 0.8 * (g < 18.9 ? 1 : 0)} text="مليون درهم…" tail={-1} w={330} fill="#fff" size={80} />
          <Bubble x={560} y={640} s={pop(g, 18.95) * 0.8} text="مقابل 10 سنين!" tail={-1} w={380} fill="#ffd23f" size={80} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= H. YOUSSEF LAUGHS 20.5–24.15 ======================= */
const SH: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 20.5;
  const buzz = g > 23.45;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [20.5, 23.3, 24.15], [620, 600, 700])} cy={kf(g, [20.5, 23.3, 24.15], [1020, 1040, 1080])} z={kf(g, [20.5, 23.3, 24.15], [1.15, 1.1, 1.6], OUT)} sec={sec} r={kf(g, [20.5, 24.15], [3, 0])}>
        <Svg>
          <ShopIn sec={sec} />
          <OldMan t={t} x={250} y={1150} s={1.9} facing={1} look={0.9}
            expr={(tt) => pick<Expr>(tt / 30 + 20.5, [[0, "neutral"], [23.3, "focus"]])}
            keys={[K(0, { ra1: 30, la1: -20 }), K(2.75, { ra1: 30 }), K(2.95, { ra1: 95, ra2: -5 }, SNAP)]} />
          <Counter x={300} y={1260} w={640} />
          <Stack x={420} y={1228} s={0.9} n={7} />
          <You t={t} x={780} y={groundY(1.9, 1560)} s={1.9} facing={-1} look={0.8} phone={g > 23.3}
            expr={(tt) => pick<Expr>(tt / 30 + 20.5, [[0, "happy"], [21.7, "angry"], [22.5, "happy"], [23.4, "worried"]])}
            talk={(tt) => { const x = tt / 30 + 20.5; return x > 21.74 && x < 23.3; }}
            keys={[K(0, { la1: -60, la2: -100, ra1: 60, ra2: 100 }), K(1.2, { la1: -60, la2: -100, ra1: 60, ra2: 100 }), K(1.3, { ra1: 110, ra2: -20, la1: -30 }, SNAP),
              K(2.0, { ra1: 110, ra2: -20 }), K(2.1, { ra1: 40, ra2: 120, la1: -40, la2: -120 }, SNAP), K(2.75, { ra1: 40, ra2: 120, la1: -40, la2: -120 }), K(2.9, { ...PHONE_UP, la1: -20 }, SMOOTH)]}
            mod={(tt, p) => (g < 21.7 ? laugh(tt, p, 1) : breathe(tt, buzz ? { ...p, x: p.x + Math.sin(tt * 5) * 1.5 } : p, 1))}>
            {(j) => buzz ? <g>{[0, 1].map((k) => <path key={k} d={`M${j.rHand[0] - 40 - k * 20},${j.rHand[1] - 50 - k * 16} q-10,20 0,40`} stroke={CORAL} strokeWidth={6} fill="none" opacity={0.5 + 0.5 * Math.sin(g * 30)} />)}</g> : null}
          </You>
          <Bubble x={720} y={640} s={pop(g, 21.74) * 0.82 * (g < 22.52 ? 1 : 0)} text="واش نتا حماق؟" tail={1} w={360} fill="#fff" size={80} />
          <Bubble x={720} y={640} s={pop(g, 22.55) * 0.82 * (g < 23.4 ? 1 : 0)} text="عمري ما يتباعش!" tail={1} w={400} fill={MINT} size={80} />
          {g > 20.7 && g < 21.7 && <text x={880} y={680} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={90} fill="#ffd23f" stroke={INK} strokeWidth={8} paintOrder="stroke" transform={`rotate(-8 880 680) scale(${pop(g, 20.7)})`} style={{ transformOrigin: "880px 680px" }}>ههههه</text>}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= I. TWIST: SCREEN TIME 24.15–29.05 ======================= */
const SI: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 24.15;
  const hours = kf(g, [25.85, 26.6], [0, 5.01], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [24.15, 29.05], [980, 1010])} z={kf(g, [24.15, 24.5, 25.85, 25.95, 29.05], [1.35, 1.0, 1.02, 1.1, 1.14], OUT)} sec={sec} r={kf(g, [27.45, 27.6], [0, 2])}
        shake={(g > 24.15 && g < 24.4) || (g > 25.85 && g < 26.05) || (g > 27.45 && g < 27.7) ? 14 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#1a0f22" />
          <Rays sec={sec} a="#2c1838" b="#3a1d4a" speed={8} o={1} cy={900} />
          <circle cx={540} cy={900} r={520} fill={CORAL} opacity={0.12 + (g > 25.85 ? 0.1 : 0)} />
          {/* the old man's hand holding the phone */}
          <path d="M-200,1250 Q120,1180 300,1160" stroke={OLD.shirt} strokeWidth={90} fill="none" strokeLinecap="round" />
          <path d="M-200,1250 Q120,1180 300,1160" stroke={INK} strokeWidth={100} fill="none" strokeLinecap="round" opacity={0} />
          <ScreenTime x={540} y={880} s={1.05} r={-4} prog={kf(g, [24.5, 26.6], [0, 1])} hours={hours} sec={sec} />
          <circle cx={330} cy={1150} r={56} fill={INK} />
          <Stamp x={540} y={1060} s={pop(g, 27.45) * 1.25} r={-12} text="فابور" />
          <You t={t} x={800} y={1720} s={2.7} facing={-1} look={0.9} phone={false}
            expr={(tt) => pick<Expr>(tt / 30 + 24.15, [[0, "worried"], [25.85, "shock"], [27.45, "panic"]])}
            keys={[K(0, { la1: -40, la2: -90, ra1: 40, ra2: 90 }), K(1.65, { la1: -40, la2: -90, ra1: 40, ra2: 90 }), K(1.75, CHEEKS, SNAP)]} />
        </Svg>
      </Cam>
      <Slam sec={g} at={25.85} x={540} y={240} size={160} color="#ffd23f" rot={-4} until={27.4}>5 سوايع!</Slam>
      <Slam sec={g} at={27.45} x={540} y={240} size={150} color={CORAL} rot={4}>عطيتيهم فابور</Slam>
    </AbsoluteFill>
  );
};

/* ======================= J. HOURGLASS: "FOR FREE, EVERY DAY" 29.05–32.5 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 29.05;
  const k = kf(g, [29.1, 32.45], [0.08, 0.8], (x) => x);
  const days = Math.max(1, Math.floor(kf(g, [30.94, 32.4], [1, 365])));
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [29.05, 32.5], [540, 560])} cy={kf(g, [29.05, 32.5], [940, 1000])} z={kf(g, [29.05, 32.5], [1.05, 1.15])} sec={sec} r={kf(g, [29.05, 32.5], [-2, 1])}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#f3e2c3" />
          {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={540} cy={900} r={200 + i * 120} fill="none" stroke="#e8cfa3" strokeWidth={30} />)}
          {/* the million he refused, pushed aside */}
          <g transform={`translate(${kf(g, [29.1, 29.5], [-300, 250], OUT)} 1330)`}>
            <Stack x={0} y={0} s={1.0} n={8} />
            <line x1={-120} y1={-170} x2={120} y2={40} stroke={CORAL} strokeWidth={22} strokeLinecap="round" opacity={g > 29.6 ? 1 : 0} />
            <line x1={120} y1={-170} x2={-120} y2={40} stroke={CORAL} strokeWidth={22} strokeLinecap="round" opacity={g > 29.6 ? 1 : 0} />
            <text y={110} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={70} fill={INK} direction="rtl">مليون</text>
          </g>
          <Hourglass x={600} y={870} s={1.05} k={k} sec={sec} label="عمرك" />
          {/* sand falls into the phone */}
          <g transform="translate(600 1330)">
            <rect x={-70} y={-110} width={140} height={230} rx={22} fill="#121216" stroke={INK} strokeWidth={6} />
            <rect x={-58} y={-96} width={116} height={200} rx={14} fill="#5ad1ff" />
            <rect x={-58} y={104 - 200 * k} width={116} height={200 * k} rx={14} fill={BRASS} />
          </g>
          <You t={t} x={900} y={groundY(1.6, 1560)} s={1.6} facing={-1} look={-0.6}
            expr={(tt) => pick<Expr>(tt / 30 + 29.05, [[0, "worried"], [30.94, "sad"]])}
            keys={[K(0, { la1: -40, la2: -100, ra1: 40, ra2: 100, head: -14 })]} />
        </Svg>
      </Cam>
      {g > 30.94 && (
        <div style={{ position: "absolute", left: 540, top: 250, transform: `translate(-50%,-50%) rotate(-3deg) scale(${pop(g, 30.94)})`, background: "#fff", border: `10px solid ${INK}`, borderRadius: 34,
          padding: "0 40px", lineHeight: 1.15, boxShadow: "0 14px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap", display: "flex", gap: 24, alignItems: "center" }}>
          <span style={{ fontFamily: "Anton", fontSize: 130, color: CORAL }}>{days}</span>
          <span dir="rtl" style={{ fontFamily: FONT_AR.title, fontSize: 110, color: INK }}>نهار</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ======================= K. WATCH ON, PHONE OFF, CALL MOM 32.5–35.9 ======================= */
const Kitchen: React.FC<{ sec: number }> = () => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#ffe2b8" />
    {Array.from({ length: 8 }, (_, i) => Array.from({ length: 5 }, (_, j) => <rect key={`${i}-${j}`} x={-200 + i * 180} y={300 + j * 120} width={170} height={110} fill={(i + j) % 2 ? "#ffd59c" : "#ffe9c7"} />))}
    <rect x={-300} y={900} width={1700} height={120} fill="#c46a4a" stroke={INK} strokeWidth={8} />
    <rect x={-300} y={1020} width={1700} height={1200} fill="#8a4a32" />
    <g transform="translate(860 860)"><ellipse rx={110} ry={30} fill="#c84a3a" stroke={INK} strokeWidth={6} /><path d="M-100,0 Q0,-160 100,0 Z" fill="#d9573f" stroke={INK} strokeWidth={6} /><circle cy={-120} r={14} fill={BRASS} stroke={INK} strokeWidth={4} /></g>
  </g>
);

const SK: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 32.5;
  const split = kf(g, [34.6, 34.9], [0, 1], OUT);
  const phoneOff = kf(g, [34.0, 34.35], [0, 1]);
  return (
    <AbsoluteFill>
      {g < 33.6 && (
        <Cam cx={kf(g, [32.5, 33.6], [600, 640])} cy={kf(g, [32.5, 33.6], [1000, 960])} z={kf(g, [32.5, 33.6], [1.3, 1.5])} sec={sec}>
          <Svg>
            <ShopIn sec={sec} />
            <Counter x={300} y={1260} w={640} />
            <You t={t} x={700} y={groundY(1.9, 1560)} s={1.9} facing={-1} look={0.2} expr="relief"
              keys={[K(0, { ra1: 60, ra2: 80, la1: -30 }), K(0.4, { ra1: 120, ra2: 40, la1: -30 }, SNAP)]}>
              {(j) => <PocketWatch x={j.rHand[0] - 20} y={j.rHand[1] - 70} s={0.55} run={sec * 3} glow={kf(g, [32.7, 33.2], [0, 1])} chain={false} />}
            </You>
          </Svg>
        </Cam>
      )}
      {g >= 33.6 && g < 34.6 && (
        <Cam cx={540} cy={960} z={kf(g, [33.6, 34.6], [1.0, 1.08])} sec={sec}>
          <Svg>
            <rect x={-300} y={-300} width={1700} height={2600} fill={PLUM} />
            <Rays sec={sec} a={PLUM2} b={PLUM} speed={-6} o={1} />
            <ScreenTime x={540} y={900} s={1.1} r={3} prog={1} hours={5} sec={sec} off={phoneOff} />
            {/* thumb pressing the side button */}
            <g transform={`translate(${kf(g, [33.7, 34.0], [900, 780])} 600)`}>
              <rect x={0} y={-60} width={420} height={120} rx={60} fill="#fbfaf6" stroke={INK} strokeWidth={10} />
            </g>
          </Svg>
        </Cam>
      )}
      {g >= 34.6 && (
        <AbsoluteFill>
          {/* top: Youssef calling */}
          <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, clipPath: `inset(0 0 ${50 * split}% 0)` }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transform: `translateY(${(-H / 4) * split}px)` }}>
            <Cam cx={560} cy={kf(g, [34.6, 35.9], [1000, 980])} z={1.15} sec={sec}>
              <Svg>
                <LivingRoom sec={sec} wall="#3a6a8a" />
                <PocketWatch x={300} y={600} s={0.9} run={sec * 3} glow={0.6} chain={false} />
                <You t={t} x={620} y={groundY(1.9, 1560)} s={1.9} facing={-1} phone look={0.4} expr="happy"
                  talk={(tt) => { const x = tt / 30 + 32.5; return x > 35.2; }}
                  keys={[K(0, { ra1: 150, ra2: 160, la1: -20 })]} />
              </Svg>
            </Cam>
            </div>
          </div>
          {/* bottom: Mom answering */}
          <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, clipPath: `inset(${100 - 50 * split}% 0 0 0)` }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transform: `translateY(${(H / 4) * split}px)` }}>
              <Cam cx={540} cy={kf(g, [34.6, 35.9], [760, 740])} z={1.15} sec={sec}>
                <Svg>
                  <Kitchen sec={sec} />
                  <Toon t={t} s={1.9} shirt={MOM.shirt} pants={MOM.pants} acc={[...MOM.acc, "phoneR"]} base={{ x: 460, y: 900 }} facing={1} seed={9}
                    expr={(tt) => pick<Expr>(tt / 30 + 32.5, [[0, "shock"], [35.0, "relief"]])} look={0.6}
                    keys={[K(0, { ra1: 150, ra2: 160, la1: -60, la2: -60 })]} mod={(tt, p) => breathe(tt, p, 9)} />
                  {g > 35.0 && [0, 1, 2].map((i) => <Heart key={i} x={720 + i * 90} y={560 - ((g - 35 + i * 0.3) * 160) % 260} s={0.5 + i * 0.1} beat={Math.sin(g * 10) * 0.08} />)}
                </Svg>
              </Cam>
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, top: H / 2 - 10, width: W * split, height: 20, background: BRASS, borderTop: `6px solid ${INK}`, borderBottom: `6px solid ${INK}` }} />
        </AbsoluteFill>
      )}
      <Slam sec={g} at={34.75} x={540} y={250} size={130} color="#fff" rot={-3}>ألو… ماما؟</Slam>
    </AbsoluteFill>
  );
};

/* ======================= L. MESSAGE 35.9–40 ======================= */
const SL: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 35.9;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [35.9, 40], [540, 560])} cy={kf(g, [35.9, 40], [1100, 960])} z={kf(g, [35.9, 37.6, 40], [1.2, 1.08, 1.0], OUT)} sec={sec} r={kf(g, [35.9, 40], [2, -1])}>
        <Svg>
          <Sky a="#ff8a6b" b="#ffe0a8" id="saaSkyL" />
          <PocketWatch x={540} y={kf(g, [35.9, 40], [760, 600])} s={2.6} run={sec * 2} glow={1} chain={false} />
          <Medina x0={-300} w={1800} y={1430} palette={["#d9775c", "#e88a6a", "#c96a52"]} seed={2} />
          <rect x={-300} y={1420} width={1700} height={900} fill="#6b3a3a" />
          <path d="M440,1420 L640,1420 L900,2300 L180,2300 Z" fill="#8a4a44" />
          <You t={t} x={540} y={groundY(1.6, 1520)} s={1.6} facing={1} look={0.3} expr="happy"
            keys={[K(0, {})]} mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.26), la1: -30, ra1: 30 })} />
        </Svg>
      </Cam>
      <Slam sec={g} at={36.1} x={540} y={250} size={140} color="#fff" rot={-3}>وقتك = راسمالك</Slam>
      <Slam sec={g} at={37.58} x={540} y={410} size={130} color="#ffd23f" rot={3}>ما تعطيهش فابور</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 3.0, SA], [3.0, 5.1, SB], [5.1, 8.35, SC], [8.35, 11.3, SD], [11.3, 13.0, SE], [13.0, 16.3, SF],
  [16.3, 20.5, SG], [20.5, 24.15, SH], [24.15, 29.05, SI], [29.05, 32.5, SJ], [32.5, 35.9, SK], [35.9, 40, SL],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 3.15], ["l3", 5.2], ["l4", 8.45], ["l5", 11.4], ["l6", 13.1], ["l7", 16.35], ["l8", 20.6], ["l9", 24.15], ["l10", 29.05], ["l11", 32.65], ["l12", 36.1],
];
const VOD: Record<string, number> = { l1: 2.96, l2: 1.9, l3: 3.11, l4: 2.82, l5: 1.53, l6: 3.13, l7: 4.08, l8: 2.84, l9: 4.73, l10: 3.4, l11: 3.28, l12: 2.53 };

export const SAA_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.68, text: "واش تبيع عشر سنين من عمرك…", hl: ["عشر", "سنين"] },
  { a: 1.95, b: 2.95, text: "بمليون درهم؟", hl: ["بمليون"], big: true },
  { a: 3.15, b: 4.2, text: "يوسف ديما كيقول:", hl: ["يوسف"] },
  { a: 4.25, b: 5.0, text: "«عندي الوقت»", hl: ["الوقت»"], big: true },
  { a: 5.2, b: 6.4, text: "المشروع؟ غدا.", hl: ["غدا."], big: true },
  { a: 6.45, b: 8.3, text: "الواليدة؟ نعيّط ليها غدا.", hl: ["الواليدة؟", "غدا."] },
  { a: 8.45, b: 9.1, text: "وكل ليلة…", hl: [] },
  { a: 9.2, b: 11.25, text: "التيليفون فيدّو حتى للفجر.", hl: ["التيليفون", "للفجر."] },
  { a: 11.4, b: 12.9, text: "وحياتو واقفة فنفس البلاصة.", hl: ["واقفة"], big: true },
  { a: 13.1, b: 14.65, text: "نهار، مشى يصلّح ساعة جدّو", hl: ["ساعة", "جدّو"] },
  { a: 14.7, b: 16.0, text: "عند واحد الساعاتي شيباني.", hl: ["الساعاتي"] },
  { a: 16.35, b: 17.5, text: "الشيباني شاف فيه وقال:", hl: [] },
  { a: 17.67, b: 18.6, text: "«نعطيك مليون درهم…»", hl: ["مليون"], big: true },
  { a: 18.95, b: 20.25, text: "«وتعطيني عشر سنين من عمرك.»", hl: ["عشر", "سنين", "عمرك.»"] },
  { a: 20.6, b: 21.35, text: "يوسف ضحك:", hl: ["ضحك:"] },
  { a: 21.74, b: 22.5, text: "«واش نتا حماق؟»", hl: ["حماق؟»"] },
  { a: 22.55, b: 23.35, text: "«عمري ما يتباعش!»", hl: ["يتباعش!»"], big: true },
  { a: 24.15, b: 25.75, text: "الشيباني ورّاه التيليفون ديالو:", hl: ["التيليفون"] },
  { a: 25.85, b: 27.4, text: "«خمس سوايع البارح…»", hl: ["خمس", "سوايع"], big: true },
  { a: 27.45, b: 28.85, text: "«عطيتيهم فابور.»", hl: ["فابور.»"], big: true },
  { a: 29.05, b: 30.8, text: "اللي ما بغيتيش تبيعو بمليون…", hl: ["بمليون…"] },
  { a: 30.94, b: 32.42, text: "كتعطيه كل نهار بلاش.", hl: ["كل", "نهار", "بلاش."], big: true },
  { a: 32.65, b: 34.5, text: "يوسف خدا الساعة، طفا التيليفون…", hl: ["طفا"] },
  { a: 34.75, b: 35.9, text: "وعيّط لواليدتو.", hl: ["لواليدتو."], big: true },
  { a: 36.1, b: 37.35, text: "وقتك هو الراسمال ديالك…", hl: ["وقتك", "الراسمال"], big: true },
  { a: 37.58, b: 38.62, text: "ما تعطيهش فابور.", hl: ["فابور."], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.02, "sfx/kaching", 0.35), S(0.05, "sfx/whoosh_long", 0.3), S(1.95, "sfx/slam", 0.45), S(1.97, "sfx/gold", 0.3), S(2.0, "sfx/whoosh", 0.3),
  S(2.75, "sfx/swirl", 0.3), S(3.15, "sfx/pop", 0.35), S(3.3, "sfx/boing", 0.15), S(4.25, "sfx/pop", 0.35),
  S(5.0, "sfx/whoosh", 0.35), S(5.2, "sfx/swish", 0.3), S(5.95, "sfx/stamp", 0.5), S(6.45, "sfx/swish", 0.3), S(7.85, "sfx/stamp", 0.5), ...[5.4, 6.0, 6.6, 7.2, 7.8].map((a) => S(a, "sfx/page", 0.15)),
  S(8.3, "sfx/whoosh_long", 0.25), ...[8.5, 9.1, 9.7, 10.3, 10.9].map((a) => S(a, "sfx/tick", 0.3)), S(10.3, "sfx/riser", 0.12),
  S(11.3, "sfx/swirl", 0.3), ...[0, 1, 2, 3, 4, 5, 6].map((i) => S(11.35 + i * 0.22, "sfx/page", 0.18)), S(11.45, "sfx/thud", 0.3),
  S(12.95, "sfx/whoosh", 0.35), ...[0, 0.5, 1.0, 1.5, 2.0].map((a) => S(13.3 + a, "fx/step", 0.25)), S(15.7, "fx/door", 0.35), S(16.0, "sfx/ding", 0.2),
  S(16.3, "sfx/whoosh", 0.3), S(17.67, "sfx/kaching", 0.4), S(17.7, "sfx/swish", 0.3), S(18.95, "sfx/slam", 0.35), S(18.97, "sfx/stinger", 0.25),
  S(20.5, "sfx/whoosh", 0.3), S(20.7, "sfx/boing", 0.25), S(21.74, "sfx/pop", 0.3), S(22.55, "sfx/punch", 0.25), S(23.45, "sfx/buzz", 0.3), S(23.6, "fx/heart", 0.4),
  S(24.15, "sfx/impact", 0.5), S(24.2, "sfx/whoosh_long", 0.25), ...[0, 1, 2, 3, 4].map((i) => S(25.9 + i * 0.15, "sfx/tick", 0.3)), S(25.85, "sfx/slam", 0.4), S(27.45, "sfx/stamp", 0.55), S(27.47, "sfx/stinger", 0.3),
  S(29.0, "sfx/swirl", 0.3), S(29.15, "sfx/swish", 0.3), S(29.6, "sfx/scribble", 0.3), S(30.94, "sfx/pop", 0.35), ...[0, 1, 2, 3, 4, 5].map((i) => S(31.0 + i * 0.24, "sfx/tick", 0.22)),
  S(32.45, "sfx/whoosh_long", 0.3), S(32.9, "sfx/gold", 0.35), S(33.6, "sfx/whoosh", 0.3), S(34.0, "fx/tap", 0.5), S(34.1, "sfx/freeze", 0.2), S(34.6, "sfx/swish", 0.3), S(34.7, "fx/ring", 0.3), S(35.0, "sfx/ding", 0.25),
  S(35.85, "sfx/swirl", 0.3), S(36.1, "sfx/pop", 0.3), S(37.58, "sfx/slam", 0.35), S(37.62, "sfx/gold", 0.3), S(39.3, "sfx/ding", 0.25),
];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const Saa: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <ClockWipe at={3.0} />
    <Whip at={5.1} dir={1} />
    <Iris at={8.35} x={540} y={1000} color="#141a33" />
    <Flash at={11.3} color="#fff" dur={0.25} />
    <ClockWipe at={13.0} color={BRASS} hand={PLUM} />
    <Wipe at={16.3} color="#4a2232" edge={BRASS} dir={-1} />
    <Whip at={20.5} dir={-1} />
    <Flash at={24.15} color={CORAL} dur={0.35} />
    <Iris at={29.05} x={600} y={870} color="#1a0f22" />
    <ClockWipe at={32.5} color={MINT} hand={PLUM} />
    <Flash at={35.9} color="#ffe9a8" dur={0.35} />
    <Captions phrases={SAA_PHRASES} y={CAP_Y} />
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    <Sequence from={Math.round(38.9 * FPS)}>
      <div style={{ position: "absolute", left: 340, top: 1640, width: 400, height: 116, borderRadius: 24, background: "rgba(255,244,220,0.85)" }} />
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

/** cover / thumbnail (still): huge shocked face, flying money, big hook in the middle */
export const SaaCover: React.FC = () => (
  <AbsoluteFill style={{ background: PLUM }}>
    <AbsoluteFill style={{ transform: "translateY(260px) scale(1.15)", transformOrigin: "50% 50%" }}><Freeze frame={Math.round(2.12 * FPS)}><SA /></Freeze></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0.92) 0%, rgba(20,8,26,0.75) 45%, rgba(0,0,0,0) 62%)" }} />
    <Svg>
      {[[150, 1250, -30], [930, 1180, 25], [110, 1600, 15], [980, 1560, -20], [220, 980, 40], [870, 920, -35]].map(([x, y, r], i) => <Bill1000 key={i} x={x} y={y} r={r} s={1.5} />)}
    </Svg>
    <div dir="rtl" style={{ position: "absolute", left: 30, right: 30, top: 330, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 170, lineHeight: 1.2, color: "#fff",
      WebkitTextStroke: `18px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.45)" }}>
      <span style={{ color: "#fff" }}>تبيع 10 سنين</span>
      <br />
      <span style={{ color: "#ffd23f" }}>من عمرك</span>
      <br />
      <span style={{ background: CORAL, padding: "0 34px", borderRadius: 28 }}>بمليون؟</span>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
