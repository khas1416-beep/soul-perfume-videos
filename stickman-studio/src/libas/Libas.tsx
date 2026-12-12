import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SNAP, groundY, walkCycle, Pose, Joints } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import {
  BankHall, BRASS, Chairs, CHALK, Classroom, Cup, Desk, DJELLABA, GOLD, IdCard, MARBLE, Monitor, NIGHT, NIGHT2, Notebook, PATCH, RED, SchoolDesk, TEAL, TEAL2, TEAL3, WallClock, WINE, WINE2,
} from "./Props";

/** «اللباس» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps.
 *  Life lesson: Yassine, a bank clerk, makes an old man in a worn djellaba wait two hours… until he reads the name on the ID card. */
export const LIBAS_DURATION = 40 * FPS;
const A = "libas";
const SFXDIR = "almokalama";
const CAP_Y = 1700;
const G = 1500;

type Ch = { shirt: string; pants: string; acc: Acc[]; robe?: boolean };
const YASSINE: Ch = { shirt: "#2f6fd6", pants: "#1d2335", acc: ["tie", "hair"] };
const OLD: Ch = { shirt: DJELLABA, pants: DJELLABA, acc: ["hood", "beard", "glasses"], robe: true };
const YOUNG_T: Ch = { shirt: "#5b7fa8", pants: "#3a4a63", acc: ["mustache", "hair"] };
const SUIT: Ch = { shirt: "#22242f", pants: "#22242f", acc: ["tie", "glasses"] };
const KID: Ch = { shirt: "#f2c14e", pants: "#3b5b8c", acc: ["hair"] };
const KIDS: Ch[] = [
  { shirt: "#e76f51", pants: "#2b3a55", acc: [] },
  { shirt: "#2ec4b6", pants: "#22324f", acc: ["hair"] },
  { shirt: "#8fd16a", pants: "#4a3b2a", acc: ["cap"] },
];
const PASSERS: Ch[] = [
  { shirt: "#e63946", pants: "#2b2b33", acc: ["hair"] },
  { shirt: "#ffd23f", pants: "#3b3f4a", acc: ["cap"] },
  { shirt: "#7b2cbf", pants: "#22324f", acc: ["glasses"] },
  { shirt: "#2ec4b6", pants: "#1b1b1f", acc: ["beard"] },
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
const POINT = { ra1: 95, ra2: 0, la1: -20, la2: 10, lean: 6 };
const WAVE = { ra1: 150, ra2: 40, la1: -20, la2: 10, head: -4 };
const SLUMP = { lean: 10, head: 18, la1: -10, la2: 4, ra1: 20, ra2: 10 };
const TYPE = { ra1: 70, ra2: -60, la1: 60, la2: -60, head: 16, lean: 6 };
const BOW = { lean: 28, head: 14, ra1: 60, ra2: -20, la1: -30, la2: 10 };
const SIT = { ll1: 82, ll2: -82, rl1: 88, rl2: -84 };
const CANE = { ra1: 30, ra2: -10, la1: -14, la2: 6, lean: 6, head: 6 };
const pop = (sec: number, at: number) => interpolate(sec - at, [0, 0.12, 0.2], [0, 1.12, 1], cl);
const talkIn = (ranges: [number, number][]) => (tt: number) => ranges.some(([a, b]) => tt / 30 >= a && tt / 30 <= b);
const SEATY = (s = 1.9) => G - 100 - 6 * s;

/** djellaba robe over the stick body: same colour as the shirt so arms blend, with patches + frayed hem */
const Robe: React.FC<{ j: Joints; R: number; c?: string; worn?: number }> = ({ j, R, c = DJELLABA, worn = 1 }) => {
  const sw = R * 0.55;
  const kneeY = Math.max(j.lKnee[1], j.rKnee[1]);
  const footY = Math.max(j.lFoot[1], j.rFoot[1]);
  const hem = kneeY + (footY - kneeY) * 0.55;
  const minX = Math.min(j.lKnee[0], j.rKnee[0], j.hip[0]) - sw * 0.9;
  const maxX = Math.max(j.lKnee[0], j.rKnee[0], j.hip[0]) + sw * 0.9;
  const n = 7;
  let zig = "";
  for (let i = 0; i <= n; i++) zig += ` L${maxX - ((maxX - minX) * i) / n},${hem + (i % 2 ? 14 * worn : 0)}`;
  const px = j.hip[0], py = j.hip[1];
  return (
    <g>
      <path d={`M${j.neck[0] - sw},${j.neck[1] + 6} L${j.neck[0] + sw},${j.neck[1] + 6} L${maxX},${hem}${zig} Z`} fill={c} stroke={INK} strokeWidth={R * 0.14} strokeLinejoin="round" />
      <line x1={j.neck[0]} y1={j.neck[1] + 10} x2={j.neck[0]} y2={j.neck[1] + R * 1.1} stroke={INK} strokeWidth={R * 0.06} strokeDasharray={`${R * 0.08} ${R * 0.12}`} />
      {worn > 0 && (
        <g>
          <rect x={px - R * 0.75} y={py - R * 0.1} width={R * 0.42} height={R * 0.38} fill={PATCH} stroke={INK} strokeWidth={R * 0.06} transform={`rotate(-8 ${px} ${py})`} />
          <rect x={px + R * 0.25} y={py + R * 0.55} width={R * 0.36} height={R * 0.32} fill="#a07d56" stroke={INK} strokeWidth={R * 0.06} transform={`rotate(10 ${px} ${py})`} />
          <path d={`M${px - R * 0.7},${py - R * 0.02} l${R * 0.32},${R * 0.3} M${px + R * 0.3},${py + R * 0.6} l${R * 0.26},${R * 0.22}`} stroke={INK} strokeWidth={R * 0.04} strokeDasharray={`${R * 0.05} ${R * 0.05}`} />
        </g>
      )}
    </g>
  );
};
/** worn sandals; broken = right strap snapped */
const Sandals: React.FC<{ j: Joints; R: number; broken?: boolean }> = ({ j, R, broken = true }) => (
  <g>
    {[j.lFoot, j.rFoot].map((f, i) => (
      <g key={i}>
        <rect x={f[0] - R * 0.5} y={f[1] - R * 0.05} width={R * 1.0} height={R * 0.16} rx={R * 0.06} fill="#7a4a22" stroke={INK} strokeWidth={R * 0.06} />
        {broken && i === 1 ? (
          <path d={`M${f[0] - R * 0.3},${f[1]} q${R * 0.05},${-R * 0.3} ${R * 0.2},${-R * 0.32} M${f[0] + R * 0.35},${f[1]} q${-R * 0.02},${-R * 0.18} ${R * 0.1},${-R * 0.22}`} stroke="#7a4a22" strokeWidth={R * 0.1} fill="none" strokeLinecap="round" />
        ) : (
          <path d={`M${f[0] - R * 0.3},${f[1]} q${R * 0.3},${-R * 0.38} ${R * 0.6},0`} stroke="#7a4a22" strokeWidth={R * 0.1} fill="none" />
        )}
      </g>
    ))}
  </g>
);

const Guy: React.FC<{ ch: Ch; t: number; x: number; y: number; s?: number; facing?: number | ((tt: number) => number); seed?: number; expr: Expr | ((tt: number) => Expr); talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; base?: Partial<Pose>; mod?: (tt: number, p: Pose) => Pose; look?: number | ((tt: number) => number); opacity?: number; sandals?: boolean; children?: (j: any, h: { hx: number; hy: number; R: number }) => React.ReactNode }> = ({
  ch, t, x, y, s = 1.9, facing = 1, seed = 1, expr, talk, keys, base, mod, look = 0.8, opacity, sandals = false, children,
}) => (
  <g>
    <Toon t={t} s={s} shirt={ch.shirt} pants={ch.pants} acc={ch.acc} base={{ x, y, ...base }} facing={facing} seed={seed} expr={expr} talk={talk} look={look} keys={keys} opacity={opacity} mod={mod ?? ((tt, p) => breathe(tt, p, seed))}>
      {(j, h) => (
        <g>
          {ch.robe && <Robe j={j} R={h.R} />}
          {sandals && <Sandals j={j} R={h.R} />}
          {children ? children(j, h) : null}
        </g>
      )}
    </Toon>
  </g>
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

/** speech bubble (svg) */
const Bubble: React.FC<{ x: number; y: number; s?: number; text: string; c?: string; w?: number; tail?: number }> = ({ x, y, s = 1, text, c = "#fff", w = 460, tail = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M${-w / 2},-70 Q${-w / 2},-110 ${-w / 2 + 40},-110 L${w / 2 - 40},-110 Q${w / 2},-110 ${w / 2},-70 L${w / 2},30 Q${w / 2},70 ${w / 2 - 40},70 L${30 * tail + 40},70 L${90 * tail},140 L${-10 * tail},70 L${-w / 2 + 40},70 Q${-w / 2},70 ${-w / 2},30 Z`}
      fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <text x={0} y={2} textAnchor="middle" direction="rtl" fontFamily={FONT_AR.title} fontSize={74} fill={INK} dominantBaseline="middle">{text}</text>
  </g>
);

/** rotating sunburst */
const Burst: React.FC<{ sec: number; cx?: number; cy?: number; a: string; b: string; n?: number }> = ({ sec, cx = 540, cy = 900, a, b, n = 16 }) => (
  <g>
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={a} />
    {Array.from({ length: n }, (_, i) => {
      const a0 = (i / n) * Math.PI * 2 + sec * 0.25;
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
/** bank shutters: horizontal slats close and reopen */
const BlindsCut: React.FC<{ at: number; dur?: number; color?: string }> = ({ at, dur = 0.5, color = TEAL2 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = Math.sin((d / dur) * Math.PI);
  const n = 12;
  return (
    <Svg>
      {Array.from({ length: n }, (_, i) => {
        const h = (H / n) * Math.min(1, k * 1.15 + (i % 2) * 0.05);
        return <rect key={i} x={0} y={i * (H / n)} width={W} height={h} fill={i % 2 ? color : BRASS} />;
      })}
    </Svg>
  );
};
/** a giant clock face spins through the frame */
const ClockCut: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.6 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = Math.sin((d / dur) * Math.PI);
  return (
    <Svg>
      <g opacity={Math.min(1, k * 1.6)}>
        <WallClock x={540} y={960} s={k * 9} a={d * 3000} face="#fff8e6" />
      </g>
    </Svg>
  );
};
/** chalk dust burst (into/out of the school) */
const ChalkCut: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.6 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = Math.sin((d / dur) * Math.PI);
  return (
    <Svg>
      <rect width={W} height={H} fill={CHALK} opacity={k} />
      {Array.from({ length: 40 }, (_, i) => (
        <circle key={i} cx={(i * 277) % W} cy={(i * 431) % H} r={20 + ((i * 13) % 60) * k} fill="#f4f4ea" opacity={0.6 * k} />
      ))}
    </Svg>
  );
};

/* ======================= 1. HOOK 0–2.45 ======================= */
const S1: React.FC = () => {
  const { sec, t } = useT();
  const second = sec >= 1.08;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 2.45], [980, 940])} z={kf(sec, [0, 0.22, 1.08, 1.2, 2.45], [1.5, 1.0, 1.04, 1.2, 1.26], OUT)} sec={sec}
        r={second ? kf(sec, [1.08, 1.25], [-4, 3]) : 0} shake={sec < 0.3 || (second && sec < 1.35) ? 18 : 0}>
        <Svg>
          <Burst sec={sec} a={second ? WINE2 : NIGHT} b={second ? WINE : NIGHT2} cy={700} />
          <WallClock x={540} y={kf(sec, [0, 0.2], [-200, 640], OUT)} s={second ? 2.2 : 2.6} a={sec * 1400} face="#fff8e6" />
          {!second && <text x={540} y={1020} textAnchor="middle" fontFamily="Anton" fontSize={kf(sec, [0.1, 0.3], [0, 170], OUT)} fill={GOLD} stroke={INK} strokeWidth={12} paintOrder="stroke">2:00</text>}
          {second && [0, 1, 2].map((i) => {
            const d = sec - 1.1 - i * 0.08;
            if (d < 0) return null;
            return <circle key={i} cx={[400, 690, 540][i]} cy={[1250, 1380, 1520][i]} r={kf(d, [0, 0.25], [0, 90], OUT)} fill="none" stroke={GOLD} strokeWidth={10} strokeDasharray="22 14" />;
          })}
          <Guy ch={OLD} t={t} x={540} y={1660} s={4.2} look={kf(sec, [0, 2.45], [-0.2, 0.5])} seed={3}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.08, "sad"]])}
            keys={[K(0, { la1: -40, la2: -30, ra1: 40, ra2: 30, head: -6 }), K(1.08, { la1: -20, la2: 10, ra1: 20, ra2: -10, head: 14 }, SNAP)]}
            mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 2.2) * 4 })} />
        </Svg>
      </Cam>
      <Slam sec={sec} at={0.08} x={540} y={300} size={130} color="#fff" rot={-3} bg={RED} until={1.05}>ساعتين!</Slam>
      <Slam sec={sec} at={1.12} x={540} y={300} size={112} color={GOLD} rot={3} bg={NIGHT}>جلابة قديمة؟!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 2. THE BANK + YASSINE 2.45–4.65 ======================= */
const S2: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 2.45;
  const WW = 1800;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [2.45, 3.6, 4.65], [900, 1150, 1250], OUT)} cy={kf(g, [2.45, 3.6, 4.65], [480, 1050, 1080], OUT)} z={kf(g, [2.45, 3.6, 4.65], [1.1, 1.08, 1.2], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <BankHall w={WW} G={G} sec={sec} minutes={g * 4} clockX={650} />
          <Guy ch={YASSINE} t={t} x={1250} y={groundY(1.9, G - 40)} s={1.9} look={-0.3} seed={2} expr={(tt) => pick<Expr>(tt / 30 + 2.45, [[0, "focus"], [3.7, "happy"]])}
            keys={[K(0, TYPE)]} mod={(tt, p) => ({ ...breathe(tt, p, 2), ra2: p.ra2 + Math.sin(tt * 1.6) * 14, la2: p.la2 + Math.cos(tt * 1.6) * 14 })} />
          <Monitor x={1120} y={G - 350} s={1.0} glow={1} />
          <Desk x={1250} G={G} />
        </WideSvg>
      </Cam>
      <NameTag sec={g} at={2.6} text="ياسين" c={YASSINE.shirt} x={540} y={330} />
    </AbsoluteFill>
  );
};

/* ======================= 3. THE OLD MAN WALKS IN 4.65–7.17 ======================= */
const S3: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 4.65;
  const WW = 1600;
  const feet = g >= 6.0;
  const ox = kf(g, [4.65, 6.0], [-80, 520]);
  return (
    <AbsoluteFill>
      <Cam cx={feet ? 560 : ox + 120} cy={feet ? kf(g, [6.0, 6.25], [1100, 1420], OUT) : 1050} z={feet ? kf(g, [6.0, 6.25, 7.17], [1.2, 2.2, 2.35], OUT) : kf(g, [4.65, 5.0], [1.3, 1.12], OUT)} ww={WW} sec={sec}
        shake={feet && g < 6.2 ? 10 : 0}>
        <WideSvg w={WW}>
          <BankHall w={WW} G={G} sec={sec} minutes={10 + g * 4} clockX={1000} />
          {/* glass entrance door */}
          <g>
            <rect x={60} y={G - 700} width={300} height={700} fill="#cfefff" opacity={0.35} stroke={BRASS} strokeWidth={14} />
            <line x1={210} y1={G - 700} x2={210} y2={G} stroke={BRASS} strokeWidth={10} />
            <rect x={240} y={G - 380} width={14} height={80} fill={BRASS} />
          </g>
          <Guy ch={OLD} t={t} x={feet ? 560 : ox} y={groundY(1.9, G + 20)} s={1.9} look={0.6} seed={3} sandals
            expr={(tt) => pick<Expr>(tt / 30 + 4.65, [[0, "neutral"], [5.6, "happy"]])} keys={[K(0, CANE)]}
            mod={(tt, p) => (tt / 30 + 4.65 < 6.0 ? { ...p, ...walkCycle(tt, 0.3), ra1: 30, ra2: -10 } : breathe(tt, p, 3))}>
            {(j) => <line x1={j.rHand[0]} y1={j.rHand[1] - 20} x2={j.rHand[0] + 40} y2={G + 20} stroke="#6e4724" strokeWidth={12} strokeLinecap="round" />}
          </Guy>
          {feet && <circle cx={610} cy={1470} r={kf(g, [6.2, 6.5], [0, 90], OUT)} fill="none" stroke={RED} strokeWidth={8} strokeDasharray="18 12" />}
        </WideSvg>
      </Cam>
      <NameTag sec={g} at={4.8} until={5.95} text="الشيباني" c={DJELLABA} x={540} y={330} />
      <Slam sec={g} at={6.1} x={540} y={300} size={120} color="#fff" rot={-3} bg={RED}>صندالة مقطوعة</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 4. "SIT THERE AND WAIT" 7.17–9.65 ======================= */
const S4: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 7.17;
  const WW = 1500;
  const sat = g >= 8.6;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [7.17, 8.4, 9.65], [1000, 820, 520], OUT)} cy={kf(g, [7.17, 9.65], [1000, 1080])} z={kf(g, [7.17, 7.4, 8.4, 9.65], [1.35, 1.2, 1.05, 1.12], OUT)} ww={WW} sec={sec}
        shake={g > 8.5 && g < 8.7 ? 10 : 0}>
        <WideSvg w={WW}>
          <BankHall w={WW} G={G} sec={sec} minutes={20 + g * 4} clockX={700} />
          <Chairs x={240} G={G} n={3} part="back" />
          <Guy ch={YASSINE} t={t} x={1050} y={groundY(1.9, G - 40)} s={1.9} facing={-1} look={-0.5} seed={2} expr={(tt) => pick<Expr>(tt / 30 + 7.17, [[0, "focus"], [8.4, "neutral"]])}
            keys={[K(0, TYPE), K(1.1, { ...TYPE, la1: -100, la2: 0, head: 22 }, SNAP)]}
            mod={(tt, p) => ({ ...breathe(tt, p, 2), ra2: p.ra2 + Math.sin(tt * 1.6) * 14 })} />
          <Monitor x={1180} y={G - 350} s={1.0} glow={1} />
          <Desk x={1050} G={G} />
          <Guy ch={OLD} t={t} x={sat ? 450 : kf(g, [7.17, 8.3], [720, 470])} y={sat ? SEATY() : groundY(1.9, G + 20)} s={1.9} facing={-1} look={0.6} seed={3} sandals
            expr={(tt) => pick<Expr>(tt / 30 + 7.17, [[0, "neutral"], [7.8, "worried"], [8.6, "sad"]])}
            keys={sat ? [K(0, { ...SIT, la1: -20, la2: -60, ra1: 20, ra2: -70, head: 10 })] : [K(0, CANE)]} base={sat ? SIT : undefined}
            mod={(tt, p) => (!sat && tt / 30 + 7.17 < 8.3 ? { ...p, ...walkCycle(tt, 0.28) } : breathe(tt, p, 3))} />
          <Chairs x={240} G={G} n={3} part="seat" />
          {/* "don't even look up" arrow */}
          {g > 8.2 && <path d="M880,1020 L720,1020" stroke={GOLD} strokeWidth={16} strokeLinecap="round" markerEnd="" strokeDasharray={`${kf(g, [8.2, 8.5], [0, 200])} 200`} />}
        </WideSvg>
      </Cam>
      <Slam sec={g} at={7.3} x={540} y={300} size={104} color="#fff" rot={-3} bg={YASSINE.shirt} until={8.45}>ما هزش راسو!</Slam>
      <Slam sec={g} at={8.55} x={540} y={300} size={130} color={GOLD} rot={3} bg={NIGHT}>تسنى!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 5. THE SUIT 9.65–13.22 ======================= */
const S5: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 9.65;
  const WW = 1700;
  const jump = g >= 11.4;
  const sx = kf(g, [9.7, 10.9], [-150, 700], OUT);
  const yx = jump ? kf(g, [11.4, 12.0], [1300, 960], OUT) : 1300;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [9.65, 11.3, 13.22], [500, 860, 860], OUT)} cy={kf(g, [9.65, 13.22], [1060, 1020])} z={kf(g, [9.65, 9.9, 11.4, 11.5, 13.22], [1.25, 1.08, 1.05, 1.15, 1.18], OUT)} ww={WW} sec={sec}
        shake={g > 11.4 && g < 11.6 ? 12 : 0}>
        <WideSvg w={WW}>
          <BankHall w={WW} G={G} sec={sec} minutes={30 + g * 4} clockX={900} />
          <Chairs x={160} G={G} n={2} part="back" />
          <Guy ch={OLD} t={t} x={370} y={SEATY()} s={1.9} facing={1} look={0.8} seed={3} sandals base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 9.65, [[0, "neutral"], [11.6, "sad"]])}
            keys={[K(0, { ...SIT, la1: -20, la2: -60, ra1: 20, ra2: -70, head: 4 })]} />
          <Chairs x={160} G={G} n={2} part="seat" />
          {/* glow trail for the suit */}
          <circle cx={sx} cy={1100} r={260} fill={GOLD} opacity={0.18} />
          {Array.from({ length: 6 }, (_, i) => {
            const d = (g * 1.4 + i / 6) % 1;
            return <path key={i} d="M0,-22 L6,-6 L22,0 L6,6 L0,22 L-6,6 L-22,0 L-6,-6 Z" fill={GOLD} stroke={INK} strokeWidth={3} transform={`translate(${sx - 160 + (i * 70) % 320} ${900 - d * 240}) scale(${1.4 * (1 - d)})`} />;
          })}
          <Guy ch={SUIT} t={t} x={sx} y={groundY(1.9, G + 20)} s={1.9} look={0.7} seed={8} expr="happy"
            keys={[K(0, { ra1: 30, ra2: 20, la1: -20 }), K(2.1, { ra1: 100, ra2: -20 }, SNAP)]}
            mod={(tt, p) => (tt / 30 + 9.65 < 10.9 ? { ...p, ...walkCycle(tt, 0.4), lean: -4 } : breathe(tt, p, 8))}>
            {(j) => <rect x={j.lHand[0] - 60} y={j.lHand[1] - 10} width={120} height={80} rx={8} fill="#3a2a1a" stroke={INK} strokeWidth={6} />}
          </Guy>
          {!jump && <Desk x={1300} G={G} />}
          <Guy ch={YASSINE} t={t} x={yx} y={jump ? groundY(1.9, G + 20) - Math.max(0, Math.sin(Math.min(1, (g - 11.4) / 0.6) * Math.PI)) * 120 : groundY(1.9, G - 40)} s={1.9} facing={-1} look={0.8} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 9.65, [[0, "focus"], [10.6, "shock"], [11.4, "happy"]])} talk={talkIn([[2.0, 3.4]])}
            keys={[K(0, TYPE), K(1.0, { ...SHOCK, head: -4 }, SNAP), K(1.75, { ra1: 160, ra2: 20, la1: -40 }, SNAP), K(2.45, BOW, SNAP)]}>
            {(j) => (g > 12.1 ? <Cup x={j.rHand[0] - 20} y={j.rHand[1] + 10} s={0.55} sec={g} /> : null)}
          </Guy>
          {jump && <Desk x={1300} G={G} />}
          {g > 11.45 && <Bubble x={1100} y={720} s={pop(g, 11.45) * 0.9} text="مرحبا أسيدي!" c={GOLD} w={520} tail={-1} />}
        </WideSvg>
      </Cam>
      <Slam sec={g} at={9.8} x={540} y={300} size={124} color={GOLD} rot={-3} bg={SUIT.shirt} until={11.3}>كوستيم!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 6. TIME-LAPSE WAIT 13.22–16.6 ======================= */
const S6: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 13.22;
  const WW = 1300;
  const k = kf(g, [13.3, 16.5], [0, 1], Easing.in(Easing.quad));
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [13.22, 16.6], [640, 560])} cy={kf(g, [13.22, 16.6], [900, 1080])} z={kf(g, [13.22, 13.5, 16.6], [1.0, 1.05, 1.32], OUT)} ww={WW} sec={sec} r={kf(g, [14.5, 16.6], [0, -3])}>
        <WideSvg w={WW}>
          <BankHall w={WW} G={G} sec={sec} minutes={60 + k * 120 * 6} light={k} num={47 + Math.floor(k * 16)} clockX={560} />
          {/* fast-motion customers whizzing past (ghosted) */}
          {PASSERS.map((c, i) => {
            const ph = ((g - 13.22) * (0.9 + i * 0.25) + i * 0.27) % 1;
            const dir = i % 2 ? -1 : 1;
            const x = dir === 1 ? -200 + ph * (WW + 400) : WW + 200 - ph * (WW + 400);
            return <Guy key={i} ch={c} t={t * 3} x={x} y={groundY(1.7, G + 120)} s={1.7} facing={dir} look={0.8} seed={20 + i} expr="neutral" opacity={0.45}
              keys={[K(0, {})]} mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.45) })} />;
          })}
          <Chairs x={430} G={G} n={2} part="back" />
          <Guy ch={OLD} t={t} x={640} y={SEATY()} s={1.9} facing={-1} look={(tt) => (Math.sin(tt * 0.05) > 0 ? 0.6 : -0.4)} seed={3} sandals base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 13.22, [[0, "neutral"], [14.5, "worried"], [15.6, "sad"]])}
            keys={[K(0, { ...SIT, la1: -20, la2: -60, ra1: 20, ra2: -70, head: 4 }), K(2.0, { ...SIT, la1: -10, la2: -40, ra1: 10, ra2: -40, head: 20, lean: 8 })]} />
          <Chairs x={430} G={G} n={2} part="seat" />
        </WideSvg>
      </Cam>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(10,20,30,0.45) 100%)" }} />
      <Slam sec={g} at={13.35} x={540} y={300} size={130} color="#fff" rot={-3} bg={TEAL2} until={14.5}>ساعة…</Slam>
      <Slam sec={g} at={14.6} x={540} y={300} size={124} color={GOLD} rot={3} bg={RED}>جوج ساعات!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 7. "WHAT DO YOU WANT?" 16.6–19.18 ======================= */
const S7: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 16.6;
  const WW = 1400;
  const ox = kf(g, [17.3, 18.6], [230, 560]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [16.6, 18.1, 19.18], [900, 760, 820], OUT)} cy={kf(g, [16.6, 19.18], [1000, 980])} z={kf(g, [16.6, 16.85, 18.1, 18.2, 19.18], [1.4, 1.2, 1.15, 1.32, 1.36], OUT)} ww={WW} sec={sec}
        shake={g > 18.15 && g < 18.35 ? 12 : 0} r={g > 18.15 ? -2 : 0}>
        <WideSvg w={WW}>
          <BankHall w={WW} G={G} sec={sec} minutes={200 + g * 4} light={1} num={63} clockX={420} />
          <Guy ch={YASSINE} t={t} x={980} y={groundY(1.9, G - 40)} s={1.9} facing={-1} look={-0.6} seed={2} expr={(tt) => pick<Expr>(tt / 30 + 16.6, [[0, "focus"], [18.1, "angry"]])} talk={talkIn([[1.55, 2.5]])}
            keys={[K(0, TYPE), K(0.6, { ...TYPE, la1: -110, la2: -40, head: 22 }, SNAP), K(0.9, { ...TYPE, la1: -110, la2: 30, head: 22 }, SNAP), K(1.2, { ...TYPE, la1: -110, la2: -40, head: 22 }, SNAP), K(1.6, TYPE, SNAP)]}
            mod={(tt, p) => ({ ...breathe(tt, p, 2), ra2: p.ra2 + Math.sin(tt * 1.6) * 14 })} />
          <Monitor x={1110} y={G - 350} s={1.0} glow={1} />
          <Desk x={980} G={G} />
          <Guy ch={OLD} t={t} x={ox} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.7} seed={3} sandals
            expr={(tt) => pick<Expr>(tt / 30 + 16.6, [[0, "relief"], [18.2, "worried"]])} keys={[K(0, CANE)]}
            mod={(tt, p) => (tt / 30 + 16.6 > 17.3 && tt / 30 + 16.6 < 18.6 ? { ...p, ...walkCycle(tt, 0.28), ra1: 30, ra2: -10 } : breathe(tt, p, 3))}>
            {(j) => <line x1={j.rHand[0]} y1={j.rHand[1] - 20} x2={j.rHand[0] + 40} y2={G + 20} stroke="#6e4724" strokeWidth={12} strokeLinecap="round" />}
          </Guy>
          {g > 18.15 && <Bubble x={900} y={640} s={pop(g, 18.15) * 0.95} text="آش بغيتي؟" c="#fff" w={460} tail={1} />}
        </WideSvg>
      </Cam>
      <Slam sec={g} at={16.75} x={540} y={300} size={100} color="#fff" rot={-3} bg={YASSINE.shirt} until={18.05}>بلا ما يشوف فيه</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 8. THE ID CARD → FROZEN 19.18–22.78 ======================= */
const S8: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 19.18;
  const frozen = g >= 21.52;
  if (!frozen) {
    const cx = kf(g, [19.25, 20.1], [-200, 540], OUT);
    return (
      <AbsoluteFill>
        <Cam cx={540} cy={kf(g, [19.18, 21.5], [980, 960])} z={kf(g, [19.18, 20.1, 20.45, 21.5], [1.0, 1.0, 1.12, 1.5], OUT)} sec={sec} r={kf(g, [19.18, 21.5], [-4, 2])}>
          <Svg>
            <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={MARBLE} />
            {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-200 + i * 180},-300 q120,600 -40,1200 t60,1300`} stroke="#d6ccb8" strokeWidth={10} fill="none" />)}
            <rect x={-300} y={1250} width={W + 600} height={60} fill={WINE} stroke={INK} strokeWidth={8} />
            {/* the old hand */}
            <path d={`M${cx - 900},${1120} L${cx - 250},${1060}`} stroke={DJELLABA} strokeWidth={90} strokeLinecap="round" />
            <circle cx={cx - 230} cy={1060} r={54} fill="#fff" stroke={INK} strokeWidth={8} />
            <IdCard x={cx} y={960} s={1.25} r={kf(g, [19.25, 20.1], [-14, -3])} reveal={kf(g, [20.45, 21.35], [0, 1])} glow={kf(g, [21.0, 21.4], [0, 1])} />
            {g > 20.45 && <rect x={kf(g, [20.45, 21.35], [650, 230])} y={880} width={14} height={120} fill={RED} opacity={0.8} />}
          </Svg>
        </Cam>
        <Slam sec={g} at={19.3} x={540} y={300} size={110} color="#fff" rot={-3} bg={TEAL} until={20.4}>البطاقة…</Slam>
        <Slam sec={g} at={20.5} x={540} y={300} size={110} color={GOLD} rot={3} bg={NIGHT}>قرا السمية</Slam>
      </AbsoluteFill>
    );
  }
  const d = g - 21.52;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(d, [0, 1.2], [1000, 960])} z={kf(d, [0, 0.15, 1.26], [1.6, 1.25, 1.32], OUT)} sec={sec} shake={d < 0.25 ? 16 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#bfe9ff" />
          {Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2;
            const L = kf(d, [0, 0.3], [0, 900], OUT);
            return <line key={i} x1={540} y1={900} x2={540 + Math.cos(a) * L} y2={900 + Math.sin(a) * L} stroke="#fff" strokeWidth={10} opacity={0.6} />;
          })}
          <Guy ch={YASSINE} t={t} x={540} y={1840} s={4.3} look={0} seed={2} expr="shock"
            keys={[K(0, { ...SHOCK, la1: -30, la2: -20, ra1: 30, ra2: 20, head: -4 })]} mod={(tt, p) => p} />
          {/* frost crystals */}
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} transform={`translate(${(i * 263) % W} ${(i * 397) % 1200 + 300}) scale(${kf(d, [0.05 * i, 0.05 * i + 0.3], [0, 1.4], OUT)})`}>
              {[0, 60, 120].map((r) => <line key={r} x1={-30} y1={0} x2={30} y2={0} stroke="#fff" strokeWidth={6} transform={`rotate(${r})`} />)}
            </g>
          ))}
        </Svg>
      </Cam>
      <AbsoluteFill style={{ background: "rgba(150,210,255,0.18)" }} />
      <Slam sec={g} at={21.58} x={540} y={300} size={140} color="#fff" rot={-4} bg="#3d8fd1">تجمد!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 9. THE NAME 22.78–24.12 ======================= */
