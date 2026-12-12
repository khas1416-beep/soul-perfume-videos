import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import { Coin } from "../salary/Props";
import {
  AQUA, Bubble, CREAM, Corniche, Crate, DEEP, DEEP2, GOLD, Glass, JuiceCart, LEAF, OCEAN, OCEAN2, ORANGE, ORANGE2, Orange, PriceSign, SANDY, SEP, SEP2, SUNSET, UpArrow, WaterJug,
} from "./Props";

/** «الرخص» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps.
 *  Money & trade: Hamza sells juice at half price next to Si Brahim… and the cart he bought hides the old man's name. */
export const ROKHS_DURATION = 40 * FPS;
const A = "rokhs";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const HAMZA: Ch = { shirt: "#ff7a1a", pants: "#1b2f5e", acc: ["cap"] };
const BRAHIM: Ch = { shirt: "#7b2cbf", pants: "#3c1a66", acc: ["mustache", "glasses"] };
const YOUNG_BRAHIM: Ch = { shirt: "#7b2cbf", pants: "#3c1a66", acc: ["hair"] };
const CUST: Ch[] = [
  { shirt: "#2ec4b6", pants: "#22324f", acc: ["hair"] },
  { shirt: "#e63946", pants: "#3b3f4a", acc: ["hood"] },
  { shirt: "#ffd23f", pants: "#4a3b2a", acc: ["beard"] },
  { shirt: "#3d7fd1", pants: "#1b1b1f", acc: ["glasses"] },
  { shirt: "#8fd16a", pants: "#2b3a55", acc: ["cap"] },
];
const HAMZA_CART = "#ff5e62";
const BRAHIM_CART = "#2f80ed";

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
const POINT = { ra1: 95, ra2: 0, la1: -20, la2: 10, lean: 6 };
const LAUGH = { la1: -40, la2: -120, ra1: 40, ra2: 120, head: -14, lean: -8 };
const CHEER = { la1: -150, la2: -30, ra1: 150, ra2: 30, head: -6 };
const SLUMP = { lean: 10, head: 18, la1: -10, la2: 4, ra1: 20, ra2: 10 };
const PUSH = { ra1: 70, ra2: -10, la1: 60, la2: -10, lean: 12 };
const WAVE = { ra1: 150, ra2: 40, la1: -20, la2: 10, head: -4 };
const SHRUG = { la1: -60, la2: -110, ra1: 60, ra2: 110, head: 8 };
const KNEEL = { ll1: 70, ll2: -120, rl1: 10, rl2: 100, lean: 14 };
const pop = (sec: number, at: number) => interpolate(sec - at, [0, 0.12, 0.2], [0, 1.12, 1], cl);
const talkIn = (ranges: [number, number][]) => (tt: number) => ranges.some(([a, b]) => tt / 30 >= a && tt / 30 <= b);

const Guy: React.FC<{ ch: Ch; t: number; x: number; y: number; s?: number; facing?: number | ((tt: number) => number); seed?: number; expr: Expr | ((tt: number) => Expr); talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; base?: Partial<Pose>; mod?: (tt: number, p: Pose) => Pose; look?: number | ((tt: number) => number); opacity?: number; children?: (j: any, h: { hx: number; hy: number; R: number }) => React.ReactNode }> = ({
  ch, t, x, y, s = 1.9, facing = 1, seed = 1, expr, talk, keys, base, mod, look = 0.8, opacity, children,
}) => (
  <Toon t={t} s={s} shirt={ch.shirt} pants={ch.pants} acc={ch.acc} base={{ x, y, ...base }} facing={facing} seed={seed} expr={expr} talk={talk} look={look} keys={keys} opacity={opacity} mod={mod ?? ((tt, p) => breathe(tt, p, seed))}>
    {children ? (j, h) => children(j, h) : undefined}
  </Toon>
);

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; rot?: number; until?: number; bg?: string; children: React.ReactNode }> = ({ sec, at, x, y, size, color = GOLD, rot = -4, until, bg, children }) => {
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

const NameTag: React.FC<{ sec: number; at: number; until?: number; text: string; c: string; x?: number; y?: number; size?: number }> = ({ sec, at, until, text, c, x = 540, y = 300, size = 92 }) => {
  if (sec < at || (until !== undefined && sec > until)) return null;
  return (
    <div dir="rtl" style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(sec, at)}) rotate(-3deg)`, background: c, border: `9px solid ${INK}`, borderRadius: 40,
      padding: "4px 40px", fontFamily: FONT_AR.title, fontSize: size, color: "#fff", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", boxShadow: "0 12px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>{text}</div>
  );
};

/** sunburst rays (background motif) */
const Burst: React.FC<{ sec: number; cx?: number; cy?: number; a: string; b: string; n?: number }> = ({ sec, cx = 540, cy = 900, a, b, n = 18 }) => (
  <g>
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={a} />
    {Array.from({ length: n }, (_, i) => {
      const a0 = ((i * 2) / (n * 2)) * Math.PI * 2 + sec * 0.25;
      const a1 = a0 + Math.PI / n;
      const R = 2600;
      return <path key={i} d={`M${cx},${cy} L${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} L${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R} Z`} fill={b} />;
    })}
  </g>
);

const WideSvg: React.FC<{ w: number; children: React.ReactNode }> = ({ w, children }) => (
  <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);

/* ---------- NEW transitions ---------- */
/** an orange slice spins in and fills the frame */
const SliceCut: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.55 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = Math.sin((d / dur) * Math.PI);
  const r = k * 1500;
  return (
    <Svg>
      <g transform={`translate(540 960) rotate(${d * 500})`}>
        <circle r={r} fill={ORANGE} stroke={INK} strokeWidth={14} />
        <circle r={r * 0.88} fill={ORANGE2} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M0,0 L${Math.cos((i * Math.PI) / 5) * r * 0.86},${Math.sin((i * Math.PI) / 5) * r * 0.86}`} stroke="#fff3d6" strokeWidth={r * 0.03 + 2} />)}
        <circle r={r * 0.1} fill="#fff3d6" />
      </g>
    </Svg>
  );
};
/** a sea wave rolls across the frame */
const WaveCut: React.FC<{ at: number; dur?: number; dir?: 1 | -1 }> = ({ at, dur = 0.6, dir = 1 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d / dur;
  const front = -600 + k * (W + 1800);
  const tail = front - 1300;
  const X = (x: number) => (dir === 1 ? x : W - x);
  const wave = (f: number) => {
    let p = `M${X(f - 2000)},-100 L${X(f)},-100`;
    for (let y = -100; y <= H + 100; y += 80) p += ` L${X(f + Math.sin(y / 90 + sec * 8) * 60)},${y}`;
    return p + ` L${X(f - 2000)},${H + 100} Z`;
  };
  return (
    <Svg>
      <path d={wave(front)} fill={AQUA} stroke={INK} strokeWidth={10} />
      <path d={wave(front - 90)} fill={OCEAN} />
      <path d={wave(front - 200)} fill={OCEAN2} />
      {tail > -2000 && <path d={wave(tail)} fill="none" />}
    </Svg>
  );
};

/* ======================= 1. HOOK 0–2.75 ======================= */
const S1: React.FC = () => {
  const { sec, t } = useT();
  const second = sec >= 1.4;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 2.75], [980, 940])} z={kf(sec, [0, 0.22, 1.4, 1.5, 2.75], [1.5, 1.0, 1.04, 1.18, 1.24], OUT)} sec={sec}
        r={second ? kf(sec, [1.4, 1.55], [-3, 2]) : 0} shake={sec < 0.3 || (second && sec < 1.7) ? 18 : 0}>
        <Svg>
          <Burst sec={sec} a={second ? DEEP : ORANGE} b={second ? DEEP2 : ORANGE2} />
          {/* coins exploding outward */}
          {Array.from({ length: 14 }, (_, i) => {
            const d = sec - 0.35 - (i % 4) * 0.04;
            if (d < 0) return null;
            const ang = (i / 14) * Math.PI * 2;
            const dist = d * (900 + (i % 3) * 200);
            return <Coin key={i} x={540 + Math.cos(ang) * dist} y={640 + Math.sin(ang) * dist + d * d * 900} s={0.9} r={d * 600} />;
          })}
          {!second ? (
            <g>
              <PriceSign x={540} y={kf(sec, [0, 0.15], [300, 640], OUT)} s={1.6} r={-4} text="10 دراهم" w={420} strike={kf(sec, [0.35, 0.5], [0, 1])} />
              {sec > 0.7 && <PriceSign x={600} y={760} s={pop(sec, 0.7) * 1.2} r={8} text="5" c={SUNSET} fg="#fff" w={180} />}
            </g>
          ) : (
            <g>
              {Array.from({ length: 5 }, (_, i) => {
                const d = sec - 1.4 - i * 0.05;
                return <Coin key={i} x={200 + i * 170} y={520 + d * 900 + Math.sin(i) * 40} s={0.7} r={d * 300} />;
              })}
              <text x={540} y={760} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={kf(sec, [1.4, 1.6], [0, 420], OUT)} fill={SUNSET} stroke={INK} strokeWidth={14} paintOrder="stroke">؟</text>
            </g>
          )}
          <Guy ch={HAMZA} t={t} x={540} y={1760} s={4.4} look={kf(sec, [0, 2.75], [0, 0.4])} expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.4, "panic"]])}
            keys={[K(0, { ...SHOCK, head: -6 }), K(1.4, { la1: -60, la2: -150, ra1: 60, ra2: 150, head: 6 }, SNAP)]}
            mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 2.2) * 5 })} />
        </Svg>
      </Cam>
      <Slam sec={sec} at={0.08} x={540} y={300} size={118} color="#fff" rot={-3} bg={SUNSET} until={1.38}>نقص للنص!</Slam>
      <Slam sec={sec} at={1.45} x={540} y={300} size={120} color={GOLD} rot={3} bg={DEEP}>وعلاش خسر؟</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 2. CORNICHE ARRIVAL 2.75–5.27 ======================= */
