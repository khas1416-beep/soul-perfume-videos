import React from "react";
import { AbsoluteFill, Audio, Easing, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SNAP, SMOOTH, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Bill, Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import { Calendar } from "../salary/Props";
import { Lights, WallClock } from "../sahab/Props";
import { Stars, Moon } from "../tasleef/Props";
import { Wallet } from "../kissa/Props";
import { BLUE, BlueHouse, CHALK, Cardboard, DeskLamp, Finger, Ha, KRAFT, KRAFT2, LEMON, MINT, NIGHT, NIGHT2, PINK, RepairShop, SKY, Screwdriver, Smartphone, Window } from "./Props";

/** «الضحكة» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps. Success: they laughed at him in the neighbourhood… */
export const DAH_DURATION = 40 * FPS;
const A = "dahka";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const YAS: Ch = { shirt: "#ff7a3d", pants: "#1d2b4f", acc: ["hair"] };
const RAC: Ch = { shirt: "#7b5cff", pants: "#2a2438", acc: ["mustache"] };
const N1: Ch = { shirt: MINT, pants: "#26343a", acc: ["beard"] };
const N2: Ch = { shirt: LEMON, pants: "#3b3f4a", acc: ["glasses"] };
const N3: Ch = { shirt: PINK, pants: "#2d2a3a", acc: ["hood"] };
const N4: Ch = { shirt: SKY, pants: "#22313a", acc: ["cap"] };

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
const laugh = (tt: number, p: Pose, seed = 0, amp = 1): Pose => {
  const b = Math.sin(tt * 0.95 + seed);
  return { ...p, y: p.y - Math.abs(b) * 7 * amp, head: -14 + b * 7 * amp, lean: -6 + b * 4 * amp };
};
const SHOCK = { la1: -120, la2: -40, ra1: 120, ra2: 40, head: -10, lean: -6 };
const CHEEKS = { la1: -150, la2: -150, ra1: 150, ra2: 150, head: -4 };
const SIT = { ll1: 82, ll2: -82, rl1: 88, rl2: -84 };
const BELLY = { la1: -40, la2: -100, ra1: 40, ra2: 100 }; // holding the belly while laughing
const POINT = { ra1: 95, ra2: -5, la1: -20, la2: 10 };
const pop = (sec: number, at: number) => interpolate(sec - at, [0, 0.12, 0.2], [0, 1.12, 1], cl);

const Guy: React.FC<{ ch: Ch; t: number; x: number; y: number; s?: number; facing?: number; seed?: number; expr: Expr | ((tt: number) => Expr); talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; base?: Partial<Pose>; mod?: (tt: number, p: Pose) => Pose; look?: number | ((tt: number) => number); children?: (j: any) => React.ReactNode }> = ({
  ch, t, x, y, s = 1.9, facing = 1, seed = 1, expr, talk, keys, base, mod, look = 0.8, children,
}) => (
  <Toon t={t} s={s} shirt={ch.shirt} pants={ch.pants} acc={ch.acc} base={{ x, y, ...base }} facing={facing} seed={seed} expr={expr} talk={talk} look={look} keys={keys} mod={mod ?? ((tt, p) => breathe(tt, p, seed))}>
    {children ? (j) => children(j) : undefined}
  </Toon>
);

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; rot?: number; font?: string; until?: number; children: React.ReactNode }> = ({ sec, at, x, y, size, color = LEMON, rot = -4, font, until, children }) => {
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

const Rays: React.FC<{ sec: number; a: string; b: string; cx?: number; cy?: number; speed?: number; o?: number }> = ({ sec, a, b, cx = 540, cy = 950, speed = -22, o = 0.55 }) => (
  <g transform={`rotate(${sec * speed} ${cx} ${cy})`}>
    {Array.from({ length: 16 }, (_, i) => (
      <path key={i} d={`M${cx},${cy} L${cx - 1140},${cy - 1030} L${cx - 790},${cy - 1470} Z`} fill={i % 2 ? a : b} opacity={o} transform={`rotate(${i * 22.5} ${cx} ${cy})`} />
    ))}
  </g>
);

const Sky: React.FC<{ a: string; b: string; id: string; w?: number }> = ({ a, b, id, w = 1080 }) => (
  <>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect x={-300} y={-300} width={w + 600} height={H + 600} fill={`url(#${id})`} />
  </>
);

const Ground: React.FC<{ G: number; w?: number; c?: string; c2?: string }> = ({ G, w = 1080, c = "#d9c3a0", c2 = "#c8ae86" }) => (
  <g>
    <rect x={-300} y={G} width={w + 600} height={900} fill={c} />
    {Array.from({ length: Math.ceil((w + 600) / 140) }, (_, i) => <rect key={i} x={-300 + i * 140} y={G} width={130} height={30} fill={c2} stroke={INK} strokeWidth={4} />)}
  </g>
);

/** NEW transition: a big kraft cardboard slides across (diagonal), with marker scribble */
const CardWipe: React.FC<{ at: number; dur?: number; dir?: 1 | -1 }> = ({ at, dur = 0.6, dir = 1 }) => {
  const sec = useCurrentFrame() / FPS;
  const k = interpolate(sec, [at - dur / 2, at + dur / 2], [0, 1], { ...cl, easing: Easing.bezier(0.7, 0, 0.3, 1) });
  if (k <= 0 || k >= 1) return null;
  const x = interpolate(k, [0, 1], [-1.5, 1.5]) * W * dir;
  return (
    <Svg>
      <g transform={`translate(${x} 0) rotate(-8 540 960)`}>
        <rect x={-260} y={-300} width={W + 520} height={H + 600} fill={KRAFT} stroke={INK} strokeWidth={14} />
        {Array.from({ length: 7 }, (_, i) => <line key={i} x1={-260} y1={-200 + i * 380} x2={W + 260} y2={-200 + i * 380} stroke={KRAFT2} strokeWidth={8} opacity={0.5} />)}
        <path d="M180,900 q120,-120 240,0 t240,0 t240,0" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
      </g>
    </Svg>
  );
};

/** NEW transition: a pink band of laughter "هههه" sweeps up */
const LaughWipe: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.6 }) => {
  const sec = useCurrentFrame() / FPS;
  const k = interpolate(sec, [at - dur / 2, at + dur / 2], [0, 1], { ...cl, easing: Easing.bezier(0.7, 0, 0.3, 1) });
  if (k <= 0 || k >= 1) return null;
  const y = interpolate(k, [0, 1], [H + 300, -H - 500]);
  return (
    <Svg>
      <g transform={`translate(0 ${y}) rotate(-10 540 0)`}>
        <rect x={-400} y={0} width={W + 800} height={H + 300} fill={PINK} />
        {Array.from({ length: 6 }, (_, i) => <Ha key={i} x={(i % 2) * 400 + 300} y={200 + i * 330} s={1.5} c="#fff" r={(i % 2 ? 6 : -6)} />)}
      </g>
    </Svg>
  );
};

