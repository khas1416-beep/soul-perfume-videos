import React from "react";
import { AbsoluteFill, Audio, Easing, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, cl, kf, OUT } from "../almokalama/lib";
import { Calendar } from "../salary/Props";
import { WallClock } from "../sahab/Props";
import { Moon, Stars } from "../tasleef/Props";
import { Plant } from "../la/Props";
import { Bulb, CORAL, Cooler, Cubicle, DEEP, DEEP2, Frost, GLASS, Laptop, MINT, MeetTable, Mug, NAVY, OfficeDoor, PAPER, PETROL, Page, Report, SUN, Screen, Skyline, Sticky, TURQ } from "./Props";

/** «الصفحة 7» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps. Psychology/work: the colleague who took the credit… */
export const SAF_DURATION = 40 * FPS;
const A = "safha";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const HAM: Ch = { shirt: TURQ, pants: "#1d2b4f", acc: ["hair"] };
const KAR: Ch = { shirt: CORAL, pants: "#2b2433", acc: ["mustache", "tie"] };
const BOS: Ch = { shirt: NAVY, pants: "#1a2238", acc: ["glasses", "beard", "tie"] };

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
const TYPE = { ra1: 70, ra2: 50, la1: 40, la2: 70 };
const POINT = { ra1: 95, ra2: -5, la1: -20, la2: 10 };
const PRESENT = { ra1: 120, ra2: -20, la1: -30, la2: 20 };
const pop = (sec: number, at: number) => interpolate(sec - at, [0, 0.12, 0.2], [0, 1.12, 1], cl);
const typing = (n: number, step = 0.22, t0 = 0) => Array.from({ length: n }, (_, i) => K(t0 + i * step, { ...SIT, ra1: 70 + (i % 2) * 12, ra2: 50 - (i % 2) * 18, la1: 40 + ((i + 1) % 2) * 10, la2: 70 }));

const Guy: React.FC<{ ch: Ch; t: number; x: number; y: number; s?: number; facing?: number; seed?: number; expr: Expr | ((tt: number) => Expr); talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; base?: Partial<Pose>; mod?: (tt: number, p: Pose) => Pose; look?: number | ((tt: number) => number); opacity?: number; children?: (j: any) => React.ReactNode }> = ({
  ch, t, x, y, s = 1.9, facing = 1, seed = 1, expr, talk, keys, base, mod, look = 0.8, opacity, children,
}) => (
  <Toon t={t} s={s} shirt={ch.shirt} pants={ch.pants} acc={ch.acc} base={{ x, y, ...base }} facing={facing} seed={seed} expr={expr} talk={talk} look={look} keys={keys} opacity={opacity} mod={mod ?? ((tt, p) => breathe(tt, p, seed))}>
    {children ? (j) => children(j) : undefined}
  </Toon>
);

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; rot?: number; font?: string; until?: number; bg?: string; children: React.ReactNode }> = ({ sec, at, x, y, size, color = SUN, rot = -4, font, until, bg, children }) => {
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

const Chair: React.FC<{ x: number; y: number; c?: string }> = ({ x, y, c = "#34404f" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-95} y={-250} width={40} height={250} rx={16} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-90} y={-20} width={170} height={30} rx={12} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-6} y={10} width={16} height={120} fill="#7a8796" stroke={INK} strokeWidth={4} />
    <path d="M-70,140 L90,140" stroke={INK} strokeWidth={10} strokeLinecap="round" />
  </g>
);

const Desk: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 700, c = "#c9a77c" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={34} rx={8} fill={c} stroke={INK} strokeWidth={7} />
    <rect x={-w / 2 + 30} y={34} width={26} height={300} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={w / 2 - 56} y={34} width={26} height={300} fill={c} stroke={INK} strokeWidth={5} />
  </g>
);

const NameTag: React.FC<{ sec: number; at: number; until?: number; text: string; c: string; y?: number }> = ({ sec, at, until, text, c, y = 300 }) => {
  if (sec < at || (until !== undefined && sec > until)) return null;
  return (
    <div dir="rtl" style={{ position: "absolute", left: 540, top: y, transform: `translate(-50%,-50%) scale(${pop(sec, at)}) rotate(-3deg)`, background: c, border: `9px solid ${INK}`, borderRadius: 40,
      padding: "4px 50px", fontFamily: FONT_AR.title, fontSize: 120, color: "#fff", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", boxShadow: "0 12px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>{text}</div>
  );
};

/** NEW transition: a giant report page sweeps diagonally across */
const PaperWipe: React.FC<{ at: number; dur?: number; dir?: 1 | -1 }> = ({ at, dur = 0.6, dir = 1 }) => {
  const sec = useCurrentFrame() / FPS;
  const k = interpolate(sec, [at - dur / 2, at + dur / 2], [0, 1], { ...cl, easing: Easing.bezier(0.7, 0, 0.3, 1) });
  if (k <= 0 || k >= 1) return null;
  const y = interpolate(k, [0, 1], [H * 1.4, -H * 1.4]);
  return (
    <Svg>
      <g transform={`translate(${dir * (1 - k) * 200} ${y}) rotate(${dir * 10} 540 960)`}>
        <rect x={-250} y={-200} width={W + 500} height={H + 400} fill={PAPER} stroke={INK} strokeWidth={16} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={60} y={-80 + i * 170} width={i % 3 === 2 ? 560 : 900} height={36} rx={18} fill="#d8ccb6" />)}
        <rect x={-250} y={-200} width={70} height={H + 400} fill={CORAL} />
      </g>
    </Svg>
  );
};

/** NEW transition: office venetian blinds close then open */
const Blinds: React.FC<{ at: number; dur?: number; color?: string }> = ({ at, dur = 0.5, color = DEEP }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d < dur / 2 ? d / (dur / 2) : 1 - (d - dur / 2) / (dur / 2);
  const e = Easing.bezier(0.6, 0, 0.4, 1)(k);
  const n = 12;
  return (
    <Svg>
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={0} y={i * (H / n)} width={W} height={(H / n) * e + 1} fill={i % 2 ? color : PETROL} />
      ))}
    </Svg>
  );
};

const WideSvg: React.FC<{ w: number; children: React.ReactNode }> = ({ w, children }) => (
  <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);

