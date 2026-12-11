import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Bill, Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import { Medina, LaughBubble } from "../karrossa/Props";
import { Bill1000 } from "../alf/Props";
import { PriceTag } from "../kennach/Props";
import { Lights } from "../sahab/Props";
import { Calendar } from "../salary/Props";
import { Cobweb } from "../saa/Props";
import { Moon, Stars } from "../tasleef/Props";
import { Notebook } from "../alf/Props";
import {
  BLACKO, DUSK, DUSK2, DialScale, Fanous, GREEN, KitchenScale, Ledger, Mika, NEON, OLIVE, OLIVE2, OLIVED, Olive, OliveBowl, OliveStall, OrderSheet, RED, SAFFRON, SAND, Speaker, TERRA, TERRA2,
} from "./Props";

/** «الميزان» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps. Success story: two cousins, same capital, one honest scale. */
export const MIZ_DURATION = 40 * FPS;
const A = "mizan";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const YAS: Ch = { shirt: RED, pants: "#2b2240", acc: ["hair"] };
const HAM: Ch = { shirt: OLIVE, pants: "#2c3a14", acc: ["beard"] };
const LADY: Ch = { shirt: "#9d7bff", pants: "#3a2a5e", acc: ["hood", "glasses"] };
const C1: Ch = { shirt: "#2f6fd6", pants: "#1d2b4f", acc: ["cap"] };
const C2: Ch = { shirt: "#ff9f40", pants: "#3b2a1a", acc: ["mustache"] };
const C3: Ch = { shirt: "#1f9e95", pants: "#163b38", acc: ["hood"] };
const C4: Ch = { shirt: "#ff5d8f", pants: "#2b2433", acc: ["hair"] };
const C5: Ch = { shirt: "#f4b400", pants: "#3a2f1a", acc: ["glasses"] };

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
const UP = { la1: -160, la2: -10, ra1: 160, ra2: 10 };
const SIT = { ll1: 82, ll2: -82, rl1: 88, rl2: -84 };
const OPEN = { la1: -110, la2: -30, ra1: 110, ra2: 30 };
const pop = (sec: number, at: number) => interpolate(sec - at, [0, 0.12, 0.2], [0, 1.12, 1], cl);

const Guy: React.FC<{ ch: Ch; t: number; x: number; y: number; s?: number; facing?: number; seed?: number; expr: Expr | ((tt: number) => Expr); talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; base?: Partial<Pose>; mod?: (tt: number, p: Pose) => Pose; look?: number | ((tt: number) => number); opacity?: number; children?: (j: any) => React.ReactNode }> = ({
  ch, t, x, y, s = 1.9, facing = 1, seed = 1, expr, talk, keys, base, mod, look = 0.8, opacity, children,
}) => (
  <Toon t={t} s={s} shirt={ch.shirt} pants={ch.pants} acc={ch.acc} base={{ x, y, ...base }} facing={facing} seed={seed} expr={expr} talk={talk} look={look} keys={keys} opacity={opacity} mod={mod ?? ((tt, p) => breathe(tt, p, seed))}>
    {children ? (j) => children(j) : undefined}
  </Toon>
);

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; rot?: number; until?: number; bg?: string; children: React.ReactNode }> = ({ sec, at, x, y, size, color = SAFFRON, rot = -4, until, bg, children }) => {
  const d = sec - at;
  if (d < 0 || (until !== undefined && sec > until)) return null;
  const s = interpolate(d, [0, 0.09, 0.15, 0.22], [3, 0.9, 1.06, 1], cl);
  const o = interpolate(d, [0, 0.05], [0, 1], cl) * (until !== undefined ? interpolate(sec, [until - 0.1, until], [1, 0], cl) : 1);
  return (
    <div dir="rtl" style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`, opacity: o, fontFamily: FONT_AR.title, fontSize: size, color,
      WebkitTextStroke: `${size * 0.1}px ${INK}`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 10px 0 rgba(0,0,0,0.3)", lineHeight: 1.15,
      ...(bg ? { background: bg, border: `8px solid ${INK}`, borderRadius: 30, padding: "0 40px" } : {}) }}>
      {children}
    </div>
  );
};

const NameTag: React.FC<{ sec: number; at: number; until?: number; text: string; c: string; x?: number; y?: number; size?: number }> = ({ sec, at, until, text, c, x = 540, y = 300, size = 96 }) => {
  if (sec < at || (until !== undefined && sec > until)) return null;
  return (
    <div dir="rtl" style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(sec, at)}) rotate(-3deg)`, background: c, border: `9px solid ${INK}`, borderRadius: 40,
      padding: "4px 40px", fontFamily: FONT_AR.title, fontSize: size, color: "#fff", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", boxShadow: "0 12px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>{text}</div>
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

const WideSvg: React.FC<{ w: number; children: React.ReactNode }> = ({ w, children }) => (
  <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);

/** NEW transition: a striped souk awning drops like a curtain and lifts again */
const AwningDrop: React.FC<{ at: number; dur?: number; a?: string; b?: string }> = ({ at, dur = 0.55, a = OLIVE, b = SAND }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d < dur / 2 ? Easing.bezier(0.6, 0, 0.4, 1)(d / (dur / 2)) : 1 - Easing.bezier(0.6, 0, 0.4, 1)((d - dur / 2) / (dur / 2));
  const h = k * (H + 140);
  const n = 7;
  const sw = W / n;
  return (
    <Svg>
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={`M${i * sw},-10 L${(i + 1) * sw},-10 L${(i + 1) * sw},${h - 60} Q${(i + 0.5) * sw},${h + 20} ${i * sw},${h - 60} Z`} fill={i % 2 ? b : a} stroke={INK} strokeWidth={8} />
      ))}
    </Svg>
  );
};

/** NEW transition: olives pour down and cover the frame */
const OliveRain: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.6 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d / dur;
  const cover = Math.sin(k * Math.PI);
  return (
    <Svg>
      <rect width={W} height={H} fill={OLIVED} opacity={cover * 0.9} />
      {Array.from({ length: 70 }, (_, i) => {
        const x = (i * 157) % 1180 - 50;
        const y = -200 + ((k * 2600 + i * 211) % 2400);
        return <Olive key={i} x={x} y={y} s={2.4 + (i % 4) * 0.6} r={i * 37 + k * 300} black={i % 3 === 0} />;
      })}
    </Svg>
  );
};