const S9: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 22.78;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [22.78, 24.12], [960, 1000])} z={kf(g, [22.78, 22.95, 24.12], [1.5, 1.05, 1.15], OUT)} sec={sec} shake={g < 23.1 ? 20 : 0} r={kf(g, [22.78, 24.12], [3, -2])}>
        <Svg>
          <Burst sec={sec * 2} a={WINE2} b={WINE} cy={1000} n={20} />
          <circle cx={540} cy={1050} r={kf(g, [22.85, 23.2], [0, 520], OUT)} fill={GOLD} opacity={0.3} />
          <Guy ch={OLD} t={t} x={540} y={1690} s={3.7} look={0.1} seed={3} expr="happy"
            keys={[K(0, { la1: -20, la2: 10, ra1: 20, ra2: -10, head: -4 })]} mod={(tt, p) => breathe(tt, p, 3)} />
        </Svg>
      </Cam>
      <Slam sec={g} at={22.88} x={540} y={330} size={112} color={GOLD} rot={-3} bg={NIGHT}>الأستاذ عبد السلام!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 10. FLASHBACK: LEARNING TO READ 24.12–26.38 ======================= */
const Film: React.FC<{ g: number; children: React.ReactNode }> = ({ g, children }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ filter: "sepia(0.5) saturate(1.1) contrast(1.05)" }}>{children}</AbsoluteFill>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 45%, rgba(60,36,14,0.6) 100%)" }} />
    <Svg>
      {Array.from({ length: 3 }, (_, i) => <rect key={i} x={(Math.floor(g * 12) * 337 + i * 401) % W} y={0} width={3} height={H} fill="#fff" opacity={0.22} />)}
    </Svg>
  </AbsoluteFill>
);
const S10: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 24.12;
  const WW = 1300;
  return (
    <AbsoluteFill>
      <Film g={g}>
        <Cam cx={kf(g, [24.12, 26.38], [560, 760])} cy={kf(g, [24.12, 26.38], [820, 1100])} z={kf(g, [24.12, 24.4, 26.38], [1.2, 1.05, 1.1], OUT)} ww={WW} sec={sec}>
          <WideSvg w={WW}>
            <Classroom w={WW} G={G} sec={sec} write={kf(g, [24.3, 25.6], [0, 1])} />
            <Guy ch={YOUNG_T} t={t} x={kf(g, [24.2, 25.6], [400, 900])} y={groundY(1.9, G - 60)} s={1.9} facing={-1} look={-0.8} seed={5}
              expr={(tt) => pick<Expr>(tt / 30 + 24.12, [[0, "focus"], [25.6, "happy"]])} talk={talkIn([[1.5, 2.2]])}
              keys={[K(0, { la1: -150, la2: -20, ra1: 20, ra2: 10, head: -10 }), K(1.5, { la1: -20, ra1: 120, ra2: 30, head: 0 }, SNAP)]}
              mod={(tt, p) => ({ ...breathe(tt, p, 5), la2: p.la2 + Math.sin(tt * 1.2) * 18 })} />
            {[0, 1, 2].map((i) => {
              const ch = i === 1 ? KID : KIDS[i];
              const x = 260 + i * 330;
              return (
                <g key={i}>
                  <Guy ch={ch} t={t} x={x} y={G - 135} s={1.15} look={0.3} seed={10 + i} base={SIT} facing={-1}
                    expr={(tt) => (i === 1 && tt / 30 + 24.12 > 25.6 ? "happy" : "focus")}
                    keys={[K(0, { ...SIT, ra1: 20, ra2: -60 }), ...(i === 1 ? [K(1.4, { ...SIT, ra1: 170, ra2: 10 }, SNAP)] : [])]} />
                  <SchoolDesk x={x - 20} G={G} />
                </g>
              );
            })}
          </WideSvg>
        </Cam>
      </Film>
      <NameTag sec={g} at={24.25} text="شحال هادي…" c="#8a6440" x={540} y={330} size={84} />
    </AbsoluteFill>
  );
};