/* ======================= A. HOOK 0–3.0 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  const pages = Array.from({ length: 9 }, (_, i) => {
    const at = 0.05 + i * 0.12;
    const d = Math.max(0, sec - at);
    const a = -0.9 + (i % 5) * 0.38;
    return { x: 540 + Math.cos(a) * d * (700 + i * 40) + 120 * d, y: 1250 - Math.sin(-a + 1.2) * d * 520 - d * 260, r: (i % 2 ? 1 : -1) * d * 260 + i * 20, on: sec > at, s: 0.9 + (i % 3) * 0.15 };
  });
  const grab = kf(sec, [1.0, 1.6], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 3], [980, 940])} z={kf(sec, [0, 0.22, 1.9, 2.05, 3], [1.45, 1.0, 1.05, 1.16, 1.2], OUT)} sec={sec} r={kf(sec, [1.9, 2.05], [0, 3])}
        shake={sec < 0.28 || (sec > 1.9 && sec < 2.15) ? 15 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={DEEP} />
          <Rays sec={sec} a={CORAL} b="#5a1a22" o={0.5} cy={900} />
          <circle cx={540} cy={900} r={480} fill={SUN} opacity={0.1} />
          <Guy ch={HAM} t={t} x={540} y={1660} s={5.0} look={kf(sec, [0, 1.0], [0, 1])}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.9, "panic"]])}
            keys={[K(0, SHOCK), K(1.85, SHOCK), K(1.95, { ...SHOCK, ra1: 95, ra2: -5 }, SNAP)]} />
          {pages.map((p, i) => p.on && <Page key={i} x={p.x} y={p.y} r={p.r} s={p.s} />)}
          {/* the coral sleeve grabbing the report away */}
          <g transform={`translate(${kf(sec, [1.0, 1.6, 3], [1250, 760, 1350], OUT)} ${1040}) rotate(-8)`}>
            <rect x={0} y={-40} width={700} height={80} rx={40} fill={CORAL} stroke={INK} strokeWidth={9} />
            <circle cx={-10} cy={0} r={42} fill={INK} />
            {grab > 0.3 && <Report x={-60} y={-40} s={0.8} r={-12} name="؟" />}
          </g>
        </Svg>
      </Cam>
      <Slam sec={sec} at={0.05} x={540} y={250} size={150} color="#fff" rot={-5}>سرقو ليك تعبك؟</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. ALL NIGHT 3.0–6.88 ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 3.0;
  const G = 1540;
  const tableY = G - 300;
  const prog = kf(g, [3.2, 6.6], [0.05, 1], (x) => x);
  const mugs = Math.floor(kf(g, [3.6, 6.2], [1, 4.99], (x) => x));
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 3.88], [540, 620])} cy={kf(sec, [0, 3.88], [960, 1100])} z={kf(sec, [0, 3.88], [1.0, 1.22])} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={DEEP2} />
          {/* big window with night city */}
          <g>
            <rect x={80} y={240} width={600} height={640} fill="#0a1c24" stroke={INK} strokeWidth={14} />
            <g clipPath="url(#safWin)"><defs><clipPath id="safWin"><rect x={80} y={240} width={600} height={640} /></clipPath></defs>
              <Stars sec={sec} n={18} h={400} />
              <Moon x={560} y={360} r={55} />
              <Skyline base={880} sec={sec} w={800} />
            </g>
            <line x1={380} y1={240} x2={380} y2={880} stroke={INK} strokeWidth={12} />
            <line x1={80} y1={560} x2={680} y2={560} stroke={INK} strokeWidth={12} />
          </g>
          <WallClock x={880} y={420} sec={sec} speed={16} s={1.1} />
          <rect x={-300} y={G} width={1700} height={600} fill="#0e2f38" />
          <Desk x={680} y={tableY} w={760} c="#8a6a4a" />
          <Laptop x={640} y={tableY} s={0.9} prog={prog} sec={sec} />
          {Array.from({ length: mugs }, (_, i) => <Mug key={i} x={880 + (i % 2) * 70} y={tableY - (Math.floor(i / 2)) * 60} s={0.7} c={[CORAL, SUN, MINT, "#fff"][i % 4]} steam={i === mugs - 1 ? 1 : 0} sec={sec} />)}
          <Chair x={280} y={G - 150} />
          <Guy ch={HAM} t={t} x={300} y={G - 175} s={1.8} facing={1} look={0.7} base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 3.0, [[0, "focus"], [6.0, "happy"]])}
            keys={[K(0, { ...SIT, ...TYPE }), ...typing(16)]}
            mod={(tt, p) => breathe(tt, { ...p, ...SIT, lean: 12, head: 10 }, 1)} />
          {g > 6.0 && <Page x={980} y={tableY - 330} s={kf(g, [6.0, 6.3], [0, 0.9], OUT)} r={8} n={1} />}
        </Svg>
      </Cam>
      <NameTag sec={g} at={3.1} text="حمزة" c={TURQ} />
    </AbsoluteFill>
  );
};

/* ======================= C. KARIM ARRIVES 6.88–9.95 ======================= */
const OfficeBG: React.FC<{ G: number; sec: number; w?: number }> = ({ G, sec, w = 1700 }) => (
  <g>
    <rect x={-300} y={-300} width={w + 600} height={G + 300} fill="#e3f1ee" />
    {Array.from({ length: Math.ceil(w / 420) + 1 }, (_, i) => (
      <g key={i}>
        <rect x={-100 + i * 420} y={260} width={340} height={520} fill="#bfe1ea" stroke={INK} strokeWidth={10} />
        <g clipPath={`url(#safOW${i})`}><defs><clipPath id={`safOW${i}`}><rect x={-100 + i * 420} y={260} width={340} height={520} /></clipPath></defs>
          <g transform={`translate(${-100 + i * 420} 0)`}><Skyline base={780} sec={sec} w={360} day /></g>
        </g>
        <line x1={70 + i * 420} y1={260} x2={70 + i * 420} y2={780} stroke={INK} strokeWidth={8} />
      </g>
    ))}
    <rect x={-300} y={G} width={w + 600} height={900} fill="#9ab8b3" />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-300 + i * 160} y={G} width={150} height={20} fill="#86a6a1" />)}
  </g>
);