/* ---------- souk background ---------- */
const SoukBack: React.FC<{ w: number; G: number; sec: number; sky?: [string, string]; night?: number }> = ({ w, G, sec, sky = ["#ffb56b", "#ffd99a"], night = 0 }) => (
  <g>
    <defs>
      <linearGradient id={`sky${w}${G}`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={sky[0]} />
        <stop offset="1" stopColor={sky[1]} />
      </linearGradient>
    </defs>
    <rect x={-300} y={-300} width={w + 600} height={G + 300} fill={`url(#sky${w}${G})`} />
    {night > 0 && <Stars sec={sec} n={30} h={500} />}
    <Medina x0={-300} w={w + 600} y={G - 380} palette={night > 0 ? ["#5a3f6e", "#4a3560", "#6a4a7a", "#3f2e55"] : ["#e9a07a", "#f4cf86", "#d98b6b", "#f2b5a0", "#f7dcc0"]} seed={3} />
    {/* arcade wall */}
    <rect x={-300} y={G - 380} width={w + 600} height={380} fill={night > 0 ? "#3a2a50" : "#d9a066"} stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.ceil((w + 600) / 260) }, (_, i) => (
      <path key={i} d={`M${-260 + i * 260},${G} l0,-220 q90,-110 180,0 l0,220 Z`} fill={night > 0 ? "#22182f" : "#9a5a35"} stroke={INK} strokeWidth={5} opacity={0.85} />
    ))}
    {/* reed roof slats */}
    {Array.from({ length: Math.ceil((w + 600) / 70) }, (_, i) => <rect key={i} x={-300 + i * 70} y={-300} width={14} height={140} fill="#7a5230" opacity={0.85} />)}
    <rect x={-300} y={-170} width={w + 600} height={24} fill="#5a3a22" />
    {Array.from({ length: Math.ceil(w / 360) + 1 }, (_, i) => <Fanous key={i} x={120 + i * 360} y={-140} s={0.9} sec={sec} c={[SAFFRON, "#ff8c1a", "#ff5d8f"][i % 3]} len={60} />)}
    {/* ground */}
    <rect x={-300} y={G} width={w + 600} height={900} fill={night > 0 ? "#2c2238" : "#c9915e"} />
    {Array.from({ length: Math.ceil((w + 600) / 120) }, (_, i) => <rect key={i} x={-300 + i * 120} y={G} width={4} height={900} fill="#000" opacity={0.08} />)}
    <rect x={-300} y={G} width={w + 600} height={16} fill={INK} />
  </g>
);