/* ======================= 11. FLASHBACK: THE NOTEBOOK 26.38–29.7 ======================= */
const S11: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 26.38;
  const give = g >= 27.35;
  const tx = kf(g, [26.45, 27.2], [900, 700], OUT);
  return (
    <AbsoluteFill>
      <Film g={g}>
        <Cam cx={kf(g, [26.38, 29.7], [560, 520])} cy={kf(g, [26.38, 29.7], [1180, 1160])} z={kf(g, [26.38, 26.6, 27.35, 27.45, 29.7], [1.5, 1.35, 1.38, 1.55, 1.6], OUT)} sec={sec}
          shake={give && g < 27.55 ? 8 : 0}>
          <Svg>
            <Classroom w={W} G={G} sec={sec} write={1} />
            {/* the other kid has a notebook */}
            <Guy ch={KIDS[0]} t={t} x={120} y={G - 135} s={1.15} look={0.3} seed={11} base={SIT} facing={1} expr="focus" keys={[K(0, { ...SIT, ra1: 60, ra2: -60 })]} />
            <SchoolDesk x={140} G={G} />
            <Notebook x={140} y={G - 210} s={0.55} r={-80} c="#e76f51" />
            <Guy ch={KID} t={t} x={420} y={G - 135} s={1.15} look={(tt) => (tt / 30 + 26.38 > 26.8 ? 0.7 : -0.6)} seed={12} base={SIT} facing={1}
              expr={(tt) => pick<Expr>(tt / 30 + 26.38, [[0, "sad"], [27.4, "shock"], [27.75, "happy"]])}
              keys={[K(0, { ...SIT, ra1: 30, ra2: -40, la1: -30, la2: 40, head: 16 }), K(1.0, { ...SIT, ra1: 120, ra2: -40, la1: -120, la2: 40, head: -6 }, SNAP)]}>
              {(j) => (g > 27.6 ? <Notebook x={(j.rHand[0] + j.lHand[0]) / 2} y={(j.rHand[1] + j.lHand[1]) / 2 + 20} s={0.7} r={-6} /> : null)}
            </Guy>
            <SchoolDesk x={440} G={G} />
            <Guy ch={YOUNG_T} t={t} x={tx} y={groundY(1.9, G + 20)} s={1.9} facing={-1} look={0.7} seed={5} expr="happy"
              keys={[K(0, {}), K(0.8, { ra1: 100, ra2: 10, lean: 14, head: 10 }, SNAP), K(1.4, { ra1: 30, ra2: 10, lean: 4 }, SNAP)]}
              mod={(tt, p) => (tt / 30 + 26.38 < 27.2 ? { ...p, ...walkCycle(tt, 0.35) } : breathe(tt, p, 5))}>
              {(j) => (g <= 27.6 ? <Notebook x={j.rHand[0] - 10} y={j.rHand[1] + 20} s={0.7} r={10} /> : null)}
            </Guy>
            {/* hearts */}
            {g > 27.75 && Array.from({ length: 5 }, (_, i) => {
              const d = ((g - 27.75) * 0.8 + i / 5) % 1;
              return <path key={i} d="M0,8 C-14,-6 -26,8 0,28 C26,8 14,-6 0,8 Z" fill={RED} stroke={INK} strokeWidth={3} transform={`translate(${300 + i * 70} ${1150 - d * 300}) scale(${1.5 * (1 - d * 0.5)})`} opacity={1 - d} />;
            })}
          </Svg>
        </Cam>
      </Film>
      <Slam sec={g} at={27.4} x={540} y={300} size={120} color="#fff3d6" rot={-3} bg="#8a6440" until={28.9}>كناش جديد</Slam>
      <Slam sec={g} at={28.95} x={540} y={300} size={110} color={GOLD} rot={3} bg="#5a3d22">بلا ما يطلب</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 12. BACK: HE SMILES 29.7–31.13 ======================= */
const S12: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 29.7;
  const WW = 1300;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [29.7, 31.13], [640, 660])} cy={kf(g, [29.7, 31.13], [1000, 960])} z={kf(g, [29.7, 31.13], [1.12, 1.3])} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <BankHall w={WW} G={G} sec={sec} minutes={210} light={1} num={63} clockX={300} />
          <Guy ch={YASSINE} t={t} x={880} y={kf(g, [29.9, 30.6], [groundY(1.9, G - 40), groundY(1.9, G - 110)])} s={1.9} facing={-1} look={0.6} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 29.7, [[0, "shock"], [30.5, "sad"]])}
            keys={[K(0, { ...SHOCK, head: -4 }), K(0.8, SLUMP, SNAP)]} />
          <Desk x={880} G={G} glass={false} />
          <Guy ch={OLD} t={t} x={430} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.7} seed={3} sandals expr="happy" talk={talkIn([[0.9, 1.4]])}
            keys={[K(0, CANE), K(0.5, { ...CANE, head: -6 }, SNAP)]}>
            {(j) => <line x1={j.rHand[0]} y1={j.rHand[1] - 20} x2={j.rHand[0] + 40} y2={G + 20} stroke="#6e4724" strokeWidth={12} strokeLinecap="round" />}
          </Guy>
        </WideSvg>
      </Cam>
      <Slam sec={g} at={29.85} x={540} y={300} size={124} color={GOLD} rot={-3} bg={DJELLABA}>تبسم…</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 13. THE LINE 31.13–34.52 ======================= */
