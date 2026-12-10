import React from "react";
import { AbsoluteFill, Audio, Easing, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import { Coin } from "../salary/Props";
import { Lights, CafeTable } from "../sahab/Props";
import { Key, Lamp, Medina, Shop, LaughBubble } from "../karrossa/Props";
import { Zellige } from "../alf/Props";
import { BigX } from "../tayha/Props";
import { Moon, Stars } from "../tasleef/Props";
import { Balance, BANK, BankCounter, BankSet, Basket, Bill500, CARAMEL, CHOC, CHOC2, Contacts, CREAM, GOLD, Kenash, OrderPhone, Oven, PIST, PriceTag, RASP, SKY, ThoughtCloud, Tray } from "./Props";

/** «الكناش» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps. Money/trade: starting from zero with 500 DH… */
export const KEN_DURATION = 40 * FPS;
const A = "kennach";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const YOU: Ch = { shirt: RASP, pants: "#2b2240", acc: ["hair"] };
const BNK: Ch = { shirt: BANK, pants: "#18233d", acc: ["glasses", "tie"] };
const NB1: Ch = { shirt: "#c98a3a", pants: "#3b2f2a", acc: ["mustache", "cap"] };
const NB2: Ch = { shirt: "#6a8f5a", pants: "#2c3328", acc: ["beard"] };
const FR1: Ch = { shirt: SKY, pants: "#24304a", acc: ["cap"] };
const FR2: Ch = { shirt: PIST, pants: "#2f3b25", acc: ["mustache"] };
const CROWD: Ch[] = [
  { shirt: "#ff8c1a", pants: "#2b2433", acc: ["hair"] }, { shirt: SKY, pants: "#24304a", acc: ["glasses"] }, { shirt: "#9d7bff", pants: "#2b2240", acc: ["hood"] },
  { shirt: PIST, pants: "#2f3b25", acc: ["mustache"] }, { shirt: "#ffd23f", pants: "#3b2f2a", acc: ["cap"] }, { shirt: "#2ec4b6", pants: "#1d2b4f", acc: ["beard"] },
  { shirt: "#ff5d8f", pants: "#2b2433", acc: ["hair", "glasses"] }, { shirt: "#c98a3a", pants: "#3b2f2a", acc: ["mustache", "cap"] }, { shirt: "#7fd18b", pants: "#24304a", acc: ["hood"] },
  { shirt: "#e8336d", pants: "#18233d", acc: ["hair"] },
];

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
const THINK = { ra1: 150, ra2: 120, la1: -30, la2: 40, head: -8 };
const pop = (sec: number, at: number) => interpolate(sec - at, [0, 0.12, 0.2], [0, 1.12, 1], cl);

const Guy: React.FC<{ ch: Ch; t: number; x: number; y: number; s?: number; facing?: number; seed?: number; expr: Expr | ((tt: number) => Expr); talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; base?: Partial<Pose>; mod?: (tt: number, p: Pose) => Pose; look?: number | ((tt: number) => number); opacity?: number; children?: (j: any) => React.ReactNode }> = ({
  ch, t, x, y, s = 1.9, facing = 1, seed = 1, expr, talk, keys, base, mod, look = 0.8, opacity, children,
}) => (
  <Toon t={t} s={s} shirt={ch.shirt} pants={ch.pants} acc={ch.acc} base={{ x, y, ...base }} facing={facing} seed={seed} expr={expr} talk={talk} look={look} keys={keys} opacity={opacity} mod={mod ?? ((tt, p) => breathe(tt, p, seed))}>
    {children ? (j) => children(j) : undefined}
  </Toon>
);

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; rot?: number; font?: string; until?: number; bg?: string; children: React.ReactNode }> = ({ sec, at, x, y, size, color = GOLD, rot = -4, font, until, bg, children }) => {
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

const NameTag: React.FC<{ sec: number; at: number; until?: number; text: string; c: string; y?: number }> = ({ sec, at, until, text, c, y = 300 }) => {
  if (sec < at || (until !== undefined && sec > until)) return null;
  return (
    <div dir="rtl" style={{ position: "absolute", left: 540, top: y, transform: `translate(-50%,-50%) scale(${pop(sec, at)}) rotate(-3deg)`, background: c, border: `9px solid ${INK}`, borderRadius: 40,
      padding: "4px 50px", fontFamily: FONT_AR.title, fontSize: 120, color: "#fff", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", boxShadow: "0 12px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>{text}</div>
  );
};

const WideSvg: React.FC<{ w: number; children: React.ReactNode }> = ({ w, children }) => (
  <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);

/** NEW transition: a pastry-tray disc spins across and covers the frame */
const DoughRoll: React.FC<{ at: number; dur?: number; color?: string }> = ({ at, dur = 0.55, color = CARAMEL }) => {
  const sec = useCurrentFrame() / FPS;
  const k = interpolate(sec, [at - dur / 2, at + dur / 2], [0, 1], { ...cl, easing: Easing.bezier(0.7, 0, 0.3, 1) });
  if (k <= 0 || k >= 1) return null;
  const x = interpolate(k, [0, 1], [-1500, W + 1500]);
  return (
    <Svg>
      <g transform={`translate(${x} 960) rotate(${k * 540})`}>
        <circle r={1450} fill={color} stroke={INK} strokeWidth={20} />
        <circle r={1250} fill="#f3d29a" />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={Math.cos(i) * 700} cy={Math.sin(i * 1.7) * 700} r={70} fill="#e9b86c" stroke={INK} strokeWidth={8} />)}
      </g>
    </Svg>
  );
};

/** NEW transition: shop shutter slams down and rolls up */
const Shutter: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.5 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d < dur / 2 ? Easing.bezier(0.6, 0, 1, 1)(d / (dur / 2)) : 1 - Easing.bezier(0, 0, 0.4, 1)((d - dur / 2) / (dur / 2));
  const h = H * k;
  return (
    <Svg>
      <rect x={0} y={0} width={W} height={h} fill="#9aa4ad" />
      {Array.from({ length: Math.floor(h / 48) }, (_, i) => <line key={i} x1={0} y1={h - 24 - i * 48} x2={W} y2={h - 24 - i * 48} stroke="#6f7a84" strokeWidth={8} />)}
      <rect x={0} y={h - 26} width={W} height={26} fill="#555f68" />
    </Svg>
  );
};