const SC: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 6.88;
  const G = 1560;
  const kx = kf(g, [6.88, 9.0], [-150, 820], (x) => x);
  const walking = g < 9.0;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [6.88, 9.0, 9.95], [560, 800, 860], OUT)} cy={kf(g, [6.88, 9.95], [1000, 1080])} z={kf(g, [6.88, 9.0, 9.95], [1.0, 1.05, 1.14])} ww={1500} sec={sec}>
        <WideSvg w={1500}>
          <OfficeBG G={G} sec={sec} w={1500} />
          <Plant x={80} y={G} s={1.2} sec={sec} />
          <Cubicle x={300} y={G} c="#7fb3a8" />
          <Desk x={1150} y={G - 300} w={520} c="#c9a77c" />
          <Laptop x={1220} y={G - 300} s={0.6} prog={1} glow={1} sec={sec} />
          <Report x={1040} y={G - 330} s={0.55} r={-6} name="حمزة" />
          <Chair x={1020} y={G - 150} />
          <Guy ch={HAM} t={t} x={1040} y={G - 175} s={1.7} facing={1} look={(tt) => (tt / 30 + 6.88 > 8.4 ? -1 : 0.7)} base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 6.88, [[0, "focus"], [8.4, "neutral"], [9.2, "happy"]])}
            keys={[K(0, { ...SIT, ...TYPE }), ...typing(6), K(1.5, { ...SIT, ra1: 30, ra2: 30, la1: 20, la2: 40 })]}
            mod={(tt, p) => breathe(tt, { ...p, ...SIT, lean: 8, head: 6 }, 1)} />
          <Guy ch={KAR} t={t} x={walking ? kx : 820} y={groundY(1.7, G + 30)} s={1.7} facing={1} seed={4} look={0.8}
            expr="happy" talk={(tt) => { const x = tt / 30 + 6.88; return x > 9.05 && x < 9.9; }}
            keys={walking ? [K(0, { ra1: 150, ra2: 20 })] : [K(0, { ra1: 150, ra2: 20 }), K(0.25, { ra1: 130, ra2: 40 }), K(0.5, { ra1: 150, ra2: 20 }), K(0.75, { ra1: 130, ra2: 40 })]}
            mod={(tt, p) => (walking ? { ...p, ...walkCycle(tt, 0.3), ra1: 150 + Math.sin(tt * 0.6) * 15, ra2: 20 } : breathe(tt, p, 4))} />
        </WideSvg>
      </Cam>
      <NameTag sec={g} at={7.0} until={9.9} text="كريم" c={CORAL} />
    </AbsoluteFill>
  );
};

/* ======================= D. "YOU'RE MY BROTHER" 9.95–12.7 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 9.95;
  const G = 1580;
  const handed = g > 11.35;
  const turn = g > 12.05;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [9.95, 12.05, 12.7], [560, 540, 620], OUT)} cy={kf(g, [9.95, 12.05, 12.7], [1080, 1060, 1060])} z={kf(g, [9.95, 12.05, 12.15, 12.7], [1.1, 1.15, 1.3, 1.35], OUT)} sec={sec}
        r={kf(g, [12.05, 12.2], [0, -4])} shake={g > 12.05 && g < 12.25 ? 10 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#e3f1ee" />
          <rect x={-300} y={500} width={1700} height={30} fill="#bcd8d2" />
          {turn && <circle cx={720} cy={1100} r={420} fill={CORAL} opacity={0.18} />}
          <rect x={-300} y={G} width={1700} height={600} fill="#9ab8b3" />
          <Guy ch={HAM} t={t} x={330} y={groundY(1.8, G + 30)} s={1.8} facing={1} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 9.95, [[0, "happy"], [11.35, "relief"]])}
            keys={[K(0, { ra1: 70, ra2: 60 }), K(1.3, { ra1: 70, ra2: 60 }), K(1.4, { ra1: 95, ra2: 0 }, SNAP), K(1.9, { ra1: 30, ra2: 20 })]}>
            {(j) => (!handed ? <Report x={j.rHand[0] + 20} y={j.rHand[1] - 30} s={0.55} r={8} name="حمزة" /> : null)}
          </Guy>
          <Guy ch={KAR} t={t} x={kf(g, [9.95, 10.3], [820, 720], OUT)} y={groundY(1.8, G + 30)} s={1.8} facing={-1} seed={4}
            look={(tt) => (tt / 30 + 9.95 > 12.05 ? -1 : 0.8)}
            expr={(tt) => pick<Expr>(tt / 30 + 9.95, [[0, "happy"], [12.05, "evil"]])}
            talk={(tt) => { const x = tt / 30 + 9.95; return x > 10.02 && x < 12.0; }}
            keys={[K(0, { la1: -100, la2: -40, ra1: 40, ra2: 40 }), K(1.3, { la1: -100, la2: -40, ra1: 40, ra2: 40 }), K(1.4, { la1: -100, la2: -40, ra1: 90, ra2: 10 }, SNAP), K(1.9, { la1: -30, la2: -10, ra1: 60, ra2: 70 })]}
            mod={(tt, p) => breathe(tt, { ...p, head: turn ? -10 : p.head }, 4)}>
            {(j) => (handed ? <Report x={j.rHand[0] - 10} y={j.rHand[1] - 30} s={0.55} r={-10} name="حمزة" glow={kf(g, [11.35, 11.6], [1, 0])} /> : null)}
          </Guy>
          <Bubble x={700} y={700} s={pop(g, 10.02) * 0.8 * (g < 11.3 ? 1 : 0)} text="نتا خويا!" tail={1} w={300} fill="#fff" size={96} />
          <Bubble x={600} y={700} s={pop(g, 11.3) * 0.72 * (g < 12.6 ? 1 : 0)} text="صيفطو ليا نراجعو" tail={1} w={420} fill={SUN} size={74} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= E. THE MEETING 12.7–17.9 ======================= */
const MeetRoom: React.FC<{ G: number; dark?: number; sec: number }> = ({ G, dark = 0, sec }) => (
  <g>
    <rect x={-300} y={-300} width={2000} height={2600} fill={dark ? "#0f2630" : "#d9ece9"} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-300 + i * 220} y={-300} width={110} height={G + 300} fill={dark ? "#132f3a" : "#cfe5e1"} />)}
    {/* glass wall on the right with door */}
    <rect x={1180} y={200} width={380} height={G - 200} fill={GLASS} opacity={dark ? 0.15 : 0.45} stroke={INK} strokeWidth={10} />
    <line x1={1370} y1={200} x2={1370} y2={G} stroke={INK} strokeWidth={8} />
    <rect x={-300} y={G} width={2000} height={700} fill={dark ? "#0b1d24" : "#8fb0ab"} />
    {!dark && <Plant x={1100} y={G} s={1.1} sec={sec} />}
  </g>
);

