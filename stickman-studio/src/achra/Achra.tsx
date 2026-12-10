import React from "react";
import { AbsoluteFill, Audio, Easing, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import { Car } from "../salary/Props";
import { Rain } from "../karrossa/Props";
import { Pockets } from "../alf/Props";
import { Moon, Stars } from "../tasleef/Props";
import { CafeTable } from "../sahab/Props";
import {
  AngryPhone, BLUEOVR, CONCRETE, Contract, DrawerDesk, GarageFront, Hazard, HAZ, KeyRing, Lift, OIL, PartnerSign, RED, STEEL, STEEL2, Stopwatch, TEAL, ToolWall, WeekBoard, Wrench,
} from "./Props";

/** «عشرة ثواني» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps. Life lesson: one angry decision. */
export const ACH_DURATION = 40 * FPS;
const A = "achra";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const KARIM: Ch = { shirt: BLUEOVR, pants: "#1d2b4f", acc: ["hair"] };
const HAJ: Ch = { shirt: "#7a4b2a", pants: "#2b2433", acc: ["mustache", "glasses"] };
const SAID: Ch = { shirt: "#2a9d5c", pants: "#1f3326", acc: ["cap"] };
const CL1: Ch = { shirt: "#9d7bff", pants: "#2b2240", acc: ["beard"] };
const CL2: Ch = { shirt: "#ff5d8f", pants: "#2b2433", acc: ["hood"] };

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
const SHOCK = { la1: -120, la2: -40, ra1: 120, ra2: 40, head: -10, lean: -6 };
const SIT = { ll1: 82, ll2: -82, rl1: 88, rl2: -84 };
const FISTS = { la1: -30, la2: -120, ra1: 30, ra2: 120, lean: 6 };
const pop = (sec: number, at: number) => interpolate(sec - at, [0, 0.12, 0.2], [0, 1.12, 1], cl);

const Guy: React.FC<{ ch: Ch; t: number; x: number; y: number; s?: number; facing?: number; seed?: number; expr: Expr | ((tt: number) => Expr); talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; base?: Partial<Pose>; mod?: (tt: number, p: Pose) => Pose; look?: number | ((tt: number) => number); opacity?: number; children?: (j: any) => React.ReactNode }> = ({
  ch, t, x, y, s = 1.9, facing = 1, seed = 1, expr, talk, keys, base, mod, look = 0.8, opacity, children,
}) => (
  <Toon t={t} s={s} shirt={ch.shirt} pants={ch.pants} acc={ch.acc} base={{ x, y, ...base }} facing={facing} seed={seed} expr={expr} talk={talk} look={look} keys={keys} opacity={opacity} mod={mod ?? ((tt, p) => breathe(tt, p, seed))}>
    {children ? (j) => children(j) : undefined}
  </Toon>
);

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; rot?: number; font?: string; until?: number; bg?: string; children: React.ReactNode }> = ({ sec, at, x, y, size, color = HAZ, rot = -4, font, until, bg, children }) => {
  const d = sec - at;
  if (d < 0 || (until !== undefined && sec > until)) return null;
  const s = interpolate(d, [0, 0.09, 0.15, 0.22], [3, 0.9, 1.06, 1], cl);
  const o = interpolate(d, [0, 0.05], [0, 1], cl);
  return (
    <div dir={font === "Anton" ? "ltr" : "rtl"} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`, opacity: o, fontFamily: font ?? FONT_AR.title, fontSize: size, color,
      WebkitTextStroke: `${size * 0.1}px ${INK}`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 10px 0 rgba(0,0,0,0.3)", lineHeight: 1.15,
      ...(bg ? { background: bg, border: `8px solid ${INK}`, borderRadius: 30, padding: "0 40px" } : {}) }}>
      {children}
    </div>
  );
};

const Bubble: React.FC<{ x: number; y: number; s: number; text: string; tail?: 1 | -1; w?: number; fill?: string; color?: string; size?: number; spiky?: boolean }> = ({ x, y, s, text, tail = 1, w = 300, fill = "#fff", color = INK, size = 76, spiky }) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {spiky ? (
        <path d={Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2; const r = i % 2 ? 1 : 1.22; return `${i ? "L" : "M"}${Math.cos(a) * w * r},${Math.sin(a) * 150 * r - 30}`; }).join(" ") + " Z"}
          fill={fill} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      ) : (
        <path d={`M${-w},-100 Q${-w},-160 ${-w + 60},-160 L${w - 60},-160 Q${w},-160 ${w},-100 L${w},30 Q${w},90 ${w - 60},90 L${tail * 90},90 L${tail * 40},165 L${tail * -10},90 L${-w + 60},90 Q${-w},90 ${-w},30 Z`}
          fill={fill} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      )}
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

const NameTag: React.FC<{ sec: number; at: number; until?: number; text: string; c: string; x?: number; y?: number }> = ({ sec, at, until, text, c, x = 540, y = 300 }) => {
  if (sec < at || (until !== undefined && sec > until)) return null;
  return (
    <div dir="rtl" style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(sec, at)}) rotate(-3deg)`, background: c, border: `9px solid ${INK}`, borderRadius: 40,
      padding: "4px 46px", fontFamily: FONT_AR.title, fontSize: 104, color: "#fff", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", boxShadow: "0 12px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>{text}</div>
  );
};

const WideSvg: React.FC<{ w: number; children: React.ReactNode }> = ({ w, children }) => (
  <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);

/** NEW transition: a diagonal hazard-stripe band sweeps the frame */
const HazardWipe: React.FC<{ at: number; dur?: number; dir?: 1 | -1 }> = ({ at, dur = 0.5, dir = 1 }) => {
  const sec = useCurrentFrame() / FPS;
  const k = interpolate(sec, [at - dur / 2, at + dur / 2], [0, 1], { ...cl, easing: Easing.bezier(0.7, 0, 0.3, 1) });
  if (k <= 0 || k >= 1) return null;
  const x = interpolate(k, [0, 1], [-2600, 2600]) * dir;
  return (
    <Svg>
      <defs>
        <pattern id={`hzw${Math.round(at * 100)}`} width={140} height={140} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={70} height={140} fill={HAZ} /><rect x={70} width={70} height={140} fill={INK} />
        </pattern>
      </defs>
      <g transform={`translate(${540 + x} 960) rotate(-20)`}>
        <rect x={-1100} y={-2000} width={2200} height={4000} fill={`url(#hzw${Math.round(at * 100)})`} />
        <rect x={-1130} y={-2000} width={40} height={4000} fill={INK} />
        <rect x={1090} y={-2000} width={40} height={4000} fill={INK} />
      </g>
    </Svg>
  );
};