const S13: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 31.13;
  const second = g >= 32.62;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [31.13, 34.52], [540, 560])} cy={kf(g, [31.13, 34.52], [1060, 1000])} z={kf(g, [31.13, 31.4, 32.62, 32.72, 34.52], [1.3, 1.15, 1.18, 1.32, 1.42], OUT)} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={TEAL2} />
          <circle cx={540} cy={900} r={900} fill={TEAL} />
          <circle cx={540} cy={900} r={560} fill={TEAL3} opacity={0.6} />
          {Array.from({ length: 10 }, (_, i) => {
            const d = (g * 0.15 + i / 10) % 1;
            return <circle key={i} cx={(i * 211) % W} cy={1500 - d * 1300} r={8 + (i % 3) * 6} fill={GOLD} opacity={0.5 * (1 - d)} />;
          })}
          <rect x={-300} y={G} width={W + 600} height={700} fill={MARBLE} />
          <rect x={-300} y={G - 6} width={W + 600} height={12} fill={INK} />
          <Guy ch={YASSINE} t={t} x={720} y={groundY(1.9, G + 20)} s={1.9} facing={-1} look={0.6} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 31.13, [[0, "sad"], [32.7, "cry"]])}
            keys={[K(0, SLUMP), K(1.6, { ...SLUMP, la1: -100, la2: -110, ra1: 20, ra2: 10, head: 24 }, SNAP)]} />
          <Guy ch={OLD} t={t} x={370} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.7} seed={3} sandals expr="happy" talk={talkIn([[0.05, 1.4], [1.5, 3.1]])}
            keys={[K(0, { ra1: 70, ra2: 20, la1: -20 }), K(1.0, { ra1: 95, ra2: -10, la1: -20, head: 6 }, SNAP)]} />
        </Svg>
      </Cam>
      {!second && <Slam sec={g} at={31.25} x={540} y={300} size={116} color="#fff" rot={-3} bg={DJELLABA}>علمتك تقرا…</Slam>}
      {second && <Slam sec={g} at={32.66} x={540} y={300} size={100} color={GOLD} rot={3} bg={NIGHT}>ونسيت نعلمك تشوف</Slam>}
    </AbsoluteFill>
  );
};