/* ======================= A. HOOK 0–2.70 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  const bills = Array.from({ length: 12 }, (_, i) => {
    const at = 0.02 + i * 0.06;
    const d = Math.max(0, sec - at);
    const side = i % 2 ? 1 : -1;
    return { x: 540 + side * (120 + d * (380 + (i % 4) * 60)), y: 1300 - d * (1300 - (i % 3) * 140) + d * d * 520, r: d * (300 + i * 30) * side, on: sec > at, k: i };
  });
  const hit2 = sec > 1.0;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 2.7], [960, 930])} z={kf(sec, [0, 0.22, 1.0, 1.1, 2.7], [1.45, 1.0, 1.04, 1.14, 1.2], OUT)} sec={sec} r={kf(sec, [1.0, 1.1], [0, -3])}
        shake={sec < 0.3 || (sec > 1.0 && sec < 1.3) ? 16 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={840} height={H + 600} fill={hit2 ? TERRA2 : DUSK} />
          <rect x={540} y={-300} width={840} height={H + 600} fill={hit2 ? OLIVE2 : DUSK2} />
          <Rays sec={sec} a="#000" b="#fff" o={0.07} cy={760} />
          {hit2 && (
            <g opacity={kf(sec, [1.0, 1.15], [0, 1])}>
              <text x={270} y={1180} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={150} fill="#ffb4a8" opacity={0.6} direction="rtl">سد</text>
              <text x={810} y={1180} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={150} fill="#d9f2a0" opacity={0.6} direction="rtl">كبر</text>
            </g>
          )}
          <DialScale x={kf(sec, [0, 0.3], [540, 830], OUT)} y={kf(sec, [0, 0.3], [1400, 1000], OUT)} s={kf(sec, [0, 0.3], [1.5, 0.5], OUT)} shown={hit2 ? "???" : "1.000 KG"} needle={0.5 + Math.sin(sec * 9) * 0.35} load={1} />
          <Guy ch={YAS} t={t} x={520} y={1640} s={4.4} look={kf(sec, [0, 1.0], [0.2, 0.6])}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.0, "panic"]])}
            keys={[K(0, { ...SHOCK, head: -6 }), K(1.0, { ...SHOCK, head: -6 }), K(1.1, { ...SHOCK, head: 8 }, SNAP)]}
            mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 2.2) * 5, head: p.head + Math.sin(tt * 1.4) * 3 })} />
          {bills.map((b) => b.on && (b.k % 2 ? <Bill1000 key={b.k} x={b.x} y={b.y} r={b.r} s={1.1} /> : <Bill key={b.k} x={b.x} y={b.y} r={b.r} s={1.1} />))}
        </Svg>
      </Cam>
      <Slam sec={sec} at={0.05} x={540} y={210} size={140} color="#fff" rot={-4} bg={TERRA}>نفس الفلوس!</Slam>
      <Slam sec={sec} at={1.0} x={540} y={385} size={104} color={SAFFRON} rot={3}>واحد سد… والآخر كبر؟</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. TWO COUSINS 2.70–5.30 ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 2.7;
  const G = 1560;
  const eq = g > 3.64;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [2.7, 5.3], [1020, 940])} z={kf(g, [2.7, 3.6, 5.3], [1.18, 1.02, 1.08], OUT)} sec={sec}>
        <Svg>
          <SoukBack w={W} G={G} sec={sec} sky={["#ff9e6d", "#ffe0a3"]} />
          <Guy ch={YAS} t={t} x={300} y={groundY(1.85, G + 30)} s={1.85} facing={1} look={0.7}
            expr={(tt) => pick<Expr>(tt / 30 + 2.7, [[0, "happy"], [3.7, "evil"]])}
            keys={[K(0, { ra1: 150, ra2: 20, la1: -30, la2: -20 }), K(0.9, { ra1: 150, ra2: 20, la1: -30, la2: -20 }), K(1.05, { ra1: 165, ra2: 5, la1: -60, la2: -60 }, SNAP)]}>
            {(j) => <g>{[0, 1, 2].map((i) => <Bill1000 key={i} x={j.rHand[0] + 4} y={j.rHand[1] - 40 - i * 14} r={-8 + i * 6} s={0.8} />)}</g>}
          </Guy>
          <Guy ch={HAM} t={t} x={780} y={groundY(1.85, G + 30)} s={1.85} facing={-1} seed={5} look={0.7}
            expr={(tt) => pick<Expr>(tt / 30 + 2.7, [[0, "neutral"], [3.7, "happy"]])}
            keys={[K(0, { ra1: 150, ra2: 20, la1: -30, la2: -20 }), K(1.0, { ra1: 150, ra2: 20, la1: -30, la2: -20 }), K(1.15, { ra1: 165, ra2: 5, la1: -60, la2: -60 }, SNAP)]}>
            {(j) => <g>{[0, 1, 2].map((i) => <Bill1000 key={i} x={j.rHand[0] - 4} y={j.rHand[1] - 40 - i * 14} r={8 - i * 6} s={0.8} />)}</g>}
          </Guy>
          {eq && (
            <g transform={`translate(540 ${kf(g, [3.64, 3.9], [700, 760], OUT)}) scale(${pop(g, 3.64)})`}>
              <circle r={110} fill="#fff" stroke={INK} strokeWidth={10} />
              <rect x={-60} y={-38} width={120} height={22} rx={8} fill={INK} />
              <rect x={-60} y={16} width={120} height={22} rx={8} fill={INK} />
            </g>
          )}
        </Svg>
      </Cam>
      <NameTag sec={g} at={2.78} text="ياسين" c={RED} x={300} y={330} />
      <NameTag sec={g} at={3.2} text="حمزة" c={OLIVE} x={790} y={330} />
      <Slam sec={g} at={3.66} x={540} y={540} size={96} color="#fff" rot={-2} bg={OLIVED}>نفس الرأسمال</Slam>
    </AbsoluteFill>
  );
};

/* ======================= C. THE SOUK: TWO STALLS 5.30–8.28 ======================= */
const SC: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 5.3;
  const G = 1500;
  const WW = 2200;
  const yasShut = kf(g, [5.55, 6.15], [1, 0], OUT);
  const hamShut = kf(g, [7.1, 7.7], [1, 0], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [5.3, 6.6, 7.4, 8.28], [560, 620, 1580, 1640], OUT)} cy={kf(g, [5.3, 8.28], [1060, 1000])} z={kf(g, [5.3, 6.6, 7.0, 8.28], [1.08, 1.0, 1.0, 1.06], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <SoukBack w={WW} G={G} sec={sec} />
          <OliveStall x={560} y={G} name="زيتون ياسين" awn={[RED, "#fff"]} wall="#f1c9a5" shut={yasShut} sec={sec} />
          <OliveStall x={1640} y={G} name="زيتون حمزة" awn={[OLIVE, SAND]} wall="#e8d3a2" shut={hamShut} sec={sec} small />
          {/* a cat crossing the alley (life in the souk) */}
          <g transform={`translate(${kf(g, [5.3, 8.28], [900, 1300], (x) => x)} ${G - 10})`}>
            <ellipse cx={0} cy={-40} rx={60} ry={34} fill="#f0a050" stroke={INK} strokeWidth={5} />
            <circle cx={58} cy={-74} r={28} fill="#f0a050" stroke={INK} strokeWidth={5} />
            <path d="M44,-98 l6,-24 l12,18 M66,-98 l10,-22 l6,22" fill="#f0a050" stroke={INK} strokeWidth={4} />
            <path d={`M-58,-50 q-40,${-40 + Math.sin(g * 6) * 15} -20,-80`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
            {[-30, 30].map((d, i) => <line key={i} x1={d} y1={-14} x2={d + Math.sin(g * 14 + i * 3) * 12} y2={8} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}
          </g>
          <Guy ch={YAS} t={t} x={560} y={groundY(1.6, G + 30)} s={1.6} facing={1} look={0.5}
            expr={(tt) => pick<Expr>(tt / 30 + 5.3, [[0, "focus"], [6.15, "happy"]])}
            keys={[K(0, UP), K(0.6, { la1: -175, la2: 0, ra1: 175, ra2: 0 }), K(0.85, { la1: -110, la2: -20, ra1: 110, ra2: 20 }, SNAP)]} />
          <Guy ch={HAM} t={t} x={1640} y={groundY(1.6, G + 30)} s={1.6} facing={-1} seed={5} look={0.5}
            expr={(tt) => pick<Expr>(tt / 30 + 5.3, [[0, "focus"], [7.7, "happy"]])}
            keys={[K(0, { la1: -20, la2: 0, ra1: 20, ra2: 0 }), K(1.7, UP), K(2.3, { la1: -175, la2: 0, ra1: 175, ra2: 0 }), K(2.5, { la1: -40, la2: -60, ra1: 40, ra2: 60 }, SNAP)]} />
        </WideSvg>
      </Cam>
      <Slam sec={g} at={7.08} x={540} y={300} size={112} color="#fff" rot={-3} bg={DUSK}>وجه لوجه</Slam>
    </AbsoluteFill>
  );
};

/* ======================= D. YASSINE: NEON, MUSIC, LOW PRICE 8.28–11.33 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 8.28;
  const G = 1540;
  const beat = Math.abs(Math.sin(g * Math.PI * 1.733));
  const cut = kf(g, [9.65, 9.95], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [8.28, 9.6, 11.33], [540, 560, 520])} cy={kf(g, [8.28, 9.6, 11.33], [880, 980, 1020], OUT)} z={kf(g, [8.28, 9.6, 9.7, 11.33], [1.2, 1.02, 1.1, 1.06], OUT) + beat * 0.012} sec={sec}
        r={Math.sin(g * 3.4) * 2} shake={g > 9.62 && g < 9.8 ? 10 : 0}>
        <Svg>
          <SoukBack w={W} G={G} sec={sec} sky={["#3a1f4d", "#7a3a6d"]} night={1} />
          <OliveStall x={540} y={G} name="زيتون ياسين" awn={[RED, "#fff"]} wall="#f1c9a5" neon={1} sec={sec} />
          <Lights x1={-40} x2={1120} y={560} sag={60} t={g * 30} n={14} />
          <Speaker x={140} y={G - 140} s={1.0} sec={g} />
          <Speaker x={940} y={G - 140} s={1.0} sec={g + 0.3} />
          <Guy ch={YAS} t={t} x={540} y={groundY(1.75, G + 30)} s={1.75} facing={1} look={0}
            expr={(tt) => pick<Expr>(tt / 30 + 8.28, [[0, "happy"], [9.7, "evil"]])}
            talk={(tt) => { const x = tt / 30 + 8.28; return x > 8.3 && x < 9.4; }}
            keys={Array.from({ length: 10 }, (_, i) => K(i * 0.3, i % 2 ? { la1: -150, la2: -30, ra1: 40, ra2: 80, lean: 6 } : { la1: -40, la2: -80, ra1: 150, ra2: 30, lean: -6 }))}
            mod={(tt, p) => ({ ...p, y: p.y - Math.abs(Math.sin(tt * 0.18)) * 14 })} />
          {/* price: 25 → 15 */}
          <PriceTag x={270} y={kf(g, [8.4, 8.7], [300, 1000], OUT)} s={1.05} r={-8} text="25 درهم" c="#fff" />
          {cut > 0 && <line x1={120} y1={1015} x2={120 + 300 * cut} y2={980} stroke={RED} strokeWidth={16} strokeLinecap="round" />}
          <PriceTag x={820} y={kf(g, [9.65, 9.95], [300, 1030], OUT)} s={g > 9.65 ? 1.25 * pop(g, 9.65) : 0} r={8} text="15 درهم" c={SAFFRON} />
        </Svg>
      </Cam>
      <Slam sec={g} at={8.33} x={540} y={250} size={104} color="#fff" rot={-3} bg={NEON}>بلاكة… موسيقى…</Slam>
    </AbsoluteFill>
  );
};