/** NEW transition: warm film-burn flare (into / out of the flashback) */
const FilmBurn: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.6 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = Math.sin((d / dur) * Math.PI);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at ${30 + d * 60}% ${40 + d * 20}%, rgba(255,250,230,${k}) 0%, rgba(255,170,60,${k * 0.95}) 35%, rgba(120,40,10,${k * 0.85}) 75%)` }} />
  );
};

/* ---------- shared garage interior ---------- */
const GarageIn: React.FC<{ G: number; w: number; sec: number; red?: number }> = ({ G, w, sec, red = 0 }) => (
  <g>
    <rect x={-300} y={-300} width={w + 600} height={G + 300} fill={STEEL} />
    {Array.from({ length: Math.ceil((w + 600) / 180) }, (_, i) => <rect key={i} x={-300 + i * 180} y={-300} width={8} height={G + 300} fill={STEEL2} />)}
    <rect x={-300} y={160} width={w + 600} height={40} fill={STEEL2} />
    {[0.2, 0.55, 0.85].map((p, i) => (
      <g key={i} transform={`translate(${w * p} 200)`}>
        <line x1={0} y1={0} x2={0} y2={90} stroke={INK} strokeWidth={5} />
        <path d="M-70,90 L70,90 L45,130 L-45,130 Z" fill={CONCRETE} stroke={INK} strokeWidth={6} />
        <ellipse cx={0} cy={135} rx={60} ry={14} fill="#fff6c8" opacity={0.9 + Math.sin(sec * 30 + i) * 0.05} />
      </g>
    ))}
    <Hazard x={-300} y={G - 50} w={w + 600} h={50} id={`gin${w}`} />
    <rect x={-300} y={G} width={w + 600} height={700} fill="#5d6773" />
    {Array.from({ length: Math.ceil((w + 600) / 220) }, (_, i) => <ellipse key={i} cx={-200 + i * 220} cy={G + 120 + (i % 3) * 60} rx={70} ry={14} fill="#4a525c" />)}
    {red > 0 && <rect x={-300} y={-300} width={w + 600} height={G + 1000} fill={RED} opacity={0.35 * red} />}
  </g>
);

/* ======================= A. HOOK 0–2.62 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  const n = Math.max(0, 10 - Math.floor(sec * 3.6));
  const keys = Array.from({ length: 6 }, (_, i) => {
    const at = 0.05 + i * 0.1;
    const d = Math.max(0, sec - at);
    return { x: i % 2 ? 90 + i * 25 : 990 - i * 25, y: 1250 - d * (900 - i * 60) + d * d * 600, r: d * (260 + i * 40), on: sec > at };
  });
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 2.62], [960, 930])} z={kf(sec, [0, 0.22, 1.0, 1.12, 2.62], [1.4, 1.0, 1.04, 1.14, 1.2], OUT)} sec={sec} r={kf(sec, [1.0, 1.12], [0, 3])}
        shake={sec < 0.3 || (sec > 1.02 && sec < 1.3) ? 16 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={OIL} />
          <Rays sec={sec} a={RED} b="#5a0f18" o={0.6} cy={700} />
          <circle cx={540} cy={700} r={520} fill={HAZ} opacity={0.07} />
          <Guy ch={KARIM} t={t} x={540} y={1760} s={5.0} look={kf(sec, [0, 1.0], [0.2, 0.7])}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "angry"], [1.04, "shock"]])}
            keys={[K(0, FISTS), K(1.0, FISTS), K(1.12, { ...SHOCK, head: -14 }, SNAP)]}
            mod={(tt, p) => ({ ...p, y: p.y + (tt / 30 < 1 ? Math.sin(tt * 2.2) * 6 : 0), head: p.head + (tt / 30 < 1 ? Math.sin(tt * 1.7) * 4 : 0) })} />
          {keys.map((k, i) => k.on && <KeyRing key={i} x={k.x} y={k.y} r={k.r} s={0.9} />)}
          <Stopwatch x={540} y={kf(sec, [0, 0.3], [300, 560], OUT)} s={kf(sec, [0, 0.25, 0.4], [2.2, 0.72, 0.8], OUT)} n={n} k={Math.min(1, sec / 2.8)} r={kf(sec, [0, 2.62], [-8, 6])} />
          {sec > 1.05 && ["!", "؟"].map((q, i) => (
            <text key={i} x={[170, 910][i]} y={kf(sec, [1.05 + i * 0.1, 1.3 + i * 0.1], [760, 680], OUT)} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={200} fill={HAZ} stroke={INK} strokeWidth={14} paintOrder="stroke"
              opacity={sec > 1.05 + i * 0.1 ? 1 : 0} transform={`rotate(${(i ? 1 : -1) * 14} ${[170, 910][i]} 700)`}>{q}</text>
          ))}
        </Svg>
      </Cam>
      <Slam sec={sec} at={0.05} x={540} y={170} size={130} color="#fff" rot={-4} bg={RED}>10 ثواني</Slam>
      <Slam sec={sec} at={1.06} x={540} y={1000} size={130} color={HAZ} rot={4}>شحال تخسرك؟!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. GARAGE INTRO 2.62–5.67 ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 2.62;
  const G = 1560;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [2.62, 3.9, 4.5, 5.67], [480, 560, 980, 1100], OUT)} cy={kf(g, [2.62, 5.67], [1060, 1000])} z={kf(g, [2.62, 3.9, 5.67], [1.15, 1.0, 1.06], OUT)} ww={1700} sec={sec}>
        <WideSvg w={1700}>
          <GarageIn G={G} w={1700} sec={sec} />
          <ToolWall x={950} y={420} w={600} />
          <Lift x={520} y={G} h={420}>
            <Car x={0} y={-12} s={1.25} color={RED} wheel={0} />
          </Lift>
          {/* oil drum */}
          <g transform={`translate(1580 ${G})`}><rect x={-70} y={-200} width={140} height={200} rx={12} fill={TEAL} stroke={INK} strokeWidth={7} /><rect x={-70} y={-140} width={140} height={14} fill={INK} /><rect x={-70} y={-70} width={140} height={14} fill={INK} /></g>
          <Guy ch={KARIM} t={t} x={520} y={groundY(1.7, G + 30)} s={1.7} facing={1} look={-0.6}
            expr={(tt) => pick<Expr>(tt / 30 + 2.62, [[0, "focus"], [3.5, "happy"]])}
            keys={[K(0, { ra1: 165, ra2: 10, la1: -150, la2: -20, head: -20 }), ...Array.from({ length: 6 }, (_, i) => K(0.15 + i * 0.13, { ra1: 165 + (i % 2) * 10, ra2: 10, la1: -150, la2: -20, head: -20 })),
              K(1.0, { ra1: 165, ra2: 10, la1: -150, la2: -20, head: -20 }), K(1.15, { ra1: 120, ra2: 80, la1: -30, la2: -20, head: 0 }, SNAP)]}>
            {(j) => <Wrench x={j.rHand[0]} y={j.rHand[1] - 30} s={0.6} r={g < 3.8 ? Math.sin(g * 30) * 25 : 20} />}
          </Guy>
          <Guy ch={HAJ} t={t} x={1180} y={groundY(1.75, G + 30)} s={1.75} facing={-1} seed={4} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 2.62, [[0, "neutral"], [4.1, "happy"]])}
            keys={[K(0, { la1: -40, la2: -60, ra1: 40, ra2: 60 }), K(1.4, { la1: -40, la2: -60, ra1: 40, ra2: 60 }), K(1.55, { ra1: 150, ra2: 20, la1: -40, la2: -60 }, SNAP)]} />
        </WideSvg>
      </Cam>
      <NameTag sec={g} at={2.7} until={4.0} text="كريم" c={BLUEOVR} y={300} />
      <NameTag sec={g} at={4.05} text="الحاج عمر" c="#7a4b2a" y={300} />
    </AbsoluteFill>
  );
};

/* ======================= C. THE SHOUT 5.67–9.80 ======================= */
const SC: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 5.67;
  const G = 1560;
  const shout = g > 5.95;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [5.67, 6.0, 7.5, 9.8], [820, 760, 640, 600])} cy={kf(g, [5.67, 9.8], [1020, 980])} z={kf(g, [5.67, 5.95, 6.05, 7.5, 9.8], [1.0, 1.0, 1.15, 1.08, 1.18], OUT)} ww={1700} sec={sec}
        r={kf(g, [5.95, 6.1, 9.8], [0, -4, -2])} shake={g > 5.95 && g < 6.3 ? 18 : g > 7.5 && g < 7.7 ? 10 : 0}>
        <WideSvg w={1700}>
          <GarageIn G={G} w={1700} sec={sec} />
          <ToolWall x={950} y={420} w={600} />
          {/* the dented car door */}
          <Car x={1300} y={G - 20} s={1.15} color="#f2c14e" />
          <path d="M1240,1470 l20,25 l-15,20 l25,15" stroke={INK} strokeWidth={7} fill="none" opacity={kf(g, [7.5, 7.6], [0, 1])} />
          {/* clients */}
          <Guy ch={CL1} t={t} x={140} y={groundY(1.5, G + 30)} s={1.5} facing={1} seed={7} look={0.8} expr={(tt) => pick<Expr>(tt / 30 + 5.67, [[0, "neutral"], [6.0, "worried"]])}
            keys={[K(0, { la1: -30, la2: -100, ra1: 30, ra2: 100 })]} />
          <Guy ch={CL2} t={t} x={300} y={groundY(1.45, G + 30)} s={1.45} facing={1} seed={9} look={0.8} expr={(tt) => pick<Expr>(tt / 30 + 5.67, [[0, "neutral"], [6.05, "shock"]])}
            keys={[K(0, {}), K(0.35, {}), K(0.45, { ra1: 140, ra2: 120 }, SNAP)]} />
          <Guy ch={KARIM} t={t} x={620} y={groundY(1.7, G + 30)} s={1.7} facing={1} look={0.9}
            expr={(tt) => pick<Expr>(tt / 30 + 5.67, [[0, "neutral"], [5.97, "shock"], [6.8, "sad"], [7.55, "worried"], [8.8, "angry"]])}
            keys={[K(0, {}), K(0.28, {}), K(0.38, { ...SHOCK, la1: -80, ra1: 80 }, SNAP), K(1.1, { la1: -15, la2: 10, ra1: 15, ra2: -10, head: 14 }), K(1.9, { la1: -15, la2: 10, ra1: 15, ra2: -10, head: 14 }), K(2.1, { ra1: 100, ra2: 0, la1: -15, head: 0 }, SNAP), K(3.0, FISTS)]} />
          <Guy ch={HAJ} t={t} x={980} y={groundY(1.75, G + 30)} s={1.75} facing={-1} seed={4} look={0.9}
            expr={(tt) => pick<Expr>(tt / 30 + 5.67, [[0, "neutral"], [5.95, "angry"]])}
            talk={(tt) => { const x = tt / 30 + 5.67; return x > 5.95 && x < 9.6; }}
            keys={[K(0, {}), K(0.25, {}), K(0.33, { ra1: 100, ra2: 0, la1: -40, la2: -60, lean: 10 }, SNAP),
              ...Array.from({ length: 8 }, (_, i) => K(0.6 + i * 0.4, { ra1: 100 + (i % 2) * 25, ra2: (i % 2) * 20, la1: -40, la2: -60, lean: 10 }))]}
            mod={(tt, p) => (shout ? { ...p, y: p.y + Math.sin(tt * 1.1) * 4, head: -8 + Math.sin(tt * 1.4) * 6 } : breathe(tt, p, 4))} />
          <Bubble x={kf(g, [6.0, 7.5], [900, 860])} y={640} s={pop(g, 6.0) * 0.72 * kf(g, [7.4, 7.55], [1, 0])} text="شنو هادا؟!" tail={1} w={330} fill={RED} color="#fff" size={96} spiky />
        </WideSvg>
      </Cam>
      <Slam sec={g} at={7.55} x={540} y={300} size={110} color="#fff" rot={-3} bg={STEEL}>ماشي غلطتو!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= D. ANGER: THE KEYS 9.80–13.90 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 9.8;
  const G = 1560;
  const throwAt = 10.75;
  const k = kf(g, [throwAt, throwAt + 0.5], [0, 1], (x) => x);
  const kx = interpolate(k, [0, 1], [560, 300]);
  const ky = g < throwAt ? 0 : interpolate(k, [0, 0.4, 1], [1180, 980, G - 20]);
  const walking = g > 12.85;
  const n = Math.max(0, 10 - Math.floor((g - 9.85) * 2.45));
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [9.8, 10.7, 11.3, 12.8, 13.9], [600, 560, 480, 560, 820], OUT)} cy={kf(g, [9.8, 10.7, 11.3, 13.9], [1000, 1050, 1150, 1050], OUT)}
        z={kf(g, [9.8, 10.7, 11.25, 11.4, 12.25, 12.35, 13.9], [1.3, 1.45, 1.2, 1.3, 1.25, 1.4, 1.1], OUT)} ww={1600} sec={sec}
        r={kf(g, [9.8, 11.25, 11.4, 13.9], [3, 3, -5, -2])} shake={(g > 11.22 && g < 11.5) ? 22 : (g > 12.25 && g < 12.45) ? 12 : 3}>
        <WideSvg w={1600}>
          <GarageIn G={G} w={1600} sec={sec} red={kf(g, [9.8, 10.5], [0.4, 1])} />
          <ToolWall x={900} y={420} w={600} />
          <Guy ch={HAJ} t={t} x={1000} y={groundY(1.75, G + 30)} s={1.75} facing={-1} seed={4} look={0.9}
            expr={(tt) => pick<Expr>(tt / 30 + 9.8, [[0, "angry"], [11.25, "shock"], [12.3, "worried"]])}
            keys={[K(0, { la1: -40, la2: -60, ra1: 40, ra2: 60 }), K(1.4, { la1: -40, la2: -60, ra1: 40, ra2: 60 }), K(1.5, SHOCK, SNAP), K(2.6, { ra1: 110, ra2: 10, la1: -20 })]} />
          <Guy ch={KARIM} t={t} x={walking ? kf(g, [12.85, 13.9], [600, 1500], (x) => x) : 600} y={groundY(1.8, G + 30)} s={1.8} facing={walking ? 1 : -1} look={0.9}
            expr={(tt) => pick<Expr>(tt / 30 + 9.8, [[0, "angry"]])}
            talk={(tt) => { const x = tt / 30 + 9.8; return x > 12.25 && x < 13.8; }}
            keys={[K(0, FISTS), K(0.6, FISTS), K(0.85, { ra1: 170, ra2: 20, la1: -30, la2: -100, lean: -8 }), K(0.95, { ra1: 60, ra2: -10, la1: -30, la2: -100, lean: 14 }, SNAP), K(1.6, FISTS),
              K(2.45, FISTS), K(2.55, { ra1: 100, ra2: 0, la1: -40, la2: -60, lean: 10 }, SNAP)]}
            mod={(tt, p) => (walking ? { ...p, ...walkCycle(tt, 0.36), lean: 8 } : { ...p, y: p.y + Math.sin(tt * 1.6) * 3 })}>
            {(j) => (g < throwAt ? <KeyRing x={j.rHand[0]} y={j.rHand[1] + 20} s={0.7} r={Math.sin(g * 20) * 20} /> : null)}
          </Guy>
          {g >= throwAt && <KeyRing x={kx} y={ky} s={0.7} r={k * 720} />}
          {g > 11.25 && g < 11.7 && Array.from({ length: 8 }, (_, i) => {
            const d = g - 11.25; const a = (i / 8) * Math.PI;
            return <line key={i} x1={300 + Math.cos(a) * (40 + d * 300)} y1={G - Math.sin(a) * (40 + d * 300)} x2={300 + Math.cos(a) * (80 + d * 420)} y2={G - Math.sin(a) * (80 + d * 420)} stroke={HAZ} strokeWidth={12} strokeLinecap="round" />;
          })}
          <Bubble x={kf(g, [12.3, 12.85], [560, 560])} y={640} s={pop(g, 12.3) * 0.8 * (walking ? kf(g, [13.3, 13.6], [1, 0]) : 1)} text="خليها ليك!" tail={-1} w={340} fill={HAZ} size={96} spiky />
        </WideSvg>
      </Cam>
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <Stopwatch x={880} y={300} s={kf(g, [9.8, 10.0], [0, 0.42], OUT)} n={n} k={Math.min(1, (g - 9.8) / 4.1)} r={Math.sin(g * 9) * 4} />
      </svg>
    </AbsoluteFill>
  );
};

/* ======================= E. THE MESSAGE 13.90–16.15 ======================= */
const SE: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 13.9;
  const G = 1560;
  const typing = g < 15.45;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [13.9, 16.15], [520, 580])} cy={kf(g, [13.9, 15.4, 16.15], [1000, 960, 900], OUT)} z={kf(g, [13.9, 15.4, 15.5, 16.15], [1.05, 1.12, 1.2, 1.15], OUT)} sec={sec} shake={g > 15.45 && g < 15.65 ? 12 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#f6a34b" />
          <circle cx={200} cy={380} r={140} fill={HAZ} />
          <GarageFront x={150} y={G} s={0.6} name="كاراج عمر" />
          <rect x={-300} y={G} width={1700} height={700} fill="#6b5446" />
          <rect x={-300} y={G} width={1700} height={22} fill={INK} />
          <Guy ch={KARIM} t={t} x={300} y={groundY(1.7, G + 30)} s={1.7} facing={1} look={0.6}
            expr={(tt) => pick<Expr>(tt / 30 + 13.9, [[0, "angry"], [15.5, "evil"]])}
            keys={typing ? Array.from({ length: 12 }, (_, i) => K(i * 0.13, { ra1: 110 + (i % 2) * 8, ra2: 60, la1: -100, la2: -40, head: 12 })) : [K(0, { ra1: 160, ra2: 10, la1: -40, la2: -60 })]}
            mod={(tt, p) => breathe(tt, p, 1)}>
            {(j) => <g transform={`translate(${j.rHand[0]} ${j.rHand[1] - 30})`}><rect x={-26} y={-46} width={52} height={92} rx={9} fill="#111318" stroke={INK} strokeWidth={5} /><rect x={-19} y={-38} width={38} height={74} rx={4} fill={RED} /></g>}
          </Guy>
          <AngryPhone x={kf(g, [13.9, 14.15], [1300, 720], OUT)} y={760} s={0.95} r={6 + Math.sin(g * 25) * (typing ? 1.5 : 0)} k={kf(g, [14.05, 15.35], [0, 1], (x) => x)} sent={kf(g, [15.45, 15.8], [0, 1], OUT)} />
        </Svg>
      </Cam>
      <Slam sec={g} at={15.47} x={540} y={250} size={120} color="#fff" rot={-3} bg={RED}>تصيفط!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= F. FIVE CALLS 16.15–18.74 ======================= */
const SF: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 16.15;
  const G = 1580;
  const calls = Math.min(5, Math.max(1, Math.floor((g - 16.25) / 0.38) + 1));
  const flip = kf(g, [17.85, 18.1], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [16.15, 18.74], [600, 520])} cy={kf(g, [16.15, 18.74], [960, 1000])} z={kf(g, [16.15, 17.8, 17.9, 18.74], [1.0, 1.08, 1.18, 1.12], OUT)} sec={sec} shake={g > 17.85 && g < 18.0 ? 10 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#1d1f3a" />
          <Stars sec={sec} n={30} h={700} />
          <Moon x={170} y={300} r={60} />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-300 + i * 300} y={900 - (i % 3) * 120} width={260} height={800} fill={["#262a4d", "#2c3058", "#232646"][i % 3]} />)}
          {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-260 + (i % 7) * 300} y={980 + Math.floor(i / 7) * 160 - ((i % 7) % 3) * 120} width={50} height={70} fill="#ffd98a" opacity={(i * 7) % 3 ? 0.8 : 0.2} />)}
          <rect x={-300} y={G} width={1700} height={600} fill="#15162a" />
          <CafeTable x={760} y={G} s={1.1} />
          <rect x={160} y={G - 20} width={360} height={30} fill="#3a2f52" stroke={INK} strokeWidth={5} />
          <Guy ch={KARIM} t={t} x={330} y={G - 155} s={1.6} facing={g > 17.75 ? -1 : 1} look={(tt) => (tt / 30 + 16.15 > 17.75 ? 0.6 : 0.9)} base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 16.15, [[0, "angry"], [17.0, "worried"], [17.75, "angry"]])}
            keys={[K(0, { ...SIT, la1: -30, la2: -100, ra1: 30, ra2: 100 })]} />
          <g transform={`translate(${760 + Math.sin(g * 60) * (flip < 0.5 ? 6 : 0)} 1170) scale(${1 - flip * 0.45})`}>
            {flip < 0.5 ? <AngryPhone x={0} y={0} s={0.62} k={0} calls={1} /> : <g><rect x={-120} y={-30} width={240} height={60} rx={20} fill="#111318" stroke={INK} strokeWidth={8} /></g>}
            {flip < 0.5 && [0, 1, 2].map((i) => {
              const ph = ((g * 2.5 + i / 3) % 1);
              return <circle key={i} r={260 + ph * 200} fill="none" stroke="#9fe8c6" strokeWidth={10} opacity={1 - ph} />;
            })}
          </g>
          <text x={760} y={760} textAnchor="middle" fontFamily="Anton" fontSize={240} fill={HAZ} stroke={INK} strokeWidth={18} paintOrder="stroke"
            transform={`rotate(-6 760 700) scale(1)`} opacity={flip < 0.5 ? 1 : 0.35}>{`×${calls}`}</text>
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= G. THE EMPTY WEEK 18.74–22.13 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 18.74;
  const G = 1580;
  const board = kf(g, [18.8, 19.1], [0, 1], OUT) * kf(g, [20.8, 21.05], [1, 0]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [18.74, 21.0, 22.13], [540, 560, 420], OUT)} cy={kf(g, [18.74, 21.0, 22.13], [900, 1000, 1100], OUT)} z={kf(g, [18.74, 21.0, 22.13], [1.0, 1.05, 1.18], OUT)} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#243447" />
          <GarageFront x={820} y={G} s={0.6} name="كاراج عمر" night={1} />
          <rect x={620} y={G - 384} width={400} height={384} fill="#ffe7a3" opacity={0.85} />
          <Guy ch={SAID} t={t} x={820} y={groundY(1.1, G + 15)} s={1.1} facing={-1} seed={11} look={0.5} expr="focus"
            keys={Array.from({ length: 12 }, (_, i) => K(i * 0.3, { ra1: 120 + (i % 2) * 20, ra2: 40, la1: -40, la2: -40 }))}>
            {(j) => <Wrench x={j.rHand[0]} y={j.rHand[1] - 20} s={0.4} r={20} />}
          </Guy>
          <rect x={-300} y={G} width={1700} height={600} fill="#1b2533" />
          <Rain sec={sec} n={90} o={0.55} />
          <Guy ch={KARIM} t={t} x={330} y={groundY(1.75, G + 30)} s={1.75} facing={1} look={(tt) => (tt / 30 + 18.74 > 20.2 ? 0.9 : -0.2)}
            expr={(tt) => pick<Expr>(tt / 30 + 18.74, [[0, "sad"], [21.0, "worried"], [21.6, "sad"]])}
            keys={[K(0, { la1: -15, la2: 10, ra1: 15, ra2: -10, head: 18 }), K(2.2, { la1: -15, la2: 10, ra1: 15, ra2: -10, head: 18 }), K(2.35, { la1: -60, la2: -30, ra1: 60, ra2: 30, head: 4 }, SNAP)]}>
            {(j) => <Pockets x={j.hip[0]} y={j.hip[1] + 20} s={0.9} out={kf(g, [21.05, 21.3], [0, 1], OUT)} t={t} />}
          </Guy>
          <WeekBoard x={540} y={640} s={0.95 * board} k={kf(g, [19.0, 20.6], [0, 1], (x) => x)} />
        </Svg>
      </Cam>
      <Slam sec={g} at={21.05} x={540} y={300} size={120} color="#fff" rot={-3} bg={STEEL}>الجيب خاوي</Slam>
    </AbsoluteFill>
  );
};

/* ======================= H. BACK + THE DRAWER 22.13–25.24 ======================= */
const SH: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 22.13;
  const G = 1560;
  const walking = g < 23.3;
  const paperUp = g > 24.15;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [22.13, 23.3, 24.0, 25.24], [480, 640, 820, 840], OUT)} cy={kf(g, [22.13, 25.24], [1050, 980])} z={kf(g, [22.13, 23.3, 24.0, 25.24], [1.0, 1.05, 1.15, 1.25], OUT)} ww={1500} sec={sec}>
        <WideSvg w={1500}>
          <GarageIn G={G} w={1500} sec={sec} />
          {/* office corner */}
          <rect x={700} y={260} width={900} height={G - 310} fill="#c7b08a" stroke={INK} strokeWidth={8} />
          <rect x={980} y={430} width={300} height={220} fill="#fff" stroke={INK} strokeWidth={7} />
          <text x={1130} y={560} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={54} fill={STEEL} direction="rtl">كاراج عمر</text>
          <DrawerDesk x={900} y={G} s={1.0} open={kf(g, [23.6, 24.0], [0, 1], OUT)} />
          <Guy ch={HAJ} t={t} x={1080} y={groundY(1.75, G + 30)} s={1.75} facing={-1} seed={4} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 22.13, [[0, "sad"], [23.5, "neutral"]])}
            keys={[K(0, { la1: -30, la2: -100, ra1: 30, ra2: 100 }), K(1.4, { la1: -30, la2: -100, ra1: 30, ra2: 100 }), K(1.6, { ra1: 40, ra2: 70, la1: -30, la2: -100, lean: 14 }), K(1.95, { ra1: 40, ra2: 70, la1: -30, la2: -100, lean: 14 }), K(2.15, { ra1: 110, ra2: 0, la1: -30, la2: -100 }, SNAP)]}>
            {(j) => (paperUp ? <g transform={`translate(${j.rHand[0]} ${j.rHand[1] - 50}) rotate(-8)`}><rect x={-45} y={-60} width={90} height={120} rx={6} fill="#fffdf6" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-30} y={-40 + i * 22} width={60} height={7} fill="#cfd5dc" />)}</g> : null)}
          </Guy>
          <Guy ch={KARIM} t={t} x={walking ? kf(g, [22.13, 23.3], [-100, 640], (x) => x) : 640} y={groundY(1.75, G + 30)} s={1.75} facing={1} look={(tt) => (tt / 30 + 22.13 > 24.2 ? 0.9 : -0.4)}
            expr={(tt) => pick<Expr>(tt / 30 + 22.13, [[0, "sad"], [24.2, "worried"]])}
            keys={[K(0, { la1: -15, la2: 10, ra1: 15, ra2: -10, head: 20 }), K(1.6, { la1: -15, la2: 10, ra1: 15, ra2: -10, head: 20 }), K(1.8, { la1: -60, la2: -100, ra1: 60, ra2: 100, head: 10 })]}
            mod={(tt, p) => (walking ? { ...p, ...walkCycle(tt, 0.22), head: 22 } : breathe(tt, p, 1))} />
        </WideSvg>
      </Cam>
      <Slam sec={g} at={22.2} x={540} y={300} size={110} color="#fff" rot={-3} bg={BLUEOVR}>رجع يعتذر…</Slam>
    </AbsoluteFill>
  );
};

/* ======================= I. THE CONTRACT 25.24–27.28 ======================= */
const SI: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 25.24;
  const nameHit = g > 26.41;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [25.24, 27.28], [880, 860])} z={kf(g, [25.24, 26.35, 26.45, 27.28], [0.95, 1.02, 1.12, 1.16], OUT)} sec={sec} shake={g > 26.41 && g < 26.6 ? 14 : 0} r={kf(g, [25.24, 27.28], [-2, 1])}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={OIL} />
          <Rays sec={sec} a="#2a3442" b={OIL} o={1} cy={820} speed={10} />
          <Contract x={560} y={kf(g, [25.24, 25.55], [1300, 820], OUT)} s={1.08} r={-3} name="كريم" glow={nameHit ? 1 : 0.3} />
          {nameHit && <circle cx={560} cy={940} r={kf(g, [26.41, 26.6], [60, 190], OUT)} fill="none" stroke={HAZ} strokeWidth={14} opacity={0.9} />}
          <Guy ch={KARIM} t={t} x={230} y={1620} s={2.5} facing={1} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 25.24, [[0, "worried"], [26.41, "shock"]])}
            keys={[K(0, {}), K(1.1, {}), K(1.2, SHOCK, SNAP)]} />
        </Svg>
      </Cam>
      <Slam sec={g} at={26.45} x={540} y={250} size={120} color="#fff" rot={-4} bg={TEAL}>بسمية كريم!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= J. FLASHBACK: THAT MORNING 27.28–30.40 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 27.28;
  const G = 1560;
  const dream = g > 28.59;
  return (
    <AbsoluteFill style={{ filter: "sepia(0.75) saturate(1.1) contrast(1.05)" }}>
      <Cam cx={kf(g, [27.28, 28.6, 30.4], [600, 620, 560])} cy={kf(g, [27.28, 28.6, 30.4], [1080, 1000, 880], OUT)} z={kf(g, [27.28, 28.6, 30.4], [1.2, 1.1, 1.0], OUT)} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#c7b08a" />
          <rect x={620} y={360} width={360} height={260} fill="#ffe9b8" stroke={INK} strokeWidth={10} />
          <circle cx={880} cy={560} r={70} fill="#ffb347" />
          <line x1={800} y1={360} x2={800} y2={620} stroke={INK} strokeWidth={8} />
          <rect x={-300} y={G} width={1700} height={600} fill="#8a6a4a" />
          <DrawerDesk x={620} y={G} s={1.0} open={0} />
          <Contract x={560} y={G - 330} s={0.28} r={-6} name="كريم" sign={kf(g, [27.6, 28.5], [0, 1], (x) => x)} sepia />
          <Guy ch={HAJ} t={t} x={260} y={groundY(1.75, G + 30)} s={1.75} facing={1} seed={4} look={0.6}
            expr={(tt) => pick<Expr>(tt / 30 + 27.28, [[0, "worried"], [28.6, "happy"]])}
            keys={[K(0, { ra1: 70, ra2: 50, la1: -30, la2: 40, lean: 10 }), ...Array.from({ length: 6 }, (_, i) => K(0.2 + i * 0.18, { ra1: 70 + (i % 2) * 8, ra2: 50 - (i % 2) * 10, la1: -30, la2: 40, lean: 10 })),
              K(1.3, { ra1: 70, ra2: 50, la1: -30, la2: 40, lean: 10 }), K(1.45, { ra1: 150, ra2: 10, la1: -40, la2: -60 }, SNAP)]}>
            {(j) => (g < 28.7 ? <g transform={`translate(${j.rHand[0]} ${j.rHand[1]}) rotate(200)`}><rect x={-8} y={-90} width={16} height={90} rx={4} fill="#1d4fa0" stroke={INK} strokeWidth={4} /></g> : null)}
          </Guy>
          {/* sweat drops */}
          {g < 28.6 && [0, 1].map((i) => <path key={i} d="M0,0 q-14,24 0,30 q14,-6 0,-30" fill="#9fd8ff" stroke={INK} strokeWidth={3} transform={`translate(${340 + i * 30} ${1080 + ((g * 120 + i * 40) % 60)})`} />)}
          {dream && <PartnerSign x={600} y={kf(g, [28.6, 28.9], [500, 430], OUT)} s={0.82 * pop(g, 28.6)} second="كريم" />}
          {dream && <text x={600} y={640} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill={RED} stroke="#fff" strokeWidth={8} paintOrder="stroke" direction="rtl" opacity={kf(g, [29.4, 29.6], [0, 1])}>نص الكاراج</text>}
        </Svg>
      </Cam>
      <NameTag sec={g} at={27.33} until={28.55} text="داك الصباح…" c="#8a5a2b" y={300} />
      <AbsoluteFill style={{ background: "radial-gradient(circle, rgba(0,0,0,0) 55%, rgba(40,20,5,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

/* ======================= K. SIGNED… BY SAID 30.40–33.27 ======================= */
const SK: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 30.4;
  const strike = kf(g, [31.0, 31.45], [0, 1], (x) => x);
  const hit = g > 32.28;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [30.4, 32.2, 33.27], [900, 900, 920])} z={kf(g, [30.4, 32.25, 32.35, 33.27], [1.0, 1.04, 1.1, 1.12], OUT)} sec={sec} shake={g > 32.28 && g < 32.55 ? 18 : 0} r={kf(g, [32.28, 32.45], [0, 3])}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={hit ? "#3a0d14" : OIL} />
          {hit && <Rays sec={sec} a={RED} b="#3a0d14" o={0.7} cy={760} speed={-14} />}
          <PartnerSign x={540} y={470} s={0.7} second={hit ? "سعيد" : "كريم"} k={hit ? pop(g, 32.28) : 1} c={hit ? "#2a9d5c" : BLUEOVR} />
          {!hit && g > 31.0 && <line x1={360} y1={450} x2={360 + 200 * strike} y2={490} stroke={RED} strokeWidth={14} strokeLinecap="round" />}
          <Contract x={600} y={950} s={0.85} r={4} name="كريم" strike={strike} name2="سعيد" sign={kf(g, [31.55, 32.2], [0, 1], (x) => x)} glow={hit ? 1 : 0} />
          <Guy ch={KARIM} t={t} x={190} y={1640} s={2.3} facing={1} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 30.4, [[0, "worried"], [31.05, "shock"], [32.3, "cry"]])}
            keys={[K(0, {}), K(0.6, {}), K(0.7, SHOCK, SNAP), K(1.85, SHOCK), K(2.0, { la1: -15, la2: 10, ra1: 15, ra2: -10, head: 20 })]} />
        </Svg>
      </Cam>
      <Slam sec={g} at={32.3} x={540} y={250} size={140} color={HAZ} rot={-5}>بسمية سعيد!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= L. MESSAGE: COUNT TO TEN 33.27–40 ======================= */
const SL: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 33.27;
  const G = 1580;
  const counted = Math.min(10, Math.max(0, Math.floor((g - 34.85) / 0.1) + 1));
  const cards = g > 35.85;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [33.27, 40], [560, 540])} cy={kf(g, [33.27, 35.8, 40], [1050, 960, 940], OUT)} z={kf(g, [33.27, 35.8, 37.25, 37.35, 40], [1.18, 1.0, 1.02, 1.1, 1.04], OUT)} sec={sec} shake={g > 37.29 && g < 37.5 ? 10 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#0f5b57" />
          <Rays sec={sec} a="#147a73" b="#0f5b57" o={1} cy={760} speed={6} />
          <circle cx={540} cy={760} r={kf(g, [33.27, 40], [200, 330])} fill={HAZ} opacity={0.18} />
          <rect x={-300} y={G} width={1700} height={600} fill="#0a3b38" />
          <Guy ch={KARIM} t={t} x={540} y={groundY(1.9, G + 30)} s={1.9} facing={1} look={0}
            expr={(tt) => pick<Expr>(tt / 30 + 33.27, [[0, "angry"], [34.0, "focus"], [35.0, "relief"], [37.3, "happy"]])}
            keys={[K(0, FISTS), K(0.6, FISTS), K(1.0, { ra1: 60, ra2: 90, la1: -60, la2: -90, head: -6 }), K(1.6, { ra1: 60, ra2: 90, la1: -60, la2: -90, head: -6 }), K(1.75, { ra1: 150, ra2: 10, la1: -40, la2: -60 }, SNAP)]}
            mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 0.1) * 6 })} />
          {g < 34.85 && <Stopwatch x={540} y={640} s={0.62 * pop(g, 33.35)} n={Math.max(1, 10 - Math.floor((g - 33.35) * 6))} k={(g - 33.3) / 1.6} c={TEAL} />}
          {/* ten counted numbers in a halo */}
          {!cards && Array.from({ length: counted }, (_, i) => {
            const a = Math.PI + (i / 9) * Math.PI;
            const at = 34.85 + i * 0.1;
            return (
              <text key={i} x={540 + Math.cos(a) * 400} y={820 + Math.sin(a) * 380} textAnchor="middle" fontFamily="Anton" fontSize={i === 9 ? 150 : 100} fill={i === 9 ? HAZ : "#fff"} stroke={INK} strokeWidth={10} paintOrder="stroke"
                transform={`scale(1)`} opacity={Math.min(1, (g - at) * 10)}>{i + 1}</text>
            );
          })}
          {cards && (
            <g>
              <g transform={`translate(290 560) rotate(-6) scale(${pop(g, 35.9)})`}>
                <rect x={-200} y={-120} width={400} height={240} rx={26} fill="#fff" stroke={INK} strokeWidth={10} />
                <text y={-10} textAnchor="middle" fontFamily="Anton" fontSize={110} fill={INK}>10</text>
                <text y={85} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={62} fill={STEEL} direction="rtl">ثواني</text>
              </g>
              <text x={540} y={590} textAnchor="middle" fontFamily="Anton" fontSize={110} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={kf(g, [37.2, 37.35], [0, 1])}>=</text>
              <g transform={`translate(800 560) rotate(5) scale(${g > 37.29 ? pop(g, 37.29) * 1.08 : 0})`}>
                <rect x={-220} y={-140} width={440} height={280} rx={26} fill={RED} stroke={INK} strokeWidth={10} />
                <text y={-5} textAnchor="middle" fontFamily="Anton" fontSize={130} fill="#fff">10</text>
                <text y={100} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={72} fill={HAZ} direction="rtl">سنين</text>
              </g>
            </g>
          )}
        </Svg>
      </Cam>
      <Slam sec={g} at={34.87} x={540} y={250} size={120} color="#fff" rot={-3} bg={TEAL}>عد حتى لعشرة</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.62, SA], [2.62, 5.67, SB], [5.67, 9.8, SC], [9.8, 13.9, SD], [13.9, 16.15, SE], [16.15, 18.74, SF],
  [18.74, 22.13, SG], [22.13, 25.24, SH], [25.24, 27.28, SI], [27.28, 30.4, SJ], [30.4, 33.27, SK], [33.27, 40, SL],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 2.63], ["l3", 5.68], ["l4", 9.82], ["l5", 13.93], ["l6", 16.17], ["l7", 18.76], ["l8", 22.16], ["l9", 23.5], ["l10", 25.26], ["l11", 27.3], ["l12", 30.43], ["l13", 33.3], ["l14", 35.85],
];
const VOD: Record<string, number> = { l1: 2.53, l2: 3.0, l3: 4.09, l4: 4.06, l5: 2.19, l6: 2.54, l7: 3.35, l8: 1.29, l9: 1.71, l10: 1.99, l11: 3.08, l12: 2.82, l13: 2.5, l14: 2.68 };

export const ACH_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.0, text: "شحال تقدر تخسر،", hl: ["تخسر،"], big: true },
  { a: 1.06, b: 2.58, text: "فعشرة ثواني ديال الغضب؟", hl: ["فعشرة", "ثواني", "الغضب؟"], big: true },
  { a: 2.63, b: 3.98, text: "كريم، أحسن ميكانيسيان", hl: ["كريم،", "أحسن"] },
  { a: 4.03, b: 5.63, text: "فالكاراج ديال الحاج عمر.", hl: ["الحاج", "عمر."] },
  { a: 5.68, b: 7.47, text: "واحد الصباح، الحاج غوت عليه", hl: ["غوت"] },
  { a: 7.52, b: 9.77, text: "قدام الكليان، على غلطة ماشي ديالو.", hl: ["ماشي", "ديالو."] },
  { a: 9.82, b: 12.2, text: "كريم تقلق، رمى الساروت فالأرض،", hl: ["تقلق،", "الساروت"] },
  { a: 12.25, b: 13.88, text: "وقال ليه: خليها ليك!", hl: ["خليها", "ليك!"], big: true },
  { a: 13.93, b: 16.12, text: "خرج، وصيفط ليه ميساج كلو كلام قاسح.", hl: ["ميساج", "قاسح."] },
  { a: 16.17, b: 17.68, text: "الحاج عيط عليه خمس مرات…", hl: ["خمس", "مرات…"] },
  { a: 17.73, b: 18.71, text: "وكريم ما جاوبش.", hl: ["جاوبش."], big: true },
  { a: 18.76, b: 20.96, text: "سيمانة من بعد، سعيد خدام فبلاصتو،", hl: ["سعيد", "فبلاصتو،"] },
  { a: 21.01, b: 22.11, text: "وكريم جيبو خاوي.", hl: ["خاوي."], big: true },
  { a: 22.16, b: 23.45, text: "رجع للكاراج باش يعتذر.", hl: ["يعتذر."] },
  { a: 23.5, b: 25.21, text: "الحاج خرج ليه ورقة من المجر.", hl: ["ورقة"] },
  { a: 25.26, b: 26.36, text: "عقد شراكة فالكاراج،", hl: ["عقد", "شراكة"], big: true },
  { a: 26.41, b: 27.25, text: "بسمية كريم.", hl: ["كريم."], big: true },
  { a: 27.3, b: 28.54, text: "داك الصباح كان متوتر،", hl: ["متوتر،"] },
  { a: 28.59, b: 30.38, text: "حيت كان غادي يعطيه نص الكاراج.", hl: ["نص", "الكاراج."] },
  { a: 30.43, b: 32.18, text: "ودابا، العقد توقع…", hl: ["توقع…"] },
  { a: 32.28, b: 33.25, text: "بسمية سعيد.", hl: ["سعيد."], big: true },
  { a: 33.3, b: 34.82, text: "قبل ما تقرر وانت معصب،", hl: ["معصب،"] },
  { a: 34.87, b: 35.8, text: "عد حتى لعشرة.", hl: ["لعشرة."], big: true },
  { a: 35.85, b: 37.24, text: "عشرة ثواني ديال الغضب،", hl: ["عشرة", "ثواني"], big: true },
  { a: 37.29, b: 38.53, text: "تقدر تخسرك عشر سنين.", hl: ["عشر", "سنين."], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.05, "sfx/slam", 0.35), ...[0.05, 0.15, 0.25, 0.35, 0.45, 0.55].map((x) => S(x, "sfx/clink", 0.18)), S(1.04, "sfx/stinger", 0.3), S(1.06, "sfx/slam", 0.35),
  S(2.62, "sfx/whoosh", 0.35), S(2.7, "sfx/pop", 0.3), ...[2.8, 2.93, 3.06, 3.19, 3.32].map((x) => S(x, "sfx/clink", 0.15)), S(4.05, "sfx/pop", 0.3), S(4.2, "sfx/ding", 0.2),
  S(5.67, "sfx/swish", 0.25), S(5.97, "sfx/impact", 0.4), S(6.0, "sfx/boing", 0.2), S(6.05, "sfx/pop", 0.3), S(7.55, "sfx/slam", 0.35), S(7.5, "sfx/thud", 0.25),
  S(9.8, "sfx/whoosh", 0.3), S(10.7, "sfx/whoosh_long", 0.3), S(11.25, "sfx/crash", 0.4), S(11.27, "sfx/clink", 0.35), S(11.4, "sfx/clink", 0.25), S(12.3, "sfx/punch", 0.3), S(12.32, "sfx/pop", 0.25),
  ...Array.from({ length: 6 }, (_, i) => S(12.9 + i * 0.16, "fx/step", 0.22)), S(13.7, "fx/door", 0.4),
  S(13.9, "sfx/swish", 0.3), ...Array.from({ length: 10 }, (_, i) => S(14.05 + i * 0.13, "fx/tap", 0.25)), S(15.45, "sfx/whoosh", 0.4), S(15.47, "sfx/slam", 0.3),
  S(16.15, "sfx/whoosh_long", 0.25), ...[16.25, 16.63, 17.01, 17.39, 17.77].map((x) => S(x, "fx/ring", 0.22)), S(17.88, "sfx/thud", 0.35),
  S(18.74, "sfx/swirl", 0.25), ...Array.from({ length: 7 }, (_, i) => S(19.05 + i * 0.22, "sfx/scribble", 0.18)), S(21.05, "sfx/slam", 0.3), S(21.1, "sfx/boing", 0.22),
  S(22.13, "sfx/whoosh", 0.3), ...Array.from({ length: 6 }, (_, i) => S(22.2 + i * 0.2, "fx/step", 0.18)), S(23.6, "sfx/swish", 0.3), S(24.15, "sfx/page", 0.4),
  S(25.24, "sfx/whoosh", 0.3), S(25.3, "sfx/page", 0.35), S(26.41, "sfx/impact", 0.4), S(26.45, "sfx/gold", 0.3),
  S(27.28, "sfx/swirl", 0.3), ...Array.from({ length: 5 }, (_, i) => S(27.6 + i * 0.18, "sfx/scribble", 0.15)), S(28.6, "sfx/ding", 0.3), S(28.62, "sfx/pop", 0.3),
  S(30.4, "sfx/swirl", 0.25), S(31.0, "sfx/scribble", 0.3), S(31.6, "sfx/scribble", 0.25), S(32.28, "sfx/stamp", 0.45), S(32.3, "sfx/shatter", 0.3),
  S(33.27, "sfx/whoosh_long", 0.3), S(34.87, "sfx/pop", 0.3), S(35.9, "sfx/pop", 0.3), S(37.29, "sfx/slam", 0.4), S(37.32, "sfx/stinger", 0.25), S(39.3, "sfx/ding", 0.25),
];
const TICKS = [...Array.from({ length: 10 }, (_, i) => 34.87 + i * 0.1)];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const Achra: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <HazardWipe at={2.62} />
    <Flash at={5.67} color="#fff" dur={0.2} />
    <Flash at={9.8} color={RED} dur={0.3} />
    <Whip at={13.9} dir={1} />
    <Iris at={16.15} x={760} y={1170} color="#1d1f3a" />
    <Wipe at={18.74} color="#243447" edge={HAZ} dir={-1} />
    <Whip at={22.13} dir={-1} />
    <Flash at={25.24} color="#fff" dur={0.25} />
    <FilmBurn at={27.28} />
    <FilmBurn at={30.4} />
    <HazardWipe at={33.27} dir={-1} />
    <Captions phrases={ACH_PHRASES} y={CAP_Y} />
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    <Sequence from={Math.round(38.75 * FPS)}>
      <div style={{ position: "absolute", left: 340, top: 1640, width: 400, height: 116, borderRadius: 24, background: "rgba(10,40,38,0.9)" }} />
      <SoulMark x={540} y={1698} scale={0.8} opacity={0.95} />
    </Sequence>
    <Audio src={staticFile(`${A}/score.wav`)} volume={(f) => 0.42 * (voiceAt(f / FPS) ? 0.38 : 1)} />
    {VO.map(([n, a]) => (
      <Sequence key={n} from={Math.round(a * FPS)} layout="none">
        <Audio src={staticFile(`${A}/vo/${n}.wav`)} />
      </Sequence>
    ))}
    {SFX.filter(([, , v]) => v > 0).map(([s, n, v], i) => (
      <Sequence key={i} from={Math.round(s * FPS)} layout="none">
        <Audio src={staticFile(`${SFXDIR}/${n}.wav`)} volume={v * 0.72} />
      </Sequence>
    ))}
    {TICKS.map((s, i) => (
      <Sequence key={`k${i}`} from={Math.round(s * FPS)} layout="none">
        <Audio src={staticFile(`${A}/tick.wav`)} volume={0.25} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

/** cover / thumbnail (still): huge shocked face, stopwatch "10", flying keys, hook text in the middle */
export const AchraCover: React.FC = () => (
  <AbsoluteFill style={{ background: OIL }}>
    <Svg>
      <rect x={0} y={0} width={W} height={H} fill={OIL} />
      <Rays sec={0.3} a={RED} b="#3a0a12" o={0.75} cy={1250} />
      <circle cx={540} cy={1250} r={560} fill={HAZ} opacity={0.08} />
      <Guy ch={KARIM} t={10} x={540} y={2200} s={5.6} look={0.2} expr="shock" keys={[K(0, { ...SHOCK, head: -8 })]} mod={(tt, p) => p} />
      <Stopwatch x={850} y={330} s={0.62} n={10} k={0.35} r={12} />
      {[[150, 1150, -30], [930, 1050, 40], [120, 420, 20]].map(([x, y, r], i) => <KeyRing key={i} x={x} y={y} r={r} s={1.0} />)}
    </Svg>
    <div dir="rtl" style={{ position: "absolute", left: 20, right: 20, top: 560, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 190, lineHeight: 1.18, color: "#fff",
      WebkitTextStroke: `20px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.5)" }}>
      <div>10 ثواني</div>
      <div style={{ color: HAZ, fontSize: 170 }}>ضيعات عليه</div>
      <div><span style={{ background: RED, padding: "0 40px", borderRadius: 30, border: `10px solid ${INK}` }}>شراكة!</span></div>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