const SE: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 12.7;
  const G = 1580;
  const clap = g > 16.65;
  const seeHam = g > 15.0;
  // camera: wide → push on the name on screen → pan to Hamza behind the glass → back wide for the clapping
  const cx = kf(g, [12.7, 14.7, 15.1, 15.7, 16.1, 16.6, 16.75, 17.9], [720, 640, 560, 560, 1330, 1330, 760, 760], OUT);
  const cy = kf(g, [12.7, 14.7, 15.1, 15.7, 16.1, 16.6, 16.75, 17.9], [1000, 900, 735, 735, 1150, 1150, 1080, 1080], OUT);
  const z = kf(g, [12.7, 14.7, 15.1, 15.7, 16.1, 16.6, 16.75, 17.9], [1.0, 1.1, 1.5, 1.5, 1.6, 1.6, 1.0, 1.04], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={cx} cy={cy} z={z} ww={1650} sec={sec} shake={(g > 15.1 && g < 15.3) || (g > 16.0 && g < 16.15) ? 10 : 0}>
        <WideSvg w={1650}>
          <MeetRoom G={G} sec={sec} />
          <Screen x={560} y={640} s={1.0} mode={0} name="كريم" />
          <MeetTable x={560} y={G - 360} w={760} />
          <Guy ch={BOS} t={t} x={360} y={G - 330} s={1.5} facing={1} seed={7} look={(tt) => (tt / 30 + 12.7 > 16.6 ? 0.8 : -0.9)}
            expr={(tt) => pick<Expr>(tt / 30 + 12.7, [[0, "neutral"], [14.8, "focus"], [16.6, "happy"]])}
            keys={clap ? Array.from({ length: 10 }, (_, i) => K(i * 0.13, i % 2 ? { la1: -70, la2: -80, ra1: 70, ra2: 80 } : { la1: -60, la2: -100, ra1: 60, ra2: 100 })) : [K(0, { la1: -40, la2: -80, ra1: 40, ra2: 80 })]} />
          <g><rect x={190} y={G - 340} width={740} height={210} fill="#5f7d86" stroke={INK} strokeWidth={7} /><rect x={160} y={G - 360} width={800} height={30} fill="#e9e2d2" stroke={INK} strokeWidth={7} rx={10} /></g>
          <Guy ch={KAR} t={t} x={930} y={groundY(1.7, G + 30)} s={1.7} facing={-1} seed={4} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 12.7, [[0, "happy"], [16.7, "evil"], [17.2, "happy"]])}
            talk={(tt) => { const x = tt / 30 + 12.7; return x > 13.0 && x < 16.5; }}
            keys={[K(0, PRESENT), K(0.6, { ...PRESENT, ra1: 135 }), K(1.2, PRESENT), K(1.8, { ...PRESENT, ra1: 135 }), K(2.4, PRESENT), K(3.0, { ...PRESENT, ra1: 135 }), K(4.0, { ra1: 150, ra2: 20, la1: -150, la2: -20 }, SNAP)]} />
          {/* Hamza behind the glass door */}
          <g clipPath="url(#safGlass)"><defs><clipPath id="safGlass"><rect x={1380} y={200} width={180} height={G - 200} /></clipPath></defs>
            <Guy ch={HAM} t={t} x={seeHam ? 1470 : kf(g, [12.7, 15.0], [1700, 1470])} y={groundY(1.7, G + 30)} s={1.7} facing={-1} look={0.9}
              expr={(tt) => pick<Expr>(tt / 30 + 12.7, [[0, "neutral"], [15.5, "shock"], [16.7, "sad"]])}
              keys={[K(0, {}), K(2.7, {}), K(2.85, { ...SHOCK, la1: -40 }, SNAP), K(4.0, { ...SHOCK, la1: -40 }), K(4.2, { head: 20 })]} />
          </g>
          <rect x={1380} y={200} width={180} height={G - 200} fill={GLASS} opacity={0.25} />
          {clap && Array.from({ length: 14 }, (_, i) => {
            const d = g - 16.7 - (i % 5) * 0.08;
            if (d < 0) return null;
            return <rect key={i} x={200 + ((i * 97) % 700)} y={300 + d * 500 + ((i * 53) % 200)} width={18} height={30} fill={[SUN, CORAL, TURQ][i % 3]} stroke={INK} strokeWidth={3} transform={`rotate(${d * 400 + i * 30} ${200 + ((i * 97) % 700)} ${300 + d * 500})`} />;
          })}
        </WideSvg>
      </Cam>
      <Slam sec={g} at={14.8} x={540} y={230} size={130} color={CORAL} rot={-4} until={16.6}>بسميتو؟!</Slam>
      <Slam sec={g} at={16.7} x={540} y={230} size={120} color="#fff" rot={3}>برافو كريم!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= F. "WE'RE A TEAM" 17.9–20.7 ======================= */