const S2: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 2.75;
  const G = 1500;
  const WW = 2400;
  const hx = kf(g, [2.75, 5.0], [150, 1350]);
  return (
    <AbsoluteFill>
      <Cam cx={hx + 220} cy={kf(g, [2.75, 3.4, 5.27], [800, 1060, 1040], OUT)} z={kf(g, [2.75, 3.4, 5.27], [0.95, 1.05, 1.12], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <Corniche w={WW} G={G} sec={sec} />
          <JuiceCart x={hx + 330} y={G + 40} s={0.75} body={HAMZA_CART} sign="عصير" wheel={g * 300} juice={0.85} />
          <Guy ch={HAMZA} t={t} x={hx} y={groundY(1.9, G + 20)} s={1.9} look={0.6} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 2.75, [[0, "happy"], [4.3, "focus"]])} base={PUSH} keys={[K(0, PUSH)]}
            mod={(tt, p) => (tt / 30 + 2.75 < 5.0 ? { ...p, ...walkCycle(tt, 0.4) } : breathe(tt, p, 1))} />
        </WideSvg>
      </Cam>
      <NameTag sec={g} at={2.85} text="حمزة" c="#ff7a1a" x={540} y={330} />
    </AbsoluteFill>
  );
};

/* ======================= 3. SI BRAHIM 5.27–7.56 ======================= */
const S3: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 5.27;
  const G = 1500;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [5.27, 7.56], [640, 600])} cy={kf(g, [5.27, 7.56], [1000, 960])} z={kf(g, [5.27, 5.6, 7.56], [1.35, 1.12, 1.22], OUT)} sec={sec}>
        <Svg>
          <Corniche w={W} G={G} sec={sec} />
          <Guy ch={BRAHIM} t={t} x={840} y={groundY(1.9, G + 20)} s={1.9} facing={-1} look={0.7} seed={4}
            expr="happy" talk={talkIn([[1.2, 1.6]])}
            keys={[K(0, WAVE), K(0.5, { ...WAVE, ra2: 80 }, SNAP), K(1.0, { ra1: 70, ra2: 60, la1: -50, la2: -60 }, SNAP)]}>
            {(j) => (g > 6.3 ? <Orange x={j.rHand[0]} y={j.rHand[1] - 10} s={0.9} r={g * 90} /> : null)}
          </Guy>
          <JuiceCart x={420} y={G + 40} s={0.95} body={BRAHIM_CART} sign="عصير طبيعي" juice={0.9} oranges={9} />
          <PriceSign x={260} y={kf(g, [6.4, 6.65], [-200, 760], OUT)} s={0.9} r={-6} text="10 دراهم" w={380} />
        </Svg>
      </Cam>
      <NameTag sec={g} at={5.4} text="سي إبراهيم" c="#7b2cbf" x={540} y={330} />
    </AbsoluteFill>
  );
};