/* ======================= A. HOOK 0–2.95 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  const coins = Array.from({ length: 14 }, (_, i) => {
    const at = 0.05 + (i % 7) * 0.09;
    const d = Math.max(0, sec - at);
    return { x: 80 + ((i * 151) % 920), y: -100 + d * (900 + (i % 4) * 160) + ((i * 71) % 200), r: d * (300 + i * 20), on: sec > at };
  });
  const bs = kf(sec, [0, 0.25, 0.4], [3.0, 0.9, 1.0], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 2.95], [960, 920])} z={kf(sec, [0, 0.22, 1.6, 1.75, 2.95], [1.4, 1.0, 1.04, 1.14, 1.18], OUT)} sec={sec} r={kf(sec, [1.6, 1.75], [0, -3])}
        shake={sec < 0.3 || (sec > 1.6 && sec < 1.85) ? 15 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={CHOC} />
          <Rays sec={sec} a={RASP} b="#5a1430" o={0.5} cy={900} />
          <circle cx={540} cy={900} r={500} fill={GOLD} opacity={0.08} />
          <Guy ch={YOU} t={t} x={540} y={1680} s={5.0} look={kf(sec, [0, 1.0], [0, 0.6])}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.6, "worried"]])}
            keys={[K(0, SHOCK), K(1.55, SHOCK), K(1.7, { ...SHOCK, ra1: 150, ra2: 120, head: -14 }, SNAP)]} />
          {coins.map((c, i) => c.on && <Coin key={i} x={c.x} y={c.y} r={c.r} s={1.6} />)}
          <Bill500 x={540} y={kf(sec, [0, 0.35], [600, 760], OUT)} s={bs * 1.05} r={kf(sec, [0, 2.95], [-14, 6])} />
          {sec > 1.62 && ["؟", "؟"].map((q, i) => (
            <text key={i} x={[230, 860][i]} y={kf(sec, [1.62 + i * 0.12, 1.85 + i * 0.12], [700, 620], OUT)} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={190} fill={GOLD} stroke={INK} strokeWidth={14} paintOrder="stroke"
              opacity={sec > 1.62 + i * 0.12 ? 1 : 0} transform={`rotate(${(i ? 1 : -1) * 14} ${[230, 860][i]} 640)`}>{q}</text>
          ))}
        </Svg>
      </Cam>
      <Slam sec={sec} at={0.05} x={540} y={250} size={150} color="#fff" rot={-5}>غير 500 درهم؟!</Slam>
      <Slam sec={sec} at={1.62} x={540} y={420} size={120} color={GOLD} rot={4}>ومشروع؟!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. THE DREAM 2.95–6.6 ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 2.95;
  const G = 1560;
  const cloud = kf(g, [3.05, 3.35], [0, 1], OUT) * kf(g, [6.0, 6.3], [1, 0.0]);
  const tags: [string, number, number, number, number][] = [["الكرا", 3.7, 300, 1000, -8], ["الآلات", 4.2, 800, 1060, 7], ["الديكور", 4.7, 760, 1200, -5]];
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [2.95, 5.28, 6.6], [560, 600, 560])} cy={kf(g, [2.95, 5.28, 6.6], [980, 920, 940])} z={kf(g, [2.95, 5.2, 5.35, 6.6], [1.0, 1.03, 1.1, 1.12], OUT)} sec={sec}
        shake={g > 5.28 && g < 5.5 ? 14 : 0} r={kf(g, [5.28, 5.4], [0, 2])}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#f7e6cc" />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-300 + i * 200} y={-300} width={100} height={G + 300} fill="#f3dcbc" />)}
          <Zellige y={G - 140} h={110} />
          <rect x={-300} y={G} width={1700} height={600} fill="#b5764a" />
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-300 + i * 160} y={G} width={150} height={18} fill="#a0653d" />)}
          <Guy ch={YOU} t={t} x={300} y={groundY(1.8, G + 30)} s={1.8} facing={1} look={0.6}
            expr={(tt) => pick<Expr>(tt / 30 + 2.95, [[0, "happy"], [4.2, "focus"], [5.28, "shock"], [6.0, "worried"]])}
            keys={[K(0, THINK), K(2.25, THINK), K(2.35, { ...SHOCK, la1: -100 }, SNAP)]} />
          <ThoughtCloud x={640} y={620} s={cloud * 0.95} tailX={-240} tailY={420}>
            <Shop x={0} y={220} s={0.5} name="حلويات يوسف" glow={1} />
            {[[-280, -120], [260, -160], [-230, 150], [270, 120]].map(([x, y], i) => (
              <path key={i} d={`M${x},${y} l10,-30 l10,30 l30,10 l-30,10 l-10,30 l-10,-30 l-30,-10 Z`} fill={GOLD} stroke={INK} strokeWidth={4} transform={`rotate(${g * 60 + i * 20} ${x + 10} ${y})`} />
            ))}
          </ThoughtCloud>
          {tags.map(([txt, at, x, y, r], i) => <PriceTag key={i} x={x} y={y} r={r} s={pop(g, at) * 1.05 * (g < 6.1 ? 1 : 0)} text={txt} c={[CARAMEL, PIST, SKY][i]} />)}
        </Svg>
      </Cam>
      <NameTag sec={g} at={3.0} until={4.6} text="يوسف" c={RASP} y={1380} />
      <Slam sec={g} at={5.28} x={540} y={330} size={128} color="#fff" rot={-4} bg={RASP}>100.000 درهم!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= C. BANK → STREET 6.6–10.6 ======================= */