/* ======================= E. THE SCALE LIES 11.33–14.05 ======================= */
const SE: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 11.33;
  const xr = kf(g, [12.5, 12.75], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [11.33, 12.5, 14.05], [1000, 940, 900], OUT)} z={kf(g, [11.33, 12.45, 12.55, 14.05], [1.0, 1.08, 1.2, 1.24], OUT)} sec={sec} shake={g > 12.5 && g < 12.75 ? 14 : 0} r={kf(g, [12.5, 14.05], [0, 3])}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#1a1022" />
          <Rays sec={sec} a="#3a1430" b="#1a1022" o={1} cy={900} speed={8} />
          <circle cx={540} cy={900} r={520} fill={g > 12.5 ? RED : SAFFRON} opacity={0.12 + (g > 12.5 ? 0.06 * Math.sin(g * 12) : 0)} />
          <DialScale x={640} y={1320} s={1.35} shown="1.000 KG" needle={kf(g, [11.33, 11.8], [0, 0.5], OUT) + Math.sin(g * 20) * 0.01} load={kf(g, [11.33, 11.7], [0, 1], OUT)} real="900g" xray={xr} />
          {/* hidden thumb pressing the pan */}
          <g opacity={xr}>
            <ellipse cx={410} cy={1320 - 1.35 * 430} rx={50} ry={30} fill="#ffd6b0" stroke={INK} strokeWidth={6} />
            <circle cx={410} cy={1320 - 1.35 * 430} r={95} fill="none" stroke="#7fd4ff" strokeWidth={10} strokeDasharray="20 14" />
          </g>
          <Guy ch={YAS} t={t} x={250} y={1520} s={1.8} facing={1} look={0.9}
            expr={(tt) => pick<Expr>(tt / 30 + 11.33, [[0, "evil"], [12.55, "scared"]])}
            keys={[K(0, { ra1: 100, ra2: 40, la1: -30, la2: -100 }), K(1.15, { ra1: 100, ra2: 40, la1: -30, la2: -100 }), K(1.25, { ra1: 60, ra2: 90, la1: -60, la2: -100, head: 10 }, SNAP)]} />
        </Svg>
      </Cam>
      <Slam sec={g} at={12.56} x={540} y={260} size={124} color="#fff" rot={-4} bg={RED}>ناقص!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= F. HAMZA: EXACT + A HANDFUL MORE 14.05–17.12 ======================= */
const SF: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 14.05;
  const G = 1540;
  const pour = g > 15.7;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [14.05, 15.6, 17.12], [520, 560, 600])} cy={kf(g, [14.05, 15.6, 17.12], [1000, 960, 920], OUT)} z={kf(g, [14.05, 14.8, 15.7, 17.12], [1.12, 1.02, 1.06, 1.14], OUT)} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#f6e3b4" />
          <Rays sec={sec} a="#f9edc9" b="#f6e3b4" o={1} cy={700} speed={5} />
          <OliveStall x={540} y={G} name="زيتون حمزة" awn={[OLIVE, SAND]} wall="#e8d3a2" sec={sec} small />
          <rect x={-300} y={G} width={1700} height={600} fill="#b98a5a" />
          <rect x={-300} y={G} width={1700} height={16} fill={INK} />
          <DialScale x={560} y={G - 150} s={0.42} shown="1.000 KG" needle={0.5} load={1} glow={kf(g, [14.85, 15.1], [0, 1])} />
          <Guy ch={HAM} t={t} x={330} y={groundY(1.7, G + 30)} s={1.7} facing={1} seed={5} look={0.7}
            expr={(tt) => pick<Expr>(tt / 30 + 14.05, [[0, "neutral"], [14.85, "happy"]])}
            keys={[K(0, { ra1: 60, ra2: 60, la1: -30, la2: -60 }), K(1.5, { ra1: 60, ra2: 60, la1: -30, la2: -60 }), K(1.7, { ra1: 130, ra2: 30, la1: -30, la2: -60, lean: 8 }, SNAP), K(2.3, { ra1: 100, ra2: -20, la1: -30, la2: -60, lean: 10 })]}>
            {(j) => (g > 15.6 && g < 16.3 ? <OliveBowl x={j.rHand[0] + 20} y={j.rHand[1]} s={0.35} c={TERRA} /> : null)}
          </Guy>
          <Guy ch={C1} t={t} x={790} y={groundY(1.55, G + 30)} s={1.55} facing={-1} seed={7} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 14.05, [[0, "neutral"], [16.2, "happy"]])}
            keys={[K(0, { la1: -60, la2: -60, ra1: 20 })]}>
            {(j) => <Mika x={j.lHand[0]} y={j.lHand[1] + 70} s={0.8} />}
          </Guy>
          {pour && Array.from({ length: 8 }, (_, i) => {
            const k = Math.min(1, Math.max(0, (g - 15.75 - i * 0.07) / 0.5));
            if (k <= 0 || k >= 1) return null;
            return <Olive key={i} x={interpolate(k, [0, 1], [500, 690])} y={interpolate(k, [0, 0.4, 1], [1080, 960, 1280])} s={1.2} r={k * 400} black={i % 3 === 0} />;
          })}
          {g > 15.72 && (
            <text x={640} y={kf(g, [15.72, 16.2], [1060, 990], OUT)} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={110} fill={GREEN} stroke={INK} strokeWidth={10} paintOrder="stroke" direction="rtl" transform={`rotate(-6 560 860)`}>+ حفنة</text>
          )}
        </Svg>
      </Cam>
      <Slam sec={g} at={14.87} x={540} y={270} size={112} color="#fff" rot={-3} bg={OLIVE2}>ميزان مضبوط</Slam>
    </AbsoluteFill>
  );
};

/* ======================= G. THE CROWD vs. ALONE 17.12–20.05 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 17.12;
  const G = 1520;
  const WW = 2100;
  const crowd = [C2, C3, C4, C5, C1];
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [17.12, 18.4, 19.1, 20.05], [520, 600, 1560, 1600], OUT)} cy={kf(g, [17.12, 20.05], [1000, 1060])} z={kf(g, [17.12, 18.6, 19.2, 20.05], [1.05, 1.0, 1.08, 1.18], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <SoukBack w={WW} G={G} sec={sec} sky={["#ff9e6d", "#ffd99a"]} />
          <OliveStall x={540} y={G} name="زيتون ياسين" awn={[RED, "#fff"]} wall="#f1c9a5" neon={1} sec={sec} s={0.95} />
          <OliveStall x={1600} y={G} name="زيتون حمزة" awn={[OLIVE, SAND]} wall="#e8d3a2" sec={sec} small s={0.95} dim={0.6} />
          <Cobweb x={1360} y={G - 830} s={0.9} k={kf(g, [18.9, 19.8], [0, 1])} />
          {crowd.map((c, i) => (
            <Guy key={i} ch={c} t={t} x={260 + i * 130} y={groundY(1.35, G + 40 + (i % 2) * 20)} s={1.35} facing={i % 2 ? -1 : 1} seed={10 + i} look={0.6}
              expr="happy" keys={[K(0, i % 2 ? { ra1: 150, ra2: 20 } : { la1: -150, la2: -20 })]}
              mod={(tt, p) => ({ ...p, y: p.y - Math.abs(Math.sin(tt * 0.22 + i)) * 26 })}>
              {(j) => (i % 2 ? <Mika x={j.lHand[0]} y={j.lHand[1] + 60} s={0.6} /> : null)}
            </Guy>
          ))}
          <Guy ch={YAS} t={t} x={540} y={groundY(1.4, G - 120)} s={1.4} facing={1} look={0} expr="happy"
            keys={Array.from({ length: 8 }, (_, i) => K(i * 0.35, i % 2 ? { ra1: 160, ra2: 10, la1: -40 } : { ra1: 120, ra2: 40, la1: -40 }))} />
          {/* rolling olive, the only visitor */}
          <Olive x={kf(g, [18.9, 20.05], [1900, 1700], (x) => x)} y={G - 18} s={1.4} r={-g * 400} />
          <Guy ch={HAM} t={t} x={1600} y={G - 200} s={1.6} facing={-1} seed={5} look={-0.3} base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 17.12, [[0, "worried"], [19.0, "sad"]])}
            keys={[K(0, { ...SIT, ra1: 150, ra2: 140, la1: -30, la2: -60, head: 14 })]} />
          <rect x={1500} y={G - 120} width={200} height={120} fill="#7a4a2a" stroke={INK} strokeWidth={6} />
        </WideSvg>
      </Cam>
      <Slam sec={g} at={18.97} x={540} y={300} size={110} color="#fff" rot={-3} bg={DUSK}>بوحدو…</Slam>
    </AbsoluteFill>
  );
};