/* ======================= A. HOOK 0–2.15 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  const has: [number, number, number, number][] = [[0.05, 190, 760, -14], [0.25, 890, 700, 12], [0.45, 160, 1080, 8], [0.6, 920, 1040, -10], [1.1, 230, 1360, 12], [1.25, 860, 1400, -8]];
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 2.15], [980, 940])} z={kf(sec, [0, 0.22, 1.1, 1.2, 2.15], [1.45, 1.0, 1.04, 1.14, 1.2], OUT)} sec={sec} r={kf(sec, [1.1, 1.25], [0, -3])}
        shake={sec < 0.28 || (sec > 1.1 && sec < 1.35) ? 15 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={NIGHT} />
          <Rays sec={sec} a={PINK} b="#5a1240" o={0.5} cy={900} />
          <circle cx={540} cy={900} r={470} fill={LEMON} opacity={0.12} />
          {/* pointing fingers from all sides */}
          {[[-60, 760, 0, 0.1], [1140, 820, 180, 0.3], [-60, 1180, 10, 0.5], [1140, 1240, 170, 0.7]].map(([x, y, r, at], i) => {
            const k = kf(sec, [at, at + 0.18], [0, 1], OUT);
            const dx = (i % 2 ? -1 : 1) * k * 200 + Math.sin(sec * 18 + i) * 8;
            return <Finger key={i} x={x + dx} y={y} r={r} s={1.15} />;
          })}
          <Guy ch={YAS} t={t} x={540} y={1660} s={5.0} look={0}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.1, "sad"]])}
            keys={[K(0, SHOCK), K(1.05, SHOCK), K(1.15, { la1: -20, la2: 10, ra1: 20, ra2: -10, head: 14 }, SNAP)]} />
          {has.map(([at, x, y, r], i) => {
            const s = pop(sec, at);
            if (s <= 0) return null;
            return <Ha key={i} x={x + Math.sin(sec * 9 + i) * 10} y={y + Math.cos(sec * 7 + i) * 8} s={s * (i % 2 ? 0.9 : 1.1)} r={r} c={i % 3 === 1 ? LEMON : PINK} />;
          })}
        </Svg>
      </Cam>
      <Slam sec={sec} at={0.05} x={540} y={250} size={160} color="#fff" rot={-5}>ضحكو عليك؟</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. NIGHT STUDY 2.15–5.62 ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 2.15;
  const G = 1540;
  const tableY = G - 300;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 3.47], [560, 600])} cy={kf(sec, [0, 3.47], [960, 1080])} z={kf(sec, [0, 3.47], [1.0, 1.2])} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={NIGHT2} />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-300 + i * 220} y={-300} width={110} height={G + 300} fill={NIGHT} opacity={0.35} />)}
          {/* arched window with moon */}
          <g>
            <path d="M120,780 L120,420 Q300,220 480,420 L480,780 Z" fill="#0c1430" stroke={INK} strokeWidth={12} />
            <g clipPath="url(#dahWin)"><defs><clipPath id="dahWin"><path d="M120,780 L120,420 Q300,220 480,420 L480,780 Z" /></clipPath></defs>
              <Stars sec={sec} n={18} h={800} />
              <Moon x={360} y={470} r={60} />
            </g>
            <line x1={300} y1={300} x2={300} y2={780} stroke={INK} strokeWidth={10} />
          </g>
          <WallClock x={850} y={430} sec={sec} speed={14} s={1.1} />
          <rect x={-300} y={G} width={1700} height={600} fill="#3a2a5e" />
          {/* table */}
          <rect x={300} y={tableY} width={760} height={34} rx={8} fill="#8a5a33" stroke={INK} strokeWidth={7} />
          <rect x={330} y={tableY + 34} width={26} height={G - tableY - 34} fill="#8a5a33" stroke={INK} strokeWidth={5} />
          <rect x={1000} y={tableY + 34} width={26} height={G - tableY - 34} fill="#8a5a33" stroke={INK} strokeWidth={5} />
          <DeskLamp x={900} y={tableY - 120} s={1.0} on={1} flicker={Math.sin(sec * 30)} />
          <Smartphone x={500} y={tableY - 10} s={0.6} r={-90} open={kf(g, [2.6, 3.2], [0, 1], OUT)} />
          {/* little screws */}
          {[0, 1, 2].map((i) => <circle key={i} cx={640 + i * 26} cy={tableY - 8} r={7} fill="#c9ced6" stroke={INK} strokeWidth={3} />)}
          <Guy ch={YAS} t={t} x={300} y={G - 175} s={1.8} facing={1} look={0.7} base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 2.15, [[0, "focus"], [4.4, "happy"], [5.0, "focus"]])}
            keys={[K(0, { ...SIT, ra1: 70, ra2: 50, la1: 40, la2: 70 }), ...Array.from({ length: 10 }, (_, i) => K(0.3 + i * 0.3, { ...SIT, ra1: 70 + (i % 2) * 10, ra2: 50 - (i % 2) * 15, la1: 40, la2: 70 }))]}
            mod={(tt, p) => breathe(tt, { ...p, ...SIT, lean: 12, head: 14 }, 1)}>
            {(j) => <Screwdriver x={j.rHand[0] + 10} y={j.rHand[1] + 10} s={0.5} r={120 + Math.sin(sec * 20) * 10} />}
          </Guy>
          {/* tiny lightbulb of learning */}
          {g > 4.4 && <g transform={`translate(320 ${G - 560}) scale(${pop(g, 4.4)})`}>
            <circle r={36} fill={LEMON} stroke={INK} strokeWidth={6} />
            <rect x={-14} y={30} width={28} height={22} fill="#9aa4ad" stroke={INK} strokeWidth={4} />
            {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={0} y1={-50} x2={0} y2={-70} stroke={LEMON} strokeWidth={6} transform={`rotate(${-60 + k * 30})`} strokeLinecap="round" />)}
          </g>}
        </Svg>
      </Cam>
      <div dir="rtl" style={{ position: "absolute", left: 540, top: 300, transform: `translate(-50%,-50%) scale(${pop(g, 2.25)}) rotate(-3deg)`, background: "#ff7a3d", border: `9px solid ${INK}`, borderRadius: 40,
        padding: "4px 50px", fontFamily: FONT_AR.title, fontSize: 120, color: "#fff", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", boxShadow: "0 12px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>ياسين</div>
    </AbsoluteFill>
  );
};