const SC: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 6.6;
  const G = 1560;
  const yx = kf(g, [7.95, 8.75], [330, 1450], (x) => x);
  const walking = g > 7.95 && g < 8.75;
  const stamp = g > 7.35;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [6.6, 7.3, 7.95, 8.7, 10.6], [560, 560, 560, 1620, 1660], OUT)} cy={kf(g, [6.6, 7.3, 10.6], [1050, 980, 1020])} z={kf(g, [6.6, 7.3, 7.45, 7.95, 8.7, 10.6], [1.0, 1.08, 1.2, 1.15, 1.0, 1.06], OUT)} ww={2200} sec={sec}
        shake={(g > 7.35 && g < 7.55) ? 16 : 0} r={kf(g, [7.35, 7.5, 7.95], [0, -3, 0])}>
        <WideSvg w={2200}>
          <BankSet G={G} w={1400} />
          {/* street half */}
          <rect x={1100} y={-300} width={1400} height={G + 300} fill="#9cd4f0" />
          <circle cx={2000} cy={320} r={110} fill={GOLD} stroke={INK} strokeWidth={6} />
          <Medina x0={1080} w={1300} y={G} seed={2} />
          <rect x={1080} y={G} width={1400} height={700} fill="#c98f62" />
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={1080 + i * 140} y={G} width={130} height={18} fill="#b37a4f" />)}
          <rect x={1080} y={-300} width={20} height={G + 300} fill={INK} />
          <Guy ch={BNK} t={t} x={760} y={groundY(1.7, G + 30) - 230} s={1.7} facing={-1} seed={6} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 6.6, [[0, "neutral"], [7.2, "focus"]])}
            talk={(tt) => { const x = tt / 30 + 6.6; return x > 6.75 && x < 7.4; }}
            keys={[K(0, { ra1: 40, ra2: 50 }), K(0.6, { ra1: 150, ra2: 30 }), K(0.75, { ra1: 70, ra2: 10 }, SNAP)]} />
          <BankCounter x={720} y={G - 340} w={620} />
          {stamp && <g transform={`translate(560 ${G - 380})`}><rect x={-80} y={-20} width={160} height={30} fill="#fff" stroke={INK} strokeWidth={4} transform="rotate(-4)" /></g>}
          <Guy ch={YOU} t={t} x={walking ? yx : g >= 8.75 ? 1450 : 330} y={groundY(1.7, G + 30)} s={1.7} facing={1} look={(tt) => (tt / 30 + 6.6 > 8.75 ? 0.9 : 0.8)}
            expr={(tt) => pick<Expr>(tt / 30 + 6.6, [[0, "happy"], [7.35, "shock"], [7.9, "sad"], [8.5, "worried"], [9.4, "sad"]])}
            keys={[K(0, { ra1: 95, ra2: -10 }), K(0.7, { ra1: 95, ra2: -10 }), K(0.8, { ...SHOCK }, SNAP), K(1.3, { la1: -10, ra1: 10 })]}
            mod={(tt, p) => (walking ? { ...p, ...walkCycle(tt, 0.32), head: 16 } : breathe(tt, p, 1))} />
          {/* neighbours shaking heads */}
          <Guy ch={NB1} t={t} x={1720} y={groundY(1.7, G + 30)} s={1.7} facing={-1} seed={3} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 6.6, [[0, "neutral"], [8.3, "angry"]])}
            talk={(tt) => { const x = tt / 30 + 6.6; return x > 8.3 && x < 10.5; }}
            keys={[K(0, { la1: -40, la2: -60, ra1: 40, ra2: 60 }), K(1.75, { la1: -40, la2: -60, ra1: 40, ra2: 60 }), K(1.9, { ra1: 120, ra2: -40, la1: -40, la2: -60 }, SNAP)]}
            mod={(tt, p) => ({ ...p, head: Math.sin(tt * 0.6) * 12 })} />
          <Guy ch={NB2} t={t} x={1960} y={groundY(1.6, G + 30)} s={1.6} facing={-1} seed={5} look={0.8} expr="worried"
            keys={[K(0, { la1: -30, la2: -100, ra1: 30, ra2: 100 })]} mod={(tt, p) => ({ ...p, head: Math.sin(tt * 0.5 + 1) * 14 })} />
          <Bubble x={1800} y={640} s={pop(g, 8.3) * 0.82} text="بلا فلوس؟ ما تحلمش!" tail={1} w={420} fill="#fff" size={78} />
        </WideSvg>
      </Cam>
      {/* the giant NO stamp on screen */}
      {stamp && g < 8.0 && (
        <div style={{ position: "absolute", left: 540, top: 820, transform: `translate(-50%,-50%) scale(${interpolate(g - 7.35, [0, 0.1, 0.18], [3, 0.92, 1], cl)}) rotate(-14deg)`,
          width: 380, height: 380, borderRadius: "50%", border: `22px solid ${RASP}`, background: "rgba(255,255,255,0.92)", display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: FONT_AR.title, fontSize: 210, color: RASP, boxShadow: "0 14px 0 rgba(0,0,0,0.3)" }}>لا</div>
      )}
    </AbsoluteFill>
  );
};

/* ======================= D. KITCHEN NIGHT 10.6–15.0 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 10.6;
  const G = 1560;
  const tableY = G - 300;
  const bill = kf(g, [10.75, 11.1], [1, 0]);
  const knead = g > 11.1 && g < 12.6;
  const trayOn = g > 12.75;
  const photo = g > 13.45;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [10.6, 12.6, 13.45, 15.0], [600, 520, 640, 660], OUT)} cy={kf(g, [10.6, 12.6, 13.45, 15.0], [1120, 1060, 1000, 980], OUT)} z={kf(g, [10.6, 12.6, 13.45, 15.0], [1.15, 1.0, 1.1, 1.14], OUT)} sec={sec}
        shake={g > 12.6 && g < 12.75 ? 8 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={CHOC2} />
          {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-300 + (i % 7) * 260} y={500 + Math.floor(i / 7) * 130} width={250} height={120} fill={i % 2 ? "#5a3527" : "#553124"} />)}
          {/* window with moon */}
          <rect x={620} y={200} width={360} height={300} fill="#1b1430" stroke={INK} strokeWidth={12} />
          <g clipPath="url(#kenWin)"><defs><clipPath id="kenWin"><rect x={620} y={200} width={360} height={300} /></clipPath></defs>
            <g transform="translate(600 0)"><Stars sec={sec} n={10} h={280} /></g>
            <Moon x={900} y={280} r={50} />
          </g>
          <line x1={800} y1={200} x2={800} y2={500} stroke={INK} strokeWidth={10} />
          <Oven x={170} y={G} s={0.95} glow={kf(g, [11.0, 12.5], [0.3, 1])} open={g > 12.6 ? 1 : 0} />
          <rect x={-300} y={G} width={1700} height={600} fill="#3a2018" />
          {/* table */}
          <rect x={360} y={tableY} width={640} height={34} rx={8} fill="#c98a4b" stroke={INK} strokeWidth={7} />
          <rect x={390} y={tableY + 34} width={26} height={300} fill="#c98a4b" stroke={INK} strokeWidth={5} />
          <rect x={944} y={tableY + 34} width={26} height={300} fill="#c98a4b" stroke={INK} strokeWidth={5} />
          {bill > 0 && <Bill500 x={820} y={tableY - 60} s={0.5 * bill} r={-8 + (1 - bill) * 180} />}
          {g > 10.95 && !trayOn && (
            <g transform={`translate(830 ${tableY}) scale(${pop(g, 10.95)})`}>
              <rect x={-110} y={-150} width={90} height={150} rx={10} fill="#f4efe6" stroke={INK} strokeWidth={5} />
              <text x={-65} y={-60} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={30} fill={INK}>فرينة</text>
              {[0, 1, 2].map((i) => <ellipse key={i} cx={20 + i * 40} cy={-28} rx={22} ry={28} fill="#fff8ea" stroke={INK} strokeWidth={4} />)}
              <ellipse cx={-180} cy={-24} rx={80} ry={28} fill="#f3d29a" stroke={INK} strokeWidth={5} />
            </g>
          )}
          {trayOn && <Tray x={800} y={tableY - 10} s={0.95 * pop(g, 12.75)} n={12} steam={1} sec={sec} />}
          <Guy ch={YOU} t={t} x={560} y={groundY(1.8, G + 30)} s={1.8} facing={1} look={(tt) => (tt / 30 + 10.6 > 13.45 ? 0.4 : 0.8)}
            expr={(tt) => pick<Expr>(tt / 30 + 10.6, [[0, "focus"], [12.75, "happy"], [13.45, "focus"], [14.1, "happy"]])}
            keys={knead ? Array.from({ length: 10 }, (_, i) => K(0.5 + i * 0.15, i % 2 ? { ra1: 80, ra2: 30, la1: -60, la2: 80 } : { ra1: 100, ra2: 10, la1: -80, la2: 60 }))
              : photo ? [K(0, { ra1: 110, ra2: -40, la1: -20, la2: 10 })] : [K(0, { ra1: 90, ra2: 20, la1: -20, la2: 10 })]}
            mod={(tt, p) => breathe(tt, { ...p, lean: knead ? 8 + Math.sin(tt * 0.9) * 4 : 4 }, 1)}>
            {(j) => (photo ? (
              <g transform={`translate(${j.rHand[0]} ${j.rHand[1] - 70})`}>
                <rect x={-34} y={-62} width={68} height={124} rx={12} fill="#18181d" stroke={INK} strokeWidth={5} />
                <rect x={-26} y={-52} width={52} height={100} rx={6} fill={g > 13.6 ? "#fff" : "#4a3d6b"} />
                {g > 13.6 && g < 13.8 && <circle r={160} fill="#fff" opacity={0.7} />}
              </g>
            ) : null)}
          </Guy>
          {/* the photo flies out of the window */}
          {g > 14.15 && (() => {
            const k = kf(g, [14.15, 14.95], [0, 1], (x) => x);
            return (
              <g transform={`translate(${kf(g, [14.15, 14.95], [700, 900])} ${kf(g, [14.15, 14.95], [1000, 320], OUT)}) rotate(${-20 + k * 30}) scale(${1 - k * 0.6})`} opacity={1 - k * 0.3}>
                <path d="M-70,0 L70,-40 L20,50 Z M20,50 L10,10 L70,-40" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              </g>
            );
          })()}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= E. THE RULE + ORDERS 15.0–18.85 ======================= */