/* ======================= 4. HALF PRICE + QUEUE 7.56–10.14 ======================= */
const S4: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 7.56;
  const G = 1500;
  const WW = 1700;
  const queue = g >= 8.8;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [7.56, 8.8, 10.14], [480, 520, 820], OUT)} cy={kf(g, [7.56, 8.8, 10.14], [980, 1050, 1080])} z={kf(g, [7.56, 7.75, 8.8, 10.14], [1.3, 1.15, 1.1, 0.98], OUT)} ww={WW} sec={sec}
        shake={g > 7.85 && g < 8.05 ? 14 : 0}>
        <WideSvg w={WW}>
          <Corniche w={WW} G={G} sec={sec} />
          <Guy ch={HAMZA} t={t} x={330} y={groundY(1.9, G - 40)} s={1.9} facing={1} look={0.7} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 7.56, [[0, "focus"], [7.9, "happy"]])} talk={talkIn([[1.1, 1.6]])}
            keys={[K(0, { ra1: 60, ra2: 40 }), K(0.3, CHEER, SNAP), K(1.3, { ...CHEER, la1: -120 }, SNAP), K(1.8, WAVE, SNAP)]}
            mod={(tt, p) => ({ ...p, y: p.y - Math.abs(Math.sin(tt * 0.25)) * 18 })} />
          <JuiceCart x={470} y={G + 40} s={0.9} body={HAMZA_CART} sign="عصير" juice={kf(g, [8.8, 10.1], [0.9, 0.5])} />
          <PriceSign x={470} y={kf(g, [7.75, 7.9], [-200, 760], OUT)} s={1.05} r={-5} text="5 دراهم" c={SUNSET} fg="#fff" w={360} />
          {/* queue walks in */}
          {CUST.map((c, i) => {
            const tx = 900 + i * 170;
            const x = queue ? kf(g, [8.8 + i * 0.12, 9.6 + i * 0.12], [WW + 200 + i * 120, tx], OUT) : WW + 400;
            const walking = g < 9.6 + i * 0.12;
            return (
              <Guy key={i} ch={c} t={t} x={x} y={groundY(1.6, G + 60)} s={1.6} facing={-1} look={0.8} seed={10 + i} expr={i % 2 ? "happy" : "neutral"}
                keys={[K(0, {})]} mod={(tt, p) => (walking ? { ...p, ...walkCycle(tt + i * 3, 0.45) } : breathe(tt, p, i))}>
                {(j) => (i === 0 && g > 9.7 ? <Coin x={j.rHand[0] - 10} y={j.rHand[1]} s={0.5} /> : null)}
              </Guy>
            );
          })}
          {queue && Array.from({ length: 4 }, (_, i) => {
            const d = g - 9.2 - i * 0.2;
            if (d < 0 || d > 0.6) return null;
            return <Coin key={i} x={760 - d * 300} y={1000 - Math.sin(d * Math.PI * 1.6) * 200} s={0.6} r={d * 600} />;
          })}
        </WideSvg>
      </Cam>
      <Slam sec={g} at={7.78} x={540} y={300} size={130} color="#fff" rot={-4} bg={SUNSET} until={8.75}>بخمسة!</Slam>
      <Slam sec={g} at={8.9} x={540} y={300} size={110} color={GOLD} rot={3} bg={DEEP}>الصف عندو!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 5. COSTS UP, PROFIT TINY 10.14–13.14 ======================= */