/* ======================= C. THE CARDBOARD SIGN 5.62–9.0 ======================= */
const SC: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 5.62;
  const G = 1560;
  const yx = kf(g, [5.62, 6.7], [-120, 620]);
  const walking = g < 6.7;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [5.62, 6.9, 9.0], [420, 540, 380], OUT)} cy={kf(g, [5.62, 6.9, 9.0], [800, 1080, 1180])} z={kf(g, [5.62, 6.9, 9.0], [1.0, 1.0, 1.3])} sec={sec}>
        <Svg>
          <Sky a="#5aa9ff" b="#d8ecff" id="dahSkyC" />
          <circle cx={880} cy={260} r={95} fill={LEMON} />
          <BlueHouse x={560} y={G} s={1.0} />
          <Ground G={G} />
          {/* sign leaning on the wall */}
          {!walking && <Cardboard x={330} y={G - 170} s={0.5} r={-3} write={kf(g, [7.2, 8.6], [0, 1], (x) => x)} />}
          <Guy ch={YAS} t={t} x={walking ? yx : 560} y={groundY(1.6, G + 30)} s={1.6} facing={walking ? 1 : -1} look={0.6}
            expr={(tt) => pick<Expr>(tt / 30 + 5.62, [[0, "happy"], [7.2, "focus"], [8.6, "happy"]])}
            keys={walking ? [K(0, { la1: -160, la2: -30, ra1: 160, ra2: 30 })] : [K(0, { ra1: 70, ra2: 30 }), ...Array.from({ length: 8 }, (_, i) => K(1.6 + i * 0.18, { ra1: 80 + (i % 2) * 18, ra2: 20 }))]}
            mod={(tt, p) => (walking ? { ...p, ...walkCycle(tt, 0.3), la1: -160, la2: -30, ra1: 160, ra2: 30 } : breathe(tt, p, 1))}>
            {(j) => (walking ? <Cardboard x={(j.lHand[0] + j.rHand[0]) / 2} y={j.lHand[1] - 80} s={0.32} write={0} /> :
              <rect x={j.rHand[0] - 8} y={j.rHand[1] - 40} width={16} height={50} rx={5} fill={PINK} stroke={INK} strokeWidth={4} transform={`rotate(-30 ${j.rHand[0]} ${j.rHand[1]})`} />)}
          </Guy>
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= D. RACHID LAUGHS 9.0–12.55 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 9.0;
  const G = 1560;
  const rx = kf(g, [9.0, 9.9], [1250, 820]);
  const fall = kf(g, [11.2, 11.55], [0, 1], SNAP);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [9.0, 11.2, 12.55], [600, 560, 600])} cy={kf(g, [9.0, 11.2, 12.55], [1060, 1080, 1160])} z={kf(g, [9.0, 11.2, 11.35, 12.55], [1.08, 1.0, 1.1, 1.14], OUT)} r={kf(g, [11.2, 11.4], [0, 3])} sec={sec}
        shake={g > 11.45 && g < 11.7 ? 12 : 0}>
        <Svg>
          <Sky a="#5aa9ff" b="#d8ecff" id="dahSkyD" />
          <BlueHouse x={420} y={G} s={1.0} />
          <Ground G={G} />
          <Cardboard x={170} y={G - 170} s={0.5} r={-3} />
          <Guy ch={YAS} t={t} x={330} y={groundY(1.6, G + 30)} s={1.6} facing={1} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 9.0, [[0, "happy"], [9.9, "worried"], [11.2, "sad"]])}
            keys={[K(0, { ra1: 60, ra2: 70 })]}>
            {(j) => <Smartphone x={j.rHand[0] + 10} y={j.rHand[1] - 20} s={0.32} r={10} crack={kf(g, [10.05, 10.3], [0, 1])} />}
          </Guy>
          <Guy ch={RAC} t={t} x={rx} y={groundY(1.7, G + 30) + fall * 60} s={1.7} facing={-1} seed={4} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 9.0, [[0, "neutral"], [9.9, "evil"], [10.05, "happy"]])}
            talk={(tt) => { const x = tt / 30 + 9.0; return x > 10.05 && x < 11.2; }}
            keys={[K(0, {}), K(0.9, POINT, SNAP), K(2.1, POINT), K(2.2, BELLY, SNAP)]}
            mod={(tt, p) => (g < 9.9 ? { ...p, ...walkCycle(tt, 0.3) } : { ...laugh(tt, p, 4, 1.4), rot: fall * 82 })} />
          {g > 11.3 && [0, 1, 2].map((i) => <Ha key={i} x={860 + i * 60} y={1120 - i * 150 - ((g - 11.3) * 120)} s={0.55 + i * 0.12} r={-10 + i * 10} c={i % 2 ? LEMON : PINK} />)}
          <Bubble x={640} y={620} s={pop(g, 10.05) * 0.78 * (g < 11.25 ? 1 : 0)} text="صلّح ديالك أولا!" tail={1} w={380} fill="#fff" size={80} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= E. THE WHOLE NEIGHBOURHOOD LAUGHS 12.55–14.68 ======================= */
const SE: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 12.55;
  const G = 1560;
  const houses = [["#3d7fd1", 0], ["#5b93dc", 1], ["#2f6dbf", 2], ["#76a8e6", 3], ["#3d7fd1", 4], ["#4a86d6", 5]] as const;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 2.13], [520, 1180])} cy={kf(sec, [0, 2.13], [1000, 960])} z={kf(sec, [0, 2.13], [1.06, 1.0])} ww={1700} sec={sec} r={kf(sec, [0, 2.13], [-2, 2])}>
        <Svg style={{ width: 1700 }}>
          <Sky a="#ff9a76" b="#ffe0b8" id="dahSkyE" w={1700} />
          {houses.map(([c, i]) => {
            const hx = -40 + i * 300;
            const top = 260 + ((i * 97) % 160);
            return (
              <g key={i}>
                <rect x={hx} y={top} width={300} height={G - top} fill={c} stroke={INK} strokeWidth={6} />
                <Window x={hx + 150} y={top + 260} w={190} h={230} lit={1} />
                {/* neighbour laughing in the window */}
                <g clipPath={`url(#dahW${i})`}>
                  <defs><clipPath id={`dahW${i}`}><rect x={hx + 55} y={top + 100} width={190} height={245} /></clipPath></defs>
                  <Guy ch={[N1, N2, N3, N4, RAC, N1][i]} t={t + i * 11} x={hx + 150} y={top + 470} s={1.3} facing={i % 2 ? -1 : 1} seed={i + 2} look={0.2}
                    expr="happy" talk={() => true} keys={[K(0, BELLY)]} mod={(tt, p) => laugh(tt, p, i, 1.2)} />
                </g>
                <path d={`M${hx + 110},${G} l0,-170 q40,-55 80,0 l0,170 Z`} fill="#1d4f8f" stroke={INK} strokeWidth={5} />
              </g>
            );
          })}
          <Ground G={G} w={1700} />
          {Array.from({ length: 10 }, (_, i) => {
            const at = 0.05 + i * 0.18;
            const s = pop(sec, at);
            if (s <= 0) return null;
            return <Ha key={i} x={150 + i * 150} y={240 + ((i * 173) % 300)} s={s * 0.9} r={(i % 2 ? 10 : -10)} c={i % 3 ? PINK : LEMON} />;
          })}
          <Guy ch={YAS} t={t} x={kf(sec, [0, 2.13], [600, 1150])} y={groundY(1.3, G + 30)} s={1.3} facing={1} look={-0.5} expr="sad"
            keys={[K(0, { head: 26, la1: -5, ra1: 5 })]} mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.18), head: 26 })} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= F. 1… 2… 10 (MONTAGE) 14.68–19.1 ======================= */