const SE: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 15.0;
  const counting = g > 17.2;
  const num = pick(g, [[17.2, 1], [17.75, 5], [18.3, 20]] as [number, number][]);
  const arrow = kf(g, [15.95, 16.3], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [15.0, 17.2, 18.85], [1000, 960, 900])} z={counting ? kf(g, [17.2, 17.3, 17.75, 17.85, 18.3, 18.4, 18.85], [1.0, 1.08, 1.08, 1.16, 1.16, 1.26, 1.3], OUT) : kf(g, [15.0, 17.2], [1.06, 1.0])} sec={sec}
        shake={(counting && [17.2, 17.75, 18.3].some((x) => g > x && g < x + 0.15)) ? 12 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={counting ? "#1d3b2a" : PIST} />
          {!counting && Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 173) % 1100} cy={(i * 311) % 1900} r={18} fill="#a6df84" />)}
          {counting && <Rays sec={sec} a="#2a5a3c" b="#1d3b2a" o={1} cy={860} speed={30} />}
          {!counting && (
            <g>
              <OrderPhone x={300} y={800} s={0.9} n={g > 15.9 ? 1 : 0} sec={sec} buzz={g > 15.9 && g < 16.3 ? 1 : 0} />
              <g transform="translate(540 800)" opacity={arrow}>
                <path d={`M-60,0 L${-60 + 120 * arrow},0`} stroke={INK} strokeWidth={26} strokeLinecap="round" />
                <path d={`M${50 * arrow},-40 L${90 * arrow},0 L${50 * arrow},40`} fill="none" stroke={INK} strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" />
              </g>
              <Basket x={810} y={900} s={1.0} fill={kf(g, [16.3, 16.7], [0, 1], OUT)} cross={kf(g, [15.1, 15.3, 15.9, 16.1], [0, 1, 1, 0])} />
              <text x={300} y={1180} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill={INK} direction="rtl">1. الطلب</text>
              <text x={810} y={1180} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill={INK} direction="rtl" opacity={arrow}>2. السلعة</text>
              <Guy ch={YOU} t={t} x={540} y={groundY(1.5, 1600)} s={1.5} facing={1} look={0} expr={(tt) => pick<Expr>(tt / 30 + 15.0, [[0, "focus"], [16.3, "happy"]])}
                keys={[K(0, { ra1: 30, ra2: 30 }), K(1.3, { ra1: 30, ra2: 30 }), K(1.45, { ra1: 150, ra2: 10, la1: -20 }, SNAP)]} />
            </g>
          )}
          {counting && (
            <g>
              {Array.from({ length: num === 1 ? 1 : num === 5 ? 5 : 16 }, (_, i) => {
                const a = i * 2.4;
                const r = i === 0 ? 0 : 360 + (i % 3) * 120;
                const at = num === 1 ? 17.2 : num === 5 ? 17.75 : 18.3;
                const k = kf(g, [at + (i % 6) * 0.03, at + 0.25 + (i % 6) * 0.03], [0, 1], OUT);
                return <OrderPhone key={i} x={540 + Math.cos(a) * r * k} y={860 + Math.sin(a) * r * 0.9 * k} s={(i === 0 ? 0.75 : 0.42) * k} r={i === 0 ? 0 : (i % 2 ? 10 : -10)} n={1} sec={sec} buzz={1} />;
              })}
              <text x={540} y={kf(g, [17.2, 18.85], [1430, 1450])} textAnchor="middle" fontFamily="Anton" fontSize={num === 20 ? 330 : 280} fill={GOLD} stroke={INK} strokeWidth={22} paintOrder="stroke"
                transform={`rotate(-5 540 1350)`}>{num}</text>
            </g>
          )}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= F. THE NOTEBOOK 18.85–20.9 ======================= */
