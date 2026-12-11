import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import { Car, Coin, Envelope, Jar } from "../salary/Props";
import { Sofa } from "../sahab/Props";
import { Smartphone } from "../dahka/Props";
import {
  Book, CORAL, CREAM, Courtyard, DayPage, DouarRoom, Dumbbell, Hills, Letter, LetterPad, NIGHT, OLIVE, PLUM, Pencil, Qandil, Rooftop, SAFF, SAND, SKY, Saqaya, TEAL, TEAL2, TERRA,
} from "./Props";

/** «حرف واحد» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps.
 *  Life lesson (discipline): Younes starts everything on Monday and quits on Thursday… his grandmother learns one letter a night. */
export const HARF_DURATION = 40 * FPS;
const A = "harf";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const YOUNES: Ch = { shirt: "#2ec4b6", pants: "#23305a", acc: ["hair"] };
const JEDDA: Ch = { shirt: "#8e3b8a", pants: "#6e2b6a", acc: ["hood", "glasses"] };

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
const SIT = { ll1: 82, ll2: -82, rl1: 88, rl2: -84 };
const CHEER = { la1: -150, la2: -30, ra1: 150, ra2: 30, head: -6 };
const FLEX = { la1: -90, la2: -100, ra1: 90, ra2: 100, head: -4 };
const SLUMP = { lean: 10, head: 18, la1: -10, la2: 4, ra1: 60, ra2: 70 };
const WRITE = { ra1: 55, ra2: 75, la1: -40, la2: -70, head: 14, lean: 6 };
const HOLD = { ra1: 70, ra2: 70, la1: -70, la2: -70, head: 4 };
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

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; rot?: number; until?: number; bg?: string; children: React.ReactNode }> = ({ sec, at, x, y, size, color = SAFF, rot = -4, until, bg, children }) => {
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

/** concentric pulse rings (new background motif) */
const Rings: React.FC<{ sec: number; cx?: number; cy?: number; a: string; b: string; speed?: number }> = ({ sec, cx = 540, cy = 960, a, b, speed = 260 }) => (
  <g>
    {Array.from({ length: 12 }, (_, i) => {
      const r = 1600 - ((sec * speed + i * 140) % 1680);
      return r > 0 ? <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? a : b} /> : null;
    })}
  </g>
);

const WideSvg: React.FC<{ w: number; children: React.ReactNode }> = ({ w, children }) => (
  <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);

/* ---------- NEW transitions ---------- */
/** a giant water drop falls and its ripple covers the frame */
const DropCut: React.FC<{ at: number; dur?: number; c?: string }> = ({ at, dur = 0.6, c = TEAL }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d / dur;
  const fall = Math.min(1, k * 2);
  const ring = Math.sin(k * Math.PI);
  return (
    <Svg>
      {k < 0.5 && <path d="M0,-80 Q-60,20 0,60 Q60,20 0,-80 Z" transform={`translate(540 ${-100 + fall * 1060}) scale(2.2)`} fill="#7fd3f0" stroke={INK} strokeWidth={4} />}
      <circle cx={540} cy={960} r={ring * 1250} fill={c} />
      <circle cx={540} cy={960} r={ring * 900} fill="none" stroke="#7fd3f0" strokeWidth={30} opacity={0.6} />
    </Svg>
  );
};
/** calendar pages flip over the whole frame */
const PageFlip: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.5 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d / dur;
  return (
    <Svg>
      {[0, 1, 2].map((i) => {
        const kk = Math.max(0, Math.min(1, k * 1.6 - i * 0.25));
        const sy = Math.cos(kk * Math.PI);
        return <rect key={i} x={0} y={0} width={W} height={H} fill={[CREAM, CORAL, SAND][i]} stroke={INK} strokeWidth={10}
          transform={`translate(0 0) scale(1 ${Math.abs(sy)})`} opacity={kk > 0 && kk < 1 ? 1 : 0} />;
      })}
    </Svg>
  );
};

