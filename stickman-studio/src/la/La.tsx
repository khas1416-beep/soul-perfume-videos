import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SMOOTH, SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import { Icon } from "../salary/Props";
import { CafeTable, Lights, WallClock } from "../sahab/Props";
import { LaughBubble } from "../karrossa/Props";
import { Moon } from "../tasleef/Props";
import { Sun } from "../alf/Props";
import { Chair, Desk, Folder, Heart, NoStamp, OfficeWall, PaperStack, Plant, PromoBoard } from "./Props";

/** «لا» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps. Psychology/work: the colleague who never says no. */
export const LA_DURATION = 40 * FPS;
const A = "la";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const HAM: Ch = { shirt: "#2bb3a3", pants: "#2d3047", acc: ["hair", "glasses"] };
const KAR: Ch = { shirt: "#e5394b", pants: "#3b3f4a", acc: ["mustache"] };
const SAM: Ch = { shirt: "#b05bd6", pants: "#2d3047", acc: ["hair"] };
const BOSS: Ch = { shirt: "#34405e", pants: "#22283a", acc: ["tie", "beard"] };
const FRI: Ch = { shirt: "#f2b632", pants: "#3b3f4a", acc: ["cap"] };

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
const TYPE = { la1: 70, la2: 30, ra1: 80, ra2: 20 };
const pop = (sec: number, at: number) => interpolate(sec - at, [0, 0.12, 0.2], [0, 1.12, 1], cl);
const typing = (tt: number, p: Pose): Pose => ({ ...p, la2: p.la2 + Math.sin(tt * 1.6) * 12, ra2: p.ra2 + Math.cos(tt * 1.9) * 12 });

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
    <rect x={-300} y={-300} width={2600} height={H + 600} fill={`url(#${id})`} />
  </>
);

const Rays: React.FC<{ sec: number; a: string; b: string; cx?: number; cy?: number; speed?: number; o?: number }> = ({ sec, a, b, cx = 540, cy = 950, speed = -22, o = 0.55 }) => (
  <g transform={`rotate(${sec * speed} ${cx} ${cy})`}>
    {Array.from({ length: 16 }, (_, i) => (
      <path key={i} d={`M${cx},${cy} L${cx - 1140},${cy - 1030} L${cx - 790},${cy - 1470} Z`} fill={i % 2 ? a : b} opacity={o} transform={`rotate(${i * 22.5} ${cx} ${cy})`} />
    ))}
  </g>
);