const SF: React.FC = () => {
  const { sec } = useT();
  const g = sec + 18.85;
  const rows = kf(g, [18.9, 20.7], [0.3, 8], (x) => x);
  const cur = Math.min(7, Math.floor(rows));
  const col = cur < 4 ? 1 : 0;
  const px = 440 + (col ? 168 : -168) + 120 - (rows - cur) * 240;
  const py = 900 - 150 + (cur % 4) * 100 + 30;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [18.85, 20.9], [580, 480])} cy={kf(g, [18.85, 20.9], [900, 940])} z={kf(g, [18.85, 20.9], [1.12, 1.04])} sec={sec} r={kf(g, [18.85, 20.9], [-3, 2])}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#c99a5e" />
          {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M-300,${-200 + i * 120} q700,40 1700,0`} stroke="#b98a4f" strokeWidth={6} fill="none" />)}
          <Tray x={900} y={1500} s={0.9} n={12} />
          <g transform="translate(300 420) rotate(-12)"><rect x={-90} y={-60} width={180} height={120} rx={12} fill="#fff" stroke={INK} strokeWidth={6} /><text y={18} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={50} fill={RASP}>طلب ✓</text></g>
          <Kenash x={440} y={900} s={1.0} r={-4} rows={rows} />
          {/* hand + pen writing */}
          <g transform={`translate(${px} ${py + Math.sin(g * 40) * 6}) rotate(215) scale(0.8)`}>
            <rect x={-12} y={-170} width={24} height={170} rx={6} fill="#2b5fa8" stroke={INK} strokeWidth={5} />
            <path d="M-12,0 L0,30 L12,0 Z" fill={INK} />
            <rect x={-60} y={-290} width={120} height={150} rx={50} fill={RASP} stroke={INK} strokeWidth={8} />
            <circle cx={0} cy={-150} r={40} fill="#fff" stroke={INK} strokeWidth={7} />
          </g>
        </Svg>
      </Cam>
      <Slam sec={g} at={18.95} x={540} y={300} size={130} color="#fff" rot={-4} bg={CHOC2}>الكناش</Slam>
    </AbsoluteFill>
  );
};

/* ======================= G. FRIENDS LAUGH 20.9–23.55 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 20.9;
  const G = 1580;
  const laugh = (seed: number) => (tt: number, p: Pose): Pose => ({ ...p, y: p.y + Math.abs(Math.sin(tt * 0.5 + seed)) * -10, lean: -8 + Math.sin(tt * 0.5 + seed) * 6, head: -14 + Math.sin(tt * 0.5 + seed) * 8 });
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [20.9, 22.5, 23.55], [420, 560, 740], OUT)} cy={kf(g, [20.9, 23.55], [1060, 1000])} z={kf(g, [20.9, 21.7, 21.8, 23.55], [1.05, 1.1, 1.18, 1.12], OUT)} ww={1400} sec={sec}>
        <WideSvg w={1400}>
          <rect x={-300} y={-300} width={2000} height={2600} fill="#3b2a5a" />
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-300 + i * 260},${G} l0,-900 q130,-140 260,0 l0,900`} fill={i % 2 ? "#45326a" : "#4b3772"} stroke={INK} strokeWidth={5} />)}
          <Lights x1={-100} x2={1500} y={260} sag={70} t={sec} n={16} />
          <rect x={-300} y={G} width={2000} height={600} fill="#2a1f40" />
          {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-300 + i * 160} y={G} width={150} height={18} fill="#241a37" />)}
          <CafeTable x={400} y={G} s={1.1} />
          <Guy ch={FR1} t={t} x={200} y={groundY(1.7, G + 30)} s={1.7} facing={1} seed={2} look={0.8} expr="happy"
            talk={(tt) => { const x = tt / 30 + 20.9; return x > 21.6 && x < 23.4; }}
            keys={[K(0, { la1: -40, la2: -90, ra1: 70, ra2: 100 })]} mod={laugh(0)} />
          <Guy ch={FR2} t={t} x={610} y={groundY(1.7, G + 30)} s={1.7} facing={-1} seed={4} look={0.8} expr="happy"
            keys={[K(0, { ra1: 100, ra2: -10, la1: -50, la2: -80 })]} mod={laugh(1.3)} />
          <LaughBubble x={200} y={kf(g, [21.0, 21.3], [900, 840], OUT)} s={pop(g, 21.0) * 1.3} r={-8} text="ههههه" />
          <LaughBubble x={620} y={kf(g, [21.25, 21.55], [880, 820], OUT)} s={pop(g, 21.25) * 1.2} r={8} text="هههه" />
          <Bubble x={420} y={560} s={pop(g, 21.7) * 0.78} text="هادي غير كوزينة!" tail={-1} w={420} fill={GOLD} size={82} />
          {/* Youssef calm at his own table, writing */}
          <rect x={940} y={G - 260} width={330} height={26} rx={8} fill="#c98a4b" stroke={INK} strokeWidth={6} />
          <rect x={1090} y={G - 234} width={24} height={234} fill="#c98a4b" stroke={INK} strokeWidth={5} />
          <g transform={`translate(1100 ${G - 290}) rotate(-6)`}><rect x={-70} y={-30} width={140} height={60} rx={6} fill={CREAM} stroke={INK} strokeWidth={5} /><rect x={-70} y={-30} width={22} height={60} fill="#2f6b4f" /></g>
          <Guy ch={YOU} t={t} x={1000} y={groundY(1.7, G + 30)} s={1.7} facing={1} seed={1} look={(tt) => (tt / 30 + 20.9 > 23.0 ? -0.6 : 0.5)}
            expr={(tt) => pick<Expr>(tt / 30 + 20.9, [[0, "focus"], [23.0, "happy"]])}
            keys={[K(0, { ra1: 70, ra2: 60, la1: -10, la2: 30 }), ...Array.from({ length: 10 }, (_, i) => K(0.2 + i * 0.22, { ra1: 70 + (i % 2) * 8, ra2: 60 - (i % 2) * 14, la1: -10, la2: 30 }))]}
            mod={(tt, p) => breathe(tt, { ...p, lean: 10, head: 14 }, 1)} />
        </WideSvg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= H. SMALL SHOP 23.55–25.95 ======================= */
const SH: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 23.55;
  const G = 1560;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [23.55, 25.95], [520, 600])} cy={kf(g, [23.55, 25.95], [1000, 1040])} z={kf(g, [23.55, 24.6, 25.95], [0.95, 1.05, 1.1])} ww={1300} sec={sec}>
        <WideSvg w={1300}>
          <rect x={-300} y={-300} width={2000} height={2600} fill="#ffd9a8" />
          <circle cx={1050} cy={360} r={120} fill={GOLD} opacity={0.9} />
          <Medina x0={-300} w={1900} y={G} seed={4} palette={["#f7dcc0", "#f2b5a0", "#f4cf86"]} />
          <rect x={-300} y={G} width={2000} height={600} fill="#c98f62" />
          {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-300 + i * 140} y={G} width={130} height={18} fill="#b37a4f" />)}
          <Shop x={430} y={G} s={0.72} name="حلويات يوسف" shut={kf(g, [24.0, 25.2], [1, 0.55])} />
          {/* an empty ad board, crossed */}
          <g transform={`translate(880 ${G - 520})`}>
            <rect x={-20} y={0} width={40} height={520} fill="#6b4a33" stroke={INK} strokeWidth={6} />
            <rect x={-190} y={-200} width={380} height={240} rx={10} fill="#fff" stroke={INK} strokeWidth={9} />
            <text y={-60} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={70} fill="#9aa4ad" direction="rtl">إشهار</text>
          </g>
          <BigX x={880} y={G - 600} s={pop(g, 25.0) * 0.95} />
          <Guy ch={YOU} t={t} x={kf(g, [23.55, 24.1], [-120, 700], (x) => x)} y={groundY(1.7, G + 30)} s={1.7} facing={1} look={-0.6}
            expr={(tt) => pick<Expr>(tt / 30 + 23.55, [[0, "happy"], [24.2, "relief"]])}
            keys={g < 24.1 ? [K(0, {})] : [K(0, { ra1: 150, ra2: 10 })]}
            mod={(tt, p) => (g < 24.1 ? { ...p, ...walkCycle(tt, 0.32) } : breathe(tt, { ...p, ra1: 160, ra2: 10 }, 1))}>
            {(j) => (g > 24.1 ? <Key x={j.rHand[0]} y={j.rHand[1] - 40} s={0.6} r={10} shine={kf(g, [24.1, 24.4], [0, 1])} t={sec} /> : null)}
          </Guy>
        </WideSvg>
      </Cam>
      <Slam sec={g} at={23.65} x={540} y={300} size={120} color="#fff" rot={-3} bg={RASP}>محل صغير</Slam>
    </AbsoluteFill>
  );
};