/* ======================= 14. MESSAGE: VISIBLE vs INVISIBLE 34.52–37.08 ======================= */
const S14: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 34.52;
  const scan = kf(g, [35.6, 36.3], [450, 1560]);
  const inside = g >= 35.6;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [34.52, 37.08], [980, 1000])} z={kf(g, [34.52, 34.8, 35.6, 35.7, 37.08], [1.25, 1.02, 1.04, 1.1, 1.14], OUT)} sec={sec}>
        <Svg>
          <Burst sec={sec * 0.5} a={NIGHT} b={NIGHT2} cy={1000} />
          <defs>
            <clipPath id="xray"><rect x={-200} y={-200} width={W + 400} height={scan + 200} /></clipPath>
          </defs>
          <Guy ch={OLD} t={t} x={540} y={groundY(2.4, 1600)} s={2.4} look={0.2} seed={3} sandals expr="happy" keys={[K(0, { la1: -20, la2: 10, ra1: 20, ra2: -10 })]} />
          {inside && (
            <g clipPath="url(#xray)">
              <rect x={240} y={420} width={600} height={1200} fill="#0b2a3a" opacity={0.85} />
              <circle cx={540} cy={1060} r={220} fill={GOLD} opacity={0.25} />
              <path d="M540,1010 C500,940 400,980 430,1060 C450,1110 520,1150 540,1180 C560,1150 630,1110 650,1060 C680,980 580,940 540,1010 Z" fill={RED} stroke={INK} strokeWidth={8} transform={`translate(540 1060) scale(${1 + Math.sin(g * 9) * 0.06}) translate(-540 -1060)`} />
              <Notebook x={430} y={1330} s={0.8} r={-10} />
              <Notebook x={650} y={1330} s={0.8} r={8} c="#e76f51" />
              <text x={540} y={800} textAnchor="middle" direction="rtl" fontFamily={FONT_AR.title} fontSize={120} fill="#f4f4ea">أ ب ت</text>
            </g>
          )}
          {inside && <rect x={200} y={scan - 6} width={680} height={12} fill="#7fe0ff" />}
          <text x={210} y={560} textAnchor="middle" direction="rtl" fontFamily={FONT_AR.title} fontSize={62 * pop(g, 34.7)} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">اللباس</text>
          {inside && <text x={870} y={560} textAnchor="middle" direction="rtl" fontFamily={FONT_AR.title} fontSize={62 * pop(g, 35.75)} fill={GOLD} stroke={INK} strokeWidth={10} paintOrder="stroke">القيمة</text>}
        </Svg>
      </Cam>
      <Slam sec={g} at={34.65} x={540} y={300} size={112} color="#fff" rot={-3} bg={DJELLABA} until={35.6}>الجلابة كتبان…</Slam>
      <Slam sec={g} at={35.7} x={540} y={300} size={104} color={GOLD} rot={3} bg={WINE}>القيمة ما كتبانش</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 15. QUESTION 37.08–40 ======================= */