/* ======================= A. HOOK 0–2.3 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  const second = sec >= 1.2;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 2.3], [990, 950])} z={kf(sec, [0, 0.22, 1.2, 1.3, 2.3], [1.5, 1.0, 1.04, 1.16, 1.22], OUT)} sec={sec}
        r={second ? kf(sec, [1.2, 1.35], [3, -2]) : 0} shake={sec < 0.3 || (second && sec < 1.5) ? 18 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={second ? CORAL : TEAL} />
          <Rings sec={sec} a={second ? "#ff8a74" : TEAL2} b={second ? CORAL : TEAL} />
          {/* Monday pages raining */}
          {Array.from({ length: 10 }, (_, i) => {
            const d = sec - 0.06 * i;
            if (d < 0) return null;
            const x = 80 + ((i * 263) % 920);
            return <DayPage key={i} x={x} y={-220 + d * (900 + (i % 3) * 260)} s={0.55} r={(i % 2 ? 1 : -1) * (10 + d * 90)} day="الاثنين" head="غادي نبدا" c={i % 2 ? SAFF : TERRA} />;
          })}
          <Guy ch={YOUNES} t={t} x={540} y={1680} s={4.6} look={kf(sec, [0, 2.3], [0, 0.4])} expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.2, "panic"]])}
            keys={[K(0, { ...SHOCK, head: -6 }), K(1.2, { la1: -60, la2: -150, ra1: 60, ra2: 150, head: 6 }, SNAP)]}
            mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 2.2) * 5 })} />
        </Svg>
      </Cam>
      <Slam sec={sec} at={0.08} x={540} y={300} size={118} color="#fff" rot={-3} bg={TERRA} until={1.18}>شحال من مرة…</Slam>
      <Slam sec={sec} at={1.22} x={540} y={300} size={124} color={SAFF} rot={3} bg={NIGHT}>من الاثنين نبدا؟</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. MONDAY ROOFTOP 2.3–4.62 ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 2.3;
  const G = 1480;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [2.3, 4.62], [600, 520])} cy={kf(g, [2.3, 3.0, 4.62], [700, 1020, 1000], OUT)} z={kf(g, [2.3, 3.0, 4.62], [1.2, 1.1, 1.18], OUT)} sec={sec}>
        <Svg>
          <Rooftop G={G} sec={sec} />
          <DayPage x={780} y={G - 520} s={0.95} r={6} day="الاثنين" head="البداية" c={TEAL2} stamp={0} />
          <Guy ch={YOUNES} t={t} x={380} y={groundY(2.0, G + 20)} s={2.0} look={0.6} talk={talkIn([[0.1, 0.4]])}
            expr={(tt) => pick<Expr>(tt / 30 + 2.3, [[0, "happy"], [3.3, "focus"]])}
            keys={[K(0, {}), K(0.3, CHEER, SNAP), K(0.9, FLEX, SNAP), K(1.6, CHEER, SNAP)]}
            mod={(tt, p) => ({ ...p, y: p.y - Math.abs(Math.sin(tt * 0.22)) * 40 })} />
          {/* sparkles */}
          {Array.from({ length: 6 }, (_, i) => {
            const d = ((g * 1.3 + i / 6) % 1);
            return <path key={i} d="M0,-22 L6,-6 L22,0 L6,6 L0,22 L-6,6 L-22,0 L-6,-6 Z" fill={SAFF} stroke={INK} strokeWidth={3}
              transform={`translate(${300 + Math.cos(i) * 260} ${900 - d * 300}) scale(${1 - d})`} />;
          })}
        </Svg>
      </Cam>
      <NameTag sec={g} at={2.35} text="يونس" c="#2ec4b6" x={540} y={330} />
    </AbsoluteFill>
  );
};

/* ======================= C. THREE STARTS 4.62–7.05 (stacked panels) ======================= */
const Panel: React.FC<{ g: number; at: number; y: number; c: string; label: string; children: React.ReactNode; flip?: boolean }> = ({ g, at, y, c, label, children, flip }) => {
  const k = kf(g, [at, at + 0.25], [0, 1], OUT);
  if (k <= 0) return null;
  const x = (flip ? -1 : 1) * (1 - k) * 1200;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={40} y={0} width={1000} height={470} rx={40} fill={c} stroke={INK} strokeWidth={10} />
      <clipPath id={`pc${at}`}><rect x={46} y={6} width={988} height={458} rx={36} /></clipPath>
      <g clipPath={`url(#pc${at})`}>{children}</g>
      <g transform={`translate(${flip ? 230 : 850} 70) rotate(${flip ? -4 : 4})`}>
        <rect x={-150} y={-46} width={300} height={92} rx={24} fill={CREAM} stroke={INK} strokeWidth={7} />
        <text x={0} y={22} textAnchor="middle" direction="rtl" fontFamily={FONT_AR.title} fontSize={62} fill={INK}>{label}</text>
      </g>
    </g>
  );
};
const SC: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 4.62;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [4.62, 7.05], [900, 1010])} z={kf(g, [4.62, 7.05], [1.06, 1.0])} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={NIGHT} />
          {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-300 + i * 120} y={-300} width={60} height={H + 600} fill="#fff" opacity={0.03} transform={`skewX(-20)`} />)}
          {/* gym */}
          <Panel g={g} at={4.65} y={190} c="#ff8a74" label="الرياضة">
            <Guy ch={YOUNES} t={t} x={420} y={groundY(1.5, 470)} s={1.5} look={0.4} expr="focus" seed={2}
              keys={[K(0, { la1: -80, la2: -20, ra1: 80, ra2: 20 }), ...Array.from({ length: 6 }, (_, i) => K(0.1 + i * 0.35, i % 2 ? { la1: -80, la2: -20, ra1: 80, ra2: 20 } : { la1: -160, la2: 0, ra1: 160, ra2: 0 }, SNAP))]}>
              {(j) => <Dumbbell x={(j.lHand[0] + j.rHand[0]) / 2} y={(j.lHand[1] + j.rHand[1]) / 2} s={1.2} />}
            </Guy>
          </Panel>
          {/* French */}
          <Panel g={g} at={5.3} y={690} c={SKY} label="الفرانساوية" flip>
            <Guy ch={YOUNES} t={t} x={720} y={groundY(1.5, 470)} s={1.5} facing={-1} look={0.6} expr="happy" seed={3}
              keys={[K(0, { ra1: 70, ra2: 60, la1: -70, la2: -60, head: 10 })]} talk={(tt) => tt / 30 > 0.7 && tt / 30 < 1.3} />
            <Book x={430} y={290} s={1.0} r={-6} />
          </Panel>
          {/* saving */}
          <Panel g={g} at={6.0} y={1190} c={SAFF} label="التخبية">
            <Guy ch={YOUNES} t={t} x={380} y={groundY(1.5, 470)} s={1.5} look={0.8} expr="happy" seed={4}
              keys={[K(0, { ra1: 90, ra2: -20 }), K(1.5, { ra1: 110, ra2: -40 }, SNAP)]}>
              {(j) => g > 6.05 && g < 6.6 ? <Coin x={j.rHand[0] + 20} y={j.rHand[1]} s={0.6} /> : null}
            </Guy>
            <Jar x={720} y={440} s={1.0} fill={kf(g, [6.4, 6.9], [0.05, 0.25])} label="التخبية" />
            {g > 6.55 && <Coin x={kf(g, [6.55, 6.8], [470, 720])} y={kf(g, [6.55, 6.8], [260, 270], Easing.in(Easing.quad))} s={0.6} r={g * 400} />}
          </Panel>
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= D. THURSDAY 7.05–8.82 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 7.05;
  const G = 1460;
  const quit = g >= 8.1;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [7.05, 8.82], [560, 520])} cy={kf(g, [7.05, 8.82], [960, 1040])} z={kf(g, [7.05, 7.3, 8.1, 8.2, 8.82], [1.3, 1.08, 1.1, 1.24, 1.28], OUT)} sec={sec}
        r={quit ? kf(g, [8.1, 8.3], [0, -4]) : 0} shake={quit && g < 8.35 ? 14 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={G + 300} fill={PLUM} />
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-300 + i * 170} y={-300} width={85} height={G + 300} fill="#000" opacity={0.08} />)}
          <DayPage x={720} y={720} s={1.0} r={-5} day="الخميس" head="النهار 4" c={TERRA} stamp={kf(g, [8.1, 8.25], [0, 1], OUT)} />
          <rect x={-300} y={G} width={W + 600} height={900} fill="#2b2040" />
          <Sofa x={460} y={G + 10} s={1.05} color={TEAL2} />
          {/* abandoned stuff on the floor */}
          <Dumbbell x={150} y={G + 120} s={0.9} r={-12} />
          {/* cobweb on the dumbbell */}
          <path d="M80,1560 Q150,1520 220,1560 M150,1540 L150,1580" stroke="#ddd" strokeWidth={3} fill="none" opacity={kf(g, [7.6, 8.2], [0, 1])} />
          <Book x={880} y={G + 150} s={0.5} r={20} open={0} />
          <Jar x={980} y={G + 30} s={0.55} fill={0} label="خاوية" />
          <Guy ch={YOUNES} t={t} x={430} y={groundY(1.9, G - 180)} s={1.9} look={-0.2} base={SIT} seed={5}
            expr={(tt) => pick<Expr>(tt / 30 + 7.05, [[0, "neutral"], [8.1, "sad"]])}
            keys={[K(0, { ...SLUMP, head: 6 }), K(1.0, SLUMP)]}>
            {(j) => <Smartphone x={j.rHand[0] + 10} y={j.rHand[1] - 20} s={0.5} r={-10} on={1} />}
          </Guy>
          {/* phone glow on face */}
          <circle cx={470} cy={980} r={200} fill="#7fd3f0" opacity={0.08 + 0.04 * Math.sin(g * 9)} />
        </Svg>
      </Cam>
      <Slam sec={g} at={8.12} x={540} y={300} size={150} color="#fff" rot={-4} bg={TERRA}>كيحبس!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= E. ROAD TO THE VILLAGE 8.82–11.28 ======================= */