/* ======================= I. THE NIGHT MESSAGE 25.95–28.55 ======================= */
const SI: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 25.95;
  const G = 1600;
  const sent = kf(g, [26.75, 28.4], [0, 1], (x) => x);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [25.95, 26.8, 28.55], [560, 560, 540])} cy={kf(g, [25.95, 26.8, 28.55], [1250, 1180, 900], OUT)} z={kf(g, [25.95, 26.8, 28.55], [1.35, 1.3, 1.0], OUT)} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#140e2b" />
          <Stars sec={sec} n={50} h={1000} />
          <Moon x={880} y={260} r={70} />
          <Contacts sec={sec} k={sent} cx={540} cy={1180} />
          <Shop x={540} y={G} s={0.62} name="حلويات يوسف" shut={1} night={1} />
          <Lamp x={140} y={G} on={1} h={980} />
          <rect x={-300} y={G} width={1700} height={600} fill="#221a3a" />
          <rect x={300} y={G - 20} width={480} height={30} fill="#3a2f52" stroke={INK} strokeWidth={5} />
          <Guy ch={YOU} t={t} x={540} y={G - 155} s={1.6} facing={1} look={0} base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 25.95, [[0, "focus"], [26.8, "relief"]])}
            keys={[K(0, { ...SIT, ra1: 120, ra2: 60, la1: -40, la2: 80 }), K(0.75, { ...SIT, ra1: 120, ra2: 60, la1: -40, la2: 80 }), K(0.85, { ...SIT, ra1: 130, ra2: 30, la1: -40, la2: 80 }, SNAP)]}>
            {(j) => (
              <g transform={`translate(${j.rHand[0]} ${j.rHand[1] - 50})`}>
                <circle r={kf(g, [26.75, 27.0], [60, 140])} fill={GOLD} opacity={kf(g, [26.75, 27.0, 27.6], [0.2, 0.6, 0.2])} />
                <rect x={-30} y={-55} width={60} height={110} rx={10} fill="#18181d" stroke={INK} strokeWidth={5} />
                <rect x={-23} y={-46} width={46} height={90} rx={5} fill="#7fd8ff" />
              </g>
            )}
          </Guy>
        </Svg>
      </Cam>
      <Slam sec={g} at={26.75} x={540} y={300} size={110} color={GOLD} rot={-3}>رسالة وحدة</Slam>
    </AbsoluteFill>
  );
};

/* ======================= J. THE MORNING QUEUE 28.55–32.5 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 28.55;
  const G = 1560;
  const shut = kf(g, [29.0, 30.15], [1, 0], Easing.bezier(0.5, 0, 0.3, 1));
  const reveal = g > 30.25;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [28.55, 30.2, 31.0, 32.5], [460, 500, 1300, 1500], OUT)} cy={kf(g, [28.55, 30.2, 31.0, 32.5], [1200, 1150, 1000, 980], OUT)} z={kf(g, [28.55, 30.2, 31.0, 32.5], [1.45, 1.35, 0.95, 1.0], OUT)} ww={2700} sec={sec}
        shake={g > 30.25 && g < 30.5 ? 14 : 0}>
        <WideSvg w={2700}>
          <rect x={-300} y={-300} width={3300} height={2600} fill="#ffcf8a" />
          <circle cx={1800} cy={420} r={kf(g, [28.55, 32.5], [140, 200])} fill={GOLD} />
          {reveal && <Rays sec={sec} a="#ffe2a8" b="#ffcf8a" o={0.8} cx={1800} cy={420} speed={10} />}
          <Medina x0={-300} w={3200} y={G} seed={1} />
          <rect x={-300} y={G} width={3300} height={600} fill="#c98f62" />
          {Array.from({ length: 24 }, (_, i) => <rect key={i} x={-300 + i * 140} y={G} width={130} height={18} fill="#b37a4f" />)}
          <Shop x={400} y={G} s={0.72} name="حلويات يوسف" shut={shut} glow={reveal ? 1 : 0} />
          <Guy ch={YOU} t={t} x={reveal ? kf(g, [30.25, 30.6], [400, 330], OUT) : 400} y={groundY(1.7, G + 30)} s={1.7} facing={1} seed={1} look={0.9}
            expr={(tt) => pick<Expr>(tt / 30 + 28.55, [[0, "focus"], [30.25, "shock"], [31.2, "happy"]])}
            keys={g < 30.2 ? [K(0, { ra1: 160, ra2: 10, la1: -160, la2: -10 }), K(0.45, { ra1: 160, ra2: 10, la1: -160, la2: -10 }), K(1.6, { ra1: 175, ra2: 0, la1: -175, la2: 0 })]
              : [K(0, SHOCK), K(0.9, SHOCK), K(1.1, { ra1: 150, ra2: 10, la1: -150, la2: -10 }, SNAP)]}
            mod={(tt, p) => breathe(tt, { ...p, y: p.y + (g < 30.2 ? -Math.max(0, 1 - shut) * 20 : 0) }, 1)} />
          {/* the queue */}
          {CROWD.map((c, i) => (
            <Guy key={i} ch={c} t={t} x={820 + i * 175} y={groundY(1.55, G + 30)} s={1.55} facing={-1} seed={i + 3} look={0.9}
              expr={(tt) => pick<Expr>(tt / 30 + 28.55, [[0, "neutral"], [30.3 + i * 0.05, "happy"]])}
              keys={[K(0, i % 3 === 0 ? { ra1: 120, ra2: 60 } : i % 3 === 1 ? { la1: -30, la2: -100, ra1: 30, ra2: 100 } : {}), K(1.75 + i * 0.05, i % 2 ? { ra1: 160, ra2: 10 } : { la1: -160, la2: -10 }, SNAP)]}
              mod={(tt, p) => breathe(tt, { ...p, y: p.y + (g > 30.3 ? -Math.abs(Math.sin(tt * 0.35 + i)) * 12 : 0) }, i)}>
              {i % 3 === 0 ? (j) => <g transform={`translate(${j.rHand[0]} ${j.rHand[1] - 30})`}><rect x={-20} y={-36} width={40} height={72} rx={8} fill="#18181d" stroke={INK} strokeWidth={4} /><rect x={-14} y={-28} width={28} height={54} rx={4} fill={GOLD} /></g> : undefined}
            </Guy>
          ))}
          {reveal && Array.from({ length: 22 }, (_, i) => {
            const d = g - 30.3 - (i % 6) * 0.06;
            if (d < 0) return null;
            const x0 = 300 + ((i * 113) % 1900);
            return <rect key={i} x={x0} y={250 + d * 520 + ((i * 53) % 260)} width={20} height={34} fill={[GOLD, RASP, PIST, SKY][i % 4]} stroke={INK} strokeWidth={3} transform={`rotate(${d * 420 + i * 30} ${x0} ${250 + d * 520})`} />;
          })}
        </WideSvg>
      </Cam>
      <Slam sec={g} at={30.25} x={540} y={300} size={140} color="#fff" rot={-4} bg={RASP}>الصف كامل!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= K. THE BALANCE 32.5–36.5 ======================= */