const S15: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 37.08;
  const WW = 1400;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [37.08, 40], [700, 640])} cy={kf(g, [37.08, 40], [1000, 980])} z={kf(g, [37.08, 37.35, 40], [1.3, 1.08, 1.16], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <BankHall w={WW} G={G} sec={sec} minutes={220} light={1} num={64} clockX={360} />
          <Chairs x={760} G={G} n={1} c={BRASS} part="back" />
          {/* Yassine has given his own chair and brings coffee */}
          <Guy ch={OLD} t={t} x={760} y={SEATY()} s={1.9} facing={-1} look={0.6} seed={3} sandals base={SIT} expr="happy"
            keys={[K(0, { ...SIT, la1: -20, la2: -60, ra1: 20, ra2: -70 }), K(1.2, { ...SIT, la1: -20, la2: -60, ra1: 140, ra2: 30 }, SNAP)]} />
          <Chairs x={760} G={G} n={1} c={BRASS} part="seat" />
          <Guy ch={YASSINE} t={t} x={kf(g, [37.1, 37.9], [260, 470])} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.7} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 37.08, [[0, "relief"], [38.0, "happy"]])} keys={[K(0, { ra1: 70, ra2: -50 }), K(1.0, { ...BOW, ra1: 80, ra2: -40 }, SNAP)]}
            mod={(tt, p) => (tt / 30 + 37.08 < 37.9 ? { ...p, ...walkCycle(tt, 0.35), ra1: 70, ra2: -50 } : breathe(tt, p, 2))}>
            {(j) => <Cup x={j.rHand[0] + 10} y={j.rHand[1] + 10} s={0.55} sec={g} />}
          </Guy>
        </WideSvg>
      </Cam>
      <Slam sec={g} at={37.2} x={540} y={300} size={110} color="#fff" rot={-3} bg={TEAL} until={38.0}>واش عمرك…</Slam>
      <Slam sec={g} at={38.05} x={540} y={300} size={104} color={GOLD} rot={3} bg={WINE}>حكمتي من اللباس؟</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.45, S1], [2.45, 4.65, S2], [4.65, 7.17, S3], [7.17, 9.65, S4], [9.65, 13.22, S5], [13.22, 16.6, S6], [16.6, 19.18, S7],
  [19.18, 22.78, S8], [22.78, 24.12, S9], [24.12, 26.38, S10], [26.38, 29.7, S11], [29.7, 31.13, S12], [31.13, 34.52, S13], [34.52, 37.08, S14], [37.08, 40, S15],
];