const SE: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 8.82;
  const G = 1480;
  const WW = 2800;
  const cx = kf(g, [8.82, 11.28], [350, 2250]);
  return (
    <AbsoluteFill>
      <Cam cx={cx + 100} cy={kf(g, [8.82, 9.6, 11.28], [800, 1150, 1120], OUT)} z={kf(g, [8.82, 9.6, 11.28], [1.0, 1.15, 1.22], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <Hills w={WW} G={G} sec={sec} dusk={kf(g, [10.2, 11.0], [0, 1]) > 0.5 ? 1 : 0} />
          <g transform={`translate(0 ${Math.sin(g * 24) * 3})`}>
            {/* Younes' head in the window */}
            <Guy ch={YOUNES} t={t} x={cx - 40} y={G - 20} s={0.9} look={0.9} expr={(tt) => pick<Expr>(tt / 30 + 8.82, [[0, "neutral"], [10.0, "happy"]])} keys={[K(0, { la1: -20, ra1: 20 })]} />
            <Car x={cx} y={G + 70} s={1.15} color={SAFF} wheel={g * 700} />
          </g>
          {/* dust puffs */}
          {Array.from({ length: 5 }, (_, i) => {
            const d = (g * 2 + i / 5) % 1;
            return <circle key={i} cx={cx - 260 - d * 260} cy={G + 60 - d * 60} r={20 + d * 40} fill="#e8d2a6" opacity={0.7 * (1 - d)} stroke={INK} strokeWidth={3} />;
          })}
        </WideSvg>
      </Cam>
      <NameTag sec={g} at={9.75} text="البلاد" c={OLIVE} x={540} y={330} />
    </AbsoluteFill>
  );
};

/* ======================= F. GRANDMA AT NIGHT 11.28–14.5 ======================= */
const SF: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 11.28;
  const G = 1500;
  const yx = kf(g, [11.3, 12.6], [-120, 300]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [11.28, 12.8, 14.5], [540, 560, 560])} cy={kf(g, [11.28, 14.5], [900, 1080])} z={kf(g, [11.28, 12.8, 14.5], [1.0, 1.15, 1.3], OUT)} sec={sec}>
        <Svg>
          <DouarRoom G={G} sec={sec} />
          <Qandil x={680} y={520} s={1.1} sec={sec} on={1} />
          <Guy ch={JEDDA} t={t} x={680} y={groundY(1.9, G - 130)} s={1.9} facing={-1} look={0.2} base={SIT} seed={8}
            expr="focus" keys={[K(0, WRITE)]}
            mod={(tt, p) => ({ ...breathe(tt, p, 8), ra1: p.ra1 + Math.sin(tt * 0.9) * 6, ra2: p.ra2 + Math.cos(tt * 0.9) * 6 })}>
            {(j) => (
              <g>
                <LetterPad x={j.lHand[0] - 70} y={j.lHand[1] + 60} s={0.42} r={-8} ch="ب" k={kf(g, [12.6, 14.3], [0, 1])} />
                <Pencil x={j.rHand[0]} y={j.rHand[1] + 6} s={0.8} r={-35} />
              </g>
            )}
          </Guy>
          <Guy ch={YOUNES} t={t} x={yx} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.9} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 11.28, [[0, "neutral"], [12.7, "shock"]])}
            keys={[K(0, {}), K(1.4, { la1: -30, la2: 10, ra1: 30, ra2: 10 })]}
            mod={(tt, p) => (tt / 30 < 1.3 ? { ...p, ...walkCycle(tt, 0.4) } : breathe(tt, p, 2))} />
        </Svg>
      </Cam>
      <NameTag sec={g} at={11.6} text="جدتو" c="#8e3b8a" x={540} y={330} />
    </AbsoluteFill>
  );
};