const SK: React.FC = () => {
  const { sec } = useT();
  const g = sec + 32.5;
  const tilt = kf(g, [32.6, 33.6, 35.27, 35.6], [0, -1, -1, 1.15], Easing.bezier(0.3, 1.4, 0.5, 1));
  const glow = kf(g, [35.27, 35.6], [0, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [32.5, 36.5], [960, 900])} z={kf(g, [32.5, 35.2, 35.35, 36.5], [1.05, 1.0, 1.1, 1.14], OUT)} sec={sec} shake={g > 35.27 && g < 35.5 ? 14 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={CHOC} />
          <Rays sec={sec} a={glow > 0.5 ? "#5a3a14" : "#3a2018"} b={CHOC} o={1} cy={820} speed={8} />
          <Balance x={540} y={780} s={1.05} tilt={tilt} glow={glow} sec={sec} />
          {glow > 0 && Array.from({ length: 10 }, (_, i) => {
            const a = i * 0.63 + sec;
            return <path key={i} d="M0,-22 L6,-6 L22,0 L6,6 L0,22 L-6,6 L-22,0 L-6,-6 Z" fill={GOLD} transform={`translate(${940 + Math.cos(a) * 170} ${1150 + Math.sin(a) * 130}) scale(${1 + 0.4 * Math.sin(sec * 8 + i)})`} opacity={glow} />;
          })}
        </Svg>
      </Cam>
      <Slam sec={g} at={32.6} x={300} y={330} size={120} color="#fff" rot={-6} until={35.25}>الفلوس؟</Slam>
      <Slam sec={g} at={35.27} x={540} y={330} size={150} color={GOLD} rot={4}>الكناش!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= L. MESSAGE 36.5–40 ======================= */
const SL: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 36.5;
  const G = 1560;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [36.5, 40], [600, 540])} cy={kf(g, [36.5, 40], [1080, 1000])} z={kf(g, [36.5, 37.6, 37.7, 40], [1.15, 1.08, 1.14, 1.0], OUT)} sec={sec} shake={g > 37.63 && g < 37.8 ? 8 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#ffe2b0" />
          <Rays sec={sec} a="#ffd08a" b="#ffe2b0" o={1} cy={700} speed={6} />
          <Medina x0={-300} w={1800} y={G} seed={3} palette={["#f7dcc0", "#f4cf86", "#f2b5a0"]} />
          <rect x={-300} y={G} width={1700} height={600} fill="#c98f62" />
          <Shop x={540} y={G} s={0.72} name="حلويات يوسف" glow={1} />
          {[0, 1].map((i) => (
            <Guy key={i} ch={CROWD[i + 4]} t={t} x={i ? 900 : 180} y={groundY(1.5, G + 30)} s={1.5} facing={i ? -1 : 1} seed={i + 7} look={0.6} expr="happy"
              keys={[K(0, i ? { la1: -40, la2: -90, ra1: 40, ra2: 90 } : { ra1: 40, ra2: 90, la1: -40, la2: -90 })]}>
              {(j) => <g transform={`translate(${i ? j.lHand[0] : j.rHand[0]} ${(i ? j.lHand[1] : j.rHand[1]) - 10})`}><rect x={-34} y={-26} width={68} height={52} rx={6} fill={CREAM} stroke={INK} strokeWidth={5} /><path d="M-34,-6 L34,-6" stroke={RASP} strokeWidth={8} /></g>}
            </Guy>
          ))}
          <Guy ch={YOU} t={t} x={540} y={groundY(1.8, G + 30)} s={1.8} facing={1} look={0} expr={(tt) => pick<Expr>(tt / 30 + 36.5, [[0, "relief"], [37.63, "happy"]])}
            keys={[K(0, { ra1: 60, ra2: 70, la1: -60, la2: -70 }), K(1.05, { ra1: 60, ra2: 70, la1: -60, la2: -70 }), K(1.2, { ra1: 150, ra2: 10, la1: -60, la2: -70 }, SNAP)]}>
            {(j) => <Tray x={j.lHand[0] - 10} y={j.lHand[1] + 10} s={0.42} n={12} steam={1} sec={sec} />}
          </Guy>
        </Svg>
      </Cam>
      <Slam sec={g} at={36.6} x={540} y={300} size={130} color="#fff" rot={-3}>بدا صغير…</Slam>
      <Slam sec={g} at={37.63} x={540} y={470} size={150} color={GOLD} rot={3}>ولكن بدا.</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.95, SA], [2.95, 6.6, SB], [6.6, 10.6, SC], [10.6, 15.0, SD], [15.0, 18.85, SE], [18.85, 20.9, SF],
  [20.9, 23.55, SG], [23.55, 25.95, SH], [25.95, 28.55, SI], [28.55, 32.5, SJ], [32.5, 36.5, SK], [36.5, 40, SL],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 2.95], ["l3", 6.7], ["l4", 10.7], ["l5", 15.0], ["l6", 17.2], ["l7", 18.9], ["l8", 20.95], ["l9", 23.6], ["l10", 26.0], ["l11", 28.6], ["l12", 32.6], ["l13", 36.6],
];
const VOD: Record<string, number> = { l1: 2.71, l2: 3.63, l3: 3.88, l4: 4.19, l5: 2.1, l6: 1.59, l7: 1.91, l8: 2.5, l9: 2.28, l10: 2.44, l11: 3.43, l12: 3.76, l13: 1.77 };

