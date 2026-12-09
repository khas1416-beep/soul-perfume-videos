import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SMOOTH, SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import { Icon, Calendar } from "../salary/Props";
import { Medina, LaughBubble } from "../karrossa/Props";
import { Sofa } from "../sahab/Props";
import { Moon, NightCity, Stars, Table } from "../tasleef/Props";
import { Zellige, Notebook, Sun } from "../alf/Props";
import { BigPage, BigX, CakeStand, CHERRY, ClothesRack, CREAM, JuiceShop, Lamp, LIME, OR, Orange, Pen, Scooter, Stairs, TEAL } from "./Props";

/** «الطيحة» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps. Success: failed five times, the sixth time he came back to the same shop. */
export const TAY_DURATION = 40 * FPS;
const A = "tayha";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const ANAS: Ch = { shirt: "#1fa38a", pants: "#2d3047", acc: ["hair"] };
const DAD: Ch = { shirt: "#6d5a8c", pants: "#2d2a3a", acc: ["mustache", "glasses"] };
const MOM: Ch = { shirt: "#d9577a", pants: "#3b2f4a", acc: ["hood"] };
const F1: Ch = { shirt: "#4f8fd8", pants: "#2d3047", acc: ["cap"] };
const F2: Ch = { shirt: "#f2b632", pants: "#3b3f4a", acc: ["beard"] };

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
  return { ...p, y: p.y - Math.abs(b) * 7, head: -12 + b * 7, lean: -4 + b * 3 };
};
const SHOCK = { la1: -120, la2: -40, ra1: 120, ra2: 40, head: -10, lean: -6 };
const SIT = { ll1: 82, ll2: -82, rl1: 88, rl2: -84 };
const SAD = { lean: 10, head: 22, la1: -6, la2: 0, ra1: 6, ra2: 0 };
const CHEER = { la1: -150, la2: -30, ra1: 150, ra2: 30, head: -6 };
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

/** NEW transition: a giant spinning orange slice grows over the cut, then opens from its centre */
const SliceWipe: React.FC<{ at: number; dur?: number; x?: number; y?: number }> = ({ at, dur = 0.6, x = 540, y = 960 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d / dur;
  const r = k < 0.5 ? interpolate(k, [0, 0.5], [0, 1250]) : 1250;
  const hole = k > 0.5 ? interpolate(k, [0.5, 1], [0, 1350]) : 0;
  const id = `slw${Math.round(at * 100)}`;
  return (
    <Svg>
      <defs>
        <mask id={id}>
          <rect width={W} height={H} fill="#000" />
          <circle cx={x} cy={y} r={r} fill="#fff" />
          {hole > 0 && <circle cx={x} cy={y} r={hole} fill="#000" />}
        </mask>
      </defs>
      <g mask={`url(#${id})`}>
        <circle cx={x} cy={y} r={1300} fill={OR} />
        <circle cx={x} cy={y} r={Math.max(0, r - 70)} fill="#ffd27a" />
        <g transform={`rotate(${k * 160} ${x} ${y})`}>
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return <line key={i} x1={x} y1={y} x2={x + Math.cos(a) * 1300} y2={y + Math.sin(a) * 1300} stroke={CREAM} strokeWidth={26} />;
          })}
        </g>
      </g>
    </Svg>
  );
};

/** NEW transition: a metal shutter slams down over the cut and rolls back up */
const ShutterWipe: React.FC<{ at: number; dur?: number; color?: string }> = ({ at, dur = 0.7, color = "#9aa4ad" }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d / dur;
  const h = k < 0.5 ? interpolate(k, [0, 0.42], [0, H], { ...cl }) : interpolate(k, [0.55, 1], [H, 0], cl);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: h, background: `repeating-linear-gradient(180deg, ${color} 0 52px, #6f7a84 52px 60px)`, borderBottom: `16px solid ${INK}` }} />
    </AbsoluteFill>
  );
};

const Anas: React.FC<{ t: number; x: number; y: number; s?: number; facing?: number; expr: Expr | ((tt: number) => Expr); talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; base?: Partial<Pose>; mod?: (tt: number, p: Pose) => Pose; look?: number | ((tt: number) => number); children?: (j: any) => React.ReactNode }> = ({ t, x, y, s = 1.9, facing = 1, expr, talk, keys, base, mod, look = 0.8, children }) => (
  <Toon t={t} s={s} shirt={ANAS.shirt} pants={ANAS.pants} acc={ANAS.acc} base={{ x, y, ...base }} facing={facing} seed={1} expr={expr} talk={talk} look={look} keys={keys} mod={mod ?? ((tt, p) => breathe(tt, p, 1))}>
    {children ? (j) => children(j) : undefined}
  </Toon>
);

/* ======================= A. HOOK 0–2.2 ======================= */
const FAILS: [number, number, string][] = [[200, 560, "juice"], [540, 470, "cake"], [880, 560, "scooter"], [300, 820, "rack"], [780, 820, "box"]];
const SA: React.FC = () => {
  const { sec, t } = useT();
  const n = Math.min(5, Math.floor(sec / 0.18) + 1);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 2.2], [980, 930])} z={kf(sec, [0, 0.25, 1.0, 1.1, 2.2], [1.35, 1.0, 1.04, 1.16, 1.22], OUT)} sec={sec} r={kf(sec, [0.98, 1.15], [0, -3])}
        shake={sec < 0.25 || (sec > 0.98 && sec < 1.25) ? 15 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={TEAL} />
          <Rays sec={sec} a={CHERRY} b={OR} o={0.45} />
          <circle cx={540} cy={950} r={480} fill="#ffd23f" opacity={0.16} />
          {FAILS.map(([x, y, k], i) => {
            const at = i * 0.18;
            if (sec < at) return null;
            const fall = sec > 1.0 ? (sec - 1.0) * (1 + i * 0.2) : 0;
            return (
              <g key={i} transform={`translate(0 ${fall * fall * 700}) rotate(${fall * (i % 2 ? 40 : -40)} ${x} ${y})`}>
                <g transform={`translate(${x} ${y}) scale(${pop(sec, at) * 0.62})`}>
                  <circle r={150} fill={CREAM} stroke={INK} strokeWidth={10} />
                  {k === "juice" && <Orange x={0} y={10} s={2.2} />}
                  {k === "cake" && <CakeStand x={0} y={110} s={0.85} />}
                  {k === "scooter" && <Scooter x={0} y={80} s={0.75} />}
                  {k === "rack" && <ClothesRack x={0} y={120} s={0.8} />}
                  {k === "box" && <g><rect x={-80} y={-60} width={160} height={120} fill="#c98a4b" stroke={INK} strokeWidth={8} /><line x1={-80} y1={-20} x2={80} y2={-20} stroke={INK} strokeWidth={6} /></g>}
                  <BigX x={0} y={0} s={pop(sec, at + 0.08) * 0.85} />
                </g>
              </g>
            );
          })}
          <Anas t={t} x={540} y={1560} s={5.2} expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.05, "panic"]])} look={0}
            keys={[K(0, SHOCK), K(1.0, SHOCK), K(1.15, { la1: -150, la2: -60, ra1: 150, ra2: 60, head: 6 }, SNAP)]} />
        </Svg>
      </Cam>
      <Slam sec={sec} at={0} x={540} y={250} size={240} color="#fff" rot={-6} font="Anton" until={0.98}>{`${n}/5`}</Slam>
      <Slam sec={sec} at={1.0} x={540} y={270} size={170} color="#ffd23f" rot={-5}>طاح خمس مرات!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. THE JUICE SHOP 2.2–5.85 ======================= */