/* ======================= G. THE QUESTION / THE ANSWER 14.5–20.45 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 14.5;
  const G = 1500;
  const close = g >= 16.72;
  return (
    <AbsoluteFill>
      {!close ? (
        <Cam cx={kf(g, [14.5, 16.72], [480, 460])} cy={kf(g, [14.5, 16.72], [1060, 1020])} z={kf(g, [14.5, 14.9, 16.72], [1.4, 1.22, 1.28], OUT)} sec={sec}>
          <Svg>
            <DouarRoom G={G} sec={sec} />
            <Qandil x={680} y={520} s={1.1} sec={sec} />
            <Guy ch={JEDDA} t={t} x={680} y={groundY(1.9, G - 130)} s={1.9} facing={-1} look={0.6} base={SIT} seed={8}
              expr={(tt) => pick<Expr>(tt / 30 + 14.5, [[0, "focus"], [15.6, "neutral"]])} keys={[K(0, WRITE), K(1.1, { ...WRITE, head: -4 })]}>
              {(j) => <LetterPad x={j.lHand[0] - 70} y={j.lHand[1] + 60} s={0.42} r={-8} ch="ب" k={1} />}
            </Guy>
            <Guy ch={YOUNES} t={t} x={260} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.9} seed={2}
              expr={(tt) => pick<Expr>(tt / 30 + 14.5, [[0, "happy"], [15.6, "neutral"]])} talk={talkIn([[1.1, 2.15]])}
              keys={[K(0, LAUGH), K(0.7, LAUGH), K(1.1, { ...POINT }, SNAP)]}
              mod={(tt, p) => (tt / 30 < 1.0 ? { ...p, y: p.y - Math.abs(Math.sin(tt * 0.6)) * 12 } : breathe(tt, p, 2))} />
          </Svg>
        </Cam>
      ) : (
        <Cam cx={540} cy={kf(g, [16.72, 20.45], [980, 940])} z={kf(g, [16.72, 17.0, 20.45], [1.25, 1.05, 1.14], OUT)} sec={sec}>
          <Svg>
            <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#3a1c16" />
            <Qandil x={540} y={360} s={1.3} sec={sec} />
            <Guy ch={JEDDA} t={t} x={540} y={1350} s={3.4} facing={-1} look={0.1} seed={8}
              expr={(tt) => pick<Expr>(tt / 30 + 16.72, [[0, "happy"], [18.9, "relief"]])} talk={talkIn([[0.08, 1.9], [2.3, 3.6]])}
              keys={[K(0, { la1: -40, la2: -80, ra1: 40, ra2: 80 }), K(2.2, { la1: -60, la2: -110, ra1: 100, ra2: -10, head: -6 }, SNAP)]} />
            {/* the notebook with the night's letter */}
            <LetterPad x={540} y={kf(g, [18.8, 19.2], [1950, 1360], OUT)} s={0.9} r={-4} ch="ب" k={kf(g, [19.2, 20.2], [0, 1])} glow={kf(g, [19.6, 20.2], [0, 1])} />
          </Svg>
        </Cam>
      )}
      {!close && <Slam sec={g} at={15.62} x={540} y={300} size={100} color="#fff" rot={-3} bg={TERRA}>فهاد العمر؟</Slam>}
      {close && <Slam sec={g} at={19.0} x={540} y={300} size={120} color={SAFF} rot={3} bg={NIGHT}>حرف واحد!</Slam>}
    </AbsoluteFill>
  );
};