/** NEW transition for this episode: a giant folder slides up over the cut, its cover flips open to reveal the next scene */
const FolderWipe: React.FC<{ at: number; color?: string; dur?: number }> = ({ at, color = "#f2b632", dur = 0.6 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d / dur;
  const y = k < 0.5 ? interpolate(k, [0, 0.5], [H, 0], { ...cl }) : 0;
  const flip = k < 0.5 ? 1 : interpolate(k, [0.5, 1], [1, 0], cl);
  return (
    <AbsoluteFill style={{ transform: `translateY(${y}px)` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "50% 0%", transform: `scaleY(${flip})` }}>
        <div style={{ position: "absolute", left: 60, top: -70, width: 360, height: 120, background: color, border: `10px solid ${INK}`, borderRadius: "30px 30px 0 0" }} />
        <div style={{ position: "absolute", left: 0, top: 30, width: W, height: H, background: color, border: `12px solid ${INK}`, borderRadius: 40 }} />
        <div dir="rtl" style={{ position: "absolute", left: 240, top: 820, width: 600, height: 200, background: "#fff", border: `10px solid ${INK}`, borderRadius: 24, textAlign: "center",
          fontFamily: FONT_AR.title, fontSize: 120, lineHeight: "200px", color: INK }}>ملف</div>
      </div>
    </AbsoluteFill>
  );
};

/** NEW transition: a red stamp ring slams and expands to fill the frame */
const StampWipe: React.FC<{ at: number; color?: string; dur?: number; x?: number; y?: number }> = ({ at, color = "#e5394b", dur = 0.5, x = 540, y = 960 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d / dur;
  const r = k < 0.5 ? interpolate(k, [0, 0.5], [0, 1500]) : 1500;
  const hole = k > 0.5 ? interpolate(k, [0.5, 1], [0, 1600]) : 0;
  const id = `stw${Math.round(at * 100)}`;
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
        <rect width={W} height={H} fill={color} />
        <circle cx={x} cy={y} r={Math.max(0, r - 60)} fill="none" stroke="#fff" strokeWidth={24} strokeDasharray="40 24" />
      </g>
    </Svg>
  );
};

const Ham: React.FC<{ t: number; x: number; y: number; s?: number; facing?: number; expr: Expr | ((tt: number) => Expr); talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; base?: Partial<Pose>; mod?: (tt: number, p: Pose) => Pose; look?: number | ((tt: number) => number); children?: (j: any) => React.ReactNode }> = ({ t, x, y, s = 1.9, facing = 1, expr, talk, keys, base, mod, look = 0.8, children }) => (
  <Toon t={t} s={s} shirt={HAM.shirt} pants={HAM.pants} acc={HAM.acc} base={{ x, y, ...base }} facing={facing} seed={1} expr={expr} talk={talk} look={look} keys={keys} mod={mod ?? ((tt, p) => breathe(tt, p, 1))}>
    {children ? (j) => children(j) : undefined}
  </Toon>
);

/* ======================= A. HOOK 0–2.85 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 1.5, 2.85], [960, 940, 900])} z={kf(sec, [0, 0.25, 1.5, 1.65, 2.85], [1.3, 1.0, 1.04, 1.18, 1.24], OUT)} sec={sec} r={kf(sec, [1.5, 1.7], [0, 3])}
        shake={sec < 0.25 || (sec > 1.52 && sec < 1.75) ? 14 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#1b1f4a" />
          <Rays sec={sec} a="#e5394b" b="#2bb3a3" o={0.5} />
          <circle cx={540} cy={950} r={460} fill="#ffd23f" opacity={0.18} />
          {Array.from({ length: 18 }, (_, i) => {
            const x = (i * 163) % 1180 - 50;
            const y = ((sec * 760 + i * 251) % 2200) - 200;
            return <Folder key={i} x={x + Math.sin(sec * 3 + i) * 40} y={y} r={sec * 140 + i * 41} s={0.7 + (i % 3) * 0.22} color={["#f2b632", "#4f8fd8", "#ff7a29", "#2fbf71"][i % 4]} />;
          })}
          <Ham t={t} x={540} y={1540} s={5.2} expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.55, "angry"]])} look={(tt) => (tt / 30 < 1.55 ? 0 : -0.8)}
            keys={[K(0, SHOCK), K(1.5, SHOCK), K(1.7, { la1: -30, la2: -10, ra1: 60, ra2: 120, head: 8 }, SMOOTH)]} />
          {sec > 1.6 && (
            <g>
              <g transform={`translate(220 ${1380 - pop(sec, 1.6) * 40}) scale(${pop(sec, 1.6)})`}><Icon kind="coffee" x={0} y={0} s={2.2} /></g>
              <g transform={`translate(860 ${1380 - pop(sec, 1.75) * 40}) scale(${pop(sec, 1.75)})`}><Icon kind="coffee" x={0} y={0} s={2.2} /></g>
              <LaughBubble x={240} y={1180} s={pop(sec, 1.7) * 0.85} r={-8} />
              <LaughBubble x={840} y={1150} s={pop(sec, 1.85) * 0.85} r={7} />
            </g>
          )}
        </Svg>
      </Cam>
      <Slam sec={sec} at={0} x={540} y={320} size={190} color="#ffd23f" rot={-5}>ديما نتا؟!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. OFFICE: HAMZA NEVER SAYS NO 2.85–5.75 ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 2.85;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 2.9], [900, 560])} cy={kf(sec, [0, 2.9], [960, 1080])} z={kf(sec, [0, 2.9], [1.0, 1.14])} sec={sec} ww={1500}>
        <Svg style={{ width: 1500 }}>
          <OfficeWall G={G} sec={sec} x0={-300} w={2100} />
          <Plant x={1320} y={G} s={1.1} sec={sec} />
          <Desk x={1150} y={G} s={0.85} color="#6d7a8c" />
          <Chair x={980} y={G} s={0.8} color="#7a8399" />
          <Chair x={360} y={G} s={0.95} color="#2f3a56" />
          <Desk x={640} y={G} s={1} sec={sec} typing />
          <Ham t={t} x={360} y={G - 170} s={1.8} expr={(tt) => pick<Expr>(tt / 30 + 2.85, [[0, "happy"], [4.1, "focus"]])}
            base={SIT} keys={[K(0, TYPE)]} mod={(tt, p) => typing(tt, breathe(tt, { ...p, ...SIT }, 1))} />
          <PaperStack x={830} y={G - 162} s={0.8} n={2} />
          {g > 4.1 && <NoStamp x={330} y={560} s={pop(g, 4.1) * 1.0} strike={kf(g, [4.45, 4.8], [0, 1])} />}
        </Svg>
      </Cam>
      <div dir="rtl" style={{ position: "absolute", left: 540, top: 330, transform: `translate(-50%,-50%) scale(${pop(g, 3.0) * interpolate(g, [3.95, 4.1], [1, 0], cl)}) rotate(-3deg)`, background: HAM.shirt, border: `9px solid ${INK}`, borderRadius: 40,
        padding: "4px 50px", fontFamily: FONT_AR.title, fontSize: 110, color: "#fff", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", boxShadow: "0 12px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>حمزة</div>
    </AbsoluteFill>
  );
};

/* ======================= C. "JUST THIS FILE" 5.75–8.75 ======================= */
const SC: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 5.75;
  const kx = kf(g, [5.75, 7.0], [1250, 880]);
  const kWalk = g < 7.0;
  const drop1 = kf(g, [7.55, 7.85], [0, 1], OUT);
  const sx = kf(g, [7.6, 8.35], [1300, 1010]);
  const drop2 = kf(g, [8.35, 8.6], [0, 1], OUT);
  const n = 2 + drop1 + drop2 * 1.6;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 1.4, 3.0], [700, 620, 640])} cy={kf(sec, [0, 3.0], [1080, 1060])} z={kf(sec, [0, 1.8, 1.9, 3.0], [1.12, 1.16, 1.28, 1.3], OUT)} r={kf(g, [7.6, 7.8], [0, -3])} sec={sec}
        shake={g > 7.82 && g < 7.95 ? 8 : 0}>
        <Svg>
          <OfficeWall G={G} sec={sec} wall="#dfe9ee" />
          <Chair x={300} y={G} s={0.95} color="#2f3a56" />
          <Desk x={600} y={G} s={1} sec={sec} typing bare />
          <Ham t={t} x={300} y={G - 170} s={1.8} expr={(tt) => pick<Expr>(tt / 30 + 5.75, [[0, "focus"], [7.0, "happy"], [7.9, "worried"]])}
            look={(tt) => (tt / 30 + 5.75 > 6.8 ? 0.9 : 0.5)} base={SIT} keys={[K(0, TYPE), K(1.2, TYPE), K(1.45, { ...TYPE, head: -8 }, SMOOTH)]}
            mod={(tt, p) => (g < 7.0 ? typing(tt, breathe(tt, { ...p, ...SIT }, 1)) : breathe(tt, { ...p, ...SIT }, 1))} />
          <PaperStack x={790} y={G - 162} s={0.8} n={n} sway={drop2} />
          <Toon t={t} s={1.85} shirt={SAM.shirt} pants={SAM.pants} acc={SAM.acc} base={{ x: sx, y: groundY(1.85, G) }} facing={-1} seed={4}
            expr="happy" look={0.8} talk={(tt) => { const x = tt / 30 + 5.75; return x > 8.1 && x < 8.7; }}
            keys={[K(0, { ra1: 85, ra2: 0 }), K(2.6, { ra1: 85, ra2: 0 }), K(2.75, { ra1: 50, ra2: 40 }, SNAP)]}
            mod={(tt, p) => (g < 8.35 ? { ...p, ...walkCycle(tt, 0.32), ra1: p.ra1, ra2: p.ra2 } : breathe(tt, p, 4))}>
            {(j) => (g < 8.35 ? <Folder x={j.rHand[0] - 20} y={j.rHand[1] - 10} s={0.6} r={-8} color="#b05bd6" /> : null)}
          </Toon>
          <Toon t={t} s={1.9} shirt={KAR.shirt} pants={KAR.pants} acc={KAR.acc} base={{ x: kx, y: groundY(1.9, G) }} facing={-1} seed={3}
            expr={(tt) => pick<Expr>(tt / 30 + 5.75, [[0, "happy"], [7.9, "evil"]])} look={0.8} talk={(tt) => { const x = tt / 30 + 5.75; return x > 7.55 && x < 8.65; }}
            keys={[K(0, { ra1: 85, ra2: 0 }), K(1.75, { ra1: 85, ra2: 0 }), K(2.0, { ra1: 30, ra2: 60, la1: -40, la2: -100 }, SNAP)]}
            mod={(tt, p) => (kWalk ? { ...p, ...walkCycle(tt, 0.3), ra1: p.ra1, ra2: p.ra2 } : breathe(tt, p, 3))}>
            {(j) => (drop1 < 1 ? <Folder x={j.rHand[0] - 20} y={j.rHand[1] - 10 + drop1 * 40} s={0.65} r={-10 + drop1 * 10} color="#4f8fd8" label="كريم" /> : null)}
          </Toon>
        </Svg>
      </Cam>
      <div style={{ position: "absolute", left: 540, top: 330, transform: `translate(-50%,-50%) rotate(-3deg) scale(${1 + (drop1 + drop2) * 0.05})`, background: "#fff", border: `10px solid ${INK}`, borderRadius: 34,
        padding: "4px 44px", fontFamily: "Anton", fontSize: 150, color: INK, lineHeight: 1.1, boxShadow: "0 14px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap", display: "flex", gap: 26, alignItems: "center" }}>
        <span style={{ color: "#e5394b" }}>+{Math.round(drop1 + drop2)}</span>
        <svg width={120} height={110} viewBox="-90 -80 180 150"><Folder x={0} y={0} s={1} color="#f2b632" /></svg>
      </div>
    </AbsoluteFill>
  );
};