const Street: React.FC<{ sec: number; dusk?: boolean; morning?: boolean }> = ({ sec, dusk, morning }) => (
  <g>
    <Sky a={dusk ? "#5b3a6e" : morning ? "#ffd9a0" : "#8fd3e8"} b={dusk ? "#e07a4f" : morning ? "#fff3d6" : "#e9f7f2"} id={`tsk${dusk ? 1 : morning ? 2 : 0}`} />
    {morning && <Sun x={880} y={360} r={90} sec={sec} c="#fff1b8" />}
    <Medina x0={-300} w={2700} y={1500} palette={dusk ? ["#a8566a", "#c77a5a", "#8a4a62", "#b9685a"] : ["#f7cfa0", "#ffe0b5", "#f2b98a", "#fbe7c9", "#eab08a"]} seed={3} />
    <rect x={-300} y={1500} width={2800} height={900} fill={dusk ? "#5a3a4a" : "#d9b48a"} />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-300 + i * 180} y={1500} width={170} height={900} fill={i % 2 ? (dusk ? "#62414f" : "#ccA47a") : (dusk ? "#5a3a4a" : "#d9b48a")} />)}
    <rect x={-300} y={1490} width={2800} height={18} fill={INK} opacity={0.4} />
  </g>
);

const SB: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 2.2;
  const G = 1500;
  const shut = kf(g, [4.25, 4.85], [0, 1], OUT);
  const page = kf(g, [2.6, 4.2], [2, 6.9]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [2.2, 4.2, 5.85], [600, 540, 540])} cy={kf(g, [2.2, 4.2, 5.85], [1050, 1060, 1120])} z={kf(g, [2.2, 4.2, 4.3, 5.85], [1.0, 1.06, 1.18, 1.3], OUT)} sec={sec}
        shake={g > 4.8 && g < 5.0 ? 10 : 0}>
        <Svg>
          <Street sec={sec} dusk={g > 4.25} />
          <JuiceShop x={560} y={G} s={0.9} shut={shut} sec={sec} />
          <Calendar x={170} y={480} s={0.9} page={page} />
          <Anas t={t} x={kf(g, [2.2, 2.9], [880, 860])} y={groundY(1.8, G + 60)} s={1.8} facing={-1}
            expr={(tt) => pick<Expr>(tt / 30 + 2.2, [[0, "happy"], [4.3, "shock"], [4.9, "sad"]])} look={(tt) => (tt / 30 + 2.2 > 4.2 ? 0.9 : 0.3)}
            keys={[K(0, CHEER), K(1.2, CHEER), K(1.5, { ra1: 60, ra2: 60, la1: -20 }, SMOOTH), K(2.05, { ra1: 60, ra2: 60 }), K(2.15, SHOCK, SNAP), K(2.7, SHOCK), K(2.95, SAD, SMOOTH)]}
            mod={(tt, p) => breathe(tt, g < 3.3 ? { ...p, y: p.y - Math.abs(Math.sin(tt * 0.5)) * 18 } : p, 1)} />
          {/* passers-by who don't stop */}
          {[0, 1].map((i) => {
            const px = kf(g, [2.3 + i * 0.6, 4.3 + i * 0.6], [-150 - i * 60, 1250]);
            return (
              <Toon key={i} t={t + i * 11} s={1.5} shirt={i ? "#9d7bff" : "#e5394b"} pants="#3b3f4a" acc={i ? ["cap"] : ["hair"]} base={{ x: px, y: groundY(1.5, G + 140) }} facing={1} seed={5 + i}
                expr="neutral" look={0.8} keys={[K(0, {})]} mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.32) })} />
            );
          })}
        </Svg>
      </Cam>
      <div dir="rtl" style={{ position: "absolute", left: 540, top: 330, transform: `translate(-50%,-50%) scale(${pop(g, 2.3) * interpolate(g, [4.05, 4.2], [1, 0], cl)}) rotate(-3deg)`, background: ANAS.shirt, border: `9px solid ${INK}`, borderRadius: 40,
        padding: "4px 50px", fontFamily: FONT_AR.title, fontSize: 120, color: "#fff", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", boxShadow: "0 12px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>أنس</div>
      <Slam sec={g} at={4.85} x={540} y={330} size={190} color={CHERRY} rot={-4} font="Anton">#1</Slam>
    </AbsoluteFill>
  );
};