const VO: [string, number][] = [
  ["v1", 0.05], ["v2", 2.55], ["v3", 4.72], ["v4", 7.25], ["v5", 9.72], ["v6", 13.3], ["v7", 16.67], ["v8", 19.26],
  ["v9", 22.85], ["v10", 24.2], ["v11", 26.45], ["v12", 29.78], ["v13", 31.2], ["v14", 34.6], ["v15", 37.15],
];
const VODUR = [2.31, 2.02, 2.38, 2.29, 3.41, 3.19, 2.41, 3.29, 1.19, 2.08, 3.13, 1.27, 3.17, 2.34, 2.04];

export const LIBAS_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.03, text: "خلاه يتسنى ساعتين…", hl: ["ساعتين…"], big: true },
  { a: 1.11, b: 2.36, text: "غير حيت جلابتو قديمة؟!", hl: ["قديمة؟!"], big: true },
  { a: 2.55, b: 3.75, text: "ياسين خدام فالبنكة،", hl: ["ياسين"] },
  { a: 3.8, b: 4.57, text: "فالگيشي.", hl: ["فالگيشي."] },
  { a: 4.72, b: 6.0, text: "دخل شيباني بجلابة قديمة", hl: ["شيباني"] },
  { a: 6.05, b: 7.1, text: "وصندالة مقطوعة.", hl: ["مقطوعة."], big: true },
  { a: 7.25, b: 8.43, text: "ياسين ما هزش حتى راسو:", hl: ["راسو:"] },
  { a: 8.51, b: 9.54, text: "قعد تما وتسنى.", hl: ["وتسنى."], big: true },
  { a: 9.72, b: 11.4, text: "ومن بعد دخل واحد بكوستيم…", hl: ["بكوستيم…"] },
  { a: 11.45, b: 13.13, text: "ياسين نوض يرحب بيه!", hl: ["يرحب"], big: true },
  { a: 13.3, b: 14.5, text: "والشيباني قاعد…", hl: ["قاعد…"] },
  { a: 14.55, b: 16.49, text: "ساعة، جوج ساعات.", hl: ["ساعات."], big: true },
  { a: 16.67, b: 18.1, text: "وفاللخر عيط عليه بلا ما يشوف فيه:", hl: ["يشوف"] },
  { a: 18.2, b: 19.08, text: "آش بغيتي؟", hl: ["بغيتي؟"], big: true },
  { a: 19.26, b: 20.4, text: "مد ليه البطاقة…", hl: ["البطاقة…"] },
  { a: 20.45, b: 21.48, text: "ياسين قرا السمية،", hl: ["السمية،"] },
  { a: 21.58, b: 22.55, text: "وتجمد.", hl: ["وتجمد."], big: true },
  { a: 22.85, b: 24.04, text: "الأستاذ عبد السلام!", hl: ["الأستاذ", "عبد", "السلام!"], big: true },
  { a: 24.2, b: 25.4, text: "المعلم اللي علمو يقرا", hl: ["المعلم"] },
  { a: 25.45, b: 26.28, text: "فالابتدائي…", hl: ["فالابتدائي…"], big: true },
  { a: 26.45, b: 27.95, text: "واللي كان كيشري ليه الكناش،", hl: ["الكناش،"] },
  { a: 28.0, b: 29.58, text: "ملي باه ما كانش عندو.", hl: ["عندو."] },
  { a: 29.78, b: 31.05, text: "الشيباني تبسم وقال ليه:", hl: ["تبسم"] },
  { a: 31.2, b: 32.6, text: "علمتك تقرا يا وليدي…", hl: ["تقرا"], big: true },
  { a: 32.65, b: 34.37, text: "ولكن نسيت نعلمك تشوف.", hl: ["تشوف."], big: true },
  { a: 34.6, b: 35.6, text: "الجلابة كتبان…", hl: ["الجلابة"], big: true },
  { a: 35.65, b: 36.94, text: "ولكن القيمة ما كتبانش.", hl: ["القيمة", "كتبانش."], big: true },
  { a: 37.15, b: 38.0, text: "واش عمرك حكمتي", hl: ["حكمتي"], big: true },
  { a: 38.05, b: 39.19, text: "على شي واحد من لباسو؟", hl: ["لباسو؟"], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.05, "sfx/slam", 0.3), S(0.12, "sfx/tick", 0.35), S(0.5, "sfx/tick", 0.3), S(0.8, "sfx/tick", 0.3), S(1.1, "sfx/slam", 0.35), S(1.12, "sfx/stinger", 0.25), S(1.2, "sfx/page", 0.2),
  S(2.45, "sfx/whoosh_long", 0.25), S(2.6, "sfx/pop", 0.3), ...[2.8, 3.1, 3.4, 3.7, 4.0, 4.3].map((x) => S(x, "fx/tap", 0.12)),
  S(4.65, "sfx/swish", 0.25), S(4.7, "fx/door", 0.3), S(4.8, "sfx/pop", 0.25), ...Array.from({ length: 5 }, (_, i) => S(4.9 + i * 0.25, "fx/step", 0.14)), S(6.0, "sfx/whoosh", 0.25), S(6.1, "sfx/slam", 0.3), S(6.15, "sfx/boing", 0.15),
  S(7.17, "sfx/swirl", 0.2), S(7.3, "sfx/slam", 0.25), ...[7.5, 7.75, 8.0].map((x) => S(x, "fx/tap", 0.12)), S(8.2, "sfx/swish", 0.2), S(8.55, "sfx/thud", 0.3), S(8.57, "sfx/slam", 0.3),
  S(9.65, "sfx/whoosh", 0.25), S(9.8, "sfx/gold", 0.3), S(9.82, "sfx/slam", 0.25), ...Array.from({ length: 4 }, (_, i) => S(9.9 + i * 0.25, "fx/step", 0.14)), S(10.6, "sfx/boing", 0.2), S(11.4, "sfx/whoosh", 0.25), S(11.45, "sfx/pop", 0.3), S(11.5, "sfx/ding", 0.25), S(12.1, "sfx/clink", 0.25),
  S(13.22, "sfx/swirl", 0.25), S(13.35, "sfx/slam", 0.25), S(13.4, "sfx/whoosh_long", 0.15), ...Array.from({ length: 12 }, (_, i) => S(13.5 + i * 0.25, "sfx/tick", 0.18)), S(14.6, "sfx/slam", 0.3), S(14.62, "sfx/ding", 0.2),
  S(16.6, "sfx/swish", 0.25), S(16.75, "sfx/slam", 0.25), ...[17.4, 17.7, 18.0, 18.3].map((x) => S(x, "fx/step", 0.12)), S(18.15, "sfx/pop", 0.3), S(18.17, "sfx/buzz", 0.2),
  S(19.18, "sfx/whoosh", 0.25), S(19.3, "sfx/swish", 0.25), S(20.1, "sfx/thud", 0.25), S(20.45, "sfx/scribble", 0.25), S(21.0, "sfx/riser", 0.2), S(21.52, "sfx/freeze", 0.35), S(21.55, "sfx/impact", 0.35), S(21.6, "sfx/slam", 0.3), S(22.0, "fx/heart", 0.3),
  S(22.78, "sfx/impact", 0.5), S(22.82, "sfx/stinger", 0.3), S(22.88, "sfx/slam", 0.35), S(22.9, "sfx/gold", 0.25),
  S(24.12, "sfx/swirl", 0.25), S(24.25, "sfx/page", 0.25), ...[24.4, 24.7, 25.0, 25.3].map((x) => S(x, "sfx/scribble", 0.18)), S(25.55, "sfx/ding", 0.2),
  S(26.38, "sfx/whoosh", 0.2), S(27.35, "sfx/page", 0.3), S(27.4, "sfx/slam", 0.25), S(27.75, "fx/heart", 0.25), S(28.95, "sfx/slam", 0.22),
  S(29.7, "sfx/swirl", 0.25), S(29.85, "sfx/slam", 0.25), S(30.4, "sfx/thud", 0.2),
  S(31.13, "sfx/whoosh", 0.2), S(31.25, "sfx/slam", 0.22), S(32.66, "sfx/slam", 0.28), S(32.7, "sfx/gold", 0.2),
  S(34.52, "sfx/whoosh", 0.25), S(34.65, "sfx/slam", 0.25), S(35.6, "sfx/riser", 0.2), S(35.7, "sfx/slam", 0.3), S(35.75, "sfx/gold", 0.3), S(36.0, "fx/heart", 0.25),
  S(37.08, "sfx/swish", 0.25), S(37.2, "sfx/slam", 0.25), S(37.9, "sfx/clink", 0.25), S(38.05, "sfx/slam", 0.3), S(39.3, "sfx/ding", 0.25),
];
const voiceAt = (sec: number) => VO.some(([, a], i) => sec > a - 0.15 && sec < a + VODUR[i] + 0.1);