/* ======================= D. NIGHT, ALONE 8.75–11.35 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 8.75;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 2.6], [380, 520])} cy={kf(sec, [0, 2.6], [1000, 1080])} z={kf(sec, [0, 2.6], [1.0, 1.22])} sec={sec}>
        <Svg>
          <OfficeWall G={G} sec={sec} night={1} wall="#3a4570" floor="#2a3150" />
          <Moon x={880} y={480} r={70} />
          <WallClock x={150} y={260} sec={sec} speed={kf(sec, [0, 2.6], [8, 2])} s={1.1} />
          <Chair x={160} y={G} s={0.8} color="#1d2238" />
          <Chair x={860} y={G} s={0.8} color="#1d2238" facing={-1} />
          <Chair x={380} y={G} s={0.95} color="#2f3a56" />
          <Desk x={660} y={G} s={1} sec={sec} typing glow={1} lamp={1} bare />
          <PaperStack x={850} y={G - 162} s={0.8} n={9} seed={2} />
          <PaperStack x={500} y={G - 162} s={0.7} n={5} seed={5} />
          <Ham t={t} x={380} y={G - 170} s={1.8} expr={(tt) => pick<Expr>(tt / 30 + 8.75, [[0, "worried"], [10.5, "sad"]])}
            base={{ ...SIT, head: 14 }} keys={[K(0, TYPE)]} mod={(tt, p) => typing(tt * 0.6, breathe(tt, { ...p, ...SIT, lean: 6 }, 1))} />
          <rect x={-300} y={-300} width={1700} height={2600} fill="url(#laVig)" />
          <defs>
            <radialGradient id="laVig" cx="0.5" cy="0.55" r="0.6"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.55} /></radialGradient>
          </defs>
        </Svg>
      </Cam>
      <Slam sec={g} at={8.85} x={540} y={320} size={190} color="#9fe6ff" rot={-4} font="Anton">{`${String(Math.min(23, Math.floor(kf(g, [8.85, 10.4], [18, 23])))).padStart(2, "0")}:00`}</Slam>
    </AbsoluteFill>
  );
};

/* ======================= E. CAFE 11.35–14.3 ======================= */
const SE: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 11.35;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 1.3, 2.95], [360, 520, 560])} cy={kf(sec, [0, 2.95], [1100, 1040])} z={kf(sec, [0, 1.3, 2.95], [1.2, 1.05, 1.14])} r={kf(sec, [0, 2.95], [4, 2])} sec={sec}>
        <Svg>
          <Sky a="#2a1a4a" b="#d9693f" id="laSkyE" />
          {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-300 + i * 260} y={760 - (i % 3) * 120} width={220} height={800} fill={["#4a2a5e", "#5c3466", "#3e2450"][i % 3]} />)}
          {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-260 + (i % 7) * 260 + 50} y={860 - ((i % 7) % 3) * 120 + Math.floor(i / 7) * 150} width={40} height={60} fill="#ffcf70" opacity={0.85} />)}
          <rect x={-300} y={1250} width={1800} height={900} fill="#5a3a2e" />
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-200 + i * 140} y={1250} width={130} height={900} fill={i % 2 ? "#6a4636" : "#5a3a2e"} />)}
          <Lights x1={-60} x2={1140} y={640} sag={120} t={sec * 30} />
          <CafeTable x={560} y={G} s={1.1} />
          {[[300, 0, KAR, 3], [820, 1, SAM, 4]].map(([x, i, c, sd]: any) => (
            <Toon key={i} t={t + i * 9} s={1.6} shirt={c.shirt} pants={c.pants} acc={c.acc} base={{ x, y: G - 150, ...SIT }} facing={i === 0 ? 1 : -1} seed={sd}
              expr="happy" look={0.8} talk={(tt) => Math.sin(tt * 0.2 + i) > 0.2} keys={[K(0, { ra1: 95, ra2: 30, la1: 40, la2: 100 })]} mod={(tt, p) => ({ ...laugh(tt, p, i), ...SIT, y: p.y })} />
          ))}
          <Toon t={t + 5} s={1.7} shirt={FRI.shirt} pants={FRI.pants} acc={FRI.acc} base={{ x: 560, y: groundY(1.7, G - 230) }} facing={1} seed={8}
            expr="happy" look={0.6} talk={() => true} keys={[K(0, { ra1: 95, ra2: 0, la1: -40, la2: -100 })]} mod={(tt, p) => laugh(tt, p, 5)} />
          {g > 11.6 && <LaughBubble x={170} y={700} s={pop(g, 11.6) * 0.85} r={-6} />}
          {g > 12.1 && <LaughBubble x={930} y={680} s={pop(g, 12.1) * 0.85} r={6} />}
          <Bubble x={540} y={400} s={pop(g, 13.3) * 0.9} text="حمزة؟ ديما موجود!" tail={-1} w={420} fill="#ffd23f" size={78} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= F. MEETING: ONE PROMOTION 14.3–17.25 ======================= */