const S5: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 10.14;
  const G = 1460;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [10.14, 13.14], [920, 1000])} z={kf(g, [10.14, 10.4, 11.5, 11.6, 13.14], [1.2, 1.0, 1.02, 1.14, 1.2], OUT)} sec={sec} r={kf(g, [11.5, 13.14], [0, -3])}
        shake={g > 11.55 && g < 11.75 ? 12 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={G + 300} fill={SANDY} />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-300 + i * 200} y={-300} width={100} height={G + 300} fill="#e8c46f" opacity={0.6} />)}
          {/* market awning */}
          <path d={`M-300,380 L${W + 300},380 L${W + 300},470 L-300,470 Z`} fill={SUNSET} stroke={INK} strokeWidth={8} />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-300 + i * 140},470 q70,60 140,0`} fill={i % 2 ? SUNSET : "#fff"} stroke={INK} strokeWidth={6} />)}
          <rect x={-300} y={G} width={W + 600} height={700} fill="#b5763c" />
          <rect x={-300} y={G - 8} width={W + 600} height={14} fill={INK} />
          {/* crates with rising prices */}
          <Crate x={250} y={G} s={kf(g, [10.2, 10.4], [0, 1.0], OUT)} price="+2" n={10} />
          <Crate x={250} y={G - 170} s={kf(g, [10.6, 10.8], [0, 1.0], OUT)} price="+4" n={8} />
          <Crate x={250} y={G - 340} s={kf(g, [11.0, 11.2], [0, 1.0], OUT)} price="+6" n={6} />
          <UpArrow x={420} y={1000} s={1.0} k={kf(g, [10.3, 11.4], [0, 1])} />
          <Guy ch={HAMZA} t={t} x={780} y={groundY(1.9, G + 20)} s={1.9} facing={-1} look={kf(g, [10.2, 11.6], [0.2, -0.6])} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 10.14, [[0, "worried"], [11.6, "sad"]])}
            keys={[K(0, { la1: -40, la2: -30, ra1: 40, ra2: 30 }), K(1.45, { ra1: 100, ra2: -30, la1: -20, la2: 10, head: 12 }, SNAP)]}>
            {(j) => (g > 11.5 ? <Coin x={j.rHand[0] - 10} y={j.rHand[1] - 30} s={kf(g, [11.5, 11.7], [0, 0.35], OUT)} /> : null)}
          </Guy>
          {g > 11.6 && <circle cx={690} cy={930} r={kf(g, [11.6, 11.9], [0, 80], OUT)} fill="none" stroke={SUNSET} strokeWidth={8} strokeDasharray="20 14" />}
        </Svg>
      </Cam>
      <Slam sec={g} at={10.3} x={540} y={300} size={110} color="#fff" rot={-3} bg={SUNSET} until={11.5}>الليمون غالي</Slam>
      <Slam sec={g} at={11.6} x={540} y={300} size={110} color={GOLD} rot={3} bg={DEEP}>الربح صغير</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 6. WATER IN THE JUICE 13.14–15.46 ======================= */
const S6: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 13.14;
  const G = 1540;
  const pour = kf(g, [13.4, 14.2], [0, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [13.14, 15.46], [520, 500])} cy={kf(g, [13.14, 15.46], [1000, 1060])} z={kf(g, [13.14, 13.4, 15.46], [1.5, 1.32, 1.45], OUT)} sec={sec} r={kf(g, [13.14, 15.46], [-6, -3])}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={DEEP2} />
          {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 173) % 900} r={40 + (i % 3) * 20} fill={OCEAN2} opacity={0.4} />)}
          <JuiceCart x={660} y={G} s={1.15} body={HAMZA_CART} sign="عصير" juice={kf(g, [13.5, 14.3], [0.4, 0.85])} water={kf(g, [13.5, 14.3], [0, 1])} oranges={Math.round(kf(g, [14.3, 15.2], [7, 2]))} />
          <Guy ch={HAMZA} t={t} x={kf(g, [13.14, 13.4], [280, 310])} y={groundY(2.0, G - 60)} s={2.0} facing={1} look={-0.8} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 13.14, [[0, "worried"], [14.3, "evil"]])}
            keys={[K(0, { ra1: 100, ra2: 40, la1: 80, la2: 40, lean: 10 }), K(0.3, { ra1: 120, ra2: 70, la1: 100, la2: 60, lean: 14 }, SNAP), K(1.1, { ra1: 40, ra2: 20, la1: -30, la2: 10, lean: 2 }, SNAP)]}>
            {(j) => (g < 14.3 ? <WaterJug x={j.rHand[0] + 60} y={j.rHand[1] + 60} s={0.9} r={kf(g, [13.3, 13.5], [0, 115])} /> : null)}
          </Guy>
          {/* water stream */}
          {g > 13.5 && g < 14.25 && <path d={`M${560},${1020} Q${560},${1080} ${545},${1130 + pour * 20}`} stroke="#9fdcff" strokeWidth={22} fill="none" strokeLinecap="round" />}
          {/* oranges sneaking away */}
          {g > 14.3 && Array.from({ length: 3 }, (_, i) => {
            const d = g - 14.3 - i * 0.18;
            if (d < 0) return null;
            return <Orange key={i} x={860 + d * 600} y={1260 - Math.sin(Math.min(d, 1) * Math.PI) * 220 + d * 200} s={1.0} r={d * 400} />;
          })}
        </Svg>
      </Cam>
      <Slam sec={g} at={13.25} x={540} y={300} size={120} color="#fff" rot={-3} bg={OCEAN2} until={14.2}>+ الما…</Slam>
      <Slam sec={g} at={14.3} x={540} y={300} size={120} color={GOLD} rot={3} bg={SUNSET}>- الليمون</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 7. THEY DRINK ONCE… 15.46–18.31 ======================= */
const S7: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 15.46;
  const G = 1500;
  const WW = 1600;
  const leave = g >= 17.0;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [15.46, 17.0, 18.31], [640, 700, 560], OUT)} cy={kf(g, [15.46, 18.31], [1000, 1020])} z={kf(g, [15.46, 15.7, 17.0, 18.31], [1.3, 1.12, 1.15, 1.0], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <Corniche w={WW} G={G} sec={sec} dusk={kf(g, [16.5, 17.5], [0, 1]) > 0.5 ? 1 : 0} />
          <JuiceCart x={360} y={G + 40} s={0.9} body={HAMZA_CART} sign="عصير" juice={0.6} water={1} oranges={2} />
          <PriceSign x={360} y={740} s={0.85} r={-5} text="5 دراهم" c={SUNSET} fg="#fff" w={360} />
          <Guy ch={HAMZA} t={t} x={200} y={groundY(1.9, G - 40)} s={1.9} look={0.8} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 15.46, [[0, "happy"], [16.6, "worried"], [17.5, "sad"]])}
            keys={[K(0, WAVE), K(1.3, { la1: -30, la2: 10, ra1: 40, ra2: 20 }, SNAP), K(2.0, SLUMP, SNAP)]} />
          {CUST.slice(0, 3).map((c, i) => {
            const x0 = 760 + i * 230;
            const x = leave ? kf(g, [17.0 + i * 0.1, 18.3], [x0, x0 + 900], Easing.in(Easing.quad)) : x0;
            return (
              <Guy key={i} ch={c} t={t} x={x} y={groundY(1.7, G + 60)} s={1.7} facing={leave ? 1 : -1} look={0.6} seed={20 + i}
                expr={(tt) => pick<Expr>(tt / 30 + 15.46, [[0, "neutral"], [16.15 + i * 0.12, i === 1 ? "angry" : "sad"]])}
                keys={[K(0, { ra1: 110, ra2: 70, la1: -20, la2: 10, head: -6 }), K(0.7 + i * 0.12, { ra1: 90, ra2: 60, head: 10 }, SNAP), K(1.6, { ra1: 20, ra2: 10, la1: -20, la2: 10 }, SNAP)]}
                mod={(tt, p) => (leave ? { ...p, ...walkCycle(tt + i * 4, 0.45) } : breathe(tt, p, i))}>
                {(j) => (g < 17.0 ? <Glass x={j.rHand[0] + 10} y={j.rHand[1] + 40} s={0.5} water={1} fill={kf(g, [15.6, 16.3], [0.8, 0.5])} /> : null)}
              </Guy>
            );
          })}
          {/* grimace squiggles */}
          {g > 16.2 && g < 17.0 && [0, 1, 2].map((i) => <path key={i} d={`M${700 + i * 230},${880} q20,-30 40,0 q20,30 40,0`} stroke={SUNSET} strokeWidth={8} fill="none" />)}
        </WideSvg>
      </Cam>
      <Slam sec={g} at={16.5} x={540} y={300} size={110} color="#fff" rot={-3} bg={OCEAN2} until={17.4}>مرة وحدة…</Slam>
      <Slam sec={g} at={17.47} x={540} y={300} size={130} color={GOLD} rot={3} bg={SUNSET}>ما رجعوش!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 8. SI BRAHIM KNOWS EVERY NAME 18.31–20.86 ======================= */
const S8: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 18.31;
  const G = 1500;
  const WW = 1800;
  const names = ["أهلا سي علي!", "لاباس خديجة؟", "مرحبا حاج!"];
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [18.31, 20.86], [520, 1100])} cy={kf(g, [18.31, 20.86], [960, 1000])} z={kf(g, [18.31, 18.6, 20.86], [1.2, 1.05, 1.1], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <Corniche w={WW} G={G} sec={sec} dusk={1} />
          <JuiceCart x={420} y={G + 40} s={0.9} body={BRAHIM_CART} sign="عصير طبيعي" juice={0.9} oranges={9} glow={0.6} />
          <Guy ch={BRAHIM} t={t} x={230} y={groundY(1.9, G - 40)} s={1.9} look={0.7} seed={4} expr="happy" talk={talkIn([[0.1, 0.6], [0.9, 1.4], [1.7, 2.2]])}
            keys={[K(0, WAVE), K(0.8, { ...WAVE, ra1: 130 }, SNAP), K(1.6, WAVE, SNAP)]} />
          {CUST.map((c, i) => (
            <Guy key={i} ch={c} t={t} x={800 + i * 200} y={groundY(1.6, G + 60)} s={1.6} facing={-1} look={0.8} seed={30 + i} expr={(tt) => (tt / 30 + 18.31 > 18.6 + i * 0.4 ? "happy" : "neutral")}
              keys={[K(0, {}), K(0.4 + i * 0.4, { ra1: 140, ra2: 30 }, SNAP), K(0.9 + i * 0.4, { ra1: 20, ra2: 10 }, SNAP)]}>
              {(j) => (i < 3 ? <Glass x={j.lHand[0] - 10} y={j.lHand[1] + 40} s={0.45} fill={0.8} /> : null)}
            </Guy>
          ))}
          {names.map((n, i) => {
            const at = 18.5 + i * 0.75;
            if (g < at) return null;
            return <Bubble key={i} x={820 + i * 330} y={720 - (i % 2) * 90} s={pop(g, at) * 0.85} text={n} c={i === 1 ? GOLD : "#fff"} tail={-1} w={440} />;
          })}
          {/* hearts rising */}
          {Array.from({ length: 6 }, (_, i) => {
            const d = (g * 0.8 + i / 6) % 1;
            return <path key={i} d="M0,8 C-14,-6 -26,8 0,28 C26,8 14,-6 0,8 Z" fill={SUNSET} stroke={INK} strokeWidth={3} transform={`translate(${380 + (i * 210) % 1300} ${1050 - d * 260}) scale(${1.4 * (1 - d * 0.5)})`} opacity={1 - d} />;
          })}
        </WideSvg>
      </Cam>
      <Slam sec={g} at={19.45} x={540} y={300} size={110} color={GOLD} rot={-3} bg={BRAHIM.shirt}>بسميتو!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 9. HAMZA ASKS 20.86–23.59 ======================= */
const S9: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 20.86;
  const G = 1500;
  const hx = kf(g, [20.9, 21.6], [-150, 330]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [20.86, 21.7, 23.59], [460, 540, 520])} cy={kf(g, [20.86, 23.59], [1000, 940])} z={kf(g, [20.86, 21.7, 21.8, 23.59], [1.05, 1.15, 1.32, 1.4], OUT)} sec={sec}
        shake={g > 21.65 && g < 21.85 ? 10 : 0}>
        <Svg>
          <Corniche w={W} G={G} sec={sec} dusk={1} />
          <Guy ch={HAMZA} t={t} x={hx} y={groundY(1.9, G + 20)} s={1.9} look={0.9} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 20.86, [[0, "sad"], [21.6, "worried"], [22.4, "angry"]])} talk={talkIn([[0.8, 2.6]])}
            keys={[K(0, {}), K(0.8, SHRUG, SNAP), K(1.6, { ...POINT, ra1: 80 }, SNAP)]}
            mod={(tt, p) => (tt / 30 < 0.75 ? { ...p, ...walkCycle(tt, 0.45) } : breathe(tt, p, 1))} />
          <Guy ch={BRAHIM} t={t} x={780} y={groundY(1.9, G + 20)} s={1.9} facing={-1} look={0.6} seed={4}
            expr={(tt) => pick<Expr>(tt / 30 + 20.86, [[0, "happy"], [21.7, "neutral"]])} keys={[K(0, { ra1: 70, ra2: 60, la1: -40, la2: -50 })]}>
            {(j) => <Glass x={j.rHand[0] + 10} y={j.rHand[1] + 40} s={0.45} fill={0.8} />}
          </Guy>
        </Svg>
      </Cam>
      <Slam sec={g} at={21.66} x={540} y={300} size={140} color="#fff" rot={-4} bg={SUNSET}>علاش؟!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 10. "LOOK AT YOUR CART" 23.59–26.84 ======================= */
const S10: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 23.59;
  const G = 1500;
  const WW = 2000;
  const pan = g >= 25.0;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [23.59, 25.0, 26.2], [520, 560, 1450], OUT)} cy={kf(g, [23.59, 25.0, 26.84], [940, 980, 1120])} z={kf(g, [23.59, 23.9, 25.0, 26.84], [1.4, 1.25, 1.2, 1.3], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <Corniche w={WW} G={G} sec={sec} dusk={1} />
          <Guy ch={HAMZA} t={t} x={330} y={groundY(1.9, G + 20)} s={1.9} look={pan ? 0.9 : 0.8} facing={pan ? -1 : 1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 23.59, [[0, "worried"], [25.2, "shock"]])} keys={[K(0, {}), K(1.6, { la1: -40, la2: -20, ra1: 40, ra2: 20 }, SNAP)]} />
          <Guy ch={BRAHIM} t={t} x={780} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.5} seed={4}
            expr={(tt) => pick<Expr>(tt / 30 + 23.59, [[0, "happy"], [25.0, "relief"]])} talk={talkIn([[0.1, 1.1], [1.25, 3.1]])}
            keys={[K(0, LAUGH), K(0.6, { ...LAUGH, head: -6 }, SNAP), K(1.25, POINT, SNAP), K(2.5, { ...POINT, ra1: 85 }, SNAP)]}
            mod={(tt, p) => (tt / 30 < 1.2 ? { ...p, y: p.y - Math.abs(Math.sin(tt * 0.6)) * 14 } : breathe(tt, p, 4))} />
          {/* the cart, parked further along */}
          <JuiceCart x={1500} y={G + 40} s={0.95} body={HAMZA_CART} sign="عصير" juice={0.5} water={1} oranges={2} glow={kf(g, [25.6, 26.3], [0, 1])} />
          {g > 25.4 && <path d={`M1180,${1180} q120,-120 240,-60`} stroke={GOLD} strokeWidth={14} fill="none" strokeDasharray={`${kf(g, [25.4, 25.9], [0, 400])} 400`} strokeLinecap="round" />}
        </WideSvg>
      </Cam>
      <Slam sec={g} at={24.9} x={540} y={300} size={110} color={GOLD} rot={3} bg={BRAHIM.shirt}>شوف الكروسة!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 11. THE NAME UNDER THE PAINT 26.84–29.94 ======================= */
const S11: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 26.84;
  const G = 1500;
  const shock = g >= 29.05;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [26.84, 29.05, 29.94], [540, 560, 560])} cy={kf(g, [26.84, 29.05, 29.15, 29.94], [1160, 1260, 1240, 1220])} z={kf(g, [26.84, 27.1, 29.05, 29.15, 29.94], [1.2, 1.32, 1.38, 1.55, 1.6], OUT)} sec={sec}
        shake={shock && g < 29.3 ? 18 : 0} r={shock ? kf(g, [29.05, 29.2], [0, -3]) : 0}>
        <Svg>
          <Corniche w={W} G={G} sec={sec} dusk={1} />
          <JuiceCart x={640} y={G + 40} s={1.0} body={HAMZA_CART} sign="عصير" juice={0.5} water={1} oranges={2} scratch={kf(g, [27.2, 28.9], [0, 1])} />
          <Guy ch={HAMZA} t={t} x={330} y={groundY(1.9, G + 20) + 40} s={1.9} look={0.8} seed={1} base={KNEEL}
            expr={(tt) => pick<Expr>(tt / 30 + 26.84, [[0, "focus"], [29.05, "shock"]])}
            keys={[K(0, { ra1: 90, ra2: -10, la1: -20, la2: 10 }), K(2.2, { ra1: 90, ra2: -10, la1: -130, la2: -40, head: -10 }, SNAP)]}
            mod={(tt, p) => ({ ...breathe(tt, p, 1), ra1: p.ra1 + (tt / 30 + 26.84 < 28.9 ? Math.sin(tt * 1.4) * 10 : 0) })}>
            {(j) => (g < 28.95 ? <Coin x={j.rHand[0] + 14} y={j.rHand[1]} s={0.45} r={g * 200} /> : null)}
          </Guy>
          {/* paint flakes */}
          {g > 27.2 && g < 29.0 && Array.from({ length: 6 }, (_, i) => {
            const d = ((g - 27.2) * 2 + i / 6) % 1;
            return <rect key={i} x={560 + i * 40 + d * 20} y={1420 + d * 160} width={14} height={8} fill={HAMZA_CART} stroke={INK} strokeWidth={2} transform={`rotate(${d * 300} ${560 + i * 40} ${1420 + d * 160})`} opacity={1 - d} />;
          })}
          {shock && <circle cx={640} cy={1405} r={kf(g, [29.05, 29.4], [0, 500], OUT)} fill="none" stroke="#fff" strokeWidth={10} opacity={kf(g, [29.05, 29.7], [0.9, 0])} />}
        </Svg>
      </Cam>
      {shock && <Slam sec={g} at={29.08} x={540} y={300} size={150} color={GOLD} rot={-4} bg={SUNSET}>إبراهيم!</Slam>}
    </AbsoluteFill>
  );
};

/* ======================= 12. FLASHBACK (sepia) 29.94–33.69 ======================= */
const S12: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 29.94;
  const G = 1500;
  const shut = g >= 32.0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: "sepia(0.75) contrast(1.05)" }}>
        <Cam cx={kf(g, [29.94, 33.69], [560, 520])} cy={kf(g, [29.94, 33.69], [1000, 1080])} z={kf(g, [29.94, 30.3, 32.0, 32.1, 33.69], [1.0, 1.1, 1.14, 1.3, 1.36], OUT)} sec={sec}
          shake={shut && g < 32.2 ? 12 : 0}>
          <Svg>
            <Corniche w={W} G={G} sec={sec} sepia />
            <JuiceCart x={560} y={G + 40} s={0.95} sepia sign="عصير" juice={0.3} water={1} oranges={1} />
            <PriceSign x={560} y={760} s={0.9} r={-5} text="5 دراهم" c="#f2e2c6" w={360} />
            {shut && <PriceSign x={560} y={kf(g, [32.0, 32.15], [300, 1260], OUT)} s={1.2} r={6} text="مسدود" c={SEP2} fg="#f2e2c6" w={420} />}
            <Guy ch={YOUNG_BRAHIM} t={t} x={210} y={groundY(1.9, G + 20)} s={1.9} look={0.4} seed={6}
              expr={(tt) => pick<Expr>(tt / 30 + 29.94, [[0, "worried"], [31.0, "sad"], [32.0, "cry"]])}
              keys={[K(0, { la1: -30, la2: 10, ra1: 30, ra2: 10 }), K(1.0, SLUMP, SNAP), K(2.1, { ...SLUMP, la1: -40, la2: -120, ra1: 40, ra2: 120, head: 20 }, SNAP)]} />
            {/* empty promenade: blowing paper */}
            {Array.from({ length: 3 }, (_, i) => {
              const d = (g * 0.4 + i / 3) % 1;
              return <rect key={i} x={1100 - d * 1300} y={1380 + Math.sin(d * 12 + i) * 40} width={40} height={30} fill="#f2e2c6" stroke={INK} strokeWidth={3} transform={`rotate(${d * 500} ${1100 - d * 1300} ${1380})`} />;
            })}
          </Svg>
        </Cam>
      </AbsoluteFill>
      {/* film look: vignette + scratches */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 45%, rgba(40,24,10,0.6) 100%)" }} />
      <Svg>
        {Array.from({ length: 3 }, (_, i) => <rect key={i} x={(Math.floor(g * 12) * 337 + i * 401) % W} y={0} width={3} height={H} fill="#fff" opacity={0.25} />)}
      </Svg>
      <NameTag sec={g} at={30.05} text="شحال هادي…" c={SEP2} x={540} y={330} size={84} until={31.95} />
      <Slam sec={g} at={32.05} x={540} y={300} size={130} color="#f2e2c6" rot={3} bg={SEP2}>بالرخص… سد!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 13. MESSAGE: ONCE vs ALWAYS 33.69–36.89 ======================= */
const S13: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 33.69;
  const second = g >= 35.3;
  const ang = g * 3;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [33.69, 36.89], [960, 990])} z={kf(g, [33.69, 33.95, 35.3, 35.4, 36.89], [1.25, 1.02, 1.04, 1.1, 1.14], OUT)} sec={sec}>
        <Svg>
          <Burst sec={sec * 0.6} a={DEEP} b={DEEP2} cy={1000} />
          {/* left: cheap glass, one customer passes once and leaves */}
          <g opacity={second ? 0.45 : 1}>
            <Glass x={290} y={1180} s={1.35} water={1} fill={0.45} />
            <PriceSign x={290} y={760} s={0.75} r={-5} text="5" c={SUNSET} fg="#fff" w={180} />
            <Guy ch={CUST[1]} t={t} x={kf(g, [33.8, 35.2], [-120, 560])} y={groundY(1.2, 1460)} s={1.2} look={0.8} seed={40} expr={(tt) => (tt / 30 + 33.69 > 34.6 ? "sad" : "neutral")}
              keys={[K(0, {})]} mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.45) })} />
          </g>
          {/* right: real glass, customers loop back */}
          <g>
            <Glass x={790} y={1180} s={1.35} fill={0.9} glow={second ? 1 : 0.3} />
            <PriceSign x={790} y={760} s={0.75} r={5} text="10" c={GOLD} w={200} />
            {second && <circle cx={790} cy={1060} r={300} fill="none" stroke={GOLD} strokeWidth={10} strokeDasharray="30 24" transform={`rotate(${g * 60} 790 1060)`} />}
            {second && [0, 1, 2].map((i) => (
              <Guy key={i} ch={CUST[(i + 2) % 5]} t={t} x={790 + Math.cos(ang + i * 2.1) * 300} y={1060 + Math.sin(ang + i * 2.1) * 240 + 60} s={0.7} look={0.8} seed={50 + i}
                facing={Math.sin(ang + i * 2.1) > 0 ? -1 : 1} expr="happy" keys={[K(0, {})]} mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.5) })} />
            ))}
          </g>
          <text x={290} y={1330} textAnchor="middle" direction="rtl" fontFamily={FONT_AR.title} fontSize={78} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">مرة</text>
          {second && <text x={790} y={1330} textAnchor="middle" direction="rtl" fontFamily={FONT_AR.title} fontSize={78 * pop(g, 35.35)} fill={GOLD} stroke={INK} strokeWidth={10} paintOrder="stroke">ديما</text>}
        </Svg>
      </Cam>
      <Slam sec={g} at={33.8} x={540} y={300} size={110} color="#fff" rot={-3} bg={SUNSET} until={35.25}>الرخص = مرة</Slam>
      <Slam sec={g} at={35.35} x={540} y={300} size={104} color={GOLD} rot={3} bg={BRAHIM.shirt}>الجودة كترجعهم</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 14. QUESTION 36.89–40 ======================= */
const S14: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 36.89;
  const G = 1460;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [36.89, 40], [560, 540])} cy={kf(g, [36.89, 40], [1000, 960])} z={kf(g, [36.89, 37.2, 40], [1.3, 1.08, 1.16], OUT)} sec={sec}>
        <Svg>
          <Corniche w={W} G={G} sec={sec} />
          <JuiceCart x={560} y={G + 40} s={0.95} body={HAMZA_CART} sign="عصير طبيعي" juice={0.95} oranges={10} glow={kf(g, [37.0, 37.6], [0, 1])} />
          <Guy ch={HAMZA} t={t} x={230} y={groundY(1.9, G + 20)} s={1.9} look={0.7} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 36.89, [[0, "focus"], [37.5, "happy"]])}
            keys={[K(0, { ra1: 70, ra2: 60, la1: -40, la2: -50 }), K(0.6, WAVE, SNAP)]}>
            {(j) => (g < 37.5 ? <Orange x={j.rHand[0]} y={j.rHand[1] - 10} s={0.9} /> : null)}
          </Guy>
          <Guy ch={BRAHIM} t={t} x={880} y={groundY(1.9, G + 20)} s={1.9} facing={-1} look={0.5} seed={4} expr="happy"
            keys={[K(0, { la1: -20, ra1: 20 }), K(1.0, { ra1: 150, ra2: 30, la1: -20 }, SNAP)]} />
          {/* first returning customer */}
          <Guy ch={CUST[0]} t={t} x={kf(g, [37.2, 38.4], [1300, 1000])} y={groundY(1.6, G + 60)} s={1.6} facing={-1} look={0.8} seed={60} expr="happy"
            keys={[K(0, {})]} mod={(tt, p) => (tt / 30 + 36.89 < 38.4 ? { ...p, ...walkCycle(tt, 0.45) } : breathe(tt, p, 6))} />
        </Svg>
      </Cam>
      <Slam sec={g} at={37.0} x={540} y={300} size={120} color="#fff" rot={-3} bg={SUNSET} until={38.1}>الثمن…</Slam>
      <Slam sec={g} at={38.15} x={540} y={300} size={120} color={GOLD} rot={3} bg={DEEP}>ولا الثقة؟</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.75, S1], [2.75, 5.27, S2], [5.27, 7.56, S3], [7.56, 10.14, S4], [10.14, 13.14, S5], [13.14, 15.46, S6], [15.46, 18.31, S7],
  [18.31, 20.86, S8], [20.86, 23.59, S9], [23.59, 26.84, S10], [26.84, 29.94, S11], [29.94, 33.69, S12], [33.69, 36.89, S13], [36.89, 40, S14],
];

const VO: [string, number, number][] = [
  ["v1", 0.05, 2.62], ["v2", 2.82, 2.37], ["v3", 5.34, 2.14], ["v4", 7.63, 2.43], ["v5", 10.21, 2.85], ["v6", 13.21, 2.17], ["v7", 15.53, 2.7],
  ["v8", 18.38, 2.4], ["v9", 20.93, 2.58], ["v10", 23.66, 3.1], ["v11", 26.91, 2.95], ["v12", 30.01, 3.6], ["v13", 33.76, 3.05], ["v14", 36.96, 2.53],
];

export const ROKHS_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.2, text: "نقص الثمن للنص…", hl: ["للنص…"], big: true },
  { a: 1.45, b: 2.67, text: "وعلاش هو اللي خسر؟", hl: ["خسر؟"], big: true },
  { a: 2.82, b: 3.8, text: "حمزة حط كروسة", hl: ["حمزة"] },
  { a: 3.85, b: 5.19, text: "ديال العصير فالكورنيش.", hl: ["العصير"] },
  { a: 5.34, b: 6.4, text: "حداه، سي إبراهيم", hl: ["إبراهيم"] },
  { a: 6.45, b: 7.48, text: "كيبيع الكاس بعشرة.", hl: ["بعشرة."], big: true },
  { a: 7.63, b: 8.6, text: "حمزة دارو بخمسة…", hl: ["بخمسة…"], big: true },
  { a: 8.88, b: 10.06, text: "والصف ولى عندو!", hl: ["والصف"] },
  { a: 10.21, b: 11.41, text: "ولكن الليمون غالي،", hl: ["غالي،"] },
  { a: 11.59, b: 13.06, text: "والربح صغير بزاف.", hl: ["صغير"], big: true },
  { a: 13.21, b: 14.08, text: "ولا كيزيد الما…", hl: ["الما…"], big: true },
  { a: 14.27, b: 15.38, text: "وكينقص الليمون.", hl: ["وكينقص"] },
  { a: 15.53, b: 16.2, text: "والكليان؟", hl: ["والكليان؟"] },
  { a: 16.5, b: 17.24, text: "شربو مرة وحدة…", hl: ["مرة"] },
  { a: 17.47, b: 18.23, text: "وما رجعوش.", hl: ["رجعوش."], big: true },
  { a: 18.38, b: 19.22, text: "أما سي إبراهيم،", hl: ["إبراهيم،"] },
  { a: 19.42, b: 20.78, text: "كيعيط لكل كليان بسميتو.", hl: ["بسميتو."] },
  { a: 20.93, b: 21.6, text: "مشى عندو:", hl: [] },
  { a: 21.65, b: 23.51, text: "علاش كيشريو منك وانت غالي؟", hl: ["علاش", "غالي؟"] },
  { a: 23.66, b: 24.8, text: "ضحك وقال ليه:", hl: ["ضحك"] },
  { a: 24.85, b: 26.76, text: "شوف الكروسة ديالك مزيان.", hl: ["الكروسة"] },
  { a: 26.91, b: 27.7, text: "تحت الصباغة…", hl: ["الصباغة…"] },
  { a: 27.99, b: 28.89, text: "مكتوبة سمية:", hl: ["سمية:"] },
  { a: 29.07, b: 29.86, text: "إبراهيم!", hl: ["إبراهيم!"], big: true },
  { a: 30.01, b: 31.9, text: "هي الكروسة اللي سد بيها…", hl: ["سد"] },
  { a: 32.0, b: 33.61, text: "ملي كان كيبيع بالرخص.", hl: ["بالرخص."], big: true },
  { a: 33.76, b: 35.3, text: "الرخص كيجيب الناس مرة…", hl: ["مرة…"] },
  { a: 35.35, b: 36.81, text: "والجودة هي اللي كترجعهم.", hl: ["والجودة", "كترجعهم."] },
  { a: 36.96, b: 38.1, text: "وانت، كتبيع الثمن…", hl: ["الثمن…"], big: true },
  { a: 38.15, b: 39.49, text: "ولا كتبيع الثقة؟", hl: ["الثقة؟"], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.05, "sfx/slam", 0.3), S(0.15, "sfx/thud", 0.3), S(0.35, "sfx/scribble", 0.3), S(0.4, "fx/cash", 0.35), S(0.7, "sfx/stamp", 0.35), S(1.4, "sfx/slam", 0.35), S(1.42, "sfx/stinger", 0.25), S(1.45, "sfx/buzz", 0.18),
  S(2.75, "sfx/whoosh", 0.3), S(2.85, "sfx/pop", 0.3), ...Array.from({ length: 7 }, (_, i) => S(2.9 + i * 0.3, "fx/step", 0.15)),
  S(5.27, "sfx/swish", 0.3), S(5.4, "sfx/pop", 0.3), S(6.3, "sfx/boing", 0.15), S(6.45, "sfx/swish", 0.25), S(6.6, "sfx/thud", 0.25),
  S(7.56, "sfx/whoosh", 0.25), S(7.78, "sfx/slam", 0.35), S(7.8, "sfx/stamp", 0.3), S(8.8, "sfx/whoosh_long", 0.2), S(8.9, "sfx/slam", 0.25), ...[9.2, 9.4, 9.6, 9.8].map((x) => S(x, "sfx/kaching", 0.15)),
  S(10.14, "sfx/swirl", 0.2), S(10.2, "sfx/thud", 0.3), S(10.6, "sfx/thud", 0.3), S(11.0, "sfx/thud", 0.3), S(10.3, "sfx/riser", 0.2), S(11.6, "sfx/slam", 0.3), S(11.62, "sfx/clink", 0.3),
  S(13.14, "sfx/whoosh", 0.25), S(13.25, "sfx/slam", 0.25), S(13.5, "sfx/swirl", 0.3), S(14.3, "sfx/slam", 0.25), ...[14.35, 14.53, 14.71].map((x) => S(x, "sfx/boing", 0.15)),
  S(15.46, "sfx/swish", 0.25), S(15.7, "sfx/swirl", 0.12), S(16.2, "sfx/buzz", 0.2), S(16.5, "sfx/slam", 0.25), S(17.0, "sfx/whoosh", 0.2), S(17.47, "sfx/slam", 0.35), S(17.5, "sfx/freeze", 0.15),
  S(18.31, "sfx/whoosh", 0.25), S(18.5, "sfx/pop", 0.3), S(19.25, "sfx/pop", 0.3), S(20.0, "sfx/pop", 0.3), S(19.45, "sfx/ding", 0.2), S(18.7, "fx/heart", 0.2),
  S(20.86, "sfx/whoosh_long", 0.2), ...Array.from({ length: 3 }, (_, i) => S(20.95 + i * 0.24, "fx/step", 0.16)), S(21.66, "sfx/slam", 0.35), S(21.68, "sfx/stinger", 0.2),
  S(23.59, "sfx/swish", 0.25), S(23.7, "sfx/boing", 0.2), S(24.9, "sfx/slam", 0.3), S(25.0, "sfx/whoosh_long", 0.2), S(25.6, "sfx/gold", 0.25),
  S(26.84, "sfx/whoosh", 0.25), S(27.2, "sfx/scribble", 0.3), S(27.9, "sfx/scribble", 0.3), S(28.5, "sfx/scribble", 0.25), S(29.05, "sfx/impact", 0.45), S(29.08, "sfx/slam", 0.35), S(29.1, "sfx/stinger", 0.3),
  S(29.94, "sfx/swirl", 0.25), S(30.05, "sfx/page", 0.25), S(32.0, "sfx/crash", 0.25), S(32.05, "sfx/slam", 0.3),
  S(33.69, "sfx/whoosh", 0.25), S(33.8, "sfx/slam", 0.25), S(34.5, "sfx/buzz", 0.12), S(35.35, "sfx/slam", 0.3), S(35.4, "sfx/gold", 0.3),
  S(36.89, "sfx/swish", 0.25), S(37.0, "sfx/slam", 0.25), S(37.1, "sfx/gold", 0.2), S(38.15, "sfx/slam", 0.3), S(39.3, "sfx/ding", 0.25),
];
const voiceAt = (sec: number) => VO.some(([, a, d]) => sec > a - 0.15 && sec < a + d + 0.1);

export const Rokhs: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <WaveCut at={2.75} dir={1} />
    <Whip at={5.27} dir={-1} />
    <SliceCut at={7.56} />
    <Wipe at={10.14} color={SUNSET} edge={GOLD} dir={1} />
    <Flash at={13.14} color={AQUA} dur={0.25} />
    <WaveCut at={15.46} dir={-1} />
    <Iris at={18.31} x={420} y={1100} color={DEEP} />
    <Whip at={20.86} dir={1} />
    <SliceCut at={23.59} />
    <Flash at={26.84} color="#fff" dur={0.25} />
    <Iris at={29.94} x={560} y={1400} color={SEP2} />
    <Wipe at={33.69} color={DEEP} edge={GOLD} dir={-1} />
    <WaveCut at={36.89} dir={1} />
    <Captions phrases={ROKHS_PHRASES} y={CAP_Y} />
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    <Sequence from={Math.round(39.55 * FPS)}>
      <div style={{ position: "absolute", left: 340, top: 1640, width: 400, height: 116, borderRadius: 24, background: "rgba(13,27,61,0.92)" }} />
      <SoulMark x={540} y={1698} scale={0.8} opacity={0.95} />
    </Sequence>
    <Audio src={staticFile(`${A}/score.wav`)} volume={(f) => 0.45 * (voiceAt(f / FPS) ? 0.36 : 1)} />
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

/** cover: huge shocked Hamza, price slashed 10→5, coins flying, hook text in the middle */
export const RokhsCover: React.FC = () => (
  <AbsoluteFill style={{ background: DEEP }}>
    <Svg>
      <Burst sec={0.8} a={DEEP} b={DEEP2} cy={1300} />
      <circle cx={540} cy={1400} r={640} fill={ORANGE} opacity={0.2} />
      {Array.from({ length: 9 }, (_, i) => <Coin key={i} x={110 + ((i * 233) % 880)} y={200 + ((i * 151) % 300)} s={1.0} r={i * 40} />)}
      <PriceSign x={250} y={1260} s={0.95} r={-10} text="10" w={200} strike={1} />
      <PriceSign x={830} y={1260} s={1.05} r={8} text="5" c={SUNSET} fg="#fff" w={180} />
      <Guy ch={HAMZA} t={10} x={540} y={2130} s={5.8} look={0.1} expr="shock" keys={[K(0, { la1: -60, la2: -150, ra1: 60, ra2: 150, head: 4 })]} mod={(tt, p) => p} />
    </Svg>
    <div dir="rtl" style={{ position: "absolute", left: 20, right: 20, top: 560, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 160, lineHeight: 1.2, color: "#fff",
      WebkitTextStroke: `20px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.5)" }}>
      <div style={{ whiteSpace: "nowrap" }}>باع بالنص</div>
      <div style={{ marginTop: 20 }}><span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: 140, background: SUNSET, color: GOLD, padding: "0 36px", borderRadius: 30, border: `10px solid ${INK}`, transform: "rotate(-3deg)" }}>وعلاش خسر؟</span></div>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