const SF: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 17.9;
  const G = 1580;
  const kx = kf(g, [17.9, 18.8], [1150, 760], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [17.9, 20.7], [500, 560])} cy={kf(g, [17.9, 20.7], [1060, 1000])} z={kf(g, [17.9, 19.6, 19.7, 20.7], [1.05, 1.12, 1.25, 1.3], OUT)} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#2b6670" />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-300 + i * 200} y={-300} width={100} height={G + 300} fill="#2f707a" />)}
          <OfficeDoor x={180} y={G} label="الإدارة" />
          <OfficeDoor x={900} y={G} c="#1f4d57" />
          <Cooler x={560} y={G} s={1.0} sec={sec} />
          <rect x={-300} y={G} width={1700} height={600} fill="#173e46" />
          <Guy ch={HAM} t={t} x={430} y={groundY(1.7, G + 30)} s={1.7} facing={1} look={-0.5}
            expr={(tt) => pick<Expr>(tt / 30 + 17.9, [[0, "sad"], [19.6, "worried"]])}
            keys={[K(0, { head: 24, la1: -5, ra1: 5 })]} mod={(tt, p) => breathe(tt, { ...p, head: 24 }, 2)} />
          <Guy ch={KAR} t={t} x={kx} y={groundY(1.7, G + 30)} s={1.7} facing={-1} seed={4} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 17.9, [[0, "happy"], [19.4, "evil"], [19.6, "happy"]])}
            talk={(tt) => { const x = tt / 30 + 17.9; return x > 19.6 && x < 20.6; }}
            keys={[K(0, {}), K(0.9, {}), K(1.1, { la1: -110, la2: -20 }, SNAP), K(1.3, { la1: -100, la2: -10 }), K(1.5, { la1: -110, la2: -20 }), K(1.7, { la1: -100, la2: -10, ra1: 150, ra2: -60 }, SNAP)]}
            mod={(tt, p) => (g < 18.8 ? { ...p, ...walkCycle(tt, 0.3) } : breathe(tt, p, 4))} />
          {g > 19.4 && g < 19.65 && <path d="M700,820 l40,-20 l-10,40 Z" fill={SUN} stroke={INK} strokeWidth={4} />}
          <Bubble x={720} y={600} s={pop(g, 19.6) * 0.8} text="حنا فريق!" tail={1} w={300} fill={SUN} size={96} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= G. THE PILE GROWS 20.7–23.52 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 20.7;
  const G = 1560;
  const drops = [20.85, 21.25, 21.6, 21.9, 22.15, 22.38, 22.58, 22.76, 22.92, 23.06, 23.18, 23.3];
  const n = drops.filter((d) => g > d).length;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [20.7, 23.52], [1080, 760])} z={kf(g, [20.7, 23.52], [1.05, 1.0])} sec={sec} r={kf(g, [20.7, 23.52], [0, 3])}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#f3ead7" />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-300 + i * 200} y={-300} width={100} height={G + 300} fill="#efe3cb" />)}
          <Calendar x={180} y={380} s={0.95} page={Math.floor(sec * 2.6) + 3} />
          {["عاجل", "دابا", "ضروري", "غدا", "عاجل", "دابا"].map((txt, i) => g > 21.0 + i * 0.35 && (
            <Sticky key={i} x={360 + (i % 3) * 230} y={260 + Math.floor(i / 3) * 190} s={pop(g, 21.0 + i * 0.35) * 0.95} r={(i % 2 ? 6 : -7)} c={[SUN, CORAL, MINT][i % 3]} text={txt} />
          ))}
          <rect x={-300} y={G} width={1700} height={600} fill="#cdbd9c" />
          <Desk x={600} y={G - 300} w={760} c="#a98760" />
          <Chair x={250} y={G - 150} />
          <Guy ch={HAM} t={t} x={270} y={G - 175} s={1.8} facing={1} look={(tt) => (Math.sin(tt * 0.1) > 0 ? 0.6 : -0.4)} base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 20.7, [[0, "worried"], [22.4, "scared"]])}
            keys={[K(0, { ...SIT, ...TYPE }), ...typing(12, 0.22)]}
            mod={(tt, p) => breathe(tt, { ...p, ...SIT, lean: 10, head: 8 + Math.sin(tt * 0.3) * 4 }, 1)} />
          {/* the growing tower of folders */}
          {Array.from({ length: n }, (_, i) => {
            const d = g - drops[i];
            const yy = G - 300 - 30 - i * 56 - Math.max(0, 1 - d / 0.18) * 400;
            return <rect key={i} x={640 + Math.sin(i * 1.9) * 12} y={yy} width={230} height={52} rx={6} fill={[TURQ, CORAL, SUN, "#7b8cff", MINT][i % 5]} stroke={INK} strokeWidth={6} transform={`rotate(${Math.sin(i * 2.7) * 3} ${755} ${yy + 26})`} />;
          })}
          {/* coral hand dropping from above */}
          {(() => {
            const last = drops.filter((d) => g > d - 0.25).length - 1;
            if (last < 0) return null;
            const dd = g - drops[last];
            const target = G - 300 - 30 - last * 56;
            const off = dd < 0 ? (-dd / 0.25) * 300 : (dd / 0.25) * 500;
            return (
              <g transform={`translate(760 ${target - 40 - off})`}>
                <rect x={-40} y={-1400} width={80} height={1400} rx={40} fill={CORAL} stroke={INK} strokeWidth={8} />
                <circle cx={0} cy={0} r={40} fill={INK} />
              </g>
            );
          })()}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= H. PAGE SEVEN 23.52–27.0 ======================= */
const SH: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 23.52;
  const G = 1580;
  const seven = g > 25.15;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [23.52, 25.1, 25.2, 27.0], [700, 560, 470, 470], OUT)} cy={kf(g, [23.52, 25.1, 25.2, 27.0], [1050, 900, 560, 570], OUT)} z={kf(g, [23.52, 25.1, 25.2, 27.0], [1.0, 1.08, 2.0, 2.05], OUT)} ww={1650} sec={sec}
        shake={g > 25.15 && g < 25.4 ? 16 : 0} r={kf(g, [25.15, 25.3], [0, -3])}>
        <WideSvg w={1650}>
          <MeetRoom G={G} sec={sec} dark={1} />
          <path d="M560,-200 L1000,1100 L120,1100 Z" fill={SUN} opacity={0.12} />
          <Screen x={560} y={640} s={1.0} mode={seven ? 1 : 0} name="كريم" />
          <MeetTable x={560} y={G - 360} w={760} />
          <Guy ch={BOS} t={t} x={360} y={G - 330} s={1.5} facing={1} seed={7} look={0.8}
            expr={(tt) => pick<Expr>(tt / 30 + 23.52, [[0, "neutral"], [24.6, "focus"]])}
            talk={(tt) => { const x = tt / 30 + 23.52; return x > 24.4 && x < 26.9; }}
            keys={[K(0, { la1: -40, la2: -80, ra1: 40, ra2: 80 }), K(1.0, { la1: -40, la2: -80, ra1: 40, ra2: 80 }), K(1.2, { ra1: 110, ra2: -10, la1: -40, la2: -80 }, SNAP)]} />
          <g><rect x={190} y={G - 340} width={740} height={210} fill="#5f7d86" stroke={INK} strokeWidth={7} /><rect x={160} y={G - 360} width={800} height={30} fill="#e9e2d2" stroke={INK} strokeWidth={7} rx={10} /></g>
          <Guy ch={KAR} t={t} x={930} y={groundY(1.7, G + 30)} s={1.7} facing={-1} seed={4} look={(tt) => (tt / 30 + 23.52 > 25.15 ? 1 : 0.8)}
            expr={(tt) => pick<Expr>(tt / 30 + 23.52, [[0, "happy"], [25.15, "worried"]])}
            keys={[K(0, PRESENT), K(1.6, PRESENT), K(1.7, { ra1: 40, ra2: 30, la1: -20, la2: 10 }, SNAP)]} />
          <Guy ch={HAM} t={t} x={1450} y={G - 175} s={1.6} facing={-1} look={0.8} base={SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 23.52, [[0, "neutral"], [25.3, "focus"]])}
            keys={[K(0, { ...SIT, ra1: 40, ra2: 60, la1: 20, la2: 60 })]} />
        </WideSvg>
      </Cam>
      <Slam sec={g} at={25.15} x={540} y={240} size={120} color="#fff" rot={-4} bg={CORAL}>الصفحة 7</Slam>
    </AbsoluteFill>
  );
};