/* ======================= C. MONTAGE: EVERYTHING FAILS 5.85–8.95 ======================= */
const SC: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 5.85;
  const drop = Math.max(0, g - 7.85);
  const cards: [number, React.ReactNode, string][] = [
    [5.95, <CakeStand x={0} y={120} s={1.15} />, "حلويات"],
    [6.55, <Scooter x={0} y={90} s={1.0} wheel={g * 300} />, "توصيل"],
    [7.15, <ClothesRack x={0} y={140} s={1.05} />, "حوايج"],
  ];
  const cnt = 1 + cards.filter(([at]) => g > at + 0.3).length + (g > 7.85 ? 1 : 0);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 3.1], [940, 1000])} z={kf(sec, [0, 3.1], [1.04, 1.12])} sec={sec} r={kf(sec, [0, 3.1], [-2, 2])} shake={g > 7.85 && g < 8.1 ? 12 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#24484c" />
          <g transform={`rotate(-20 540 960) translate(${(sec * 120) % 240} 0)`}>
            {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-1200 + i * 240} y={-600} width={120} height={3200} fill="#2b5559" />)}
          </g>
          {cards.map(([at, art, label], i) => {
            if (g < at) return null;
            const x = 540 + (i - 1) * 330;
            const y = 700 + (i % 2) * 80;
            const slide = kf(g, [at, at + 0.25], [i % 2 ? 1500 : -500, x], OUT);
            const fy = drop > 0 ? drop * drop * 2400 - drop * 300 : 0;
            const fx = drop * (i === 1 ? 1 : i - 1) * 1700;
            return (
              <g key={i} transform={`translate(${slide + fx} ${y + fy}) rotate(${(i - 1) * 5 + drop * (i - 1) * 120})`}>
                <rect x={-150} y={-190} width={300} height={380} rx={24} fill={CREAM} stroke={INK} strokeWidth={9} />
                <g transform="translate(0 -40) scale(0.85)">{art}</g>
                <rect x={-120} y={100} width={240} height={70} rx={16} fill={LIME} stroke={INK} strokeWidth={6} />
                <text y={150} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={50} fill={INK} direction="rtl">{label}</text>
                <BigX x={0} y={-20} s={pop(g, at + 0.3) * 0.9} />
              </g>
            );
          })}
          <Anas t={t} x={540} y={groundY(2.2, 1560)} s={2.2} look={0}
            expr={(tt) => pick<Expr>(tt / 30 + 5.85, [[0, "worried"], [6.9, "shock"], [7.9, "cry"]])}
            keys={[K(0, { la1: -40, la2: -90, ra1: 40, ra2: 90 }), K(1.0, SHOCK, SNAP), K(1.9, SHOCK), K(2.15, { ...SAD, lean: 14, head: 26 }, SMOOTH)]} />
        </Svg>
      </Cam>
      <Slam sec={g} at={5.9} x={540} y={300} size={200} color="#fff" rot={-4} font="Anton">{`#${Math.min(5, cnt)}`}</Slam>
    </AbsoluteFill>
  );
};

/* ======================= D. FAMILY 8.95–11.6 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 8.95;
  const G = 1500;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 1.3, 2.65], [420, 520, 560])} cy={kf(sec, [0, 2.65], [1100, 1040])} z={kf(sec, [0, 1.25, 1.35, 2.65], [1.0, 1.04, 1.16, 1.2], OUT)} r={kf(sec, [0, 2.65], [-4, -2])} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#e8b04a" />
          <rect x={-300} y={-300} width={1700} height={500} fill="#d99b38" />
          <Zellige y={1250} h={110} seed={2} />
          <rect x={-300} y={G} width={1700} height={900} fill="#9c5a3c" />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-200 + i * 260} y={G + 60} width={200} height={14} fill="#b8734e" />)}
          {/* framed photo of Anas opening the shop, crooked */}
          <g transform="translate(860 560) rotate(6)">
            <rect x={-120} y={-100} width={240} height={200} fill="#fff" stroke={INK} strokeWidth={8} />
            <rect x={-100} y={-80} width={200} height={160} fill="#9fe0d0" />
            <Orange x={0} y={10} s={1.4} />
          </g>
          <Sofa x={380} y={G} s={1.0} color="#2f8a7e" />
          <Toon t={t} s={1.6} shirt={DAD.shirt} pants={DAD.pants} acc={DAD.acc} base={{ x: 240, y: G - 150, ...SIT }} facing={1} seed={7}
            expr={(tt) => pick<Expr>(tt / 30 + 8.95, [[0, "worried"], [10.2, "angry"]])} look={0.8} talk={(tt) => { const x = tt / 30 + 8.95; return x > 10.24 && x < 11.5; }}
            keys={[K(0, { ...SIT, ra1: 40, ra2: 60 }), K(1.25, { ...SIT, ra1: 40, ra2: 60 }), K(1.4, { ...SIT, ra1: 95, ra2: -5 }, SNAP)]} mod={(tt, p) => breathe(tt, { ...p, ...SIT }, 7)} />
          <Toon t={t} s={1.55} shirt={MOM.shirt} pants={MOM.pants} acc={MOM.acc} base={{ x: 520, y: G - 148, ...SIT }} facing={1} seed={8}
            expr="worried" look={0.8} keys={[K(0, { ...SIT, la1: 30, la2: 90, ra1: 30, ra2: 90 })]}
            mod={(tt, p) => ({ ...p, ...SIT, head: Math.sin(tt * 0.35) * 10 })} />
          <Anas t={t} x={860} y={groundY(1.8, G + 40)} s={1.8} facing={-1} look={0.2}
            expr={(tt) => pick<Expr>(tt / 30 + 8.95, [[0, "sad"], [10.3, "worried"]])} keys={[K(0, SAD)]} mod={(tt, p) => breathe(tt, p, 1)} />
          <Bubble x={400} y={720} s={pop(g, 10.24) * 0.9} text="قلّب على خدمة!" tail={-1} w={400} fill="#fff" size={78} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= E. FRIENDS LAUGH 11.6–14.05 ======================= */
const Derb: React.FC<{ sec: number }> = () => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#3f7fc4" />
    {Array.from({ length: 5 }, (_, i) => (
      <g key={i}>
        <rect x={-200 + i * 330} y={-300} width={300} height={1400} fill={i % 2 ? "#4a8ed4" : "#3a77ba"} />
        <path d={`M${-150 + i * 330},1150 l0,-330 q100,-130 200,0 l0,330 Z`} fill="#1f4f8a" stroke={INK} strokeWidth={7} />
        <circle cx={-150 + i * 330 + 160} cy={1000} r={8} fill="#ffd23f" />
      </g>
    ))}
    <rect x={-300} y={1150} width={1700} height={1200} fill="#cfd8e0" />
    <rect x={-300} y={1150} width={1700} height={150} fill="#e6edf2" stroke={INK} strokeWidth={6} />
    <rect x={-300} y={1500} width={1700} height={900} fill="#a9b6c2" />
  </g>
);