const SF: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 14.68;
  const G = 1560;
  const n = pick<number>(g, [[0, 0], [15.78, 1], [17.5, 2], [18.3, 10]]);
  const day = (Math.sin(sec * 3.2) + 1) / 2;
  const bg = `rgb(${Math.round(20 + day * 70)},${Math.round(14 + day * 80)},${Math.round(43 + day * 130)})`;
  const stack = n >= 10 ? 7 : n;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 4.42], [1080, 980])} z={kf(g, [14.68, 18.3, 18.4, 19.1], [1.12, 1.0, 1.1, 1.12], OUT)} sec={sec} shake={g > 18.3 && g < 18.5 ? 12 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={bg} />
          <Rays sec={sec} a="#ffffff" b="#000000" o={0.05} cy={700} speed={30} />
          <Calendar x={860} y={520} s={0.9} page={Math.floor(sec * 2.4)} />
          <rect x={-300} y={G - 300} width={1700} height={40} fill="#8a5a33" stroke={INK} strokeWidth={8} />
          <rect x={-300} y={G - 260} width={1700} height={900} fill="#6b4428" />
          {/* fixed phones stacking up with a mint glow */}
          {Array.from({ length: stack }, (_, i) => (
            <g key={i} transform={`translate(${790 + (i % 2) * 14} ${G - 330 - i * 34}) scale(${pop(g, i < 1 ? 15.8 : i < 2 ? 17.5 : 18.3 + i * 0.05)})`}>
              <rect x={-90} y={-14} width={180} height={30} rx={8} fill={["#22232b", PINK, "#3b3f4a", BLUE, "#22232b", MINT, LEMON][i % 7]} stroke={INK} strokeWidth={5} />
            </g>
          ))}
          {n > 0 && <circle cx={790} cy={G - 400} r={160} fill={MINT} opacity={0.18} />}
          <Guy ch={YAS} t={t} x={330} y={G - 360} s={1.8} facing={1} look={0.7}
            expr={(tt) => pick<Expr>(tt / 30 + 14.68, [[0, "focus"], [18.3, "happy"]])}
            keys={[K(0, { ra1: 80, ra2: 40, la1: 30, la2: 60 }), ...Array.from({ length: 16 }, (_, i) => K(0.2 + i * 0.26, { ra1: 70 + (i % 2) * 18, ra2: 40 - (i % 2) * 20, la1: 30, la2: 60 }))]}>
            {(j) => <Screwdriver x={j.rHand[0] + 10} y={j.rHand[1]} s={0.5} r={110 + Math.sin(sec * 22) * 12} />}
          </Guy>
          <Smartphone x={500} y={G - 340} s={0.45} r={-90} open={1} on={0} />
        </Svg>
      </Cam>
      {n > 0 && (
        <div style={{ position: "absolute", left: 540, top: 330, transform: `translate(-50%,-50%) scale(${pop(g, n === 1 ? 15.78 : n === 2 ? 17.5 : 18.3) * (n === 10 ? 1.25 : 1)}) rotate(${n === 10 ? 4 : -4}deg)`,
          fontFamily: "Anton", fontSize: 260, color: n === 10 ? LEMON : "#fff", WebkitTextStroke: `22px ${INK}`, paintOrder: "stroke fill", lineHeight: 1, textShadow: "0 14px 0 rgba(0,0,0,0.35)" }}>{n}</div>
      )}
    </AbsoluteFill>
  );
};

/* ======================= G. THE SHOP + QUEUE 19.1–21.6 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 19.1;
  const G = 1560;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 2.5], [540, 620])} cy={kf(sec, [0, 1.0, 2.5], [700, 1000, 1060], OUT)} z={kf(sec, [0, 1.0, 2.5], [1.25, 1.0, 1.06], OUT)} sec={sec}>
        <Svg>
          <Sky a="#ffcf5a" b="#fff4d6" id="dahSkyG" />
          <Rays sec={sec} a="#ffffff" b={LEMON} o={0.25} cy={500} speed={-12} />
          <Lights x1={-100} x2={1180} y={330} sag={100} on={1} t={t} n={14} />
          <RepairShop x={700} y={G} s={0.92} />
          <Ground G={G} c="#e8d6b4" c2="#d4bd93" />
          <Guy ch={YAS} t={t} x={700} y={G - 380} s={1.4} facing={-1} look={0.7} expr="happy" talk={(tt) => false}
            keys={[K(0, { ra1: 60, ra2: 70 }), K(0.5, { ra1: 130, ra2: 20 }, SNAP), K(1.0, { ra1: 60, ra2: 70 }), K(1.5, { ra1: 130, ra2: 20 }, SNAP), K(2.0, { ra1: 60, ra2: 70 })]}>
            {(j) => <Smartphone x={j.rHand[0]} y={j.rHand[1] - 20} s={0.25} on={1} fixed={1} />}
          </Guy>
          <rect x={434} y={G - 211} width={532} height={211} fill={KRAFT} stroke={INK} strokeWidth={7} />
          <rect x={424} y={G - 230} width={552} height={28} fill="#e7d3b0" stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3].map((i) => (
            <Guy key={i} ch={[N2, N1, N3, N4][i]} t={t + i * 13} x={300 - i * 140 + kf(sec, [0, 2.5], [0, 50])} y={groundY(1.2, G + 40)} s={1.2} seed={i + 3} facing={1}
              expr="happy" look={0.7} keys={[K(0, {})]} mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.12), y: p.y })}>
              {(j) => <Smartphone x={j.rHand[0]} y={j.rHand[1] - 10} s={0.2} r={20} crack={1} />}
            </Guy>
          ))}
        </Svg>
      </Cam>
      <Slam sec={g} at={20.5} x={540} y={300} size={130} color="#fff" rot={-3}>الصف!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= H. RACHID WALKS IN 21.6–25.15 ======================= */