/* ======================= I. FREEZE 27.0–29.05 ======================= */
const SI: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 27.0;
  const ice = kf(g, [27.05, 27.6], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [27.0, 29.05], [880, 860])} z={kf(g, [27.0, 27.15, 29.05], [1.6, 1.0, 1.1], OUT)} sec={sec} shake={g < 27.25 ? 14 : 2} r={Math.sin(g * 40) * 0.6}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#0d2a3d" />
          <Rays sec={sec} a="#164a66" b="#0d2a3d" o={1} cy={900} speed={6} />
          <circle cx={540} cy={900} r={560} fill="#9fe6ff" opacity={0.08 + 0.1 * ice} />
          <WallClock x={850} y={330} sec={g} speed={1} s={1.4} />
          <Guy ch={KAR} t={t} x={540} y={1700} s={4.6} facing={-1} seed={4} look={(tt) => Math.sin(tt * 0.5) * 0.9}
            expr={(tt) => pick<Expr>(tt / 30 + 27.0, [[0, "shock"], [27.9, "panic"]])}
            keys={[K(0, { la1: -40, la2: -30, ra1: 40, ra2: 30 })]} mod={(tt, p) => ({ ...p, x: p.x + Math.sin(tt * 3) * 3 })}>
            {(j) => <g>{[0, 1, 2].map((k) => <path key={k} d={`M${j.headC[0] - 120 + k * 120},${j.headC[1] - 160 + ((g * 160 + k * 50) % 160)} q14,24 0,38 q-14,-14 0,-38`} fill="#8ecae6" stroke={INK} strokeWidth={4} />)}</g>}
          </Guy>
          {[[150, 400, 0.9], [930, 760, 1.1], [120, 1120, 0.8], [960, 1260, 0.7], [300, 220, 0.6]].map(([x, y, s], i) => <Frost key={i} x={x} y={y} s={s * ice} r={g * 20 + i * 15} o={0.85 * ice} />)}
          {["؟", "؟", "؟"].map((q, i) => (
            <text key={i} x={300 + i * 230} y={kf(g, [27.3 + i * 0.15, 27.6 + i * 0.15], [520, 440], OUT)} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={150} fill={SUN} stroke={INK} strokeWidth={12} paintOrder="stroke" opacity={g > 27.3 + i * 0.15 ? 1 : 0}
              transform={`rotate(${(i - 1) * 12} ${300 + i * 230} 460)`}>{q}</text>
          ))}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= J. HAMZA EXPLAINS 29.05–31.6 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 29.05;
  const G = 1580;
  const stood = g > 29.4;
  const hx = kf(g, [29.5, 30.3], [1250, 900], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [29.05, 31.6], [860, 640])} cy={kf(g, [29.05, 30.3, 31.6], [1150, 950, 900], OUT)} z={kf(g, [29.05, 30.3, 31.6], [1.1, 1.0, 1.05])} ww={1650} sec={sec}>
        <WideSvg w={1650}>
          <MeetRoom G={G} sec={sec} />
          <path d="M1000,-200 L1450,1300 L560,1300 Z" fill={SUN} opacity={kf(g, [29.4, 30.0], [0, 0.22])} />
          <Screen x={560} y={640} s={1.0} mode={2} grow={kf(g, [30.0, 31.4], [0, 1], (x) => x)} />
          <MeetTable x={560} y={G - 360} w={760} />
          <Guy ch={BOS} t={t} x={360} y={G - 330} s={1.5} facing={1} seed={7} look={0.8} expr={(tt) => pick<Expr>(tt / 30 + 29.05, [[0, "shock"], [30.4, "focus"]])}
            keys={[K(0, { la1: -40, la2: -80, ra1: 40, ra2: 80 })]} />
          <g><rect x={190} y={G - 340} width={740} height={210} fill="#5f7d86" stroke={INK} strokeWidth={7} /><rect x={160} y={G - 360} width={800} height={30} fill="#e9e2d2" stroke={INK} strokeWidth={7} rx={10} /></g>
          {/* papers stay on the table: he doesn't read */}
          <Report x={1350} y={G - 300} s={0.5} r={80} name="حمزة" />
          <Guy ch={KAR} t={t} x={kf(g, [29.4, 30.2], [930, 1130])} y={groundY(1.55, G + 30)} s={1.55} facing={1} seed={4} look={-0.6}
            expr="worried" keys={[K(0, { ra1: 20, ra2: 20, la1: -20, la2: -20, head: 18 })]} mod={(tt, p) => breathe(tt, { ...p, lean: -6 }, 4)} />
          <Guy ch={HAM} t={t} x={stood ? hx : 1250} y={stood ? groundY(1.8, G + 30) : G - 175} s={1.8} facing={-1} look={0.9}
            base={stood ? {} : SIT}
            expr={(tt) => pick<Expr>(tt / 30 + 29.05, [[0, "focus"], [30.3, "happy"]])}
            talk={(tt) => { const x = tt / 30 + 29.05; return x > 29.5 && x < 31.5; }}
            keys={stood ? [K(0, {}), K(1.25, PRESENT, SNAP), K(1.7, { ...PRESENT, ra1: 140 }), K(2.1, PRESENT)] : [K(0, { ...SIT })]}
            mod={(tt, p) => (stood && g < 30.3 ? { ...p, ...walkCycle(tt, 0.25) } : breathe(tt, p, 1))} />
        </WideSvg>
      </Cam>
      <Slam sec={g} at={29.15} x={540} y={240} size={110} color={SUN} rot={-3}>بلا ورقة!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= K. THE BOSS SPEAKS 31.6–35.5 ======================= */
const SK: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 31.6;
  const G = 1580;
  const flip = kf(g, [34.45, 34.85], [0, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [31.6, 33.0, 34.4, 35.5], [420, 400, 680, 680], OUT)} cy={kf(g, [31.6, 33.0, 34.4, 35.5], [1000, 1000, 980, 990], OUT)} z={kf(g, [31.6, 33.0, 34.4, 35.5], [1.35, 1.45, 1.08, 1.12], OUT)} ww={1650} sec={sec}
        shake={g > 34.45 && g < 34.65 ? 10 : 0}>
        <WideSvg w={1650}>
          <MeetRoom G={G} sec={sec} />
          {g > 34.4 && <Rays sec={sec} a="#fff4c2" b="#d9ece9" o={0.6} cx={560} cy={560} speed={14} />}
          <Screen x={560} y={640} s={1.0} mode={0} name={flip > 0.5 ? "حمزة" : "كريم"} flip={flip} />
          <Guy ch={BOS} t={t} x={300} y={groundY(1.7, G + 30)} s={1.7} facing={1} seed={7} look={(tt) => (tt / 30 + 31.6 > 33.0 ? 0.9 : 0.5)}
            expr={(tt) => pick<Expr>(tt / 30 + 31.6, [[0, "happy"], [33.0, "relief"]])}
            talk={(tt) => { const x = tt / 30 + 31.6; return x > 31.7 && x < 35.4; }}
            keys={[K(0, { ra1: 60, ra2: 70 }), K(1.4, { ra1: 60, ra2: 70 }), K(1.6, { ra1: 100, ra2: -20 }, SNAP), K(2.8, { ra1: 100, ra2: -20 }), K(3.0, { ra1: 140, ra2: -10 }, SNAP)]} />
          <Guy ch={HAM} t={t} x={860} y={groundY(1.8, G + 30)} s={1.8} facing={-1} look={0.8} expr={(tt) => pick<Expr>(tt / 30 + 31.6, [[0, "neutral"], [34.5, "happy"]])}
            keys={[K(0, {})]} />
          <Guy ch={KAR} t={t} x={1120} y={groundY(1.8 * kf(g, [33.5, 35.0], [1, 0.75]), G + 30)} s={1.8 * kf(g, [33.5, 35.0], [1, 0.75])} facing={-1} seed={4} look={-0.7}
            expr={(tt) => pick<Expr>(tt / 30 + 31.6, [[0, "worried"], [34.5, "sad"]])}
            keys={[K(0, { head: 20, la1: -10, ra1: 10 })]} mod={(tt, p) => breathe(tt, { ...p, head: 22 }, 4)} />
          <Bubble x={780} y={930} s={pop(g, 34.47) * 0.8} text="مول الخدمة" tail={1} w={330} fill={SUN} size={100} />
        </WideSvg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= L. MESSAGE 35.5–40 ======================= */