const SE: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 11.6;
  const ax = kf(g, [11.6, 13.9], [-120, 300]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 2.45], [460, 600])} cy={kf(sec, [0, 2.45], [1120, 1060])} z={kf(sec, [0, 1.0, 1.1, 2.45], [1.04, 1.06, 1.18, 1.22], OUT)} r={kf(sec, [0, 2.45], [3, 1])} sec={sec}>
        <Svg>
          <Derb sec={sec} />
          {[[640, F1, 9], [880, F2, 10]].map(([x, c, sd]: any, i) => (
            <Toon key={i} t={t + i * 7} s={1.55} shirt={c.shirt} pants={c.pants} acc={c.acc} base={{ x, y: 1300 - 140, ...SIT }} facing={-1} seed={sd}
              expr="happy" look={0.7} talk={(tt) => Math.sin(tt * 0.25 + i) > 0.1} keys={[K(0, { ...SIT, ra1: 70, ra2: 60, la1: -30, la2: -90 })]}
              mod={(tt, p) => ({ ...laugh(tt, p, i), ...SIT, y: p.y })} />
          ))}
          <Anas t={t} x={ax} y={groundY(1.7, 1560)} s={1.7} facing={1} look={-0.4}
            expr="sad" keys={[K(0, { la1: -40, la2: -100, ra1: 40, ra2: 100, head: 16 })]}
            mod={(tt, p) => (g < 13.9 ? { ...p, ...walkCycle(tt, 0.24), la1: -40, la2: -100, ra1: 40, ra2: 100 } : breathe(tt, p, 1))}>
            {(j) => <g transform={`translate(${(j.lHand[0] + j.rHand[0]) / 2} ${(j.lHand[1] + j.rHand[1]) / 2 - 20})`}><rect x={-70} y={-50} width={140} height={100} fill="#c98a4b" stroke={INK} strokeWidth={6} /><Orange x={-30} y={-55} s={0.6} /><Orange x={20} y={-58} s={0.6} /></g>}
          </Anas>
          {g > 11.75 && <LaughBubble x={620} y={820} s={pop(g, 11.75) * 0.9} r={-6} />}
          {g > 12.1 && <LaughBubble x={930} y={790} s={pop(g, 12.1) * 0.9} r={6} />}
          <Bubble x={720} y={500} s={pop(g, 12.65) * 0.8} text="آش من مشروع هاد الشهر؟" tail={1} w={480} fill="#ffd23f" size={64} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= F. DOUBT, ROOFTOP 14.05–16.1 ======================= */
const SF: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 14.05;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 2.05], [540, 520])} cy={kf(sec, [0, 2.05], [1000, 1080])} z={kf(sec, [0, 2.05], [1.0, 1.25])} sec={sec}>
        <Svg>
          <Sky a="#0e1630" b="#28305a" id="tskF" />
          <Stars sec={sec} n={50} h={900} />
          <Moon x={830} y={400} r={80} />
          <NightCity y={1340} sec={sec} tint="#1a2246" seed={4} />
          <rect x={-300} y={1340} width={1700} height={1000} fill="#3b3550" />
          <rect x={-300} y={1340} width={1700} height={40} fill="#4d4666" stroke={INK} strokeWidth={6} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <line x1={100 + i * 380} y1={1340} x2={100 + i * 380} y2={900} stroke="#666" strokeWidth={6} />
              <line x1={100 + i * 380} y1={950} x2={480 + i * 380} y2={980} stroke="#888" strokeWidth={3} />
            </g>
          ))}
          <Anas t={t} x={540} y={1340 - 165} s={1.9} facing={1} look={0}
            expr={(tt) => pick<Expr>(tt / 30 + 14.05, [[0, "sad"], [15.0, "worried"]])} base={SIT}
            keys={[K(0, { ...SIT, la1: 30, la2: 120, ra1: 30, ra2: 120, head: 20, lean: 12 })]} mod={(tt, p) => breathe(tt, { ...p, ...SIT }, 1)} />
          {[0, 1, 2].map((i) => {
            const at = 14.3 + i * 0.4;
            if (g < at) return null;
            const fl = (g - at) * 40;
            return <text key={i} x={360 + i * 180} y={760 - fl - (i % 2) * 70} textAnchor="middle" fontFamily="Anton" fontSize={130 + i * 20} fill="#ffd23f" stroke={INK} strokeWidth={8} paintOrder="stroke"
              transform={`rotate(${(i - 1) * 12} ${360 + i * 180} ${760 - fl})`} opacity={pop(g, at)}>?</text>;
          })}
          <defs>
            <radialGradient id="tayVig" cx="0.5" cy="0.6" r="0.6"><stop offset="0.45" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></radialGradient>
          </defs>
          <rect x={-300} y={-300} width={1700} height={2600} fill="url(#tayVig)" />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= G. THE NOTEBOOK 16.1–19.95 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 16.1;
  const G = 1500;
  const zoom = kf(g, [17.75, 18.3], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(zoom, [0, 1], [540, 500])} cy={kf(zoom, [0, 1], [1080, 1150])} z={kf(g, [16.1, 17.7], [1.05, 1.12]) + zoom * 0.45} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#1d2a3a" />
          <rect x={-300} y={-300} width={1700} height={1700} fill="#22344a" />
          {/* window with the same moon */}
          <rect x={700} y={300} width={300} height={380} fill="#0e1630" stroke={INK} strokeWidth={10} />
          <Moon x={850} y={450} r={50} />
          <line x1={850} y1={300} x2={850} y2={680} stroke={INK} strokeWidth={8} />
          <rect x={-300} y={G} width={1700} height={900} fill="#3a2e2a" />
          <Lamp x={860} y={1302} s={1.0} on={1} />
          <Table x={650} y={1310} w={560} c="#8a5a33" />
          <Notebook x={650} y={1255} s={0.55} r={-80} lines={kf(g, [16.3, 19.9], [0, 6])} />
          {/* Anas on a stool, writing */}
          <rect x={260} y={1330} width={160} height={24} rx={8} fill="#6b4b33" stroke={INK} strokeWidth={6} />
          <rect x={280} y={1350} width={20} height={150} fill="#6b4b33" />
          <rect x={380} y={1350} width={20} height={150} fill="#6b4b33" />
          <Anas t={t} x={340} y={1330 - 160} s={1.8} facing={1} look={0.9} base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 16.1, [[0, "worried"], [17.0, "focus"]])}
            keys={[K(0, { ...SIT, ra1: 70, ra2: 30, la1: 50, la2: 40, lean: 14, head: 10 })]}
            mod={(tt, p) => breathe(tt, { ...p, ...SIT, ra1: 70 + Math.sin(tt * 0.9) * 6, ra2: 30 + Math.cos(tt * 1.3) * 10, lean: 14, head: 10 }, 1)}>
            {(j) => <Pen x={j.rHand[0]} y={j.rHand[1]} r={25} s={0.9} />}
          </Anas>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#000" opacity={0.15} />
        </Svg>
      </Cam>
      <Slam sec={g} at={17.8} x={540} y={320} size={150} color="#ffd23f" rot={-4}>آش تعلّمت؟</Slam>
    </AbsoluteFill>
  );
};