const Meeting: React.FC<{ sec: number; t: number; g: number; reveal: number; hamExpr: (gg: number) => Expr; karExpr: (gg: number) => Expr; karJump?: number; bossTalk: (gg: number) => boolean; bossPoint?: number }> = ({ sec, t, g, reveal, hamExpr, karExpr, karJump = 0, bossTalk, bossPoint = 0 }) => {
  const G = 1500;
  return (
    <g>
      <rect x={-300} y={-300} width={1700} height={2600} fill="#22305a" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-300 + i * 200} y={-300} width={100} height={1800} fill="#263766" />)}
      <rect x={-300} y={G} width={1700} height={900} fill="#5b4a6e" />
      <ellipse cx={540} cy={G + 60} rx={700} ry={60} fill="#4c3d5e" />
      <PromoBoard x={540} y={640} s={1.05} reveal={reveal} name="كريم" sec={sec} />
      <Toon t={t} s={1.75} shirt={BOSS.shirt} pants={BOSS.pants} acc={BOSS.acc} base={{ x: 900, y: groundY(1.75, G - 40) }} facing={-1} seed={6}
        expr={(tt) => (bossPoint > 0.5 ? "happy" : "focus")} look={0.6} talk={() => bossTalk(g)}
        keys={[K(0, { ra1: 40, ra2: 60, la1: -20 })]} mod={(tt, p) => ({ ...breathe(tt, p, 6), ra1: 40 + bossPoint * 90, ra2: 60 - bossPoint * 70 })} />
      <Toon t={t} s={1.85} shirt={SAM.shirt} pants={SAM.pants} acc={SAM.acc} base={{ x: 560, y: groundY(1.85, G + 120) }} facing={1} seed={4}
        expr={() => (reveal > 0.5 ? "shock" : "neutral")} look={0.9} keys={[K(0, { ra1: 20 })]} mod={(tt, p) => breathe(tt, p, 4)} />
      <Toon t={t} s={1.95} shirt={KAR.shirt} pants={KAR.pants} acc={KAR.acc} base={{ x: 800, y: groundY(1.95, G + 160) - karJump * 90 }} facing={-1} seed={3}
        expr={() => karExpr(g)} look={0.9} keys={[K(0, { ra1: 20 })]}
        mod={(tt, p) => (karJump > 0 ? { ...p, la1: -150, la2: -20, ra1: 150, ra2: 20, y: p.y - Math.abs(Math.sin(tt * 0.5)) * 40 } : breathe(tt, p, 3))} />
      <Toon t={t} s={1.95} shirt={HAM.shirt} pants={HAM.pants} acc={HAM.acc} base={{ x: 310, y: groundY(1.95, G + 160) }} facing={1} seed={1}
        expr={() => hamExpr(g)} look={0.9} keys={[K(0, { ra1: 20 })]} mod={(tt, p) => (hamExpr(g) === "shock" ? { ...p, ...SHOCK } : breathe(tt, p, 1))} />
    </g>
  );
};