/* ======================= H. MOCKING + THE DRIP 20.45–25.65 ======================= */
const SH: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 20.45;
  const G = 1500;
  const drip = g >= 22.3;
  return (
    <AbsoluteFill>
      {!drip ? (
        <Cam cx={kf(g, [20.45, 22.3], [420, 400])} cy={1000} z={kf(g, [20.45, 20.7, 22.3], [1.5, 1.32, 1.4], OUT)} sec={sec} r={kf(g, [20.45, 22.3], [-2, 3])} shake={g > 21.4 && g < 21.6 ? 10 : 0}>
          <Svg>
            <DouarRoom G={G} sec={sec} />
            <Qandil x={680} y={520} s={1.1} sec={sec} />
            <Guy ch={JEDDA} t={t} x={680} y={groundY(1.9, G - 130)} s={1.9} facing={-1} look={0.2} base={SIT} seed={8} expr="focus" keys={[K(0, WRITE)]}
              mod={(tt, p) => ({ ...breathe(tt, p, 8), ra1: p.ra1 + Math.sin(tt * 0.9) * 6 })}>
              {(j) => <LetterPad x={j.lHand[0] - 70} y={j.lHand[1] + 60} s={0.42} r={-8} ch="ت" k={kf(g, [20.6, 22.2], [0, 1])} />}
            </Guy>
            <Guy ch={YOUNES} t={t} x={300} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.9} seed={2}
              expr={(tt) => pick<Expr>(tt / 30 + 20.45, [[0, "neutral"], [20.95, "happy"]])}
              keys={[K(0, { ...POINT, ra1: 70 }), K(0.5, LAUGH, SNAP), K(0.95, { la1: -30, la2: -100, ra1: 140, ra2: 10, head: -12 }, SNAP)]}
              mod={(tt, p) => (tt / 30 > 0.5 ? { ...p, y: p.y - Math.abs(Math.sin(tt * 0.55)) * 14 } : breathe(tt, p, 2))} />
          </Svg>
        </Cam>
      ) : (
        <Cam cx={540} cy={kf(g, [22.3, 25.65], [900, 1120])} z={kf(g, [22.3, 22.6, 25.65], [0.95, 1.0, 1.55], Easing.inOut(Easing.quad))} sec={sec}>
          <Svg>
            <Courtyard w={W} G={1560} sec={sec} night={1} />
            <Saqaya x={540} y={1560} s={1.15} sec={g} hole={0} />
            {/* the moon slides — nights pass */}
            {Array.from({ length: 3 }, (_, i) => <text key={i} x={140 + i * 70} y={kf(g, [22.4, 25.6], [700, 640])} fontFamily="Anton" fontSize={44} fill="#fff" opacity={0.25 + 0.2 * Math.sin(g * 3 + i)}>·</text>)}
          </Svg>
        </Cam>
      )}
      {!drip && <Slam sec={g} at={21.42} x={540} y={300} size={110} color={SAFF} rot={-3} bg={NIGHT}>عمرك ما توصلي!</Slam>}
      {drip && <Slam sec={g} at={24.74} x={540} y={300} size={110} color="#fff" rot={3} bg={TEAL2}>بلا ما تحبس…</Slam>}
    </AbsoluteFill>
  );
};

/* ======================= I. A YEAR LATER: THE LETTER 25.65–29.68 ======================= */
const SI: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 25.65;
  const G = 1480;
  const shock = g >= 27.33;
  const env = kf(g, [25.8, 26.5], [-500, 0], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [25.65, 27.33, 29.68], [540, 520, 500])} cy={kf(g, [25.65, 27.33, 27.45, 29.68], [1000, 980, 900, 880])} z={kf(g, [25.65, 26.0, 27.33, 27.45, 29.68], [1.2, 1.0, 1.05, 1.5, 1.6], OUT)} sec={sec}
        shake={shock && g < 27.6 ? 18 : 0} r={shock ? kf(g, [27.33, 27.5], [0, 3]) : 0}>
        <Svg>
          <Rooftop G={G} sec={sec} />
          <DayPage x={830} y={G - 560} s={0.85} r={-6} day="عام" head="من بعد" c={OLIVE} />
          <Guy ch={YOUNES} t={t} x={420} y={groundY(2.0, G + 20)} s={2.0} look={0.5} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 25.65, [[0, "neutral"], [26.6, "focus"], [27.33, "shock"]])}
            keys={[K(0, { ra1: 40, ra2: 20 }), K(0.85, { ra1: 75, ra2: -10, la1: -20, la2: 10 }, SNAP), K(1.68, { ra1: 85, ra2: -20, la1: -130, la2: -40, head: -8 }, SNAP)]}>
            {(j) => (g < 26.6
              ? <Envelope x={j.rHand[0] + 40} y={j.rHand[1] - 60 + env} s={1.1} r={-12} open={0} />
              : <g>
                  <Letter x={j.rHand[0] + 150} y={j.rHand[1] + 20} s={0.36} r={-4} lines={["وليدي يونس،", "السلام عليك…"]} reveal={kf(g, [26.7, 27.3], [0, 1])} />
                </g>)}
          </Guy>
          {shock && <circle cx={420} cy={700} r={kf(g, [27.33, 27.6], [0, 520], OUT)} fill="none" stroke="#fff" strokeWidth={10} opacity={kf(g, [27.33, 27.9], [0.8, 0])} />}
        </Svg>
      </Cam>
      {shock && <Slam sec={g} at={27.36} x={540} y={300} size={128} color={SAFF} rot={-4} bg={TERRA}>بخط يد جدتو!</Slam>}
    </AbsoluteFill>
  );
};

/* ======================= J. THE LETTER CLOSE-UP 29.68–32.55 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 29.68;
  const pull = g >= 31.6;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [29.68, 31.6, 32.55], [880, 960, 1000])} z={kf(g, [29.68, 30.0, 31.6, 32.55], [1.25, 1.1, 1.08, 0.95], OUT)} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={SAND} />
          {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(i * 173) % W} cy={(i * 241 + sec * 30) % H} r={6} fill={TERRA} opacity={0.12} />)}
          <Letter x={540} y={860} s={1.2} r={-2} lines={["وليدي يونس،", "كتبتها بيدي…", "حرف بحرف."]} reveal={kf(g, [29.75, 32.3], [0.34, 1])} heart={kf(g, [32.0, 32.3], [0, 1], OUT)} />
          {/* Younes tearing up, bottom corner */}
          <Guy ch={YOUNES} t={t} x={kf(g, [30.9, 31.4], [1300, 880], OUT)} y={1760} s={2.6} facing={-1} look={-0.6} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 29.68, [[0, "cry"], [31.9, "relief"]])} keys={[K(0, { la1: -40, la2: -120, ra1: 40, ra2: 120, head: 10 })]} />
          {g > 31.4 && Array.from({ length: 3 }, (_, i) => {
            const d = (g * 1.4 + i / 3) % 1;
            return <path key={i} d="M0,-12 Q-8,4 0,10 Q8,4 0,-12 Z" fill="#7fd3f0" stroke={INK} strokeWidth={3} transform={`translate(${830 - i * 6} ${1420 + d * 130}) scale(1.6)`} opacity={1 - d} />;
          })}
        </Svg>
      </Cam>
      {pull && <Slam sec={g} at={31.72} x={540} y={250} size={120} color="#fff" rot={3} bg={TEAL}>حرف بحرف</Slam>}
    </AbsoluteFill>
  );
};