const SH: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 21.6;
  const G = 1580;
  const door = kf(g, [21.9, 22.4], [0, 1], OUT);
  const rx = kf(g, [22.3, 23.3], [180, 420]);
  const close = g > 23.5;
  return (
    <AbsoluteFill>
      <Cam cx={close ? kf(g, [23.5, 25.15], [470, 480]) : kf(g, [21.6, 23.5], [420, 520])} cy={close ? 1330 : kf(g, [21.6, 23.5], [1000, 1060])} z={close ? kf(g, [23.5, 23.6, 25.15], [1.3, 1.9, 2.0], OUT) : kf(g, [21.6, 23.5], [1.0, 1.08])} sec={sec}
        shake={g > 23.5 && g < 23.7 ? 12 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={CHALK} />
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-300 + i * 160} y={-300} width={80} height={G + 300} fill="#efe6d4" />)}
          {/* shelves of phones on the back wall */}
          {[0, 1].map((r) => (
            <g key={r}>
              <rect x={560} y={460 + r * 220} width={480} height={16} fill="#8a5a33" stroke={INK} strokeWidth={4} />
              {Array.from({ length: 5 }, (_, k) => <rect key={k} x={580 + k * 90} y={360 + r * 220} width={56} height={100} rx={10} fill={["#7fd8ff", PINK, LEMON, MINT, "#fff"][(k + r) % 5]} stroke={INK} strokeWidth={4} />)}
            </g>
          ))}
          {/* door + bell */}
          <rect x={60} y={G - 760} width={300} height={760} fill="#1d4f8f" stroke={INK} strokeWidth={8} />
          <rect x={60} y={G - 760} width={300 * (1 - door * 0.85)} height={760} fill={BLUE} stroke={INK} strokeWidth={8} />
          <g transform={`translate(380 ${G - 770}) rotate(${Math.sin(g * 30) * 25 * Math.max(0, 1 - Math.abs(g - 22.1) * 1.5)})`}>
            <line x1={0} y1={-40} x2={0} y2={0} stroke={INK} strokeWidth={5} />
            <path d="M-24,30 Q-24,-10 0,-10 Q24,-10 24,30 Z" fill={LEMON} stroke={INK} strokeWidth={5} />
          </g>
          <rect x={-300} y={G} width={1700} height={600} fill="#c9b08a" />
          <Guy ch={RAC} t={t} x={rx} y={groundY(1.7, G + 30)} s={1.7} facing={1} seed={4} look={(tt) => (close ? 0.9 : -0.4)}
            expr={(tt) => pick<Expr>(tt / 30 + 21.6, [[0, "sad"], [23.5, "worried"]])}
            keys={[K(0, { ra1: 50, ra2: 60 }), K(1.9, { ra1: 50, ra2: 60 }), K(2.0, { ra1: 95, ra2: 10 }, SNAP)]}
            mod={(tt, p) => (g < 23.3 ? { ...p, ...walkCycle(tt, 0.16), head: 24, ra1: 50, ra2: 60 } : breathe(tt, { ...p, head: 18 }, 4))}>
            {(j) => <Smartphone x={j.rHand[0] + 20} y={j.rHand[1] - 30} s={0.32} r={8} crack={1} />}
          </Guy>
          <Guy ch={YAS} t={t} x={830} y={G - 360} s={1.6} facing={-1} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 21.6, [[0, "happy"], [22.3, "shock"], [23.5, "neutral"]])}
            keys={[K(0, { ra1: 50, ra2: 60 })]} />
          <rect x={620} y={G - 230} width={800} height={230} fill={KRAFT} stroke={INK} strokeWidth={8} />
          <rect x={610} y={G - 250} width={820} height={30} fill="#e7d3b0" stroke={INK} strokeWidth={6} />
        </Svg>
      </Cam>
      <Slam sec={g} at={22.3} x={540} y={210} size={140} color={PINK} rot={-4} until={23.45}>رشيد؟!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= I. THE NEIGHBOURHOOD WAITS 25.15–28.22 ======================= */
const SI: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 25.15;
  const G = 1480;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [25.15, 28.22], [1100, 1150])} z={kf(g, [25.15, 26.6, 26.7, 28.22], [1.0, 1.06, 1.18, 1.26], OUT)} sec={sec} r={kf(g, [26.6, 26.75], [0, -3])} shake={g > 26.6 && g < 26.8 ? 8 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#2a1f45" />
          {/* shop window seen from the street */}
          <rect x={90} y={300} width={900} height={760} rx={20} fill="#ffe9a8" stroke={INK} strokeWidth={12} />
          <rect x={90} y={300} width={900} height={760} rx={20} fill="#000" opacity={0.08} />
          {/* silhouettes inside */}
          <Guy ch={{ shirt: "#3a2a5e", pants: "#3a2a5e", acc: ["mustache"] }} t={t} x={360} y={950} s={1.3} facing={1} expr="sad" look={0.8} keys={[K(0, { head: 18, ra1: 60, ra2: 60 })]} />
          <Guy ch={{ shirt: "#3a2a5e", pants: "#3a2a5e", acc: ["hair"] }} t={t} x={720} y={950} s={1.3} facing={-1} expr="neutral" look={0.8} keys={[K(0, {})]} />
          <rect x={90} y={1060} width={900} height={60} fill="#5a4a7a" stroke={INK} strokeWidth={8} />
          <rect x={-300} y={G} width={1700} height={600} fill="#463a6a" />
          {/* neighbours outside, watching */}
          {[0, 1, 2, 3].map((i) => (
            <Guy key={i} ch={[N1, N2, N3, N4][i]} t={t + i * 9} x={150 + i * 260} y={groundY(1.55, G + 50) + (i % 2) * 30} s={1.55} facing={i < 2 ? 1 : -1} seed={i + 2}
              look={(tt) => (Math.sin(tt * 0.08 + i) > 0 ? 0.9 : -0.6)}
              expr={(tt) => pick<Expr>(tt / 30 + 25.15, [[0, "focus"], [26.6, i % 2 ? "evil" : "worried"]])}
              keys={[K(0, { la1: -40, la2: -110, ra1: 40, ra2: 110 })]}>
              {(j) => (g > 26.6 && i % 2 === 0 ? <path d={`M${j.headC[0] + 50},${j.headC[1] - 50 + ((g * 90) % 50)} q8,14 0,22 q-8,-8 0,-22`} fill="#8ecae6" stroke={INK} strokeWidth={3} /> : null)}
            </Guy>
          ))}
        </Svg>
      </Cam>
      <Slam sec={g} at={25.25} x={540} y={190} size={110} color="#fff" rot={-3} until={26.55}>الحومة كتسنى…</Slam>
      <Slam sec={g} at={26.6} x={540} y={200} size={140} color={PINK} rot={3}>واش غادي يرد؟</Slam>
    </AbsoluteFill>
  );
};