/* ======================= H. YASSINE LAUGHS 20.05–23.20 ======================= */
const SH: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 20.05;
  const G = 1600;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [20.05, 23.2], [520, 560])} cy={kf(g, [20.05, 21.0, 23.2], [1000, 940, 900], OUT)} z={kf(g, [20.05, 20.95, 21.05, 23.2], [1.1, 1.0, 1.12, 1.18], OUT)} sec={sec}
        r={kf(g, [20.05, 23.2], [-6, -4])} shake={g > 21.0 && g < 21.2 ? 12 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#2a0f2e" />
          <Rays sec={sec} a={NEON} b="#2a0f2e" o={0.45} cy={850} speed={-18} />
          <rect x={-300} y={G} width={1700} height={600} fill="#1a0a1c" />
          {Array.from({ length: 10 }, (_, i) => {
            const k = ((g - 20.05) * 0.8 + i / 10) % 1;
            return <Bill1000 key={i} x={160 + ((i * 97) % 760)} y={1300 - k * 1100} r={k * 400 + i * 30} s={0.9} />;
          })}
          <Guy ch={YAS} t={t} x={540} y={groundY(2.2, G + 30)} s={2.2} facing={1} look={0}
            expr={(tt) => pick<Expr>(tt / 30 + 20.05, [[0, "happy"], [21.0, "evil"]])}
            talk={(tt) => { const x = tt / 30 + 20.05; return x > 20.05 && x < 23.1; }}
            keys={[K(0, { la1: -60, la2: -100, ra1: 60, ra2: 100, head: -14 }), ...Array.from({ length: 6 }, (_, i) => K(0.2 + i * 0.16, { la1: -60, la2: -100, ra1: 60, ra2: 100, head: -14 + (i % 2) * 8, lean: (i % 2) * 6 })),
              K(1.0, { la1: -60, la2: -100, ra1: 60, ra2: 100, head: -10 }), K(1.1, { ra1: 110, ra2: 0, la1: -40, la2: -60, lean: 8 }, SNAP)]}
            mod={(tt, p) => ({ ...p, y: p.y + (tt / 30 < 0.95 ? Math.sin(tt * 1.6) * 6 : 0) })} />
          <LaughBubble x={kf(g, [20.1, 20.4], [540, 300], OUT)} y={560} s={1.4 * pop(g, 20.1) * kf(g, [20.9, 21.0], [1, 0])} text="ههههه" r={-8} />
          <Bubble x={560} y={600} s={pop(g, 21.0) * 0.74} text="الرخيص كيربح!" tail={1} w={360} fill={SAFFRON} size={84} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= I. THE LADY, EVERY WEEK 23.20–26.00 ======================= */
const SI: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 23.2;
  const G = 1500;
  const WW = 1500;
  // she shuttles: left stall ↔ right stall, each week
  const ph = Math.max(0, (g - 23.25) / 0.68);
  const leg = Math.floor(ph);
  const u = ph - leg;
  const toRight = leg % 2 === 0;
  const lx = toRight ? interpolate(u, [0, 1], [330, 1170]) : interpolate(u, [0, 1], [1170, 330]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [23.2, 26.0], [740, 760])} cy={kf(g, [23.2, 26.0], [1060, 1000])} z={kf(g, [23.2, 24.3, 26.0], [1.15, 1.0, 1.06], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <SoukBack w={WW} G={G} sec={sec} sky={["#7aa7c7", "#e9d8b0"]} />
          <OliveStall x={330} y={G} name="ياسين" awn={[RED, "#fff"]} wall="#f1c9a5" neon={1} sec={sec} s={0.62} small />
          <OliveStall x={1170} y={G} name="حمزة" awn={[OLIVE, SAND]} wall="#e8d3a2" sec={sec} s={0.62} small />
          <Guy ch={LADY} t={t} x={lx} y={groundY(1.6, G + 30)} s={1.6} facing={toRight ? 1 : -1} seed={21} look={0.7}
            expr={(tt) => pick<Expr>(tt / 30 + 23.2, [[0, "focus"]])}
            keys={[K(0, { la1: -40, la2: -60, ra1: 20 })]}
            mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.34) })}>
            {(j) => <g><Mika x={j.rHand[0]} y={j.rHand[1] + 60} s={0.55} tag={leg % 2 ? "Y" : "H"} tagC={leg % 2 ? RED : GREEN} /></g>}
          </Guy>
          {/* mystery mark */}
          <text x={lx} y={1020 + Math.sin(g * 6) * 10} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={130} fill={SAFFRON} stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={kf(g, [23.4, 23.6], [0, 1])}>؟</text>
        </WideSvg>
      </Cam>
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <Calendar x={540} y={kf(g, [23.2, 23.5], [-200, 470], OUT)} s={0.9} page={kf(g, [24.3, 25.9], [2, 5], (x) => x)} label="كل سيمانة" />
      </svg>
      <NameTag sec={g} at={23.22} until={24.25} text="وحدة السيدة…" c="#6a4fb0" y={260} />
    </AbsoluteFill>
  );
};