const SF: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 14.3;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 1.6, 2.95], [540, 560, 540])} cy={kf(sec, [0, 1.6, 2.95], [1200, 1040, 980])} z={kf(sec, [0, 1.6, 1.7, 2.95], [1.0, 1.04, 1.14, 1.18], OUT)} sec={sec}>
        <Svg>
          <Meeting sec={sec} t={t} g={g} reveal={0} hamExpr={(x) => (x > 16.0 ? "happy" : "focus")} karExpr={() => "neutral"} bossTalk={(x) => x > 14.4 && x < 17.1} />
          {g > 15.98 && Array.from({ length: 10 }, (_, i) => {
            const d = Math.min(1, (g - 15.98) * 2.2);
            const a = (i / 10) * Math.PI * 2;
            return <line key={i} x1={540 + Math.cos(a) * 110 * d} y1={560 + Math.sin(a) * 110 * d} x2={540 + Math.cos(a) * 260 * d} y2={560 + Math.sin(a) * 260 * d} stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" opacity={1 - d * 0.6} />;
          })}
        </Svg>
      </Cam>
      <Slam sec={g} at={15.98} x={540} y={250} size={150} color="#ffd23f" rot={-4}>ترقية وحدة!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= G. HIS HEART 17.25–20.45 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 17.25;
  const ph = (g * 1.6) % 1;
  const beat = ph < 0.12 ? ph / 0.12 : Math.max(0, 1 - (ph - 0.12) * 4);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 3.2], [1020, 960])} z={kf(sec, [0, 3.2], [1.0, 1.12])} sec={sec} shake={beat > 0.8 ? 3 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#12304a" />
          {/* grid of his finished files, each gets a green tick */}
          {Array.from({ length: 20 }, (_, i) => {
            const cx = 120 + (i % 4) * 280;
            const cy = 240 + Math.floor(i / 4) * 300;
            const at = 17.4 + i * 0.12;
            const on = g > at;
            return (
              <g key={i} opacity={0.55}>
                <Folder x={cx} y={cy} s={0.95} r={(i % 3 - 1) * 4} color={["#f2b632", "#4f8fd8", "#ff7a29", "#2fbf71"][i % 4]} label="حمزة" />
                {on && <path d={`M${cx - 34},${cy + 4} L${cx - 8},${cy + 30} L${cx + 40},${cy - 30}`} stroke="#2fbf71" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${cx} ${cy}) scale(${pop(g, at)}) translate(${-cx} ${-cy})`} />}
              </g>
            );
          })}
          <rect x={-300} y={-300} width={1700} height={2600} fill="url(#laVigG)" />
          <defs>
            <radialGradient id="laVigG" cx="0.5" cy="0.55" r="0.55"><stop offset="0.3" stopColor="#12304a" stopOpacity={0.6} /><stop offset="1" stopColor="#000" stopOpacity={0.5} /></radialGradient>
          </defs>
          <circle cx={540} cy={1100} r={420 + beat * 40} fill="#e5394b" opacity={0.08 + beat * 0.1} />
          <Ham t={t} x={540} y={1560} s={3.4} expr={(tt) => pick<Expr>(tt / 30 + 17.25, [[0, "worried"], [18.6, "happy"]])} look={0}
            keys={[K(0, { la1: -20, ra1: 20, head: -4 }), K(1.3, { la1: -20, ra1: 20 }), K(1.5, { la1: -50, la2: -120, ra1: 50, ra2: 120 }, SMOOTH)]}>
            {(j) => <Heart x={(j.neck[0] + j.hip[0]) / 2 + 30} y={(j.neck[1] * 0.65 + j.hip[1] * 0.35)} s={0.85} beat={beat} />}
          </Ham>
        </Svg>
      </Cam>
      <Slam sec={g} at={17.35} x={540} y={250} size={150} color="#ff8a95" rot={-3} font="Anton">♥ ♥ ♥</Slam>
    </AbsoluteFill>
  );
};

/* ======================= H. THE REVEAL 20.45–23.05 ======================= */
const SH: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 20.45;
  const reveal = kf(g, [21.9, 22.12], [0, 1]);
  const toHam = g > 22.55;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: g > 22.12 ? "saturate(1.35) contrast(1.06)" : undefined }}>
        <Cam cx={kf(g, [20.45, 22.0, 22.12, 22.5, 22.6, 23.05], [560, 540, 540, 560, 300, 290])} cy={kf(g, [20.45, 22.0, 22.12, 22.5, 22.6, 23.05], [1000, 820, 800, 820, 1060, 1050])}
          z={kf(g, [20.45, 22.0, 22.12, 22.5, 22.6, 23.05], [1.15, 1.35, 1.55, 1.5, 1.6, 1.68], OUT)} r={toHam ? -6 : kf(g, [22.12, 22.3], [0, 4])} sec={sec}
          shake={(g > 22.12 && g < 22.4) || (g > 22.58 && g < 22.8) ? 14 : 0}>
          <Svg>
            <Meeting sec={sec} t={t} g={g} reveal={reveal} hamExpr={(x) => (x > 22.2 ? "shock" : "happy")} karExpr={(x) => (x > 22.12 ? "happy" : "neutral")} karJump={g > 22.2 ? 1 : 0}
              bossTalk={(x) => x > 20.5 && x < 22.9} bossPoint={kf(g, [21.6, 21.9], [0, 1])} />
            {g > 22.12 && Array.from({ length: 30 }, (_, i) => {
              const d = (g - 22.12) * 1.2;
              return <rect key={i} x={540 + Math.cos(i * 2.1) * (100 + d * 500 * ((i % 5) / 5 + 0.4))} y={600 + Math.sin(i * 2.1) * 200 * d + d * d * 500 - 200 * d} width={18} height={30} rx={4}
                fill={["#ffd23f", "#e5394b", "#2bb3a3", "#fff"][i % 4]} transform={`rotate(${i * 40 + g * 300} ${540 + Math.cos(i * 2.1) * (100 + d * 500 * ((i % 5) / 5 + 0.4))} ${600 + Math.sin(i * 2.1) * 200 * d})`} />;
            })}
          </Svg>
        </Cam>
      </AbsoluteFill>
      <Slam sec={g} at={22.12} x={540} y={300} size={230} color="#ff5d6c" rot={-6} until={22.55}>كريم؟!</Slam>
      <Slam sec={g} at={22.6} x={540} y={300} size={200} color="#fff" rot={5}>ماشي أنا؟!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= I. HIS NAME ON EVERY FILE 23.05–26.4 ======================= */
const SI: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 23.05;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 3.35], [520, 560])} cy={kf(sec, [0, 3.35], [940, 1000])} z={kf(sec, [0, 1.85, 1.95, 3.35], [1.08, 1.12, 1.24, 1.26], OUT)} sec={sec} r={kf(sec, [0, 3.35], [-2, 2])}
        shake={g > 24.9 && g < 25.6 && Math.floor((g - 24.9) / 0.22) !== Math.floor((g - 24.9 - 0.06) / 0.22) ? 10 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#3a0f1e" />
          <Rays sec={sec} a="#5a1a2e" b="#3a0f1e" speed={10} o={1} />
          {[0, 1, 2].map((i) => {
            const at = 23.15 + i * 0.35;
            const stampAt = 24.9 + i * 0.22;
            const stamped = g > stampAt;
            const fx = 540;
            const fy = 470 + i * 310;
            const x = kf(g, [at, at + 0.35], [i % 2 ? -400 : 1500, fx], OUT);
            return (
              <g key={i}>
                <Folder x={x} y={fy} s={2.2} r={(i - 1) * 4} color={["#f2b632", "#4f8fd8", "#2fbf71"][i]} label={stamped ? "كريم" : "حمزة"} labelColor={stamped ? "#e5394b" : INK} />
                {stamped && g < stampAt + 0.5 && (
                  <g transform={`translate(${fx + 120} ${fy - 40}) scale(${interpolate(g - stampAt, [0, 0.08, 0.16], [2.2, 0.9, 1], cl)})`} opacity={interpolate(g - stampAt, [0.3, 0.5], [1, 0], cl)}>
                    <rect x={-40} y={-120} width={80} height={90} rx={10} fill="#8a5a33" stroke={INK} strokeWidth={6} />
                    <rect x={-80} y={-34} width={160} height={40} rx={8} fill="#e5394b" stroke={INK} strokeWidth={6} />
                  </g>
                )}
              </g>
            );
          })}
          <Ham t={t} x={270} y={groundY(1.6, 1560)} s={1.6} expr={(tt) => pick<Expr>(tt / 30 + 23.05, [[0, "shock"], [25.0, "cry"]])} look={0.9}
            keys={[K(0, SHOCK), K(1.6, SHOCK), K(1.9, { la1: -20, ra1: 20, head: 18, lean: 6 }, SMOOTH)]} />
          <Toon t={t} s={1.6} shirt={KAR.shirt} pants={KAR.pants} acc={KAR.acc} base={{ x: 830, y: groundY(1.6, 1560) }} facing={-1} seed={3}
            expr="evil" look={-0.6} keys={[K(0, { ra1: 30, ra2: 100, la1: -30, la2: -100 })]} mod={(tt, p) => breathe(tt, p, 3)} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= J. NEXT MORNING 26.4–29.1 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 26.4;
  const kx = kf(g, [26.4, 27.45], [1200, 820]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [26.4, 27.5, 29.1], [700, 600, 560])} cy={kf(g, [26.4, 29.1], [1040, 1060])} z={kf(g, [26.4, 27.5, 29.1], [1.05, 1.18, 1.3])} sec={sec}>
        <Svg>
          <Sky a="#ffb36b" b="#ffe7c2" id="laSkyJ" />
          <OfficeWall G={G} sec={sec} wall="#f4e3cf" floor="#b39a86" />
          <Sun x={180} y={760} r={90} sec={sec} c="#fff1b8" />
          <rect x={-300} y={-300} width={1700} height={2600} fill="#ff9a3c" opacity={0.12} />
          <Chair x={300} y={G} s={0.95} color="#2f3a56" />
          <Desk x={600} y={G} s={1} sec={sec} bare />
          <PaperStack x={790} y={G - 162} s={0.8} n={3} seed={1} />
          <Ham t={t} x={300} y={G - 170} s={1.8} expr={(tt) => pick<Expr>(tt / 30 + 26.4, [[0, "sad"], [27.6, "focus"]])} look={(tt) => (tt / 30 + 26.4 > 27.5 ? 0.9 : 0.2)}
            base={SIT} keys={[K(0, { la1: 40, la2: 60, ra1: 50, ra2: 60, head: 14 }), K(1.1, { la1: 40, la2: 60, ra1: 50, ra2: 60, head: 14 }), K(1.4, { la1: 30, la2: 40, ra1: 30, ra2: 40, head: 0 }, SMOOTH)]}
            mod={(tt, p) => breathe(tt, { ...p, ...SIT }, 1)} />
          <Toon t={t} s={1.9} shirt={KAR.shirt} pants={KAR.pants} acc={KAR.acc} base={{ x: kx, y: groundY(1.9, G) }} facing={-1} seed={3}
            expr="happy" look={0.8} talk={(tt) => { const x = tt / 30 + 26.4; return (x > 26.5 && x < 27.4) || (x > 27.6 && x < 28.8); }}
            keys={[K(0, { ra1: 85, ra2: 0 }), K(1.05, { ra1: 85, ra2: 0 }), K(1.3, { ra1: 95, ra2: -10, lean: -6 }, SNAP)]}
            mod={(tt, p) => (g < 27.45 ? { ...p, ...walkCycle(tt, 0.3), ra1: p.ra1, ra2: p.ra2 } : breathe(tt, p, 3))}>
            {(j) => <Folder x={j.rHand[0] - 30} y={j.rHand[1] - 10} s={0.75} r={-6} color="#4f8fd8" label="جديد" />}
          </Toon>
        </Svg>
      </Cam>
      <Slam sec={g} at={26.5} x={540} y={300} size={140} color="#fff" rot={-3} until={28.9}>الصباح…</Slam>
    </AbsoluteFill>
  );
};

/* ======================= K. "NO." 29.1–31.3 ======================= */
const SK: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 29.1;
  const no = g > 30.72;
  const fall = no ? Math.min(1, (g - 30.75) * 2.2) : 0;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [29.1, 30.6, 30.72, 31.3], [540, 520, 540, 540])} cy={kf(g, [29.1, 30.6, 30.72, 31.3], [1060, 1020, 1000, 990])} z={kf(g, [29.1, 30.6, 30.72, 31.3], [1.18, 1.32, 1.12, 1.16], OUT)}
        r={kf(g, [30.72, 30.9], [0, -3])} sec={sec} shake={g > 30.72 && g < 31.0 ? 16 : 0}>
        <Svg>
          {!no && <OfficeWall G={G} sec={sec} wall="#f4e3cf" floor="#b39a86" />}
          {!no && <rect x={-300} y={-300} width={1700} height={2600} fill="#ff9a3c" opacity={0.12} />}
          {no && (
            <g>
              <rect x={-300} y={-300} width={1700} height={2600} fill="#e5394b" />
              <Rays sec={sec} a="#ff6b6b" b="#c21f35" cx={300} cy={1000} speed={30} o={0.8} />
              <rect x={-300} y={G} width={1700} height={900} fill="#7a1222" />
            </g>
          )}
          <Desk x={600} y={G} s={1} sec={sec} bare />
          <Ham t={t} x={300} y={G - 170} s={1.9} expr={(tt) => pick<Expr>(tt / 30 + 29.1, [[0, "focus"], [30.7, "angry"]])} look={0.9}
            base={SIT} keys={[K(0, { ...SIT, la1: 30, la2: 40, ra1: 30, ra2: 40 }), K(0.6, { ...SIT, la1: 30, la2: 40, ra1: 30, ra2: 40 }),
              K(1.0, { ll1: -12, ll2: 4, rl1: 12, rl2: -4, y: groundY(1.9, G), la1: -20, ra1: 20 }, SMOOTH), K(1.55, { ll1: -12, ll2: 4, rl1: 12, rl2: -4, y: groundY(1.9, G), ra1: 20 }),
              K(1.65, { ll1: -12, ll2: 4, rl1: 12, rl2: -4, y: groundY(1.9, G), ra1: 92, ra2: -88, la1: -20, lean: 4 }, SNAP)]}
            talk={(tt) => { const x = tt / 30 + 29.1; return x > 30.72 && x < 31.1; }} mod={(tt, p) => breathe(tt, p, 1)} />
          <Toon t={t} s={1.9} shirt={KAR.shirt} pants={KAR.pants} acc={KAR.acc} base={{ x: 820, y: groundY(1.9, G) }} facing={-1} seed={3}
            expr={(tt) => pick<Expr>(tt / 30 + 29.1, [[0, "happy"], [30.75, "shock"]])} look={0.8}
            keys={[K(0, { ra1: 95, ra2: -10, lean: -6 }), K(1.62, { ra1: 95, ra2: -10, lean: -6 }), K(1.75, { ...SHOCK, lean: 10 }, SNAP)]} mod={(tt, p) => breathe(tt, p, 3)}>
            {(j) => (!no ? <Folder x={j.rHand[0] - 30} y={j.rHand[1] - 10} s={0.75} r={-6} color="#4f8fd8" label="جديد" /> : null)}
          </Toon>
          {no && <Folder x={660 + fall * 60} y={1160 + fall * fall * 260} s={0.75} r={fall * 160} color="#4f8fd8" label="جديد" />}
        </Svg>
      </Cam>
      <Slam sec={g} at={30.74} x={540} y={420} size={420} color="#fff" rot={-6}>لا.</Slam>
    </AbsoluteFill>
  );
};

/* ======================= L. THE LESSON 31.3–35.95 ======================= */
const SL: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 31.3;
  const scatter = kf(g, [34.9, 35.6], [0, 1], OUT);
  const yes = Math.min(14, Math.floor(kf(g, [31.5, 33.9], [0, 14])));
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 4.65], [1060, 960])} z={kf(sec, [0, 2.0, 4.65], [1.3, 1.1, 1.0], OUT)} sec={sec} r={kf(sec, [0, 4.65], [3, -2])}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill="#103a3a" />
          <circle cx={540} cy={1060} r={kf(g, [34.9, 35.9], [300, 900])} fill="#2bb3a3" opacity={0.22} />
          {Array.from({ length: 14 }, (_, i) => {
            if (i >= yes) return null;
            const a = (i / 14) * Math.PI * 2 + 0.3;
            const rr = 360 + (i % 3) * 90 + scatter * 900;
            const bx = 540 + Math.cos(a) * rr * 0.95;
            const by = 1000 + Math.sin(a) * rr * 0.8;
            return (
              <g key={i} transform={`translate(${bx} ${by}) rotate(${Math.sin(sec * 2 + i) * 8}) scale(${pop(g, 31.5 + i * 0.17) * (0.8 + (i % 2) * 0.25)})`} opacity={1 - scatter}>
                <rect x={-90} y={-55} width={180} height={100} rx={40} fill={i % 3 ? "#fff" : "#ffd23f"} stroke={INK} strokeWidth={7} />
                <path d="M-10,45 L-30,85 L20,45 Z" fill={i % 3 ? "#fff" : "#ffd23f"} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                <text x={0} y={18} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={66} fill={INK} direction="rtl">إيه</text>
              </g>
            );
          })}
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            const k = kf(g, [31.4 + i * 0.1, 33.0 + i * 0.1], [1, 0.45]);
            const rr = 900 * k + scatter * 900;
            return <Folder key={i} x={540 + Math.cos(a) * rr} y={1000 + Math.sin(a) * rr * 0.9} s={0.9} r={i * 45} color={["#f2b632", "#4f8fd8", "#ff7a29", "#2fbf71"][i % 4]} />;
          })}
          <Ham t={t} x={540} y={groundY(2.4, 1520)} s={2.4} expr={(tt) => pick<Expr>(tt / 30 + 31.3, [[0, "worried"], [33.3, "sad"], [34.9, "relief"]])} look={0}
            keys={[K(0, { la1: -20, ra1: 20, head: 12 }), K(3.5, { la1: -20, ra1: 20, head: 12 }), K(3.75, { la1: -150, la2: -20, ra1: 150, ra2: 20, head: -6 }, SNAP)]} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= M. MESSAGE 35.95–40 ======================= */
const SM: React.FC = () => {
  const { sec, t } = useT();
  const G = 1480;
  const g = sec + 35.95;
  const hx = kf(sec, [0, 4.05], [380, 640]);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 4.05], [1120, 1000])} z={kf(sec, [0, 4.05], [1.26, 1.04], OUT)} sec={sec}>
        <Svg>
          <Sky a="#ff7a5c" b="#ffd9a0" id="laSkyM" />
          <Sun x={540} y={kf(sec, [0, 4.05], [1180, 1040])} r={170} sec={sec} c="#fff1b8" />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-300 + i * 300} y={900 - (i % 3) * 140} width={240} height={700} fill={["#c2553f", "#d96a4a", "#a8473a"][i % 3]} />)}
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-250 + (i % 6) * 300 + 40} y={980 - ((i % 6) % 3) * 140 + Math.floor(i / 6) * 160} width={50} height={70} fill="#ffe1a0" opacity={0.7} />)}
          <rect x={-300} y={1300} width={1800} height={900} fill="#6b3a3a" />
          <rect x={-300} y={1290} width={1800} height={24} fill="#8a4a44" />
          {Array.from({ length: 12 }, (_, i) => {
            const d = ((sec * 0.3 + i / 12) % 1);
            return <path key={i} d="M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5 Z" fill="#fff6c9" stroke={INK} strokeWidth={2} transform={`translate(${(i * 97) % 1080} ${1300 - d * 1200}) scale(${0.9 + (i % 3) * 0.4})`} opacity={1 - d} />;
          })}
          <Ham t={t} x={hx} y={groundY(1.8, G)} s={1.8} expr="happy" look={0.8}
            keys={[K(0, { ra1: 30 })]} mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.26), y: p.y })}>
            {(j) => (
              <g transform={`translate(${j.rHand[0]} ${j.rHand[1] + 20})`}>
                <rect x={-40} y={0} width={80} height={60} rx={8} fill="#5a3a2a" stroke={INK} strokeWidth={5} />
                <path d="M-18,0 Q0,-22 18,0" stroke={INK} strokeWidth={6} fill="none" />
              </g>
            )}
          </Ham>
        </Svg>
      </Cam>
      <Slam sec={g} at={36.0} x={540} y={260} size={150} color="#fff" rot={3}>قول «لا»…</Slam>
      <Slam sec={g} at={37.05} x={540} y={450} size={170} color="#ffd23f" rot={-4}>ورجّع قيمتك</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.85, SA], [2.85, 5.75, SB], [5.75, 8.75, SC], [8.75, 11.35, SD], [11.35, 14.3, SE], [14.3, 17.25, SF],
  [17.25, 20.45, SG], [20.45, 23.05, SH], [23.05, 26.4, SI], [26.4, 29.1, SJ], [29.1, 31.3, SK], [31.3, 35.95, SL], [35.95, 40, SM],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 2.89], ["l3", 5.81], ["l4", 8.79], ["l5", 11.4], ["l6", 14.37], ["l7", 17.31], ["l8", 20.51], ["l9", 23.11], ["l10", 26.46], ["l11", 29.16], ["l12", 31.34], ["l13", 36.0],
];
const VOD: Record<string, number> = { l1: 2.72, l2: 2.8, l3: 2.86, l4: 2.49, l5: 2.85, l6: 2.82, l7: 3.08, l8: 2.48, l9: 3.23, l10: 2.33, l11: 2.06, l12: 4.54, l13: 2.18 };

export const LA_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.45, text: "علاش ديما نتا اللي كتخدم…", hl: ["كتخدم…"] },
  { a: 1.6, b: 2.77, text: "وهوما اللي كيتشكرو؟", hl: ["كيتشكرو؟"], big: true },
  { a: 2.89, b: 4.07, text: "حمزة خدام فشركة…", hl: ["حمزة"] },
  { a: 4.1, b: 5.69, text: "وعمرو ما قال «لا».", hl: ["«لا»."], big: true },
  { a: 5.81, b: 7.53, text: "كريم كيجيه كل صباح:", hl: ["كريم"] },
  { a: 7.58, b: 8.67, text: "«عافاك، غير هاد الملف.»", hl: ["الملف.»"] },
  { a: 8.79, b: 10.51, text: "وحمزة كيبقى حتى لليل…", hl: ["لليل…"] },
  { a: 10.6, b: 11.28, text: "بوحدو.", hl: ["بوحدو."], big: true },
  { a: 11.4, b: 13.26, text: "وهوما فالقهوة كيضحكو:", hl: ["كيضحكو:"] },
  { a: 13.3, b: 14.25, text: "«حمزة؟ ديما موجود.»", hl: ["موجود.»"], big: true },
  { a: 14.37, b: 15.93, text: "نهار، المدير جمع الكل:", hl: ["المدير"] },
  { a: 15.98, b: 17.19, text: "«عندي ترقية وحدة.»", hl: ["ترقية"], big: true },
  { a: 17.31, b: 18.55, text: "قلب حمزة دق…", hl: ["دق…"] },
  { a: 18.6, b: 20.39, text: "حيت عارف شكون اللي خدم.", hl: ["خدم."] },
  { a: 20.51, b: 22.09, text: "والمدير قال: «الترقية…", hl: ["«الترقية…"] },
  { a: 22.12, b: 22.99, text: "لكريم!»", hl: ["لكريم!»"], big: true },
  { a: 23.11, b: 24.87, text: "حيت كل ملف كمّلو حمزة…", hl: ["حمزة…"] },
  { a: 24.9, b: 26.34, text: "كان خارج بسمية كريم.", hl: ["كريم."], big: true },
  { a: 26.46, b: 27.52, text: "فالصباح، جا كريم:", hl: ["كريم:"] },
  { a: 27.55, b: 28.79, text: "«عافاك، غير هادي…»", hl: ["هادي…»"] },
  { a: 29.16, b: 30.7, text: "وحمزة، لأول مرة، قال:", hl: ["لأول"] },
  { a: 30.74, b: 31.22, text: "«لا.»", hl: ["«لا.»"], big: true },
  { a: 31.34, b: 33.26, text: "ساعات الناس كيستغلوك…", hl: ["كيستغلوك…"] },
  { a: 33.3, b: 35.88, text: "حيت تعودو يسمعو منك غير «إيه».", hl: ["«إيه»."], big: true },
  { a: 36.0, b: 37.02, text: "قول «لا»…", hl: ["«لا»…"], big: true },
  { a: 37.05, b: 38.18, text: "ورجّع قيمتك.", hl: ["قيمتك."], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.02, "sfx/whoosh_long", 0.3), ...[0.25, 0.6, 0.95, 1.3].map((a) => S(a, "sfx/page", 0.2)), S(1.52, "sfx/slam", 0.4), S(1.6, "sfx/pop", 0.35), S(1.75, "sfx/pop", 0.3), S(1.7, "sfx/boing", 0.2),
  S(2.8, "sfx/swish", 0.35), S(3.0, "sfx/pop", 0.35), ...Array.from({ length: 8 }, (_, i) => S(3.2 + i * 0.16, "sfx/tick", 0.12)), S(4.1, "sfx/stamp", 0.45), S(4.45, "sfx/scribble", 0.3),
  S(5.7, "sfx/whoosh", 0.35), ...[0, 0.33, 0.66, 0.99].map((a) => S(5.85 + a, "fx/step", 0.3)), S(7.6, "sfx/thud", 0.45), S(7.62, "sfx/page", 0.3), S(7.85, "sfx/pop", 0.3), S(8.4, "sfx/thud", 0.4), S(8.45, "sfx/page", 0.3),
  S(8.72, "sfx/swirl", 0.35), ...Array.from({ length: 10 }, (_, i) => S(8.85 + i * 0.25, "sfx/tick", 0.18)), S(10.6, "sfx/ding", 0.2),
  S(11.3, "sfx/whoosh", 0.35), S(11.6, "sfx/pop", 0.3), S(12.1, "sfx/pop", 0.3), S(13.3, "sfx/boing", 0.3), S(13.32, "sfx/pop", 0.35),
  S(14.25, "sfx/whoosh_long", 0.35), S(15.98, "sfx/gold", 0.35), S(16.0, "sfx/stamp", 0.35),
  S(17.2, "sfx/swirl", 0.3), ...Array.from({ length: 20 }, (_, i) => S(17.4 + i * 0.12, "sfx/tick", 0.1)),
  S(20.4, "sfx/whoosh", 0.35), S(21.5, "sfx/riser", 0.2), S(22.1, "sfx/slam", 0.5), S(22.12, "sfx/stinger", 0.3), S(22.15, "sfx/explosion", 0.15), S(22.58, "sfx/swish", 0.35), S(22.6, "sfx/impact", 0.4),
  S(23.0, "sfx/whoosh_long", 0.35), ...[0, 1, 2].map((i) => S(23.15 + i * 0.35, "sfx/swish", 0.3)), ...[0, 1, 2].map((i) => S(24.9 + i * 0.22, "sfx/stamp", 0.45)), S(25.6, "sfx/buzz", 0.2),
  S(26.35, "sfx/whoosh", 0.3), S(26.5, "sfx/ding", 0.25), ...[0, 0.33, 0.66].map((a) => S(26.5 + a, "fx/step", 0.28)), S(27.6, "sfx/pop", 0.25),
  S(29.05, "sfx/swish", 0.3), S(30.0, "sfx/swish", 0.3), S(30.72, "sfx/slam", 0.55), S(30.74, "sfx/impact", 0.45), S(30.76, "sfx/shatter", 0.25), S(31.0, "sfx/thud", 0.4),
  S(31.25, "sfx/swirl", 0.3), ...Array.from({ length: 14 }, (_, i) => S(31.5 + i * 0.17, "sfx/pop", 0.16)), S(34.9, "sfx/whoosh_long", 0.35), S(35.0, "sfx/gold", 0.3),
  S(35.9, "sfx/whoosh", 0.35), S(36.0, "sfx/pop", 0.35), S(37.05, "sfx/slam", 0.45), S(37.07, "sfx/gold", 0.3), S(38.6, "sfx/ding", 0.25),
];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const La: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <FolderWipe at={2.85} color="#f2b632" />
    <Whip at={5.75} dir={1} />
    <Iris at={8.75} x={660} y={1200} color="#0b0f2a" />
    <Wipe at={11.35} color="#d9693f" edge="#ffcf70" dir={-1} />
    <Whip at={14.3} dir={-1} />
    <Flash at={17.25} color="#e5394b" dur={0.3} />
    <Iris at={20.45} x={540} y={700} color="#22305a" />
    <StampWipe at={23.05} />
    <Wipe at={26.4} color="#ffb36b" edge="#fff" dir={1} />
    <Flash at={30.72} color="#fff" dur={0.25} />
    <FolderWipe at={31.3} color="#2bb3a3" />
    <StampWipe at={35.95} color="#ff7a5c" />
    <Captions phrases={LA_PHRASES} y={CAP_Y} />
    <Sequence from={0} durationInFrames={Math.round(38.4 * FPS)}>
      <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
      <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    </Sequence>
    <Sequence from={Math.round(38.4 * FPS)}>
      <div style={{ position: "absolute", left: 340, top: 1640, width: 400, height: 116, borderRadius: 24, background: "rgba(255,244,220,0.8)" }} />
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
export const LaCover: React.FC = () => (
  <AbsoluteFill style={{ background: "#1b1f4a" }}>
    <AbsoluteFill style={{ transform: "translateY(430px) scale(1.15)", transformOrigin: "50% 50%" }}><Freeze frame={Math.round(0.7 * FPS)}><SA /></Freeze></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,12,40,0.9) 0%, rgba(10,12,40,0.6) 42%, rgba(0,0,0,0) 62%)" }} />
    <div dir="rtl" style={{ position: "absolute", left: 30, right: 30, top: 300, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 175, lineHeight: 1.18, color: "#fff",
      WebkitTextStroke: `18px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.45)" }}>
      <span style={{ color: "#fff" }}>خدم كلشي…</span>
      <br />
      <span style={{ color: "#ffd23f" }}>والترقية</span>
      <br />
      <span style={{ background: "#e5394b", padding: "0 34px", borderRadius: 28 }}>لغيرو؟!</span>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