/* ======================= J. FIXED… AND NO MONEY 28.22–31.35 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 28.22;
  const G = 1580;
  const handed = g > 29.4;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [28.22, 31.35], [560, 540])} cy={kf(g, [28.22, 30.1, 31.35], [1040, 1000, 980])} z={kf(g, [28.22, 30.1, 30.2, 31.35], [1.15, 1.05, 1.14, 1.18], OUT)} sec={sec} shake={g > 30.1 && g < 30.3 ? 10 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#ffe6b0" />
          <Rays sec={sec} a="#fff4d6" b="#ffd98a" o={0.8} cy={800} speed={10} />
          <Guy ch={YAS} t={t} x={780} y={G - 360} s={1.75} facing={-1} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 28.22, [[0, "focus"], [29.4, "happy"]])}
            keys={[K(0, { ra1: 70, ra2: 40 }), K(1.1, { ra1: 70, ra2: 40 }), K(1.2, { ra1: 95, ra2: 0 }, SNAP), K(1.85, { ra1: 95, ra2: 0 }), K(1.95, { ra1: 100, ra2: -60, la1: -20 }, SNAP)]}>
            {(j) => (!handed ? <Smartphone x={j.rHand[0] - 10} y={j.rHand[1] - 20} s={0.34} crack={kf(g, [28.4, 29.1], [1, 0])} on={g > 29.1 ? 1 : 0} fixed={kf(g, [29.1, 29.3], [0, 1])} /> : null)}
          </Guy>
          <Guy ch={RAC} t={t} x={280} y={G - 330} s={1.75} facing={1} seed={4} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 28.22, [[0, "worried"], [29.4, "relief"], [30.1, "shock"]])}
            keys={[K(0, { ra1: 30, ra2: 20 }), K(1.15, { ra1: 30, ra2: 20 }), K(1.25, { ra1: 90, ra2: 10 }, SNAP), K(1.75, { ra1: 90, ra2: 10, la1: -60, la2: -90 }), K(1.85, { ra1: 90, ra2: 10, la1: 70, la2: 20 }, SNAP)]}>
            {(j) => (
              <g>
                {handed && <Smartphone x={j.rHand[0] + 10} y={j.rHand[1] - 20} s={0.3} on={1} fixed={1} />}
                {g > 29.9 && <Wallet x={j.lHand[0] + 10} y={j.lHand[1] - 10} s={0.5} r={-10} />}
                {g > 29.9 && <Bill x={j.lHand[0] + 60} y={j.lHand[1] - 50} s={0.8} r={-20} />}
              </g>
            )}
          </Guy>
          <rect x={-300} y={G - 200} width={1700} height={800} fill={KRAFT} stroke={INK} strokeWidth={8} />
          <rect x={-300} y={G - 220} width={1700} height={30} fill="#e7d3b0" stroke={INK} strokeWidth={6} />
          {g > 29.1 && g < 29.9 && Array.from({ length: 8 }, (_, i) => {
            const d = g - 29.1;
            const a = (i / 8) * Math.PI * 2;
            return <path key={i} d="M0,-20 L5,-5 L20,0 L5,5 L0,20 L-5,5 L-20,0 L-5,-5 Z" fill={MINT} stroke={INK} strokeWidth={3} transform={`translate(${700 + Math.cos(a) * (60 + d * 260)} ${880 + Math.sin(a) * (60 + d * 200)}) scale(${1 - d})`} />;
          })}
        </Svg>
      </Cam>
      <Slam sec={g} at={30.1} x={540} y={300} size={150} color={LEMON} rot={-4}>بلا فلوس!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= K. TWIST: THE FRAMED CARDBOARD 31.35–36.02 ======================= */