/* ======================= H. THE LESSONS (big page) 19.95–24.95 ======================= */
const Lesson: React.FC<{ g: number; at: number; dur: number; y: number; text: string; icon: React.ReactNode; color: string }> = ({ g, at, dur, y, text, icon, color }) => {
  if (g < at) return null;
  const k = kf(g, [at, at + dur], [0, 1]);
  const id = `ls${Math.round(at * 100)}`;
  return (
    <g>
      <defs><clipPath id={id}><rect x={330 - 700 * k} y={y - 90} width={700 * k + 10} height={140} /></clipPath></defs>
      <g transform={`translate(-370 ${y - 20}) scale(${pop(g, at)})`}>{icon}</g>
      <text x={330} y={y} textAnchor="start" fontFamily={FONT_AR.title} fontSize={84} fill={color} direction="rtl" clipPath={`url(#${id})`}>{text}</text>
    </g>
  );
};

const SH: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 19.95;
  const penY = g < 21.3 ? -330 : g < 23.6 ? -60 : 230;
  const penK = g < 21.3 ? kf(g, [20.0, 21.2], [0, 1]) : g < 23.6 ? kf(g, [21.3, 23.4], [0, 1]) : kf(g, [23.6, 24.4], [0, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 5.0], [860, 1060])} z={kf(sec, [0, 0.6, 5.0], [1.15, 1.02, 1.06], OUT)} r={kf(sec, [0, 5.0], [-2, 1])} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#3a2e2a" />
          <Rays sec={sec} a="#4a3a33" b="#3a2e2a" speed={6} o={1} />
          <BigPage x={540} y={1000} s={1.0} r={-1}>
            <text x={330} y={-430} textAnchor="start" fontFamily={FONT_AR.title} fontSize={70} fill="#8a8a8a" direction="rtl">آش تعلّمت:</text>
            {/* crossed-out failures at the top margin */}
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(${-250 + i * 125} -540)`}>
                <text textAnchor="middle" fontFamily="Anton" fontSize={60} fill="#999">{`#${i + 1}`}</text>
                <line x1={-34} y1={-20} x2={34} y2={-20} stroke={CHERRY} strokeWidth={8} />
              </g>
            ))}
            <Lesson g={g} at={20.0} dur={1.1} y={-280} text="الكرا الغالي" color={INK}
              icon={<g><Icon kind="house" x={0} y={0} s={1.5} /></g>} />
            <Lesson g={g} at={21.3} dur={1.6} y={20} text="الكليان: الجودة" color="#1f6f6a"
              icon={<g><path d="M0,-60 L18,-18 L62,-14 L28,14 L38,58 L0,34 L-38,58 L-28,14 L-62,-14 L-18,-18 Z" fill="#ffd23f" stroke={INK} strokeWidth={6} /></g>} />
            <Lesson g={g} at={23.6} dur={0.8} y={320} text="الصبر" color={CHERRY}
              icon={<g><circle r={56} fill="#fff" stroke={INK} strokeWidth={7} /><line x1={0} y1={0} x2={0} y2={-38} stroke={INK} strokeWidth={7} transform={`rotate(${g * 200})`} /><line x1={0} y1={0} x2={26} y2={0} stroke={INK} strokeWidth={7} /></g>} />
            {g > 24.3 && <path d={`M-280,380 Q0,${420 + Math.sin(g) * 4} 330,370`} stroke={CHERRY} strokeWidth={10} fill="none" strokeDasharray={800} strokeDashoffset={800 * (1 - kf(g, [24.3, 24.8], [0, 1]))} />}
            <Pen x={330 - 600 * penK} y={penY + 10} r={30} s={1.5} />
          </BigPage>
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= I. THE SIXTH TIME: SAME SHOP 24.95–29.0 ======================= */
const SI: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 24.95;
  const G = 1500;
  const ax = kf(g, [25.0, 26.9], [1280, 860]);
  const shut = kf(g, [27.4, 28.5], [1, 0.08], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [24.95, 26.9, 29.0], [800, 600, 540])} cy={kf(g, [24.95, 29.0], [1040, 1100])} z={kf(g, [24.95, 26.9, 29.0], [1.15, 1.02, 1.12])} sec={sec} ww={1500}>
        <Svg style={{ width: 1500 }}>
          <Street sec={sec} morning />
          <JuiceShop x={560} y={G} s={0.9} shut={shut} sec={sec} dusty={1} name="عصير أنس" />
          {shut < 0.9 && Array.from({ length: 8 }, (_, i) => (
            <line key={i} x1={560} y1={1260} x2={560 + Math.cos(-Math.PI / 2 + (i - 3.5) * 0.25) * 900} y2={1260 + Math.sin(-Math.PI / 2 + (i - 3.5) * 0.25) * 900}
              stroke="#fff6c9" strokeWidth={30} opacity={0.4 * (1 - shut)} />
          ))}
          <Anas t={t} x={ax} y={groundY(1.8, G + 60)} s={1.8} facing={-1} look={0.9}
            expr={(tt) => pick<Expr>(tt / 30 + 24.95, [[0, "focus"], [27.4, "relief"]])}
            keys={[K(0, {}), K(2.4, {}), K(2.5, { ra1: 150, ra2: 20, la1: -20 }, SNAP), K(3.5, { ra1: 150, ra2: 20 }), K(3.8, CHEER, SMOOTH)]}
            mod={(tt, p) => (g < 26.9 ? { ...p, ...walkCycle(tt, 0.3) } : breathe(tt, p, 1))} />
        </Svg>
      </Cam>
      <Slam sec={g} at={25.0} x={540} y={330} size={330} color="#fff" rot={-6} font="Anton" until={26.3}>#6</Slam>
      <Slam sec={g} at={26.4} x={540} y={320} size={130} color="#ffd23f" rot={-3} until={28.95}>نفس المحل!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= J. SAME WALL, NOT THE SAME ANAS 29.0–31.35 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 29.0;
  const G = 1500;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [29.0, 29.85, 31.35], [560, 560, 560])} cy={kf(g, [29.0, 29.85, 29.95, 31.35], [700, 760, 1150, 1100])} z={kf(g, [29.0, 29.85, 29.95, 31.35], [1.5, 1.55, 1.15, 1.05], OUT)} sec={sec}
        shake={g > 29.88 && g < 30.1 ? 12 : 0}>
        <Svg>
          <Street sec={sec} morning />
          <JuiceShop x={560} y={G} s={0.9} shut={0} fresh={1} sec={sec} name="عصير أنس" />
          <Anas t={t} x={860} y={groundY(1.9, G + 70)} s={1.9} facing={-1} look={-0.4} expr="happy"
            keys={[K(0, { la1: -60, la2: -110, ra1: 60, ra2: 110, lean: -4 })]} mod={(tt, p) => breathe(tt, p, 1)}>
            {(j) => (
              <g>
                {/* apron */}
                <path d={`M${j.neck[0] - 40},${j.neck[1] + 40} L${j.neck[0] + 40},${j.neck[1] + 40} L${j.hip[0] + 50},${j.hip[1] + 60} L${j.hip[0] - 50},${j.hip[1] + 60} Z`} fill={OR} stroke={INK} strokeWidth={6} opacity={0.95} />
              </g>
            )}
          </Anas>
          {g > 29.9 && Array.from({ length: 16 }, (_, i) => {
            const d = (g - 29.9) * 1.1;
            const x = 560 + Math.cos(i * 2.4) * (120 + d * 520 * ((i % 4) / 4 + 0.4));
            const y = 700 + Math.sin(i * 2.4) * 180 * d + d * d * 520 - 220 * d;
            return <Orange key={i} x={x} y={y} s={0.7} slice r={g * 200 + i * 30} />;
          })}
        </Svg>
      </Cam>
      <Slam sec={g} at={29.05} x={540} y={300} size={150} color="#fff" rot={-3} until={29.86}>نفس الحيط…</Slam>
      <Slam sec={g} at={29.9} x={540} y={300} size={140} color="#ffd23f" rot={4}>ماشي نفس أنس!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= K. THE QUEUE 31.35–35.15 ======================= */