/* ======================= J. THE ORDER 26.00–29.00 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 26.0;
  const big = g > 26.75;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [26.0, 29.0], [960, 900])} z={kf(g, [26.0, 26.75, 26.85, 29.0], [1.0, 1.02, 1.12, 1.16], OUT)} sec={sec} shake={(g > 26.75 && g < 26.95) || (g > 27.5 && g < 27.7) ? 16 : 0} r={kf(g, [26.75, 29.0], [0, 2])}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={big ? "#3a2a10" : DUSK} />
          {big && <Rays sec={sec} a={SAFFRON} b="#3a2a10" o={0.55} cy={820} speed={12} />}
          <OrderSheet x={560} y={kf(g, [26.0, 26.75, 27.0], [1500, 1350, 820], OUT)} s={kf(g, [26.0, 26.75, 27.0], [0.4, 0.45, 1.05], OUT)} r={kf(g, [26.75, 27.0], [-20, -4], OUT)} stamp={kf(g, [27.5, 27.75], [0, 1])} glow={big ? 1 : 0} />
          {!big && (
            <Guy ch={LADY} t={t} x={850} y={1560} s={2.1} facing={-1} seed={21} look={0.8} expr="relief"
              keys={[K(0, { ra1: 60, ra2: 70, la1: -30 }), K(0.5, { ra1: 100, ra2: 10, la1: -30 }, SNAP)]} />
          )}
          <Guy ch={HAM} t={t} x={big ? 240 : 250} y={1560} s={2.1} facing={1} seed={5} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 26.0, [[0, "neutral"], [26.8, "shock"], [28.2, "happy"]])}
            keys={[K(0, {}), K(0.75, {}), K(0.85, SHOCK, SNAP), K(2.1, SHOCK), K(2.3, UP, SNAP)]} />
          {big && [0, 1, 2, 3, 4, 5].map((i) => {
            const k = ((g - 26.8) * 0.7 + i / 6) % 1;
            return <circle key={i} cx={560 + Math.cos(i * 1.1) * 380 * k} cy={820 + Math.sin(i * 1.1) * 420 * k} r={10 * (1 - k)} fill="#fff" />;
          })}
        </Svg>
      </Cam>
      <Slam sec={g} at={27.47} x={540} y={250} size={130} color={SAFFRON} rot={-4}>أوطيل كامل!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= K. AT HOME, SHE WEIGHED EVERYTHING 29.00–31.25 ======================= */
const SK: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 29.0;
  const G = 1500;
  const second = g > 30.1;
  return (
    <AbsoluteFill style={{ filter: "saturate(0.85) hue-rotate(-8deg)" }}>
      <Cam cx={kf(g, [29.0, 31.25], [600, 560])} cy={kf(g, [29.0, 31.25], [1000, 940])} z={kf(g, [29.0, 31.25], [1.15, 1.25], OUT)} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#1d2a4a" />
          {/* kitchen wall tiles */}
          {Array.from({ length: 12 }, (_, r) => Array.from({ length: 10 }, (_, c) => (
            <rect key={`${r}${c}`} x={-200 + c * 150} y={200 + r * 110} width={146} height={106} fill={(r + c) % 2 ? "#26365e" : "#22315a"} />
          )))}
          <rect x={640} y={330} width={320} height={260} fill="#0f1730" stroke={INK} strokeWidth={10} />
          <Moon x={880} y={420} r={50} />
          <line x1={800} y1={330} x2={800} y2={590} stroke={INK} strokeWidth={8} />
          <g transform={`translate(330 260)`}>
            <line x1={0} y1={-300} x2={0} y2={0} stroke={INK} strokeWidth={5} />
            <path d="M-80,0 L80,0 L50,60 L-50,60 Z" fill={SAFFRON} stroke={INK} strokeWidth={6} />
            <ellipse cx={0} cy={300} rx={340} ry={260} fill="#fff6c8" opacity={0.12} />
          </g>
          <rect x={-300} y={G} width={1700} height={600} fill="#6b4a32" stroke={INK} strokeWidth={8} />
          <rect x={100} y={G - 20} width={880} height={30} fill="#8a6040" stroke={INK} strokeWidth={6} />
          <KitchenScale x={640} y={G - 20} s={1.2} text={second ? "1050g" : g > 29.35 ? "900g" : "0g"} />
          <Mika x={640} y={G - 220} s={1.0} tag={second ? "H" : "Y"} tagC={second ? GREEN : RED} r={second ? 2 : -2} />
          <Notebook x={920} y={G - 140} s={0.75} r={-10} lines={kf(g, [29.4, 31.2], [0, 5], (x) => x)} />
          <Guy ch={LADY} t={t} x={300} y={groundY(1.8, G + 30)} s={1.8} facing={1} seed={21} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 29.0, [[0, "focus"], [29.4, "worried"], [30.15, "happy"]])}
            keys={[K(0, { ra1: 90, ra2: 60, la1: -30, la2: -60 }), ...Array.from({ length: 5 }, (_, i) => K(0.3 + i * 0.4, { ra1: 90 + (i % 2) * 10, ra2: 60, la1: -30, la2: -60, lean: 6 }))]} />
          <text x={640} y={G - 420} textAnchor="middle" fontFamily="Anton" fontSize={110} fill={second ? GREEN : RED} stroke={INK} strokeWidth={9} paintOrder="stroke" opacity={g > 29.35 ? 1 : 0}
            transform={`scale(1)`}>{second ? "+50g" : "-100g"}</text>
        </Svg>
      </Cam>
      <NameTag sec={g} at={29.03} text="فالدار…" c="#2f4a8a" y={260} />
    </AbsoluteFill>
  );
};