const SK: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 31.35;
  const G = 1580;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [31.35, 32.9, 36.02], [540, 540, 560], OUT)} cy={kf(g, [31.35, 32.9, 33.95, 36.02], [620, 900, 1000, 1000], OUT)} z={kf(g, [31.35, 32.9, 33.95, 36.02], [1.5, 1.0, 1.04, 1.1], OUT)} sec={sec}
        shake={g > 33.95 && g < 34.15 ? 8 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#2b1d4f" />
          <Rays sec={sec} a="#3a2a6a" b="#2b1d4f" o={1} cy={620} speed={8} />
          <path d="M540,-100 L880,980 L200,980 Z" fill={LEMON} opacity={0.14} />
          <Cardboard x={540} y={620} s={0.92} r={-1} frame={1} glow={kf(g, [31.5, 32.2], [0, 1])} />
          {/* tiny note under the frame */}
          <g transform="translate(540 870)">
            <rect x={-150} y={-30} width={300} height={60} rx={12} fill={CHALK} stroke={INK} strokeWidth={5} />
            <text y={14} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={40} fill={INK} direction="rtl">النهار الأول</text>
          </g>
          <rect x={-300} y={G} width={1700} height={600} fill="#3a2a5e" />
          <Guy ch={YAS} t={t} x={780} y={groundY(1.7, G + 30)} s={1.7} facing={-1} look={(tt) => (tt / 30 + 31.35 < 33.9 ? -0.6 : 0.8)}
            expr={(tt) => pick<Expr>(tt / 30 + 31.35, [[0, "happy"], [33.9, "relief"]])}
            talk={(tt) => { const x = tt / 30 + 31.35; return x > 33.96 && x < 35.9; }}
            keys={[K(0, { ra1: 150, ra2: 10 }), K(2.5, { ra1: 150, ra2: 10 }), K(2.6, { ra1: 60, ra2: 70, la1: -70, la2: -60 }, SNAP)]} />
          <Guy ch={RAC} t={t} x={300} y={groundY(1.7, G + 30)} s={1.7} facing={1} seed={4} look={(tt) => (tt / 30 + 31.35 < 33.9 ? 0.3 : 0.9)}
            expr={(tt) => pick<Expr>(tt / 30 + 31.35, [[0, "shock"], [33.96, "cry"]])}
            keys={[K(0, SHOCK), K(2.5, SHOCK), K(2.65, { ra1: 150, ra2: 140, la1: -20, head: 20 }, SNAP)]}>
            {(j) => (g > 34.1 ? <g>{[0, 1].map((k) => <path key={k} d={`M${j.headC[0] + 30 + k * 26},${j.headC[1] + 10 + ((g * 140 + k * 40) % 90)} q8,14 0,22 q-8,-8 0,-22`} fill="#8ecae6" stroke={INK} strokeWidth={3} />)}</g> : null)}
          </Guy>
          <Bubble x={560} y={1120} s={pop(g, 33.96) * 0.72} text="ضحكتك خلاتني نكمّل" tail={1} w={430} fill={LEMON} size={76} />
        </Svg>
      </Cam>
      <Slam sec={g} at={31.45} x={540} y={200} size={120} color="#fff" rot={-3} until={33.9}>الكرطونة القديمة!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= L. MESSAGE 36.02–40 ======================= */
const SL: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 36.02;
  const G = 1560;
  const quiet = kf(g, [37.8, 38.6], [1, 0]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [36.02, 40], [540, 560])} cy={kf(g, [36.02, 40], [1000, 960])} z={kf(g, [36.02, 37.8, 40], [1.16, 1.06, 1.0], OUT)} sec={sec} r={kf(g, [36.02, 40], [2, -1])}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={NIGHT} />
          <Stars sec={sec} n={40} h={900} />
          <Moon x={170} y={700} r={60} />
          <circle cx={540} cy={1100} r={kf(g, [36.02, 40], [380, 620])} fill={LEMON} opacity={0.1} />
          {/* the laughter fades and shrinks away */}
          {Array.from({ length: 8 }, (_, i) => {
            const a = i * 0.8 + sec * 0.4;
            return <Ha key={i} x={540 + Math.cos(a) * (330 + i * 15)} y={980 + Math.sin(a) * 380} s={(0.8 - (i % 3) * 0.1) * (0.3 + 0.7 * quiet)} r={Math.sin(a) * 12} o={0.35 + 0.5 * quiet} c={i % 2 ? PINK : "#b48bff"} />;
          })}
          <rect x={250} y={G - 300} width={600} height={30} rx={8} fill="#8a5a33" stroke={INK} strokeWidth={7} />
          <DeskLamp x={760} y={G - 420} s={0.95} on={1} flicker={Math.sin(sec * 25)} />
          <Smartphone x={560} y={G - 310} s={0.42} r={-90} on={1} fixed={kf(g, [37.8, 38.3], [0, 1])} />
          <Guy ch={YAS} t={t} x={300} y={G - 175} s={1.8} facing={1} look={0.7} base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 36.02, [[0, "focus"], [37.8, "happy"]])}
            keys={[K(0, { ...SIT, ra1: 70, ra2: 50, la1: 40, la2: 70 }), ...Array.from({ length: 12 }, (_, i) => K(0.3 + i * 0.3, { ...SIT, ra1: 70 + (i % 2) * 10, ra2: 50 - (i % 2) * 15, la1: 40, la2: 70 }))]}
            mod={(tt, p) => breathe(tt, { ...p, ...SIT, lean: 10, head: 10 }, 1)}>
            {(j) => <Screwdriver x={j.rHand[0] + 10} y={j.rHand[1] + 10} s={0.5} r={120 + Math.sin(sec * 20) * 10} />}
          </Guy>
          <rect x={-300} y={G} width={1700} height={600} fill="#241a46" />
        </Svg>
      </Cam>
      <Slam sec={g} at={36.12} x={540} y={250} size={104} color="#fff" rot={-3}>اللي كيضحك اليوم…</Slam>
      <Slam sec={g} at={37.8} x={540} y={420} size={132} color={LEMON} rot={3}>خلي الخدمة تجاوب</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.15, SA], [2.15, 5.62, SB], [5.62, 9.0, SC], [9.0, 12.55, SD], [12.55, 14.68, SE], [14.68, 19.1, SF],
  [19.1, 21.6, SG], [21.6, 25.15, SH], [25.15, 28.22, SI], [28.22, 31.35, SJ], [31.35, 36.02, SK], [36.02, 40, SL],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 2.22], ["l3", 5.69], ["l4", 9.07], ["l5", 12.61], ["l6", 14.74], ["l7", 19.17], ["l8", 21.67], ["l9", 25.22], ["l10", 28.3], ["l11", 31.42], ["l12", 36.1],
];
const VOD: Record<string, number> = { l1: 2.02, l2: 3.32, l3: 3.22, l4: 3.39, l5: 1.98, l6: 4.28, l7: 2.35, l8: 3.4, l9: 2.93, l10: 2.97, l11: 4.52, l12: 3.31 };