const QUEUE: [string, Acc[], number][] = [["#e5394b", ["hair"], 11], ["#9d7bff", ["glasses"], 12], ["#2fbf71", ["cap"], 13], ["#ff7aa8", ["hood"], 14]];
const SK: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 31.35;
  const G = 1500;
  const reveal = g > 33.42;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [31.35, 33.3, 33.42, 35.15], [520, 1500, 1900, 1940], OUT)} cy={kf(g, [31.35, 33.42, 35.15], [1100, 1100, 1060])} z={kf(g, [31.35, 33.3, 33.42, 35.15], [1.05, 1.05, 1.3, 1.36], OUT)} sec={sec} ww={2400}
        shake={g > 33.42 && g < 33.65 ? 12 : 0}>
        <Svg style={{ width: 2400 }}>
          <Street sec={sec} morning />
          <JuiceShop x={420} y={G} s={0.9} fresh={1} sec={sec} name="عصير أنس" />
          <Anas t={t} x={640} y={groundY(1.7, G + 70)} s={1.7} facing={1} look={0.8} expr="happy"
            keys={[K(0, { ra1: 95, ra2: -10 })]} mod={(tt, p) => breathe(tt, p, 1)}>
            {(j) => <g transform={`translate(${j.rHand[0] + 10} ${j.rHand[1] - 30})`}><path d="M-22,-50 L22,-50 L16,24 L-16,24 Z" fill="#ffb347" stroke={INK} strokeWidth={5} /></g>}
          </Anas>
          {QUEUE.map(([c, acc, sd], i) => (
            <Toon key={i} t={t + i * 13} s={1.6} shirt={c} pants="#3b3f4a" acc={acc} base={{ x: 850 + i * 230, y: groundY(1.6, G + 80) }} facing={-1} seed={sd}
              expr="happy" look={0.8} keys={[K(0, { ra1: 20, la1: -20 })]} mod={(tt, p) => breathe(tt, { ...p, x: p.x + Math.sin(tt * 0.1 + i) * 4 }, sd)} />
          ))}
          {[[1780, F1, 9], [2010, F2, 10]].map(([x, c, sd]: any, i) => (
            <Toon key={i} t={t + i * 7} s={1.6} shirt={c.shirt} pants={c.pants} acc={c.acc} base={{ x, y: groundY(1.6, G + 80) }} facing={-1} seed={sd}
              expr={() => (reveal ? (g > 34.2 ? "worried" : "shock") : "neutral")} look={reveal ? 0.9 : 0.6}
              keys={[K(0, { ra1: 20, la1: -20 })]} mod={(tt, p) => (reveal && g < 34.2 ? { ...p, ...SHOCK } : breathe(tt, { ...p, ra1: 50, ra2: 80 }, sd))}>
              {(j) => <rect x={j.rHand[0] - 26} y={j.rHand[1] - 16} width={52} height={30} rx={4} fill="#7ed39a" stroke={INK} strokeWidth={4} />}
            </Toon>
          ))}
        </Svg>
      </Cam>
      {/* count of customers ticks up during the pan */}
      <div style={{ position: "absolute", left: 540, top: 300, transform: `translate(-50%,-50%) rotate(-3deg) scale(${pop(g, 31.45)})`, opacity: reveal ? 0 : 1, background: "#fff", border: `10px solid ${INK}`, borderRadius: 34,
        padding: "0 40px", fontFamily: "Anton", fontSize: 140, color: INK, lineHeight: 1.15, boxShadow: "0 14px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap", display: "flex", gap: 20, alignItems: "center" }}>
        <span style={{ color: OR }}>{Math.min(6, Math.floor(kf(g, [31.5, 33.3], [1, 6.99])))}</span>
        <svg width={110} height={110} viewBox="-55 -55 110 110"><Orange x={0} y={4} s={1.2} /></svg>
      </div>
      <Slam sec={g} at={33.45} x={540} y={300} size={170} color={CHERRY} rot={-5}>صحابو؟!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= L. MESSAGE: THE SIXTH STEP 35.15–40 ======================= */