/* ======================= L. THE LEDGER + A SHUTTER 31.25–34.95 ======================= */
const SL: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 31.25;
  const G = 1540;
  const close = kf(g, [33.6, 34.0], [0, 1], (x) => x * x);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [31.25, 33.3, 34.95], [760, 820, 1040], OUT)} z={kf(g, [31.25, 33.3, 34.95], [1.08, 1.0, 1.05], OUT)} sec={sec} shake={g > 34.0 && g < 34.25 ? 16 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#2b1f14" />
          <Rays sec={sec} a="#3a2a1a" b="#2b1f14" o={1} cy={700} speed={6} />
          <Ledger x={540} y={kf(g, [31.25, 31.6], [1200, 700], OUT)} s={0.98} r={-2} rows={kf(g, [31.4, 32.8], [0, 5], (x) => x)} hl={1} />
          {g > 31.3 && g < 32.85 && <rect x={570} y={350} width={430} height={720} rx={20} fill="none" stroke={RED} strokeWidth={12} opacity={0.8} />}
          {g > 32.85 && <rect x={80} y={350} width={430} height={720} rx={20} fill="none" stroke={GREEN} strokeWidth={12} opacity={0.8} />}
          {/* below: the two stalls, months later */}
          <OliveStall x={290} y={G + 100} name="ياسين" awn={[RED, "#fff"]} wall="#c9b39a" sec={sec} s={0.5} small shut={close} rent={g > 34.0 ? pop(g, 34.0) : 0} dim={close} />
          <OliveStall x={800} y={G + 100} name="حمزة" awn={[OLIVE, SAND]} wall="#e8d3a2" sec={sec} s={0.5} small />
          <circle cx={800} cy={G - 200} r={kf(g, [33.4, 34.9], [0, 260])} fill={SAFFRON} opacity={0.18} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= M. MESSAGE: THE SCALE WEIGHS YOU 34.95–40 ======================= */
const SM: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 34.95;
  const tilt = kf(g, [34.95, 36.0, 36.8, 37.1], [0, -0.15, -0.15, 1], (x) => x) ; // >0: right side (honest) heavier
  const a = tilt * 16;
  const rad = (a * Math.PI) / 180;
  const L = 340;
  const cx = 540, cy = 640;
  const lx = cx - Math.cos(rad) * L, ly = cy - Math.sin(rad) * L;
  const rx = cx + Math.cos(rad) * L, ry = cy + Math.sin(rad) * L;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [34.95, 36.8, 40], [880, 900, 860], OUT)} z={kf(g, [34.95, 36.75, 36.85, 40], [1.12, 1.0, 1.08, 1.04], OUT)} sec={sec} shake={g > 36.8 && g < 37.05 ? 14 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={OLIVED} />
          <Rays sec={sec} a="#3a4d1a" b={OLIVED} o={1} cy={640} speed={5} />
          <circle cx={540} cy={640} r={kf(g, [34.95, 40], [180, 360])} fill={SAFFRON} opacity={0.14} />
          {/* stand */}
          <rect x={518} y={640} width={44} height={760} fill="#c9a14a" stroke={INK} strokeWidth={8} />
          <path d="M360,1440 L720,1440 L660,1380 L420,1380 Z" fill="#c9a14a" stroke={INK} strokeWidth={8} />
          <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={INK} strokeWidth={30} strokeLinecap="round" />
          <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#e3bd5f" strokeWidth={18} strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={34} fill="#e3bd5f" stroke={INK} strokeWidth={8} />
          {/* left pan: Yassine, light */}
          <g transform={`translate(${lx} ${ly})`}>
            <path d="M0,0 L-120,300 M0,0 L120,300" stroke={INK} strokeWidth={6} />
            <path d="M-170,300 Q0,380 170,300 Z" fill="#c9a14a" stroke={INK} strokeWidth={8} />
          </g>
          <Guy ch={YAS} t={t} x={lx} y={ly + 300 - 92.5 * 1.15 - 10} s={1.15} facing={1} look={0.5}
            expr={(tt) => pick<Expr>(tt / 30 + 34.95, [[0, "worried"], [36.85, "shock"], [37.6, "sad"]])}
            keys={[K(0, { la1: -30, la2: -100, ra1: 30, ra2: 100 }), K(1.9, { la1: -30, la2: -100, ra1: 30, ra2: 100 }), K(2.0, SHOCK, SNAP), K(2.8, { la1: -15, la2: 10, ra1: 15, ra2: -10, head: 18 })]} />
          {/* right pan: Hamza + olives, heavy */}
          <g transform={`translate(${rx} ${ry})`}>
            <path d="M0,0 L-120,300 M0,0 L120,300" stroke={INK} strokeWidth={6} />
            <path d="M-170,300 Q0,380 170,300 Z" fill="#c9a14a" stroke={INK} strokeWidth={8} />
            <OliveBowl x={90} y={290} s={0.45} c={TERRA} black />
          </g>
          <Guy ch={HAM} t={t} x={rx - 30} y={ry + 300 - 92.5 * 1.15 - 10} s={1.15} facing={-1} seed={5} look={0.5}
            expr={(tt) => pick<Expr>(tt / 30 + 34.95, [[0, "neutral"], [36.85, "happy"]])}
            keys={[K(0, {}), K(1.9, {}), K(2.05, OPEN, SNAP)]} />
          <text x={lx} y={ly + 470} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill="#ffb4a8" stroke={INK} strokeWidth={8} paintOrder="stroke" direction="rtl" opacity={kf(g, [37.1, 37.3], [0, 1])}>الغش</text>
          <text x={rx} y={ry + 470} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill="#d9f2a0" stroke={INK} strokeWidth={8} paintOrder="stroke" direction="rtl" opacity={kf(g, [37.1, 37.3], [0, 1])}>الثقة</text>
        </Svg>
      </Cam>
      <Slam sec={g} at={36.82} x={540} y={240} size={118} color="#fff" rot={-3} bg={TERRA}>كيوزنك نتا!</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.7, SA], [2.7, 5.3, SB], [5.3, 8.28, SC], [8.28, 11.33, SD], [11.33, 14.05, SE], [14.05, 17.12, SF], [17.12, 20.05, SG],
  [20.05, 23.2, SH], [23.2, 26.0, SI], [26.0, 29.0, SJ], [29.0, 31.25, SK], [31.25, 34.95, SL], [34.95, 40, SM],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 2.75], ["l3", 5.3], ["l4", 8.28], ["l5", 11.33], ["l6", 14.05], ["l7", 17.12], ["l8", 20.05], ["l9", 23.2], ["l10", 26.0], ["l11", 29.0], ["l12", 31.25], ["l13", 34.95], ["l14", 36.8],
];
const VOD: Record<string, number> = { l1: 2.6, l2: 2.45, l3: 2.88, l4: 2.95, l5: 2.6, l6: 2.95, l7: 2.81, l8: 3.03, l9: 2.54, l10: 2.9, l11: 2.15, l12: 3.18, l13: 1.74, l14: 1.23 };