export const Libas: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <BlindsCut at={2.45} />
    <Whip at={4.65} dir={1} />
    <Wipe at={7.17} color={WINE} edge={BRASS} dir={-1} />
    <Flash at={9.65} color={GOLD} dur={0.3} />
    <ClockCut at={13.22} />
    <Whip at={16.6} dir={-1} />
    <Iris at={19.18} x={540} y={1060} color={NIGHT} />
    <Flash at={22.78} color="#fff" dur={0.3} />
    <ChalkCut at={24.12} />
    <Whip at={26.38} dir={1} />
    <ChalkCut at={29.7} />
    <Iris at={31.13} x={400} y={900} color={TEAL2} />
    <Wipe at={34.52} color={NIGHT} edge={GOLD} dir={1} />
    <BlindsCut at={37.08} color={WINE} />
    <Captions phrases={LIBAS_PHRASES} y={CAP_Y} />
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    <Sequence from={Math.round(39.3 * FPS)}>
      <div style={{ position: "absolute", left: 340, top: 1640, width: 400, height: 116, borderRadius: 24, background: "rgba(15,23,36,0.92)" }} />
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

/** cover: huge shocked Yassine, the old man's ID card glowing, a big clock, hook text in the middle */
export const LibasCover: React.FC = () => (
  <AbsoluteFill style={{ background: NIGHT }}>
    <Svg>
      <Burst sec={0.6} a={NIGHT} b={WINE2} cy={1350} />
      <circle cx={540} cy={1420} r={620} fill={GOLD} opacity={0.14} />
      <WallClock x={190} y={300} s={1.3} a={95} face="#fff8e6" />
      <IdCard x={810} y={1180} s={0.8} r={10} glow={1} />
      <Guy ch={YASSINE} t={10} x={500} y={2140} s={5.6} look={0.3} seed={2} expr="shock" keys={[K(0, { la1: -60, la2: -150, ra1: 60, ra2: 150, head: 4 })]} mod={(tt, p) => p} />
    </Svg>
    <div dir="rtl" style={{ position: "absolute", left: 20, right: 20, top: 520, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 150, lineHeight: 1.2, color: "#fff",
      WebkitTextStroke: `20px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.5)" }}>
      <div style={{ whiteSpace: "nowrap" }}>حكم عليه بالجلابة</div>
      <div style={{ marginTop: 24 }}><span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: 140, background: RED, color: GOLD, padding: "0 36px", borderRadius: 30, border: `10px solid ${INK}`, transform: "rotate(-3deg)" }}>وطلع شكون؟!</span></div>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