const SL: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 35.15;
  const S = 0.95;
  const step = Math.min(5, Math.max(0, (g - 35.3) / 0.42));
  const i0 = Math.floor(step);
  const fr = step - i0;
  const stepX = (i: number) => 540 + (-480 + i * 160 + 80) * S;
  const stepY = (i: number) => 1450 - (110 + i * 110) * S;
  const i1 = Math.min(5, i0 + 1);
  const hop = fr > 0 && i0 < 5 ? Math.sin(fr * Math.PI) * 70 : 0;
  const x = stepX(i0) + (stepX(i1) - stepX(i0)) * (i0 < 5 ? fr : 0);
  const top = stepY(i0) + (stepY(i1) - stepY(i0)) * (i0 < 5 ? fr : 0) - hop;
  const at6 = g > 35.3 + 5 * 0.42;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [35.15, 37.4, 40], [500, 620, 620])} cy={kf(g, [35.15, 37.4, 40], [1150, 950, 900])} z={kf(g, [35.15, 37.4, 40], [1.1, 1.08, 1.0], OUT)} sec={sec} r={kf(g, [35.15, 40], [2, -1])}>
        <Svg>
          <Sky a="#ff7a5c" b="#ffd9a0" id="tskL" />
          <Sun x={860} y={kf(g, [35.15, 40], [700, 560])} r={150} sec={sec} c="#fff1b8" />
          <Medina x0={-300} w={1800} y={1460} palette={["#e88a6a", "#f2a07a", "#d9775c"]} seed={1} />
          <rect x={-300} y={1450} width={1700} height={900} fill="#8a4a44" />
          <Stairs x={540} y={1450} s={S} glow={at6 ? 1 : 0} sec={sec} />
          {at6 && Array.from({ length: 12 }, (_, i) => {
            const d = ((sec * 0.35 + i / 12) % 1);
            return <Orange key={i} x={(i * 97) % 1080} y={1400 - d * 1300} s={0.5 + (i % 3) * 0.2} slice r={sec * 90 + i * 20} />;
          })}
          <Anas t={t} x={x} y={top - 92.5 * 1.3} s={1.3} facing={1} look={0.5}
            expr={() => (at6 ? "happy" : "focus")}
            keys={[K(0, {})]} mod={(tt, p) => (at6 ? { ...p, ...CHEER, y: p.y - Math.abs(Math.sin(tt * 0.35)) * 12 } : { ...p, ...(fr > 0 ? { ll1: -40, ll2: 60, rl1: 30, rl2: 20, la1: -60, ra1: 60 } : {}) })} />
        </Svg>
      </Cam>
      <Slam sec={g} at={35.2} x={540} y={300} size={120} color="#fff" rot={-3} until={37.8}>الطيحة ماشي النهاية…</Slam>
      <Slam sec={g} at={37.87} x={540} y={300} size={150} color="#ffd23f" rot={-4}>خطوة لقدّام</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.2, SA], [2.2, 5.85, SB], [5.85, 8.95, SC], [8.95, 11.6, SD], [11.6, 14.05, SE], [14.05, 16.1, SF],
  [16.1, 19.95, SG], [19.95, 24.95, SH], [24.95, 29.0, SI], [29.0, 31.35, SJ], [31.35, 35.15, SK], [35.15, 40, SL],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 2.25], ["l3", 5.9], ["l4", 9.0], ["l5", 11.65], ["l6", 14.1], ["l7", 16.15], ["l8", 20.0], ["l9", 25.0], ["l10", 29.05], ["l11", 31.4], ["l12", 35.2], ["l13", 36.75],
];
const VOD: Record<string, number> = { l1: 2.05, l2: 3.52, l3: 2.98, l4: 2.5, l5: 2.27, l6: 1.89, l7: 3.72, l8: 4.8, l9: 3.88, l10: 2.19, l11: 3.43, l12: 1.39, l13: 2.57 };