export const MIZ_PHRASES: Phrase[] = [
  { a: 0.05, b: 0.85, text: "نفس الفلوس…", hl: ["الفلوس…"], big: true },
  { a: 1.01, b: 2.62, text: "علاش واحد سد، والآخر كبر؟", hl: ["سد،", "كبر؟"], big: true },
  { a: 2.75, b: 3.57, text: "ياسين وحمزة،", hl: ["ياسين", "وحمزة،"] },
  { a: 3.64, b: 5.18, text: "ولاد العم، بنفس الرأسمال.", hl: ["بنفس", "الرأسمال."] },
  { a: 5.3, b: 6.92, text: "حلّو جوج حوانت ديال الزيتون،", hl: ["الزيتون،"] },
  { a: 7.08, b: 8.16, text: "وجه لوجه فالسوق.", hl: ["وجه", "لوجه"] },
  { a: 8.28, b: 9.45, text: "ياسين دار بلاكة كبيرة،", hl: ["بلاكة"] },
  { a: 9.62, b: 11.22, text: "موسيقى، وطيّح الثمن.", hl: ["وطيّح", "الثمن."], big: true },
  { a: 11.33, b: 12.42, text: "ولكن الميزان ديالو؟", hl: ["الميزان"] },
  { a: 12.56, b: 13.92, text: "كينقص شوية فكل كيلو.", hl: ["كينقص"], big: true },
  { a: 14.05, b: 14.47, text: "حمزة؟", hl: ["حمزة؟"], big: true },
  { a: 14.87, b: 15.63, text: "ميزان مضبوط،", hl: ["مضبوط،"] },
  { a: 15.72, b: 17.0, text: "وديما حفنة زيادة.", hl: ["حفنة", "زيادة."], big: true },
  { a: 17.12, b: 18.51, text: "الناس كاملين مشاو عند ياسين…", hl: ["ياسين…"] },
  { a: 18.95, b: 19.93, text: "وحمزة بقا بوحدو.", hl: ["بوحدو."], big: true },
  { a: 20.05, b: 20.93, text: "ياسين كيضحك:", hl: ["كيضحك:"] },
  { a: 21.0, b: 23.08, text: "الناس كيبغيو الرخيص، ماشي الصحة!", hl: ["الرخيص،"] },
  { a: 23.2, b: 24.06, text: "غير وحدة السيدة،", hl: ["السيدة،"] },
  { a: 24.34, b: 25.74, text: "كل سيمانة كتشري من بجوج.", hl: ["سيمانة", "بجوج."] },
  { a: 26.0, b: 26.6, text: "شي نهار،", hl: [] },
  { a: 26.77, b: 27.4, text: "جابت لحمزة", hl: ["لحمزة"] },
  { a: 27.46, b: 28.9, text: "طلبية ديال أوطيل كامل!", hl: ["طلبية", "أوطيل"], big: true },
  { a: 29.0, b: 31.15, text: "طلعات كتوزن فالدار كل ميكة شراتها.", hl: ["كتوزن", "ميكة"] },
  { a: 31.25, b: 32.75, text: "عند ياسين ديما ناقصة…", hl: ["ناقصة…"], big: true },
  { a: 32.85, b: 34.43, text: "وعند حمزة ديما زايدة.", hl: ["زايدة."], big: true },
  { a: 34.95, b: 36.69, text: "الميزان اللي كتغش بيه الناس…", hl: ["الميزان", "كتغش"], big: true },
  { a: 36.8, b: 38.4, text: "هو اللي كيوزنك نتا.", hl: ["كيوزنك", "نتا."], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.05, "sfx/slam", 0.35), S(0.05, "sfx/kaching", 0.3), ...[0.1, 0.25, 0.4, 0.55].map((x) => S(x, "sfx/swish", 0.12)), S(1.0, "sfx/stinger", 0.3), S(1.02, "sfx/slam", 0.35),
  S(2.7, "sfx/whoosh", 0.3), S(2.78, "sfx/pop", 0.3), S(3.2, "sfx/pop", 0.3), S(3.64, "sfx/ding", 0.3), S(3.66, "sfx/slam", 0.25),
  S(5.3, "sfx/swish", 0.25), S(5.55, "sfx/riser", 0.15), S(5.6, "sfx/chains", 0.25), S(7.08, "sfx/slam", 0.3), S(7.1, "sfx/chains", 0.25),
  S(8.28, "sfx/whoosh", 0.3), S(8.33, "sfx/slam", 0.3), S(8.45, "sfx/pop", 0.25), S(9.65, "sfx/scribble", 0.3), S(9.75, "sfx/kaching", 0.35), S(9.8, "sfx/boing", 0.2),
  S(11.33, "sfx/swirl", 0.25), S(11.4, "sfx/clink", 0.3), S(12.5, "sfx/buzz", 0.35), S(12.56, "sfx/slam", 0.35), S(12.6, "sfx/stinger", 0.2),
  S(14.05, "sfx/whoosh", 0.25), S(14.87, "sfx/ding", 0.35), S(14.9, "sfx/slam", 0.22), ...Array.from({ length: 8 }, (_, i) => S(15.78 + i * 0.07, "sfx/clink", 0.12)), S(15.75, "sfx/gold", 0.3),
  S(17.12, "sfx/whoosh_long", 0.25), S(18.95, "sfx/thud", 0.3), S(18.97, "sfx/slam", 0.25), S(19.3, "sfx/swirl", 0.15),
  S(20.05, "sfx/swish", 0.3), S(20.1, "sfx/pop", 0.3), S(21.0, "sfx/pop", 0.3), S(21.02, "sfx/kaching", 0.3),
  S(23.2, "sfx/swirl", 0.25), S(23.22, "sfx/pop", 0.25), ...Array.from({ length: 8 }, (_, i) => S(23.3 + i * 0.17, "fx/step", 0.15)), ...[24.3, 24.85, 25.4].map((x) => S(x, "sfx/page", 0.3)),
  S(26.0, "sfx/whoosh", 0.3), S(26.75, "sfx/impact", 0.45), S(26.8, "sfx/riser", 0.15), S(27.47, "sfx/slam", 0.35), S(27.5, "sfx/stamp", 0.45), S(27.55, "sfx/gold", 0.3),
  S(29.0, "sfx/swirl", 0.25), S(29.35, "sfx/ding", 0.25), S(30.1, "sfx/ding", 0.3), ...Array.from({ length: 5 }, (_, i) => S(29.5 + i * 0.35, "sfx/scribble", 0.12)),
  S(31.25, "sfx/page", 0.4), S(31.3, "sfx/buzz", 0.2), S(32.85, "sfx/ding", 0.3), S(33.6, "sfx/chains", 0.3), S(34.0, "sfx/crash", 0.35), S(34.02, "sfx/stamp", 0.3),
  S(34.95, "sfx/whoosh_long", 0.3), S(36.82, "sfx/slam", 0.35), S(36.85, "sfx/thud", 0.4), S(37.1, "sfx/gold", 0.3), S(39.3, "sfx/ding", 0.25),
];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const Mizan: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <AwningDrop at={2.7} a={RED} b="#fff" />
    <Whip at={5.3} dir={1} />
    <Flash at={8.28} color={NEON} dur={0.3} />
    <Iris at={11.33} x={560} y={1000} color="#1a1022" />
    <OliveRain at={14.05} />
    <Wipe at={17.12} color={OLIVED} edge={SAFFRON} dir={-1} />
    <Flash at={20.05} color="#fff" dur={0.22} />
    <AwningDrop at={23.2} a={OLIVE} b={SAND} />
    <Flash at={26.0} color={SAFFRON} dur={0.3} />
    <Iris at={29.0} x={640} y={1300} color="#0f1730" />
    <Whip at={31.25} dir={-1} />
    <OliveRain at={34.95} />
    <Captions phrases={MIZ_PHRASES} y={CAP_Y} />
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    <Sequence from={Math.round(38.6 * FPS)}>
      <div style={{ position: "absolute", left: 340, top: 1640, width: 400, height: 116, borderRadius: 24, background: "rgba(20,28,8,0.9)" }} />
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
  </AbsoluteFill>
);

/** cover / thumbnail (still): huge shocked face, lying scale, flying bills, hook text in the middle */
export const MizanCover: React.FC = () => (
  <AbsoluteFill style={{ background: DUSK }}>
    <Svg>
      <rect x={0} y={0} width={540} height={H} fill={TERRA2} />
      <rect x={540} y={0} width={540} height={H} fill={OLIVED} />
      <Rays sec={0.3} a="#000" b="#fff" o={0.08} cy={1250} />
      <circle cx={540} cy={1250} r={560} fill={SAFFRON} opacity={0.1} />
      <Guy ch={YAS} t={10} x={540} y={2230} s={5.6} look={0.2} expr="shock" keys={[K(0, { ...SHOCK, head: -6 })]} mod={(tt, p) => p} />
      <DialScale x={830} y={600} s={0.6} shown="1.000 KG" needle={0.5} load={1} real="900g" xray={1} />
      {[[150, 300, -30], [130, 1300, 20], [960, 1250, 40]].map(([x, y, r], i) => <Bill1000 key={i} x={x} y={y} r={r} s={1.3} />)}
    </Svg>
    <div dir="rtl" style={{ position: "absolute", left: 20, right: 20, top: 640, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 190, lineHeight: 1.18, color: "#fff",
      WebkitTextStroke: `20px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.5)" }}>
      <div>الميزان</div>
      <div style={{ color: SAFFRON, fontSize: 176 }}>فضح ولد</div>
      <div><span style={{ background: RED, padding: "0 40px", borderRadius: 30, border: `10px solid ${INK}` }}>عمو!</span></div>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