const SL: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 35.5;
  const G = 1560;
  const glow = kf(g, [37.1, 37.6], [0.25, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [35.5, 40], [1050, 980])} z={kf(g, [35.5, 37.1, 37.25, 40], [1.15, 1.06, 1.14, 1.0], OUT)} sec={sec} r={kf(g, [35.5, 40], [2, -1])} shake={g > 37.1 && g < 37.3 ? 10 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={DEEP} />
          <Stars sec={sec} n={40} h={900} />
          <circle cx={540} cy={820} r={kf(g, [35.5, 40], [380, 640])} fill={SUN} opacity={0.08 * glow} />
          {/* pages being blown away (can be stolen) */}
          {Array.from({ length: 8 }, (_, i) => {
            const d = Math.max(0, g - 35.6 - i * 0.12);
            return <Page key={i} x={460 + d * (260 + i * 50) * (i % 2 ? 1 : -1)} y={1180 - d * (220 + i * 30)} r={d * 200 * (i % 2 ? 1 : -1)} s={0.7} o={Math.max(0, 1 - d * 0.35)} />;
          })}
          <Guy ch={HAM} t={t} x={540} y={groundY(2.2, G + 30)} s={2.2} facing={1} look={0} expr={(tt) => pick<Expr>(tt / 30 + 35.5, [[0, "neutral"], [37.2, "happy"]])}
            keys={[K(0, { ra1: 70, ra2: 70, la1: -70, la2: -70 }), K(1.6, { ra1: 70, ra2: 70, la1: -70, la2: -70 }), K(1.8, { ra1: 150, ra2: 10, la1: -20, la2: 10 }, SNAP)]}>
            {(j) => <Bulb x={j.headC[0]} y={j.headC[1] - 260} s={0.95} glow={glow} sec={sec} />}
          </Guy>
          <rect x={-300} y={G} width={1700} height={600} fill={DEEP2} />
        </Svg>
      </Cam>
      <Slam sec={g} at={35.65} x={540} y={240} size={104} color="#fff" rot={-3}>الورقة كتتسرق…</Slam>
      <Slam sec={g} at={37.2} x={540} y={410} size={120} color={SUN} rot={3}>اللي فراسك لا!</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 3.0, SA], [3.0, 6.88, SB], [6.88, 9.95, SC], [9.95, 12.7, SD], [12.7, 17.9, SE], [17.9, 20.7, SF],
  [20.7, 23.52, SG], [23.52, 27.0, SH], [27.0, 29.05, SI], [29.05, 31.6, SJ], [31.6, 35.5, SK], [35.5, 40, SL],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 3.05], ["l3", 6.95], ["l4", 10.02], ["l5", 12.77], ["l6", 16.65], ["l7", 17.98], ["l8", 20.77], ["l9", 23.6], ["l10", 27.07], ["l11", 29.12], ["l12", 31.68], ["l13", 35.62],
];
const VOD: Record<string, number> = { l1: 2.87, l2: 3.75, l3: 2.94, l4: 2.59, l5: 3.79, l6: 1.18, l7: 2.61, l8: 2.69, l9: 3.32, l10: 1.92, l11: 2.42, l12: 3.79, l13: 3.53 };