export const TAY_PHRASES: Phrase[] = [
  { a: 0.05, b: 0.95, text: "خمس مشاريع…", hl: ["خمس"] },
  { a: 1.0, b: 2.08, text: "وخمس مرات طاح!", hl: ["طاح!"], big: true },
  { a: 2.25, b: 4.15, text: "أنس حلّ محل ديال العصير…", hl: ["أنس", "العصير…"] },
  { a: 4.2, b: 5.77, text: "وسدّو من بعد شهور.", hl: ["وسدّو"], big: true },
  { a: 5.9, b: 7.75, text: "جرّب الحلويات، التوصيل، الحوايج…", hl: ["جرّب"] },
  { a: 7.8, b: 8.88, text: "وكلشي طاح.", hl: ["طاح."], big: true },
  { a: 9.0, b: 10.18, text: "العائلة قالت ليه:", hl: ["العائلة"] },
  { a: 10.24, b: 11.5, text: "«قلّب على خدمة وصافي.»", hl: ["خدمة"], big: true },
  { a: 11.65, b: 12.6, text: "وصحابو كيضحكو:", hl: ["كيضحكو:"] },
  { a: 12.65, b: 13.92, text: "«آش من مشروع هاد الشهر؟»", hl: ["مشروع"], big: true },
  { a: 14.1, b: 14.7, text: "حتى هو،", hl: [] },
  { a: 15.06, b: 15.99, text: "بدا كيشكّ فراسو.", hl: ["كيشكّ"], big: true },
  { a: 16.15, b: 17.75, text: "ولكن كل مرة كيطيح…", hl: ["ولكن"] },
  { a: 17.8, b: 19.87, text: "كان كيكتب فكنّاش: آش تعلّم.", hl: ["فكنّاش:", "تعلّم."] },
  { a: 20.0, b: 21.2, text: "الكرا الغالي…", hl: ["الكرا"] },
  { a: 21.3, b: 23.5, text: "الكليان اللي كيبغي الجودة…", hl: ["الجودة…"] },
  { a: 23.6, b: 24.8, text: "والصبر.", hl: ["والصبر."], big: true },
  { a: 25.0, b: 26.3, text: "وفالمرة السادسة…", hl: ["السادسة…"], big: true },
  { a: 26.4, b: 28.88, text: "رجع لنفس المحل اللي سدّ فيه أول مرة.", hl: ["المحل"] },
  { a: 29.05, b: 29.81, text: "نفس الحيط…", hl: ["الحيط…"] },
  { a: 29.89, b: 31.24, text: "ولكن ماشي نفس أنس.", hl: ["أنس."], big: true },
  { a: 31.4, b: 33.24, text: "واللي واقفين فالصف ديال الكليان…", hl: ["الكليان…"] },
  { a: 33.42, b: 34.83, text: "صحابو اللي كانو كيضحكو.", hl: ["صحابو"], big: true },
  { a: 35.2, b: 36.59, text: "الطيحة ماشي هي النهاية…", hl: ["الطيحة", "النهاية…"], big: true },
  { a: 36.75, b: 37.75, text: "إلا تعلّمتي منها…", hl: ["تعلّمتي"] },
  { a: 37.87, b: 39.32, text: "راها خطوة لقدّام.", hl: ["خطوة", "لقدّام."], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.02, "sfx/whoosh_long", 0.3), ...[0, 0.18, 0.36, 0.54, 0.72].map((a) => S(a + 0.08, "sfx/stamp", 0.3)), S(1.0, "sfx/slam", 0.45), S(1.02, "sfx/crash", 0.25), S(1.1, "sfx/boing", 0.2),
  S(1.95, "sfx/swirl", 0.35), S(2.3, "sfx/pop", 0.35), S(2.4, "sfx/ding", 0.2), ...[0, 0.6].map((a) => S(2.4 + a, "fx/step", 0.2)), ...[2.8, 3.2, 3.6, 4.0].map((a) => S(a, "sfx/page", 0.2)),
  S(4.25, "sfx/riser", 0.15), S(4.8, "sfx/slam", 0.5), S(4.85, "sfx/thud", 0.4),
  S(5.8, "sfx/whoosh", 0.35), ...[5.95, 6.55, 7.15].map((a) => S(a, "sfx/swish", 0.3)), ...[6.25, 6.85, 7.45].map((a) => S(a, "sfx/stamp", 0.4)), S(7.85, "sfx/crash", 0.35), S(7.9, "sfx/thud", 0.4),
  S(8.8, "sfx/slam", 0.3), S(10.24, "sfx/pop", 0.35), S(10.3, "sfx/buzz", 0.15),
  S(11.5, "sfx/whoosh", 0.3), S(11.75, "sfx/pop", 0.3), S(12.1, "sfx/pop", 0.3), S(12.65, "sfx/boing", 0.3), ...[0, 0.5, 1.0, 1.5].map((a) => S(11.8 + a, "fx/step", 0.2)),
  S(14.0, "sfx/swirl", 0.3), ...[0, 1, 2].map((i) => S(14.3 + i * 0.4, "sfx/pop", 0.2)),
  S(16.05, "sfx/whoosh", 0.25), S(16.3, "sfx/scribble", 0.3), S(17.8, "sfx/whoosh_long", 0.3), S(17.82, "sfx/ding", 0.25), S(18.5, "sfx/scribble", 0.3),
  S(19.9, "sfx/page", 0.4), S(20.0, "sfx/scribble", 0.35), S(20.05, "sfx/pop", 0.3), S(21.3, "sfx/scribble", 0.35), S(21.35, "sfx/pop", 0.3), S(22.5, "sfx/scribble", 0.3), S(23.6, "sfx/scribble", 0.35), S(23.65, "sfx/pop", 0.3), S(24.3, "sfx/swish", 0.25),
  S(24.9, "sfx/swirl", 0.3), S(25.0, "sfx/impact", 0.45), S(25.02, "sfx/stinger", 0.25), ...[0, 0.5, 1.0, 1.5].map((a) => S(25.2 + a, "fx/step", 0.25)), S(26.4, "sfx/pop", 0.3),
  S(27.4, "sfx/riser", 0.2), S(27.45, "sfx/whoosh_long", 0.3), S(28.4, "sfx/gold", 0.3),
  S(28.85, "sfx/slam", 0.35), S(29.05, "sfx/pop", 0.3), S(29.88, "sfx/impact", 0.45), S(29.9, "sfx/gold", 0.35), S(29.95, "sfx/kaching", 0.25),
  S(31.3, "sfx/whoosh_long", 0.35), ...[0, 1, 2, 3, 4].map((i) => S(31.6 + i * 0.36, "sfx/tick", 0.2)), S(33.42, "sfx/slam", 0.45), S(33.45, "sfx/stinger", 0.3), S(34.2, "sfx/boing", 0.2),
  S(35.1, "sfx/swirl", 0.3), S(35.2, "sfx/pop", 0.3), ...[0, 1, 2, 3, 4].map((i) => S(35.3 + i * 0.42 + 0.3, "fx/step", 0.3)), S(37.4, "sfx/gold", 0.35), S(37.87, "sfx/slam", 0.4), S(38.0, "sfx/kaching", 0.2), S(39.4, "sfx/ding", 0.25),
];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const Tayha: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <SliceWipe at={2.2} />
    <Whip at={5.85} dir={1} />
    <ShutterWipe at={8.95} />
    <Wipe at={11.6} color="#3f7fc4" edge="#ffd23f" dir={-1} />
    <Iris at={14.05} x={540} y={1100} color="#0e1630" />
    <Flash at={16.1} color="#ffe9a8" dur={0.3} />
    <Wipe at={19.95} color={CREAM} edge={OR} dir={1} />
    <SliceWipe at={24.95} x={540} y={1100} />
    <ShutterWipe at={29.0} color="#c9d2d8" />
    <Whip at={31.35} dir={-1} />
    <Iris at={35.15} x={540} y={900} color="#ff7a5c" />
    <Captions phrases={TAY_PHRASES} y={CAP_Y} />
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    <Sequence from={Math.round(39.35 * FPS)}>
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

/** cover / thumbnail (still) */
export const TayhaCover: React.FC = () => (
  <AbsoluteFill style={{ background: TEAL }}>
    <AbsoluteFill style={{ transform: "translateY(380px) scale(1.12)", transformOrigin: "50% 50%" }}><Freeze frame={Math.round(1.6 * FPS)}><SA /></Freeze></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,30,32,0.92) 0%, rgba(6,30,32,0.7) 40%, rgba(0,0,0,0) 60%)" }} />
    <div dir="rtl" style={{ position: "absolute", left: 30, right: 30, top: 260, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 180, lineHeight: 1.18, color: "#fff",
      WebkitTextStroke: `18px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.45)" }}>
      <span style={{ color: "#fff" }}>طاح 5 مرات…</span>
      <br />
      <span style={{ color: "#ffd23f" }}>والسادسة؟</span>
      <br />
      <span style={{ background: CHERRY, padding: "0 34px", borderRadius: 28 }}>صدمة!</span>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