export const DAH_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.1, text: "واش عمرك ضحكو عليك", hl: ["ضحكو"], big: true },
  { a: 1.12, b: 2.05, text: "قدام الحومة كاملة؟", hl: ["الحومة"], big: true },
  { a: 2.22, b: 3.3, text: "ياسين بلا خدمة،", hl: ["ياسين"] },
  { a: 3.4, b: 5.5, text: "كل ليلة كيتعلم يصلّح التيليفونات.", hl: ["كيتعلم"] },
  { a: 5.69, b: 7.1, text: "حطّ كرطونة قدام الدار،", hl: ["كرطونة"] },
  { a: 7.2, b: 8.9, text: "وكتب عليها: «مصلّح الهواتف».", hl: ["«مصلّح", "الهواتف»."] },
  { a: 9.07, b: 10.0, text: "رشيد ضحك وقال:", hl: ["رشيد", "ضحك"] },
  { a: 10.05, b: 11.2, text: "«صلّح تيليفونك المهرّس", hl: ["المهرّس"] },
  { a: 11.25, b: 12.45, text: "عاد صلّح ديال الناس!»", hl: ["الناس!»"], big: true },
  { a: 12.61, b: 14.59, text: "وولّات الحومة كاملة كتضحك عليه.", hl: ["كتضحك"] },
  { a: 14.74, b: 15.65, text: "ياسين ما جاوبش.", hl: ["جاوبش."] },
  { a: 15.78, b: 17.45, text: "كل نهار كيصلّح تيليفون…", hl: ["تيليفون…"] },
  { a: 17.5, b: 19.0, text: "جوج… عشرة.", hl: ["عشرة."], big: true },
  { a: 19.17, b: 20.45, text: "حتى ولّى عندو حانوت صغير،", hl: ["حانوت"] },
  { a: 20.5, b: 21.5, text: "والناس واقفين فالصف.", hl: ["فالصف."] },
  { a: 21.67, b: 23.33, text: "وفواحد النهار، دخل رشيد…", hl: ["رشيد…"] },
  { a: 23.5, b: 25.05, text: "والتيليفون ديالو مهرّس.", hl: ["مهرّس."], big: true },
  { a: 25.22, b: 26.5, text: "الحومة كاملة كتسنى:", hl: ["كتسنى:"] },
  { a: 26.6, b: 28.1, text: "دابا غادي يرد ليه الضحكة.", hl: ["الضحكة."], big: true },
  { a: 28.3, b: 30.04, text: "ولكن ياسين صلّح ليه التيليفون…", hl: ["صلّح"] },
  { a: 30.1, b: 31.25, text: "وما خلّصوش.", hl: ["خلّصوش."], big: true },
  { a: 31.42, b: 32.82, text: "وورّاه الكرطونة القديمة", hl: ["الكرطونة"] },
  { a: 32.95, b: 33.88, text: "فالحيط، وقال:", hl: ["فالحيط،"] },
  { a: 33.96, b: 35.9, text: "«ضحكتك هي اللي خلاتني نكمّل.»", hl: ["«ضحكتك", "نكمّل.»"], big: true },
  { a: 36.1, b: 37.62, text: "اللي كيضحك عليك اليوم…", hl: ["اليوم…"] },
  { a: 37.8, b: 39.4, text: "خلّي الخدمة هي اللي تجاوبو.", hl: ["الخدمة", "تجاوبو."], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.05, "sfx/whoosh_long", 0.3), ...[0.05, 0.25, 0.45, 0.6, 0.85, 1.1, 1.25].map((x) => S(x, "sfx/pop", 0.28)), S(1.1, "sfx/slam", 0.4), S(1.15, "sfx/boing", 0.2),
  S(2.15, "sfx/whoosh", 0.35), S(2.25, "sfx/pop", 0.35), ...Array.from({ length: 8 }, (_, i) => S(2.5 + i * 0.36, "fx/tap", 0.3)), S(4.4, "sfx/ding", 0.3),
  S(5.62, "sfx/swish", 0.3), ...[0, 1, 2, 3].map((i) => S(5.8 + i * 0.25, "fx/step", 0.2)), S(6.75, "sfx/thud", 0.3), S(7.25, "sfx/scribble", 0.4), S(7.9, "sfx/scribble", 0.35),
  S(9.0, "sfx/whoosh", 0.35), ...[0, 1, 2].map((i) => S(9.1 + i * 0.25, "fx/step", 0.2)), S(10.05, "sfx/pop", 0.3), S(10.1, "sfx/shatter", 0.18), S(11.45, "sfx/thud", 0.4), S(11.5, "sfx/boing", 0.25),
  S(12.55, "sfx/swirl", 0.3), ...Array.from({ length: 10 }, (_, i) => S(12.6 + i * 0.18, "sfx/pop", 0.18)),
  S(14.68, "sfx/whoosh_long", 0.3), ...Array.from({ length: 14 }, (_, i) => S(14.9 + i * 0.26, "fx/tap", 0.22)), S(15.78, "sfx/stamp", 0.35), S(17.5, "sfx/stamp", 0.35), S(18.3, "sfx/slam", 0.4), S(18.32, "sfx/gold", 0.3),
  S(19.1, "sfx/whoosh", 0.3), S(19.2, "sfx/kaching", 0.3), S(20.5, "sfx/pop", 0.3), S(20.9, "fx/cash", 0.25),
  S(21.6, "sfx/swirl", 0.25), S(21.95, "fx/door", 0.4), S(22.0, "sfx/ding", 0.35), S(22.3, "sfx/stinger", 0.3), ...[0, 1, 2, 3].map((i) => S(22.35 + i * 0.25, "fx/step", 0.2)), S(23.5, "sfx/impact", 0.35),
  S(25.15, "sfx/whoosh", 0.3), ...Array.from({ length: 5 }, (_, i) => S(25.3 + i * 0.6, "fx/heart", 0.35)), S(26.6, "sfx/stinger", 0.25), S(27.3, "sfx/riser", 0.2),
  S(28.22, "sfx/whoosh", 0.3), ...[0, 1, 2].map((i) => S(28.4 + i * 0.22, "fx/tap", 0.3)), S(29.1, "sfx/gold", 0.35), S(29.4, "sfx/swish", 0.25), S(29.9, "fx/cash", 0.25), S(30.1, "sfx/stamp", 0.45),
  S(31.35, "sfx/swish", 0.3), S(31.5, "sfx/gold", 0.3), S(32.9, "sfx/whoosh", 0.2), S(33.96, "sfx/pop", 0.3), S(34.1, "sfx/freeze", 0.15),
  S(36.02, "sfx/whoosh_long", 0.3), S(36.12, "sfx/pop", 0.3), S(37.8, "sfx/slam", 0.35), S(37.83, "sfx/gold", 0.3), S(39.3, "sfx/ding", 0.25),
];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const Dahka: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <CardWipe at={2.15} />
    <Wipe at={5.62} color={BLUE} edge={LEMON} />
    <Whip at={9.0} dir={-1} />
    <LaughWipe at={12.55} />
    <Flash at={14.68} color="#fff" dur={0.25} />
    <Whip at={19.1} dir={1} />
    <Flash at={19.1} color={LEMON} dur={0.3} />
    <Iris at={21.6} x={210} y={1000} color={NIGHT} />
    <Whip at={25.15} dir={-1} />
    <Flash at={28.22} color="#fff" dur={0.25} />
    <CardWipe at={31.35} dir={-1} />
    <Iris at={36.02} x={760} y={1150} color={NIGHT} />
    <Captions phrases={DAH_PHRASES} y={CAP_Y} />
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    <Sequence from={Math.round(39.45 * FPS)}>
      <div style={{ position: "absolute", left: 340, top: 1640, width: 400, height: 116, borderRadius: 24, background: "rgba(247,243,234,0.92)" }} />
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

/** cover / thumbnail (still): huge shocked face, laughter around, hook text in the middle */
export const DahkaCover: React.FC = () => (
  <AbsoluteFill style={{ background: NIGHT }}>
    <AbsoluteFill style={{ transform: "translateY(330px) scale(1.1)", transformOrigin: "50% 50%" }}><Freeze frame={Math.round(0.9 * FPS)}><SA /></Freeze></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,14,43,0.95) 0%, rgba(20,14,43,0.8) 46%, rgba(0,0,0,0) 64%)" }} />
    <Svg>
      {[[150, 1080, -14, PINK], [935, 1040, 12, LEMON], [120, 1330, 10, LEMON], [960, 1300, -10, PINK]].map(([x, y, r, c], i) => <Ha key={i} x={x as number} y={y as number} r={r as number} s={1.05} c={c as string} />)}
    </Svg>
    <div dir="rtl" style={{ position: "absolute", left: 30, right: 30, top: 290, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 170, lineHeight: 1.22, color: "#fff",
      WebkitTextStroke: `18px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.45)" }}>
      <span>ضحكو عليه</span>
      <br />
      <span style={{ color: LEMON }}>وشوف شنو</span>
      <br />
      <span style={{ background: PINK, padding: "0 34px", borderRadius: 28 }}>دار ليهم!</span>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