export const KEN_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.57, text: "عندك غير خمسمية درهم…", hl: ["خمسمية", "درهم…"], big: true },
  { a: 1.62, b: 2.76, text: "وبغيتي تحل مشروع؟", hl: ["مشروع؟"], big: true },
  { a: 2.95, b: 5.23, text: "يوسف بغا يحل محل ديال الحلويات…", hl: ["يوسف", "الحلويات…"] },
  { a: 5.28, b: 6.58, text: "خاصو مية ألف درهم.", hl: ["مية", "ألف"], big: true },
  { a: 6.7, b: 8.22, text: "البنكة قالت ليه: لا.", hl: ["لا."], big: true },
  { a: 8.27, b: 10.58, text: "والجيران: بلا فلوس، ما تحلمش.", hl: ["فلوس،", "تحلمش."] },
  { a: 10.7, b: 13.4, text: "بخمسمية درهم، صاوب أول صينية فالكوزينة،", hl: ["بخمسمية", "صينية"] },
  { a: 13.45, b: 14.89, text: "وصيفط تصويرة للجيران.", hl: ["تصويرة"] },
  { a: 15.0, b: 17.1, text: "ما كيشري السلعة حتى يجيه الطلب.", hl: ["حتى", "الطلب."], big: true },
  { a: 17.2, b: 18.79, text: "طلب… خمسة… عشرين.", hl: ["خمسة…", "عشرين."], big: true },
  { a: 18.9, b: 20.81, text: "وكل كليان، كيكتبو فكناش صغير.", hl: ["فكناش"] },
  { a: 20.95, b: 21.65, text: "صحابو ضحكو:", hl: ["ضحكو:"] },
  { a: 21.7, b: 23.45, text: "«هادي ماشي خدمة، هادي غير كوزينة!»", hl: ["كوزينة!»"] },
  { a: 23.6, b: 25.88, text: "من بعد، كرا محل صغير، بلا إشهار.", hl: ["صغير،", "إشهار."] },
  { a: 26.0, b: 28.44, text: "وصيفط رسالة وحدة للناس اللي فالكناش.", hl: ["رسالة", "وحدة"] },
  { a: 28.6, b: 30.2, text: "وفالصباح، ملي هز الريدو…", hl: ["الريدو…"] },
  { a: 30.25, b: 32.03, text: "لقا الصف واقف كيتسناه.", hl: ["الصف"], big: true },
  { a: 32.6, b: 35.22, text: "رأس المال الحقيقي ديالو ماكانش الفلوس…", hl: ["الحقيقي", "الفلوس…"] },
  { a: 35.27, b: 36.36, text: "كان داك الكناش.", hl: ["الكناش."], big: true },
  { a: 36.6, b: 37.58, text: "بدا صغير…", hl: ["صغير…"], big: true },
  { a: 37.63, b: 38.37, text: "ولكن بدا.", hl: ["بدا."], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.05, "sfx/kaching", 0.35), ...[0.05, 0.14, 0.23, 0.32, 0.41, 0.5, 0.59].map((x) => S(x, "sfx/clink", 0.2)), S(1.6, "sfx/slam", 0.4), S(1.62, "sfx/boing", 0.25), S(1.74, "sfx/boing", 0.2),
  S(2.95, "sfx/swish", 0.35), S(3.05, "sfx/pop", 0.35), S(3.0, "sfx/pop", 0.25), ...[3.7, 4.2, 4.7].map((x) => S(x, "sfx/pop", 0.3)), S(5.28, "sfx/impact", 0.45), S(5.3, "sfx/stinger", 0.3), S(6.0, "sfx/swirl", 0.2),
  S(6.6, "sfx/whoosh", 0.3), S(7.35, "sfx/stamp", 0.5), S(7.37, "sfx/slam", 0.3), ...Array.from({ length: 5 }, (_, i) => S(7.97 + i * 0.16, "fx/step", 0.2)), S(7.95, "sfx/whoosh_long", 0.25), S(8.3, "sfx/pop", 0.3),
  S(10.6, "sfx/whoosh", 0.3), S(10.75, "sfx/swirl", 0.25), S(10.95, "sfx/pop", 0.3), ...Array.from({ length: 9 }, (_, i) => S(11.15 + i * 0.15, "sfx/thud", 0.12)), S(12.6, "sfx/ding", 0.4), S(12.75, "sfx/pop", 0.3), S(13.6, "sfx/page", 0.35), S(13.6, "sfx/pop", 0.2), S(14.15, "sfx/whoosh_long", 0.3),
  S(15.0, "sfx/swish", 0.3), S(15.1, "sfx/buzz", 0.25), S(16.3, "sfx/pop", 0.3), S(16.3, "sfx/kaching", 0.25),
  S(17.2, "sfx/slam", 0.35), S(17.75, "sfx/slam", 0.35), S(18.3, "sfx/slam", 0.4), S(18.32, "sfx/gold", 0.25),
  S(18.85, "sfx/page", 0.35), S(18.95, "sfx/pop", 0.3), ...Array.from({ length: 7 }, (_, i) => S(19.0 + i * 0.26, "sfx/scribble", 0.2)),
  S(20.9, "sfx/swish", 0.3), S(21.0, "sfx/boing", 0.25), S(21.25, "sfx/boing", 0.22), S(21.7, "sfx/pop", 0.3),
  S(23.55, "sfx/whoosh", 0.3), ...Array.from({ length: 4 }, (_, i) => S(23.6 + i * 0.14, "fx/step", 0.2)), S(23.65, "sfx/pop", 0.3), S(24.1, "sfx/gold", 0.3), S(25.0, "sfx/buzz", 0.25),
  S(25.95, "sfx/whoosh_long", 0.25), S(26.75, "sfx/swish", 0.3), ...Array.from({ length: 8 }, (_, i) => S(26.95 + i * 0.18, "sfx/pop", 0.14)),
  S(28.55, "sfx/swish", 0.25), S(29.0, "sfx/riser", 0.3), S(30.25, "sfx/impact", 0.45), S(30.27, "sfx/gold", 0.35), S(30.3, "sfx/kaching", 0.25),
  S(32.5, "sfx/whoosh", 0.3), S(32.6, "sfx/pop", 0.3), S(33.0, "sfx/swirl", 0.2), S(35.27, "sfx/slam", 0.4), S(35.3, "sfx/gold", 0.35),
  S(36.5, "sfx/whoosh_long", 0.3), S(36.6, "sfx/pop", 0.3), S(37.63, "sfx/slam", 0.35), S(37.66, "sfx/gold", 0.3), S(39.3, "sfx/ding", 0.25),
];
const BELLS = [16.0, 17.2, 17.75, 17.85, 17.95, 18.3, 18.36, 18.42, 18.5, 27.9];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const Kennach: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <DoughRoll at={2.95} />
    <Flash at={6.6} color="#fff" dur={0.25} />
    <Iris at={10.6} x={300} y={1300} color={CHOC} />
    <Wipe at={15.0} color={PIST} edge={GOLD} dir={1} />
    <Whip at={18.85} dir={1} />
    <DoughRoll at={20.9} color={RASP} />
    <Whip at={23.55} dir={-1} />
    <Iris at={25.95} x={540} y={900} color="#140e2b" />
    <Shutter at={28.55} />
    <Flash at={32.5} color={GOLD} dur={0.3} />
    <Wipe at={36.5} color={CARAMEL} edge="#fff" dir={-1} />
    <Captions phrases={KEN_PHRASES} y={CAP_Y} />
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    <Sequence from={Math.round(39.45 * FPS)}>
      <div style={{ position: "absolute", left: 340, top: 1640, width: 400, height: 116, borderRadius: 24, background: "rgba(42,23,18,0.9)" }} />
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
    {BELLS.map((s, i) => (
      <Sequence key={`b${i}`} from={Math.round(s * FPS)} layout="none">
        <Audio src={staticFile(`${A}/bell.wav`)} volume={0.32} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

/** cover / thumbnail (still): huge shocked face, 500 bill, hook text in the middle */
export const KennachCover: React.FC = () => (
  <AbsoluteFill style={{ background: CHOC }}>
    <AbsoluteFill style={{ transform: "translateY(230px) scale(1.05)", transformOrigin: "50% 50%" }}><Freeze frame={Math.round(1.1 * FPS)}><SA /></Freeze></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(42,23,18,0.97) 0%, rgba(42,23,18,0.8) 40%, rgba(0,0,0,0) 52%)" }} />
    <div dir="rtl" style={{ position: "absolute", left: 30, right: 30, top: 330, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 160, lineHeight: 1.24, color: "#fff",
      WebkitTextStroke: `18px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.45)" }}>
      <span>بدا بـ <span style={{ color: GOLD }}>500 درهم</span></span>
      <br />
      <span style={{ background: RASP, padding: "0 26px", borderRadius: 28, whiteSpace: "nowrap" }}>وشوف شنو وقع!</span>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