/* ======================= K. THE STONE WITH A HOLE 32.55–35.45 ======================= */
const SK: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 32.55;
  const G = 1540;
  const WW = 1500;
  const reveal = g >= 34.1;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [32.55, 34.1, 35.45], [500, 640, 680], OUT)} cy={kf(g, [32.55, 34.1, 35.45], [1000, 1280, 1300], OUT)} z={kf(g, [32.55, 33.0, 34.1, 34.2, 35.45], [1.0, 1.0, 1.35, 1.7, 1.8], OUT)} ww={WW} sec={sec}
        shake={reveal && g < 34.35 ? 14 : 0}>
        <WideSvg w={WW}>
          <Courtyard w={WW} G={G} sec={sec} night={0} />
          <Saqaya x={680} y={G} s={1.2} sec={g} hole={1} glow={kf(g, [34.1, 34.5], [0, 1])} />
          <Guy ch={YOUNES} t={t} x={kf(g, [32.6, 33.6], [160, 450])} y={groundY(1.9, G + 20) + kf(g, [33.6, 34.0], [0, 40])} s={1.9} facing={1} look={0.7} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 32.55, [[0, "neutral"], [34.1, "shock"]])}
            base={g > 33.6 ? KNEEL : {}} keys={[K(0, {}), K(1.1, { ra1: 70, ra2: 20, la1: -30 }, SNAP), K(1.6, SHOCK, SNAP)]}
            mod={(tt, p) => (tt / 30 < 1.05 ? { ...p, ...walkCycle(tt, 0.4) } : breathe(tt, p, 2))} />
          <Guy ch={JEDDA} t={t} x={1080} y={groundY(1.9, G + 20)} s={1.9} facing={-1} look={0.5} seed={8} expr="happy" keys={[K(0, { la1: -20, ra1: 20 })]} />
          {reveal && Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5 Z" fill={SAFF} stroke={INK} strokeWidth={3}
              transform={`translate(${680 + Math.cos(i * 0.8 + g) * 160} ${G - 160 + Math.sin(i * 0.8 + g) * 70}) scale(${0.6 + 0.4 * Math.sin(g * 6 + i)})`} />
          ))}
        </WideSvg>
      </Cam>
      {reveal && <Slam sec={g} at={34.15} x={540} y={300} size={130} color={SAFF} rot={-3} bg={NIGHT}>مثقوبة!</Slam>}
    </AbsoluteFill>
  );
};

/* ======================= L. MESSAGE 35.45–40 ======================= */
const SL: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 35.45;
  const G = 1440;
  const q = g >= 38.05;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [35.45, 40], [1000, 980])} z={kf(g, [35.45, 35.8, 40], [1.3, 1.08, 1.16], OUT)} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={q ? NIGHT : TEAL} />
          <Rings sec={sec * 0.5} a={q ? "#16294a" : TEAL2} b={q ? NIGHT : TEAL} speed={200} />
          {!q ? (
            <g>
              {/* slow motion drop on stone, huge */}
              <Saqaya x={540} y={1500} s={1.6} sec={g * 0.6} hole={kf(g, [35.6, 37.3], [0.1, 1])} glow={kf(g, [37.2, 37.6], [0, 1])} />
            </g>
          ) : (
            <g>
              <Qandil x={540} y={420} s={1.0} sec={sec} />
              <Guy ch={YOUNES} t={t} x={420} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.2} seed={2} expr={(tt) => pick<Expr>(tt / 30 + 38.05, [[0, "focus"], [39.0, "happy"]])}
                keys={[K(0, WRITE)]} mod={(tt, p) => ({ ...breathe(tt, p, 2), ra1: p.ra1 + Math.sin(tt * 0.9) * 6 })}>
                {(j) => (
                  <g>
                    <LetterPad x={j.lHand[0] + 150} y={j.lHand[1] + 110} s={0.5} r={6} ch="أ" k={kf(g, [38.3, 39.4], [0, 1])} glow={kf(g, [39.2, 39.6], [0, 1])} />
                    <Pencil x={j.rHand[0]} y={j.rHand[1] + 6} s={0.8} r={-35} />
                  </g>
                )}
              </Guy>
              <Guy ch={JEDDA} t={t} x={800} y={groundY(1.9, G + 20)} s={1.9} facing={-1} look={0.6} seed={8} expr="happy" keys={[K(0, { la1: -20, ra1: 60, ra2: 60 })]} />
              <rect x={-300} y={G} width={W + 600} height={600} fill="#0a1426" />
              <rect x={-300} y={G} width={W + 600} height={12} fill={INK} />
            </g>
          )}
        </Svg>
      </Cam>
      <Slam sec={g} at={35.6} x={540} y={280} size={104} color="#fff" rot={-3} bg={TERRA} until={37.2}>ماشي القوة…</Slam>
      <Slam sec={g} at={37.25} x={540} y={280} size={150} color={SAFF} rot={3} bg={NIGHT} until={38.0}>التكرار.</Slam>
      <Slam sec={g} at={38.12} x={540} y={280} size={96} color="#fff" rot={-2} bg={CORAL}>الحرف ديالك اليوم؟</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.3, SA], [2.3, 4.62, SB], [4.62, 7.05, SC], [7.05, 8.82, SD], [8.82, 11.28, SE], [11.28, 14.5, SF],
  [14.5, 20.45, SG], [20.45, 25.65, SH], [25.65, 29.68, SI], [29.68, 32.55, SJ], [32.55, 35.45, SK], [35.45, 40, SL],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 2.32], ["l3", 4.69], ["l4", 7.11], ["l6", 8.89], ["l7", 11.35], ["l8", 14.57], ["l9", 16.8],
  ["l10", 20.52], ["l11", 22.38], ["l12", 25.72], ["l13", 27.33], ["l14", 29.75], ["l15", 32.62], ["l16", 35.52], ["l17", 38.12],
];
const VOD: Record<string, number> = { l1: 2.11, l2: 2.22, l3: 2.26, l4: 1.63, l6: 2.31, l7: 3.06, l8: 2.08, l9: 3.57, l10: 1.71, l11: 3.19, l12: 1.45, l13: 2.26, l14: 2.71, l15: 2.75, l16: 2.45, l17: 1.45 };