export const SAF_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.95, text: "واش عمرك شي واحد سرق ليك تعبك…", hl: ["سرق", "تعبك…"], big: true },
  { a: 2.0, b: 2.92, text: "قدام المدير؟", hl: ["المدير؟"], big: true },
  { a: 3.05, b: 4.2, text: "حمزة خدام جديد،", hl: ["حمزة"] },
  { a: 4.25, b: 6.8, text: "سهر الليل كامل على تقرير مهم.", hl: ["الليل", "تقرير"] },
  { a: 6.95, b: 8.95, text: "جا كريم، الزميل اللي ديما كيضحك،", hl: ["كريم،"] },
  { a: 9.0, b: 9.89, text: "وقال ليه:" },
  { a: 10.02, b: 11.2, text: "«نتا خويا! صيفطو ليا", hl: ["خويا!"], big: true },
  { a: 11.25, b: 12.61, text: "نراجعو قبل الاجتماع.»", hl: ["الاجتماع.»"] },
  { a: 12.77, b: 14.75, text: "فالصباح، كريم وقف قدام المدير،", hl: ["المدير،"] },
  { a: 14.8, b: 16.56, text: "وقدّم التقرير بسميتو.", hl: ["بسميتو."], big: true },
  { a: 16.65, b: 17.83, text: "والمدير صفّق ليه.", hl: ["صفّق"] },
  { a: 17.98, b: 18.68, text: "حمزة سكت.", hl: ["سكت."], big: true },
  { a: 18.87, b: 20.59, text: "وكريم غمزو وقال: «حنا فريق!»", hl: ["«حنا", "فريق!»"] },
  { a: 20.77, b: 22.0, text: "ومن بعد، ولّى كيلوح عليه", hl: ["كيلوح"] },
  { a: 22.05, b: 23.46, text: "كل نهار خدمة جديدة.", hl: ["خدمة", "جديدة."] },
  { a: 23.6, b: 25.1, text: "حتى نهار، المدير سوّل كريم", hl: ["سوّل"] },
  { a: 25.15, b: 26.92, text: "سؤال صغير على الصفحة سبعة…", hl: ["الصفحة", "سبعة…"], big: true },
  { a: 27.07, b: 27.9, text: "كريم تبلوكا…", hl: ["تبلوكا…"], big: true },
  { a: 27.95, b: 28.99, text: "ما عرفش يجاوب.", hl: ["يجاوب."] },
  { a: 29.12, b: 30.3, text: "حمزة نوض، وشرح كلشي", hl: ["كلشي"] },
  { a: 30.35, b: 31.54, text: "بلا ما يشوف فالورقة.", hl: ["فالورقة."] },
  { a: 31.68, b: 32.9, text: "المدير تبسّم وقال:", hl: ["تبسّم"] },
  { a: 32.95, b: 34.37, text: "«اللي كيعرف التفاصيل…", hl: ["التفاصيل…"] },
  { a: 34.47, b: 35.47, text: "هو مول الخدمة.»", hl: ["مول", "الخدمة.»"], big: true },
  { a: 35.62, b: 37.15, text: "يقدرو يسرقو ليك الورقة…", hl: ["الورقة…"] },
  { a: 37.2, b: 39.15, text: "ولكن ما يقدروش يسرقو داكشي اللي فراسك.", hl: ["فراسك."], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.05, "sfx/whoosh_long", 0.3), ...[0.05, 0.29, 0.53, 0.77, 1.01].map((x) => S(x, "sfx/page", 0.3)), S(1.0, "sfx/swish", 0.35), S(1.9, "sfx/slam", 0.4), S(1.92, "sfx/stinger", 0.25),
  S(3.0, "sfx/swish", 0.35), S(3.1, "sfx/pop", 0.35), ...Array.from({ length: 14 }, (_, i) => S(3.2 + i * 0.22, "fx/tap", 0.22)), ...[3.6, 4.25, 4.9, 5.55].map((x) => S(x, "sfx/clink", 0.22)), S(6.0, "sfx/ding", 0.3),
  S(6.88, "sfx/whoosh", 0.3), S(7.0, "sfx/pop", 0.3), ...Array.from({ length: 7 }, (_, i) => S(7.1 + i * 0.28, "fx/step", 0.2)),
  S(9.95, "sfx/whoosh", 0.3), S(10.02, "sfx/pop", 0.3), S(11.3, "sfx/swish", 0.3), S(11.35, "sfx/page", 0.35), S(12.05, "sfx/stinger", 0.3), S(12.07, "sfx/swirl", 0.2),
  S(12.7, "sfx/page", 0.3), S(12.72, "sfx/whoosh_long", 0.25), S(14.8, "sfx/impact", 0.35), S(14.82, "sfx/stamp", 0.3), S(15.5, "sfx/freeze", 0.15),
  S(17.9, "sfx/swish", 0.3), ...[0, 1, 2].map((i) => S(18.0 + i * 0.28, "fx/step", 0.2)), S(19.0, "fx/tap", 0.3), S(19.4, "sfx/ding", 0.25), S(19.6, "sfx/pop", 0.3),
  S(20.7, "sfx/whoosh", 0.3), ...[20.85, 21.25, 21.6, 21.9, 22.15, 22.38, 22.58, 22.76, 22.92, 23.06, 23.18, 23.3].map((x, i) => S(x, "sfx/thud", 0.18 + i * 0.012)), ...Array.from({ length: 6 }, (_, i) => S(21.0 + i * 0.35, "sfx/pop", 0.18)),
  S(23.52, "sfx/whoosh_long", 0.3), S(24.0, "fx/heart", 0.3), S(24.6, "fx/heart", 0.3), S(25.15, "sfx/slam", 0.45), S(25.17, "sfx/stinger", 0.3), S(26.0, "sfx/riser", 0.25),
  S(27.0, "sfx/freeze", 0.4), S(27.05, "sfx/impact", 0.3), ...Array.from({ length: 4 }, (_, i) => S(27.4 + i * 0.4, "sfx/tick", 0.35)), ...[27.3, 27.45, 27.6].map((x) => S(x, "sfx/boing", 0.15)),
  S(29.05, "sfx/whoosh", 0.3), S(29.15, "sfx/pop", 0.3), S(29.4, "sfx/swish", 0.25), ...Array.from({ length: 4 }, (_, i) => S(30.05 + i * 0.35, "sfx/pop", 0.22)), S(31.4, "sfx/ding", 0.25),
  S(31.6, "sfx/swish", 0.3), S(34.45, "sfx/gold", 0.4), S(34.47, "sfx/swirl", 0.25), S(34.5, "sfx/kaching", 0.2),
  S(35.5, "sfx/whoosh_long", 0.3), ...[35.6, 35.72, 35.84, 35.96].map((x) => S(x, "sfx/page", 0.22)), S(35.65, "sfx/pop", 0.3), S(37.2, "sfx/slam", 0.35), S(37.23, "sfx/gold", 0.3), S(39.3, "sfx/ding", 0.25),
];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);
const CLAPS = Array.from({ length: 8 }, (_, i) => 16.7 + i * 0.13);

export const Safha: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <PaperWipe at={3.0} />
    <Whip at={6.88} dir={1} />
    <Flash at={9.95} color="#fff" dur={0.25} />
    <Blinds at={12.7} />
    <PaperWipe at={17.9} dir={-1} />
    <Whip at={20.7} dir={-1} />
    <Blinds at={23.52} color="#06161c" />
    <Flash at={27.0} color="#cff6ff" dur={0.35} />
    <Iris at={29.05} x={900} y={900} color={DEEP} />
    <Flash at={31.6} color={SUN} dur={0.3} />
    <Iris at={35.5} x={560} y={700} color={DEEP} />
    <Captions phrases={SAF_PHRASES} y={CAP_Y} />
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    <Sequence from={Math.round(39.45 * FPS)}>
      <div style={{ position: "absolute", left: 340, top: 1640, width: 400, height: 116, borderRadius: 24, background: "rgba(253,246,233,0.92)" }} />
      <SoulMark x={540} y={1698} scale={0.8} opacity={0.95} dark />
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
    {CLAPS.map((s, i) => (
      <Sequence key={`c${i}`} from={Math.round(s * FPS)} layout="none">
        <Audio src={staticFile(`${A}/clap.wav`)} volume={0.3} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

/** cover / thumbnail (still): huge shocked face, pages flying, hook text in the middle */
export const SafhaCover: React.FC = () => (
  <AbsoluteFill style={{ background: DEEP }}>
    <AbsoluteFill style={{ transform: "translateY(380px) scale(1.12)", transformOrigin: "50% 50%" }}><Freeze frame={Math.round(1.3 * FPS)}><SA /></Freeze></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,39,48,0.96) 0%, rgba(11,39,48,0.85) 44%, rgba(0,0,0,0) 62%)" }} />
    <div dir="rtl" style={{ position: "absolute", left: 30, right: 30, top: 420, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 180, lineHeight: 1.22, color: "#fff",
      WebkitTextStroke: `18px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.45)" }}>
      <span>سرق خدمتو</span>
      <br />
      <span style={{ color: SUN }}>والصفحة 7</span>
      <br />
      <span style={{ background: CORAL, padding: "0 34px", borderRadius: 28 }}>فضحاتو!</span>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