export const HARF_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.17, text: "شحال من مرة قلتي:", hl: ["مرة"], big: true },
  { a: 1.25, b: 2.12, text: "من الاثنين نبدا؟", hl: ["الاثنين"], big: true },
  { a: 2.32, b: 2.79, text: "يونس،", hl: ["يونس،"] },
  { a: 2.85, b: 4.4, text: "كل اثنين كيبدا شي حاجة جديدة.", hl: ["اثنين", "جديدة."] },
  { a: 4.69, b: 5.11, text: "الرياضة،", hl: ["الرياضة،"] },
  { a: 5.28, b: 5.93, text: "الفرانساوية،", hl: ["الفرانساوية،"] },
  { a: 6.0, b: 6.85, text: "التخبية…", hl: ["التخبية…"] },
  { a: 7.11, b: 7.98, text: "ونهار الخميس…", hl: ["الخميس…"] },
  { a: 8.13, b: 8.7, text: "كيحبس.", hl: ["كيحبس."], big: true },
  { a: 8.89, b: 9.6, text: "فالعطلة،", hl: ["فالعطلة،"] },
  { a: 9.78, b: 11.1, text: "مشى عند جدتو فالبلاد.", hl: ["جدتو"] },
  { a: 11.35, b: 12.85, text: "لقاها كل ليلة، تحت الضو،", hl: ["ليلة،"] },
  { a: 12.9, b: 14.38, text: "مع كناش وقلم.", hl: ["كناش", "وقلم."], big: true },
  { a: 14.57, b: 15.32, text: "ضحك وقال ليها:", hl: ["ضحك"] },
  { a: 15.63, b: 16.62, text: "آش كديري فهاد العمر؟", hl: ["العمر؟"], big: true },
  { a: 16.8, b: 18.7, text: "قالت ليه: كنتعلم نكتب.", hl: ["نكتب."] },
  { a: 19.0, b: 20.35, text: "حرف واحد فالليلة.", hl: ["حرف", "واحد"], big: true },
  { a: 20.52, b: 21.14, text: "حرف واحد؟", hl: ["واحد؟"] },
  { a: 21.4, b: 22.2, text: "عمرك ما توصلي!", hl: ["توصلي!"], big: true },
  { a: 22.38, b: 23.2, text: "وفالسقاية،", hl: ["وفالسقاية،"] },
  { a: 23.44, b: 24.48, text: "قطرة كتطيح على حجرة…", hl: ["قطرة", "حجرة…"] },
  { a: 24.74, b: 25.55, text: "بلا ما تحبس.", hl: ["تحبس."], big: true },
  { a: 25.72, b: 26.33, text: "عام من بعد،", hl: ["عام"] },
  { a: 26.51, b: 27.16, text: "وصلاتو براة.", hl: ["براة."] },
  { a: 27.33, b: 28.24, text: "بخط يد جدتو!", hl: ["جدتو!"], big: true },
  { a: 28.3, b: 29.58, text: "اللي عمرها ما عرفات تكتب.", hl: ["تكتب."] },
  { a: 29.75, b: 30.42, text: "كاتبة فيها:", hl: ["كاتبة"] },
  { a: 30.65, b: 31.3, text: "كتبتها بيدي…", hl: ["بيدي…"], big: true },
  { a: 31.7, b: 32.44, text: "حرف بحرف.", hl: ["حرف", "بحرف."], big: true },
  { a: 32.62, b: 33.63, text: "وملي رجع للسقاية…", hl: ["للسقاية…"] },
  { a: 34.12, b: 35.34, text: "لقا الحجرة مثقوبة.", hl: ["مثقوبة."], big: true },
  { a: 35.52, b: 36.88, text: "ماشي القوة اللي كتثقب الحجرة…", hl: ["القوة"] },
  { a: 37.25, b: 37.95, text: "التكرار.", hl: ["التكرار."], big: true },
  { a: 38.12, b: 39.55, text: "شنو هو الحرف ديالك اليوم؟", hl: ["الحرف", "اليوم؟"], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.05, "sfx/slam", 0.3), ...Array.from({ length: 6 }, (_, i) => S(0.1 + i * 0.12, "sfx/page", 0.14)), S(1.2, "sfx/slam", 0.35), S(1.22, "sfx/stinger", 0.25), S(1.25, "sfx/buzz", 0.2),
  S(2.3, "sfx/whoosh", 0.3), S(2.35, "sfx/pop", 0.3), S(2.6, "sfx/boing", 0.15), S(3.2, "sfx/swish", 0.2), S(3.9, "sfx/boing", 0.15),
  S(4.62, "sfx/whoosh", 0.25), S(4.66, "sfx/swish", 0.3), ...[4.75, 5.1, 5.45].map((x) => S(x, "sfx/clink", 0.15)), S(5.3, "sfx/swish", 0.3), S(5.55, "sfx/page", 0.2), S(6.0, "sfx/swish", 0.3), S(6.8, "fx/cash", 0.25),
  S(7.05, "sfx/swish", 0.25), S(7.15, "sfx/page", 0.3), S(8.1, "sfx/stamp", 0.4), S(8.12, "sfx/slam", 0.3), S(8.2, "sfx/freeze", 0.15),
  S(8.82, "sfx/whoosh_long", 0.25), S(9.0, "sfx/horn", 0.12), S(9.75, "sfx/pop", 0.3),
  S(11.28, "sfx/swirl", 0.2), ...Array.from({ length: 5 }, (_, i) => S(11.35 + i * 0.26, "fx/step", 0.18)), S(11.6, "sfx/pop", 0.3), S(12.7, "sfx/scribble", 0.25), S(13.6, "sfx/scribble", 0.2),
  S(14.5, "sfx/whoosh", 0.2), S(14.55, "sfx/boing", 0.2), S(15.62, "sfx/slam", 0.3),
  S(16.72, "sfx/swish", 0.25), S(18.8, "sfx/whoosh", 0.2), S(19.0, "sfx/slam", 0.3), S(19.2, "sfx/scribble", 0.3), S(19.7, "sfx/gold", 0.25),
  S(20.45, "sfx/swish", 0.25), S(20.95, "sfx/boing", 0.2), S(21.42, "sfx/slam", 0.3),
  S(22.3, "sfx/whoosh_long", 0.2), ...Array.from({ length: 4 }, (_, i) => S(22.3 + 0.9 * 0.85 + i * 0.9, "sfx/tick", 0.3)), S(24.74, "sfx/slam", 0.25),
  S(25.65, "sfx/whoosh", 0.25), S(25.8, "sfx/swish", 0.3), S(26.45, "sfx/pop", 0.25), S(26.65, "sfx/page", 0.35), S(27.33, "sfx/impact", 0.4), S(27.36, "sfx/slam", 0.35), S(27.4, "sfx/stinger", 0.3),
  S(29.68, "sfx/page", 0.3), S(29.8, "sfx/scribble", 0.25), S(30.7, "sfx/scribble", 0.25), S(31.72, "sfx/slam", 0.25), S(32.05, "sfx/pop", 0.25), S(32.1, "fx/heart", 0.3),
  S(32.55, "sfx/whoosh", 0.25), ...Array.from({ length: 4 }, (_, i) => S(32.65 + i * 0.26, "fx/step", 0.18)), S(34.1, "sfx/impact", 0.35), S(34.15, "sfx/slam", 0.3), S(34.2, "sfx/gold", 0.3),
  S(35.45, "sfx/whoosh", 0.25), S(35.6, "sfx/slam", 0.25), S(36.6, "sfx/tick", 0.3), S(37.25, "sfx/slam", 0.35), S(37.3, "sfx/gold", 0.25),
  S(38.05, "sfx/swish", 0.25), S(38.12, "sfx/slam", 0.25), S(38.4, "sfx/scribble", 0.25), S(39.3, "sfx/ding", 0.25),
];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const Harf: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <Whip at={2.3} dir={1} />
    <PageFlip at={4.62} />
    <PageFlip at={7.05} />
    <Wipe at={8.82} color={OLIVE} edge={SAFF} dir={-1} />
    <Iris at={11.28} x={680} y={520} color={NIGHT} />
    <Whip at={14.5} dir={-1} />
    <Flash at={16.72} color={SAFF} dur={0.25} />
    <Whip at={20.45} dir={1} />
    <DropCut at={22.3} c={NIGHT} />
    <Wipe at={25.65} color={SAFF} edge={TERRA} dir={1} />
    <PageFlip at={29.68} />
    <DropCut at={32.55} c={TEAL} />
    <Iris at={35.45} x={540} y={1300} color={TEAL} />
    <Flash at={38.05} color="#fff" dur={0.25} />
    <Captions phrases={HARF_PHRASES} y={CAP_Y} />
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    <Sequence from={Math.round(39.62 * FPS)}>
      <div style={{ position: "absolute", left: 340, top: 1640, width: 400, height: 116, borderRadius: 24, background: "rgba(13,10,26,0.92)" }} />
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

/** cover: huge shocked Younes face, Monday pages raining, hook text in the middle */
export const HarfCover: React.FC = () => (
  <AbsoluteFill style={{ background: NIGHT }}>
    <Svg>
      <rect x={0} y={0} width={W} height={H} fill={NIGHT} />
      <Rings sec={2.3} a="#16294a" b={NIGHT} />
      <circle cx={540} cy={1400} r={640} fill={CORAL} opacity={0.18} />
      {Array.from({ length: 6 }, (_, i) => <DayPage key={i} x={140 + (i * 197) % 820} y={210 + ((i * 151) % 260)} s={0.5} r={(i % 2 ? 1 : -1) * (12 + i * 6)} day="الاثنين" head="غادي نبدا" c={i % 2 ? SAFF : TERRA} />)}
      <Guy ch={YOUNES} t={10} x={540} y={2130} s={5.8} look={0.1} expr="shock" keys={[K(0, { la1: -60, la2: -150, ra1: 60, ra2: 150, head: 4 })]} mod={(tt, p) => p} />
    </Svg>
    <div dir="rtl" style={{ position: "absolute", left: 20, right: 20, top: 600, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 160, lineHeight: 1.2, color: "#fff",
      WebkitTextStroke: `20px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.5)" }}>
      <div style={{ whiteSpace: "nowrap" }}>كتبدا الاثنين</div>
      <div style={{ marginTop: 20 }}><span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: 132, background: TERRA, color: SAFF, padding: "0 36px", borderRadius: 30, border: `10px solid ${INK}`, transform: "rotate(-3deg)" }}>وتحبس الخميس؟</span></div>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
