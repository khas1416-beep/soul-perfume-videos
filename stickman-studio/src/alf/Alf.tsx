import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SMOOTH, SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import { Calendar, Coin } from "../salary/Props";
import { CafeTable, Lights } from "../sahab/Props";
import { Medina, Rain, LaughBubble } from "../karrossa/Props";
import { Sneaker } from "../tasleef/Props";
import { Bill1000, Fez, Fountain, Gift, Notebook, Pockets, Riad, Stall, Sun, Zellige } from "./Props";

/** «الألف» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps. Money: same 1000 DH, two mindsets. */
export const ALF_DURATION = 40 * FPS;
const A = "alf";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const ADIL: Ch = { shirt: "#ff7a29", pants: "#2d3047", acc: ["hair"] };
const YAS: Ch = { shirt: "#2b5fa8", pants: "#3b3f4a", acc: ["glasses"] };
const JED: Ch = { shirt: "#8c6a43", pants: "#7a5a38", acc: ["beard"] };
const FR = ["#e5394b", "#7d4ac9", "#1f8a70"];
const FR_ACC: Acc[][] = [["cap"], ["mustache"], ["hair"]];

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
const GIVE = { ra1: 85, ra2: 0, la1: -20 };
const SIT = { ll1: 82, ll2: -82, rl1: 88, rl2: -84 };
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
    <rect x={-300} y={-300} width={2600} height={H + 600} fill={`url(#${id})`} />
  </>
);

/** zellige star transition (new for this episode): an eight-point star grows over the cut and opens again */
const StarWipe: React.FC<{ at: number; color: string; dur?: number; x?: number; y?: number }> = ({ at, color, dur = 0.6, x = 540, y = 960 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d / dur;
  const grow = k < 0.5 ? k * 2 : 1;
  const hole = k > 0.5 ? (k - 0.5) * 2 : 0;
  const star = (r: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + k * 1.2;
      const rr = i % 2 ? r * 0.72 : r;
      pts.push(`${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`);
    }
    return pts.join(" ");
  };
  return (
    <Svg>
      <defs>
        <mask id={`starm${Math.round(at * 100)}`}>
          <rect width={W} height={H} fill="#000" />
          <polygon points={star(grow * 1900)} fill="#fff" />
          {hole > 0 && <polygon points={star(hole * 2000)} fill="#000" />}
        </mask>
      </defs>
      <g mask={`url(#starm${Math.round(at * 100)})`}>
        <rect width={W} height={H} fill={color} />
        <polygon points={star(grow * 1900 * 0.9)} fill="none" stroke="#ffd23f" strokeWidth={30} />
      </g>
    </Svg>
  );
};

/** the grandfather, with his fez */
const Jed: React.FC<{ t: number; x: number; G: number; s?: number; facing?: number; expr: (tt: number) => Expr; talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; children?: (j: any) => React.ReactNode }> = ({ t, x, G, s = 1.95, facing = 1, expr, talk, keys, children }) => (
  <Toon t={t} s={s} shirt={JED.shirt} pants={JED.pants} acc={JED.acc} base={{ x, y: groundY(s, G) }} facing={facing} seed={7} expr={expr} talk={talk} look={0.7}
    keys={keys} mod={(tt, p) => ({ ...breathe(tt, p, 7), lean: p.lean + 4 })}>
    {(j, h) => (
      <g>
        {/* djellaba hem */}
        <path d={`M${j.hip[0] - 30 * s},${j.hip[1] - 6 * s} L${j.hip[0] - 42 * s},${j.hip[1] + 62 * s} L${j.hip[0] + 42 * s},${j.hip[1] + 62 * s} L${j.hip[0] + 30 * s},${j.hip[1] - 6 * s} Z`} fill={JED.shirt} stroke={INK} strokeWidth={4 * s} strokeLinejoin="round" />
        <Fez hx={h.hx} hy={h.hy} R={h.R} tilt={(j.headC[0] - j.neck[0]) * 0.4} />
        {children?.(j)}
      </g>
    )}
  </Toon>
);

/* ======================= A. HOOK 0–2.55 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 1.2, 2.55], [960, 940, 900])} z={kf(sec, [0, 0.25, 1.2, 1.35, 2.55], [1.3, 1.0, 1.04, 1.2, 1.26], OUT)} sec={sec} r={kf(sec, [1.2, 1.4], [0, -3])}
        shake={sec < 0.25 || (sec > 1.22 && sec < 1.45) ? 14 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#0d5c4a" />
          <g transform={`rotate(${sec * -22} 540 950)`}>
            {Array.from({ length: 16 }, (_, i) => (
              <path key={i} d="M540,950 L-600,-80 L-250,-520 Z" fill={i % 2 ? "#f2b632" : "#1f8a70"} opacity={0.55} transform={`rotate(${i * 22.5} 540 950)`} />
            ))}
          </g>
          <circle cx={540} cy={950} r={440} fill="#ffe17a" opacity={0.2} />
          {Array.from({ length: 22 }, (_, i) => {
            const x = (i * 149) % 1180 - 50;
            const y = ((sec * 700 + i * 233) % 2200) - 200;
            return <Bill1000 key={i} x={x + Math.sin(sec * 3 + i) * 40} y={y} r={sec * 160 + i * 37} s={0.8 + (i % 3) * 0.25} />;
          })}
          <Toon t={t} s={5.2} shirt={ADIL.shirt} pants={ADIL.pants} acc={ADIL.acc} base={{ x: 540, y: 1540 }} facing={1}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.22, "worried"]])} look={(tt) => (tt / 30 < 1.22 ? 0 : Math.sin(tt * 0.15) * 0.9)}
            keys={[K(0, SHOCK), K(1.2, SHOCK), K(1.4, { la1: -30, la2: -10, ra1: 40, ra2: 150, head: 10 }, SMOOTH)]} mod={(tt, p) => breathe(tt, p)} />
        </Svg>
      </Cam>
      <Slam sec={sec} at={0} x={540} y={330} size={250} color="#ffd23f" rot={-5} font="Anton">1000 DH</Slam>
      {sec > 1.25 && (
        <div style={{ position: "absolute", left: 840, top: 640, transform: `translate(-50%,-50%) scale(${pop(sec, 1.25)}) rotate(${12 + Math.sin(sec * 6) * 5}deg)`, fontFamily: FONT_AR.title, fontSize: 300, color: "#fff",
          WebkitTextStroke: `26px ${INK}`, paintOrder: "stroke fill", lineHeight: 1, textShadow: "0 12px 0 rgba(0,0,0,0.35)" }}>؟</div>
      )}
    </AbsoluteFill>
  );
};

/* ======================= B. RIAD: THE GIFT 2.55–6.1 ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 2.55;
  const given = g > 3.6;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 1.2, 3.55], [540, 540, 560])} cy={kf(sec, [0, 1.2, 3.55], [760, 1080, 1060])} z={kf(sec, [0, 1.2, 3.55], [1.3, 1.02, 1.12])} sec={sec}>
        <Svg>
          <Riad G={G} sec={sec} />
          <Fountain x={540} y={G - 30} sec={sec} s={0.75} />
          <Toon t={t} s={1.9} shirt={ADIL.shirt} pants={ADIL.pants} acc={ADIL.acc} base={{ x: 200, y: groundY(1.9, G) }} facing={1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 2.55, [[0, "neutral"], [3.7, "happy"]])} look={0.8}
            keys={[K(0, { ra1: 20 }), K(1.0, { ra1: 85, ra2: 0 }, SMOOTH)]} mod={(tt, p) => breathe(tt, p, 1)}>
            {(j) => (given ? <Gift x={j.rHand[0] + 10} y={j.rHand[1] - 10} s={0.55} r={-8} /> : null)}
          </Toon>
          <Toon t={t} s={1.9} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 880, y: groundY(1.9, G) }} facing={-1} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 2.55, [[0, "neutral"], [3.7, "focus"]])} look={0.8}
            keys={[K(0, { ra1: 20 }), K(1.0, { ra1: 85, ra2: 0 }, SMOOTH)]} mod={(tt, p) => breathe(tt, p, 2)}>
            {(j) => (given ? <Gift x={j.rHand[0] - 10} y={j.rHand[1] - 10} s={0.55} r={8} /> : null)}
          </Toon>
          <Jed t={t} x={540} G={G - 60} s={1.85} facing={1}
            expr={(tt) => pick<Expr>(tt / 30 + 2.55, [[0, "happy"], [4.3, "focus"]])} talk={(tt) => { const x = tt / 30 + 2.55; return x > 4.36 && x < 5.9; }}
            keys={[K(0, { la1: -20, ra1: 20 }), K(0.7, { la1: -85, la2: 0, ra1: 85, ra2: 0 }, SNAP), K(1.05, { la1: -85, la2: 0, ra1: 85, ra2: 0 }), K(1.3, { la1: -20, ra1: 160, ra2: 20 }, SMOOTH)]}>
            {(j) => (!given && sec > 0.6 ? (
              <g>
                <Gift x={j.lHand[0]} y={j.lHand[1] - 10} s={0.55} r={-6} />
                <Gift x={j.rHand[0]} y={j.rHand[1] - 10} s={0.55} r={6} />
              </g>
            ) : null)}
          </Jed>
          {g > 4.36 && (
            <g transform={`translate(540 520) scale(${pop(g, 4.36) * 0.9})`}>
              <Calendar x={0} y={0} s={1} page={kf(g, [4.4, 5.9], [0, 29])} label="شهر" />
            </g>
          )}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= C. ADIL SPENDS 6.1–9.45 ======================= */
const SC: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 6.1;
  const left = Math.round(kf(g, [6.4, 8.0], [1000, 0]));
  const zero = g > 8.05;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 3.35], [520, 560])} cy={kf(sec, [0, 1.9, 2.0, 3.35], [1060, 1080, 1000, 990])} z={kf(sec, [0, 1.9, 2.0, 3.35], [1.05, 1.12, 1.3, 1.34], OUT)} sec={sec}
        r={kf(g, [8.0, 8.2], [0, 4])} shake={g > 8.03 && g < 8.3 ? 12 : 0}>
        <Svg>
          <Sky a="#3b1f5e" b="#c2553f" id="alfSkyC" />
          <Medina y={1200} x0={-300} w={1800} seed={3} palette={["#7a3e5c", "#8a4a68", "#5a2e48", "#6e3a56"]} />
          <rect x={-300} y={1200} width={1800} height={900} fill="#3b2f2a" />
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-200 + i * 140} y={1200} width={130} height={900} fill={i % 2 ? "#4a3b33" : "#3b2f2a"} />)}
          <Lights x1={-60} x2={1140} y={700} sag={120} t={sec * 30} />
          <CafeTable x={760} y={G} s={1.0} />
          {[[640, 0, -1], [900, 1, -1]].map(([x, i, f]) => (
            <Toon key={i} t={t + i * 9} s={1.6} shirt={FR[i]} pants="#3b3f4a" acc={FR_ACC[i]} base={{ x, y: G - 150, ...SIT }} facing={f} seed={i + 3}
              expr="happy" look={0.8} talk={(tt) => Math.sin(tt * 0.2 + i) > 0.3} keys={[K(0, { ra1: 95, ra2: 30, la1: 40, la2: 100 })]} mod={(tt, p) => ({ ...laugh(tt, p, i), ...SIT, y: p.y })} />
          ))}
          <Toon t={t} s={1.9} shirt={ADIL.shirt} pants={ADIL.pants} acc={ADIL.acc} base={{ x: 300, y: groundY(1.9, G) }} facing={1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 6.1, [[0, "happy"], [8.05, "shock"]])} look={0.8}
            keys={[K(0, { ra1: 150, ra2: 20, la1: -40 }), K(1.9, { ra1: 150, ra2: 20 }), K(2.0, SHOCK, SNAP)]}
            mod={(tt, p) => (zero ? breathe(tt, p, 1) : { ...p, ra1: p.ra1 + Math.sin(tt * 0.8) * 25, y: p.y - Math.abs(Math.sin(tt * 0.4)) * 8 })}>
            {(j) => (
              <g>
                <Sneaker x={j.lFoot[0] + 12} y={j.lFoot[1] - 6} s={0.4} shine={zero ? 0 : 1} />
                <Sneaker x={j.rFoot[0] + 12} y={j.rFoot[1] - 6} s={0.4} shine={zero ? 0 : 1} />
                {!zero && Array.from({ length: 8 }, (_, i) => {
                  const d = ((sec * 1.3 + i / 8) % 1);
                  return <Bill1000 key={i} x={j.rHand[0] + d * (420 + (i % 3) * 120)} y={j.rHand[1] - Math.sin(d * Math.PI) * 260 + d * 200} r={d * 400 + i * 30} s={0.55} />;
                })}
              </g>
            )}
          </Toon>
        </Svg>
      </Cam>
      {/* money counter */}
      <div style={{ position: "absolute", left: 540, top: 330, transform: `translate(-50%,-50%) rotate(-3deg) scale(${zero ? pop(g, 8.05) : 1})`, background: zero ? "#e5394b" : "#0d5c4a", border: `10px solid ${INK}`, borderRadius: 34,
        padding: "6px 46px", fontFamily: "Anton", fontSize: 170, color: zero ? "#fff" : "#ffd23f", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", lineHeight: 1.1, boxShadow: "0 14px 0 rgba(0,0,0,0.35)", whiteSpace: "nowrap" }}>
        {left} DH
      </div>
      <div dir="rtl" style={{ position: "absolute", left: 0, right: 0, top: 520, display: "flex", justifyContent: "center", gap: 30 }}>
        {[1, 2, 3].map((d) => (
          <div key={d} style={{ fontFamily: FONT_AR.title, fontSize: 56, color: "#fff", background: g > 6.3 + d * 0.55 ? "#ff7a29" : "rgba(255,255,255,0.15)", border: `6px solid ${INK}`, borderRadius: 20, padding: "0 22px",
            transform: `scale(${g > 6.3 + d * 0.55 ? pop(g, 6.3 + d * 0.55) : 1})` }}>نهار {d}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* ======================= D. SOUK: YASSINE STARTS 9.45–12.7 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 9.45;
  const yx = kf(sec, [0, 1.2], [1250, 980]);
  const walking = sec < 1.2;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 1.3, 3.25], [1000, 900, 760])} cy={kf(sec, [0, 3.25], [1000, 1080])} z={kf(sec, [0, 3.25], [1.0, 1.12])} sec={sec} ww={1600}>
        <Svg style={{ width: 1600 }}>
          <Sky a="#7fd3f0" b="#fff3d6" id="alfSkyD" />
          <Sun x={1350} y={330} r={100} sec={sec} />
          <Medina y={1250} x0={-300} w={2200} seed={1} />
          <rect x={-300} y={1250} width={2200} height={900} fill="#e8c9a0" />
          {Array.from({ length: 20 }, (_, i) => <rect key={i} x={-300 + i * 120} y={1250} width={60} height={900} fill="#dfbd92" />)}
          <Stall x={280} y={G} s={0.85} goods={1} sign="خضرة" t={sec} />
          <Stall x={720} y={G} s={0.95} goods={kf(sec, [1.4, 3.0], [0, 1])} sign="ياسين" t={sec} />
          <Toon t={t} s={1.8} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: yx, y: groundY(1.8, G) }} facing={-1} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 9.45, [[0, "focus"], [11.0, "happy"]])} look={0.8}
            keys={[K(0, { la1: -140, la2: -60, ra1: 140, ra2: 60 }), K(1.2, { la1: -140, la2: -60, ra1: 140, ra2: 60 }), K(1.5, { ra1: 85, ra2: 10, la1: -30 }, SMOOTH)]}
            mod={(tt, p) => (walking ? { ...p, ...walkCycle(tt, 0.3), la1: p.la1, la2: p.la2, ra1: p.ra1, ra2: p.ra2 } : breathe(tt, p, 2))}>
            {(j) => (walking ? (
              <g transform={`translate(${(j.lHand[0] + j.rHand[0]) / 2} ${(j.lHand[1] + j.rHand[1]) / 2 - 40})`}>
                <rect x={-90} y={-50} width={180} height={90} rx={8} fill="#b5733f" stroke={INK} strokeWidth={6} />
                {[0, 1, 2].map((k) => <rect key={k} x={-80 + k * 55} y={-80} width={50} height={36} rx={6} fill={["#e5394b", "#f2b632", "#1f8a70"][k]} stroke={INK} strokeWidth={4} />)}
              </g>
            ) : null)}
          </Toon>
          {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-300 + ((sec * 30 + i * 500) % 2000)} y={1580 + i * 30} width={120} height={8} rx={4} fill="#fff" opacity={0.25} />)}
        </Svg>
      </Cam>
      <Slam sec={g} at={10.9} x={540} y={300} size={150} color="#ffd23f" rot={-4}>نهار الحد</Slam>
    </AbsoluteFill>
  );
};

/* ======================= E. FRIENDS LAUGH 12.7–15.55 ======================= */
const SE: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 12.7;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 1.1, 2.85], [380, 520, 560])} cy={kf(sec, [0, 2.85], [1080, 1020])} z={kf(sec, [0, 1.1, 2.85], [1.15, 1.05, 1.14])} r={kf(sec, [0, 2.85], [-5, -3])} sec={sec}>
        <Svg>
          <Sky a="#8fd9f5" b="#fff3d6" id="alfSkyE" />
          <Medina y={1250} x0={-300} w={1800} seed={4} />
          <rect x={-300} y={1250} width={1800} height={900} fill="#e8c9a0" />
          <Stall x={790} y={G} s={0.9} goods={1} sign="ياسين" t={sec} />
          <Toon t={t} s={1.6} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 790, y: groundY(1.6, G - 150) }} facing={-1} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 12.7, [[0, "neutral"], [13.0, "worried"], [14.6, "sad"]])} look={0.7}
            keys={[K(0, { la1: -20, ra1: 20 })]} mod={(tt, p) => breathe(tt, p, 2)} />
          {[[120, 0], [300, 1]].map(([x, i]) => (
            <Toon key={i} t={t + i * 7} s={1.75} shirt={FR[i]} pants="#3b3f4a" acc={FR_ACC[i]} base={{ x, y: groundY(1.75, G) }} facing={1} seed={i + 3}
              expr="happy" look={0.8} talk={() => true} keys={[K(0, { ra1: 95, ra2: 0, la1: 40, la2: 100 })]} mod={(tt, p) => laugh(tt, p, i)} />
          ))}
          <Toon t={t + 4} s={1.85} shirt={ADIL.shirt} pants={ADIL.pants} acc={ADIL.acc} base={{ x: 480, y: groundY(1.85, G) }} facing={1} seed={1}
            expr="happy" look={0.8} talk={() => true} keys={[K(0, { ra1: 95, ra2: 0, la1: -40, la2: -100 })]} mod={(tt, p) => laugh(tt, p, 5)}>
            {(j) => <Sneaker x={j.rFoot[0] + 12} y={j.rFoot[1] - 6} s={0.4} />}
          </Toon>
          {g > 12.9 && <LaughBubble x={170} y={760} s={pop(g, 12.9) * 0.9} r={-6} />}
          {g > 13.3 && <LaughBubble x={420} y={640} s={pop(g, 13.3) * 0.8} r={5} />}
          <Bubble x={560} y={400} s={pop(g, 13.74) * 0.9} text="قاري وكيبيع؟!" tail={-1} w={330} fill="#ffd23f" size={80} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= F. RAIN 15.55–18.65 ======================= */
const SF: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 15.55;
  const storm = g > 17.15;
  const lightning = g > 17.15 && g < 17.4 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 3.1], [540, 600])} cy={kf(sec, [0, 3.1], [1000, 1080])} z={kf(sec, [0, 1.55, 1.65, 3.1], [1.05, 1.1, 1.25, 1.3], OUT)} sec={sec} shake={g > 17.15 && g < 17.45 ? 12 : 0}>
        <Svg>
          <Sky a={storm ? "#1c2238" : "#5a6478"} b={storm ? "#4a4f63" : "#a8a9b5"} id="alfSkyF" />
          {lightning > 0 && <rect x={-300} y={-300} width={1700} height={2600} fill="#fff" opacity={0.5} />}
          {storm && <path d="M760,-20 L700,260 L780,260 L690,560" stroke="#fff8c0" strokeWidth={14} fill="none" opacity={g < 17.5 ? 1 : 0} />}
          {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={((i * 260 + sec * 40) % 1500) - 200} cy={200 + (i % 2) * 120} rx={240} ry={90} fill={storm ? "#2b3047" : "#7c8396"} />)}
          <Medina y={1250} x0={-300} w={1800} seed={2} palette={["#8a8fa0", "#9a9aa8", "#7d8193", "#a3a1ad"]} />
          <rect x={-300} y={1250} width={1800} height={900} fill="#7d7468" />
          {storm && Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={(i * 173) % 1100} cy={1560 + (i % 3) * 60} rx={80 + (i % 3) * 30} ry={12} fill="#9fb3e0" opacity={0.4} />)}
          <Stall x={560} y={G} s={0.95} goods={storm ? 0.5 : 1} wet={storm ? 1 : 0} sign="ياسين" t={sec} />
          <Toon t={t} s={1.75} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 200, y: G - 120, ...SIT, lean: 12, head: 18 }} facing={1} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 15.55, [[0, "sad"], [17.15, "cry"]])} look={0.5}
            keys={[K(0, { la1: 40, la2: 60, ra1: 50, ra2: 60 })]} mod={(tt, p) => breathe(tt, p, 2)} />
          <rect x={120} y={G - 120} width={160} height={110} fill="#b5733f" stroke={INK} strokeWidth={6} />
          <Rain sec={sec} n={storm ? 110 : 40} o={storm ? 1 : 0.5} />
        </Svg>
      </Cam>
      <div style={{ position: "absolute", left: 540, top: 330, transform: `translate(-50%,-50%) rotate(4deg) scale(${pop(g, 15.7)})`, fontFamily: FONT_AR.title, fontSize: 110, color: "#fff", background: "#3a3f55",
        border: `8px solid ${INK}`, borderRadius: 28, padding: "0 40px", whiteSpace: "nowrap", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill" }}>
        بيع: <span style={{ fontFamily: "Anton", color: "#ff5d6c" }}>0</span>
      </div>
    </AbsoluteFill>
  );
};

/* ======================= G. EVERY SUNDAY 18.65–21.1 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 18.65;
  const cx = kf(sec, [0, 2.45], [-200, 1300]);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 2.45], [1200, 960])} z={kf(sec, [0, 2.45], [1.2, 1.05])} r={kf(sec, [0, 2.45], [3, 0])} sec={sec}>
        <Svg>
          <Sky a="#ffb347" b="#ffe9b8" id="alfSkyG" />
          <Sun x={180} y={360} r={110} sec={sec} c="#fff1b0" />
          <Medina y={1250} x0={-300} w={1800} seed={5} />
          <rect x={-300} y={1250} width={1800} height={900} fill="#e8c9a0" />
          <Stall x={560} y={G} s={1.0} goods={1} sign="ياسين" t={sec} />
          <Toon t={t} s={1.6} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 560, y: groundY(1.6, G - 160) }} facing={1} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 18.65, [[0, "focus"], [19.3, "happy"]])} look={0.8} talk={(tt) => { const x = tt / 30 + 18.65; return x > 19.3 && x < 20.5; }}
            keys={[K(0, { ra1: 85, ra2: 10, la1: -20 })]} mod={(tt, p) => ({ ...breathe(tt, p, 2), ra1: p.ra1 + Math.sin(tt * 0.3) * 20 })} />
          <Toon t={t + 11} s={1.7} shirt="#c8432b" pants="#3b3f4a" acc={["mustache"]} base={{ x: cx, y: groundY(1.7, G + 40) }} facing={1} seed={9}
            expr="happy" look={0.6} keys={[K(0, { ra1: 30 })]} mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.28) })} />
          {Array.from({ length: 4 }, (_, i) => {
            const at = 19.0 + i * 0.5;
            if (g < at) return null;
            const d = Math.min(1, (g - at) * 1.6);
            return <Coin key={i} x={560 + (i - 1.5) * 90} y={1020 - d * 260} s={pop(g, at) * 1.1} r={d * 180} />;
          })}
          <Notebook x={830} y={760} s={0.9} r={6} lines={kf(g, [19.0, 21.0], [0, 6])} />
          <g transform={`translate(190 760) scale(0.9)`}>
            <Calendar x={0} y={0} s={1} page={kf(g, [18.7, 21.0], [6, 34])} label="الحد" />
          </g>
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= H. ONE MONTH LATER 21.1–25.3 ======================= */
const SH: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 21.1;
  const pockets = kf(g, [22.2, 22.6], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [21.1, 23.2, 23.3, 25.3], [400, 360, 740, 760])} cy={kf(g, [21.1, 25.3], [1080, 1040])} z={kf(g, [21.1, 23.2, 23.3, 25.3], [1.2, 1.3, 1.25, 1.32], OUT)} sec={sec}>
        <Svg>
          <Riad G={G} sec={sec} wall="#e9b98a" dusk={1} />
          <Fountain x={540} y={G - 30} sec={sec} s={0.7} />
          <Toon t={t} s={1.9} shirt={ADIL.shirt} pants={ADIL.pants} acc={ADIL.acc} base={{ x: 260, y: groundY(1.9, G) }} facing={1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 21.1, [[0, "worried"], [22.6, "sad"]])} look={0.6}
            keys={[K(0, { la1: -15, ra1: 15, head: 12 }), K(1.1, { la1: -15, ra1: 15 }), K(1.4, { la1: -40, la2: 40, ra1: 40, ra2: -40, head: 22 }, SNAP)]} mod={(tt, p) => breathe(tt, p, 1)}>
            {(j) => <Pockets x={j.hip[0]} y={j.hip[1] + 10} s={1.9} out={pockets} t={t} />}
          </Toon>
          <Toon t={t} s={1.9} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 830, y: groundY(1.9, G) }} facing={-1} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 21.1, [[0, "neutral"], [23.3, "happy"]])} look={0.8}
            keys={[K(0, { ra1: 20 }), K(2.1, { ra1: 20 }), K(2.35, { ra1: 150, ra2: 20 }, SNAP)]} mod={(tt, p) => breathe(tt, p, 2)}>
            {(j) => (g > 23.2 ? <Gift x={j.rHand[0]} y={j.rHand[1] - 30} s={0.7} r={-8} fat={1} open={kf(g, [23.35, 23.8], [0, 1])} label="1000+" /> : null)}
          </Toon>
          <Jed t={t} x={540} G={G - 60} s={1.8} facing={1} expr={() => "focus"} keys={[K(0, { la1: -30, la2: 40, ra1: 30, ra2: -40 })]} />
        </Svg>
      </Cam>
      <Slam sec={g} at={21.2} x={540} y={300} size={130} color="#fff" rot={-3} until={23.2}>من بعد شهر…</Slam>
      <Slam sec={g} at={23.3} x={540} y={320} size={210} color="#7ee0a0" rot={-4} font="Anton">1000 +</Slam>
    </AbsoluteFill>
  );
};

/* ======================= I. THE TWIST 25.3–27.8 ======================= */
const SI: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 25.3;
  const hand = kf(g, [25.5, 26.4], [0, 1], SMOOTH);
  const hit = g > 26.5;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: hit ? `saturate(${kf(g, [26.5, 26.9], [1, 1.5])}) contrast(1.08)` : undefined }}>
        <Cam cx={kf(g, [25.3, 26.45, 26.55, 27.8], [540, 460, 330, 320])} cy={kf(g, [25.3, 26.45, 26.55, 27.8], [1080, 1040, 980, 970])}
          z={kf(g, [25.3, 25.45, 26.45, 26.55, 27.8], [1.6, 1.08, 1.12, 1.45, 1.5], OUT)} r={kf(g, [26.5, 26.7], [0, 6])} sec={sec} shake={(g > 25.3 && g < 25.5) || (g > 26.5 && g < 26.8) ? 14 : 0}>
          <Svg>
            <Riad G={G} sec={sec} wall="#e9b98a" dusk={1} />
            <rect x={-300} y={-300} width={1700} height={2600} fill="#2a1630" opacity={0.25} />
            <Toon t={t} s={1.9} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 880, y: groundY(1.9, G) }} facing={-1} seed={2}
              expr={(tt) => pick<Expr>(tt / 30 + 25.3, [[0, "happy"], [26.0, "shock"]])} look={0.9}
              keys={[K(0, { ra1: 20 }), K(0.7, { ra1: 20 }), K(0.85, SHOCK, SNAP)]} mod={(tt, p) => breathe(tt, p, 2)} />
            <Jed t={t} x={560} G={G - 60} s={1.85} facing={-1} expr={(tt) => pick<Expr>(tt / 30 + 25.3, [[0, "focus"], [26.4, "happy"]])}
              keys={[K(0, { ra1: 20 }), K(0.2, { ra1: 85, ra2: 0, lean: -6 }, SMOOTH)]}>
              {(j) => (hand < 1 ? <Gift x={j.rHand[0] - 10} y={j.rHand[1] - 10} s={0.62} r={-6} /> : null)}
            </Jed>
            <Toon t={t} s={1.9} shirt={ADIL.shirt} pants={ADIL.pants} acc={ADIL.acc} base={{ x: 240, y: groundY(1.9, G) }} facing={1} seed={1}
              expr={(tt) => pick<Expr>(tt / 30 + 25.3, [[0, "sad"], [26.3, "shock"]])} look={0.8}
              keys={[K(0, { la1: -15, ra1: 15, head: 18 }), K(0.9, { ra1: 85, ra2: 0, head: 0 }, SMOOTH), K(1.15, SHOCK, SNAP)]} mod={(tt, p) => breathe(tt, p, 1)}>
              {(j) => (hand >= 1 ? <Gift x={j.rHand[0]} y={j.rHand[1] - 20} s={0.62} r={10} open={kf(g, [26.5, 26.8], [0, 1])} /> : null)}
            </Toon>
            {hit && Array.from({ length: 12 }, (_, i) => {
              const d = Math.min(1, (g - 26.5) * 2.5);
              const a = (i / 12) * Math.PI * 2;
              return <line key={i} x1={300 + Math.cos(a) * 120 * d} y1={760 + Math.sin(a) * 120 * d} x2={300 + Math.cos(a) * 300 * d} y2={760 + Math.sin(a) * 300 * d} stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" opacity={1 - d * 0.5} />;
            })}
          </Svg>
        </Cam>
      </AbsoluteFill>
      <Slam sec={g} at={26.52} x={540} y={330} size={230} color="#ffd23f" rot={-6} font="Anton">+1000 ?!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= J. THE LESSON 27.8–30.6 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 27.8;
  const toAdil = g > 29.25;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [27.8, 29.2, 29.4, 30.6], [640, 620, 280, 270])} cy={kf(g, [27.8, 29.2, 29.4, 30.6], [900, 880, 940, 930])} z={kf(g, [27.8, 29.2, 29.4, 30.6], [1.55, 1.65, 1.6, 1.7], OUT)}
        r={kf(g, [27.8, 29.2, 29.4], [-3, -4, 3])} sec={sec}>
        <Svg>
          <Riad G={G} sec={sec} wall="#d9a77a" dusk={1} />
          <circle cx={640} cy={760} r={420} fill="#ffcf70" opacity={0.2} />
          <Jed t={t} x={680} G={G - 60} s={1.9} facing={-1} expr={(tt) => pick<Expr>(tt / 30 + 27.8, [[0, "relief"], [29.25, "focus"]])}
            talk={(tt) => { const x = tt / 30 + 27.8; return x > 27.9 && x < 30.45; }}
            keys={[K(0, { ra1: 150, ra2: 140, la1: -20 }), K(1.3, { ra1: 150, ra2: 140 }), K(1.5, { ra1: 85, ra2: -10, lean: -8 }, SNAP)]} />
          <Toon t={t} s={1.9} shirt={ADIL.shirt} pants={ADIL.pants} acc={ADIL.acc} base={{ x: 250, y: groundY(1.9, G) }} facing={1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 27.8, [[0, "worried"], [29.3, "shock"], [30.0, "sad"]])} look={0.8}
            keys={[K(0, { ra1: 70, ra2: 40, la1: -20 })]} mod={(tt, p) => breathe(tt, p, 1)}>
            {(j) => <Gift x={j.rHand[0]} y={j.rHand[1] - 20} s={0.62} r={10} />}
          </Toon>
        </Svg>
      </Cam>
      {!toAdil && (
        <div dir="rtl" style={{ position: "absolute", left: 540, top: 330, transform: `translate(-50%,-50%) scale(${pop(g, 27.95)}) rotate(-3deg)`, background: "#fff", border: `9px solid ${INK}`, borderRadius: 40,
          padding: "10px 46px", fontFamily: FONT_AR.title, fontSize: 92, color: INK, whiteSpace: "nowrap", boxShadow: "0 12px 0 rgba(0,0,0,0.3)" }}>ياسين؟ ما محتاجنيش</div>
      )}
      {toAdil && <Slam sec={g} at={29.3} x={540} y={300} size={150} color="#ff5d6c" rot={-5}>نتا اللي محتاج!</Slam>}
    </AbsoluteFill>
  );
};

/* ======================= K. "TEACH ME" 30.6–34.2 ======================= */
const SK: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 30.6;
  const back = kf(g, [31.4, 32.3], [0, 1], SMOOTH);
  const warm = kf(g, [32.7, 34.0], [0, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [30.6, 32.6, 34.2], [420, 520, 540])} cy={kf(g, [30.6, 34.2], [1080, 1040])} z={kf(g, [30.6, 32.6, 34.2], [1.3, 1.12, 1.16])} sec={sec}>
        <Svg>
          <Riad G={G} sec={sec} wall="#f1c79a" dusk={1} />
          <circle cx={540} cy={800} r={700} fill="#ffcf70" opacity={0.28 * warm} />
          <Toon t={t} s={1.9} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 850, y: groundY(1.9, G) }} facing={-1} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 30.6, [[0, "worried"], [32.8, "happy"]])} look={0.8}
            keys={[K(0, { ra1: 20 }), K(2.3, { ra1: 20 }), K(2.5, { ra1: 150, ra2: 20 }, SNAP)]} mod={(tt, p) => breathe(tt, p, 2)} />
          <Jed t={t} x={640} G={G - 60} s={1.85} facing={-1} expr={(tt) => pick<Expr>(tt / 30 + 30.6, [[0, "focus"], [32.75, "happy"]])}
            keys={[K(0, { ra1: 20 }), K(1.5, { ra1: 70, ra2: 20 }, SMOOTH), K(2.3, { ra1: 70, ra2: 20 }), K(2.6, { ra1: 150, ra2: 120, la1: -40 }, SMOOTH)]}>
            {(j) => (back >= 1 ? <Gift x={j.rHand[0] - 10} y={j.rHand[1] - 10} s={0.62} r={-6} /> : null)}
          </Jed>
          <Toon t={t} s={1.9} shirt={ADIL.shirt} pants={ADIL.pants} acc={ADIL.acc} base={{ x: 260, y: groundY(1.9, G) }} facing={1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 30.6, [[0, "sad"], [31.3, "worried"], [32.7, "focus"]])} look={(tt) => (tt / 30 + 30.6 < 31.3 ? -0.6 : 0.8)}
            talk={(tt) => { const x = tt / 30 + 30.6; return x > 32.7 && x < 33.85; }}
            keys={[K(0, { la1: -15, ra1: 15, head: 22 }), K(0.7, { la1: -15, ra1: 15, head: 22 }), K(0.9, { ra1: 90, ra2: 0, head: 6, lean: 8 }, SMOOTH), K(1.7, { ra1: 90, ra2: 0, lean: 8 }), K(2.0, { ra1: 40, ra2: 90, la1: -40, la2: -90, lean: 0, head: -4 }, SMOOTH)]}
            mod={(tt, p) => breathe(tt, p, 1)}>
            {(j) => (back < 1 ? <Gift x={j.rHand[0] + back * 60} y={j.rHand[1] - 20} s={0.62} r={10} /> : null)}
          </Toon>
          <Bubble x={330} y={520} s={pop(g, 32.7) * 0.9} text="علّمني!" tail={-1} w={250} fill="#ffd23f" size={90} />
          {g > 33.0 && Array.from({ length: 10 }, (_, i) => {
            const d = ((g - 33.0) * 0.7 + i * 0.1) % 1;
            return <path key={i} d="M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5 Z" fill="#fff6c9" stroke={INK} strokeWidth={2}
              transform={`translate(${200 + (i * 97) % 700} ${1000 - d * 500}) scale(${0.9 + (i % 3) * 0.4})`} opacity={1 - d} />;
          })}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= L. MESSAGE 34.2–40 ======================= */
const SL: React.FC = () => {
  const { sec, t } = useT();
  const G = 1480;
  const g = sec + 34.2;
  const sy = kf(sec, [0, 5.8], [1180, 1020]);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 5.8], [1120, 1000])} z={kf(sec, [0, 5.8], [1.28, 1.04], OUT)} sec={sec}>
        <Svg>
          <Sky a="#ff7a5c" b="#ffd9a0" id="alfSkyL" />
          <Sun x={540} y={sy} r={170} sec={sec} c="#fff1b8" />
          <Medina y={1300} x0={-300} w={1800} seed={6} palette={["#c2553f", "#d96a4a", "#a8473a", "#e07b55"]} />
          <rect x={-300} y={1300} width={1800} height={900} fill="#7a3a2a" />
          <Zellige y={1290} h={60} seed={2} />
          {Array.from({ length: 14 }, (_, i) => {
            const d = ((sec * 0.25 + i / 14) % 1);
            return <Bill1000 key={i} x={(i * 151) % 1080} y={1300 - d * 1400} r={d * 200 + i * 20} s={0.45} />;
          })}
          <Stall x={540} y={G} s={0.95} goods={1} sign="ياسين وعادل" t={sec} />
          <Toon t={t} s={1.7} shirt={ADIL.shirt} pants={ADIL.pants} acc={ADIL.acc} base={{ x: 420, y: groundY(1.7, G - 150) }} facing={1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 34.2, [[0, "focus"], [35.5, "happy"]])} look={0.8}
            keys={[K(0, { ra1: 85, ra2: 10 }), K(1.2, { ra1: 85, ra2: 10 }), K(1.4, { ra1: 160, ra2: 10, la1: -30 }, SNAP)]} mod={(tt, p) => breathe(tt, p, 1)} />
          <Toon t={t} s={1.7} shirt={YAS.shirt} pants={YAS.pants} acc={YAS.acc} base={{ x: 670, y: groundY(1.7, G - 150) }} facing={-1} seed={2}
            expr="happy" look={0.8} keys={[K(0, { ra1: 30 }), K(1.2, { ra1: 30 }), K(1.4, { ra1: 160, ra2: 10, la1: -30 }, SNAP)]} mod={(tt, p) => breathe(tt, p, 2)} />
        </Svg>
      </Cam>
      <Slam sec={g} at={34.3} x={540} y={250} size={110} color="#fff" rot={3}>الفلوس كتسالى…</Slam>
      <Slam sec={g} at={35.52} x={540} y={440} size={190} color="#ffd23f" rot={-4}>العقلية كتبقى</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.55, SA], [2.55, 6.1, SB], [6.1, 9.45, SC], [9.45, 12.7, SD], [12.7, 15.55, SE], [15.55, 18.65, SF],
  [18.65, 21.1, SG], [21.1, 25.3, SH], [25.3, 27.8, SI], [27.8, 30.6, SJ], [30.6, 34.2, SK], [34.2, 40, SL],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 2.62], ["l3", 6.15], ["l4", 9.55], ["l5", 12.8], ["l6", 15.65], ["l7", 18.75], ["l8", 21.2], ["l9", 25.4], ["l10", 27.9], ["l11", 30.7], ["l12", 34.3],
];
const VOD: Record<string, number> = { l1: 2.36, l2: 3.33, l3: 3.21, l4: 3.06, l5: 2.66, l6: 2.92, l7: 2.24, l8: 3.63, l9: 2.25, l10: 2.55, l11: 3.15, l12: 4.32 };

export const ALF_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.2, text: "عطيتك ألف درهم…", hl: ["ألف"] },
  { a: 1.25, b: 2.41, text: "شنو غادي دير بيها؟", hl: ["بيها؟"], big: true },
  { a: 2.62, b: 4.3, text: "جدّهم عطا لكل واحد ألف درهم،", hl: ["ألف"] },
  { a: 4.36, b: 5.95, text: "وقال: «نتلاقاو من بعد شهر.»", hl: ["شهر.»"] },
  { a: 6.15, b: 8.0, text: "عادل شرا سبرديلة وعرض على صحابو…", hl: ["سبرديلة"] },
  { a: 8.05, b: 9.36, text: "فثلاث أيام… سالات.", hl: ["سالات."], big: true },
  { a: 9.55, b: 10.83, text: "ياسين شرا سلعة صغيرة،", hl: ["سلعة"] },
  { a: 10.87, b: 12.61, text: "وبدا كيبيع فالسوق نهار الحد.", hl: ["كيبيع"] },
  { a: 12.8, b: 13.7, text: "الصحاب ضحكو عليه:", hl: ["ضحكو"] },
  { a: 13.74, b: 15.46, text: "«قاري، وكيبيع فالسوق؟»", hl: ["قاري،"], big: true },
  { a: 15.65, b: 16.8, text: "أول سيمانة ما باع والو…", hl: ["والو…"] },
  { a: 17.19, b: 18.57, text: "والشتا فسدات نص السلعة.", hl: ["فسدات"] },
  { a: 18.75, b: 19.55, text: "ولكن ما حبسش…", hl: ["حبسش…"], big: true },
  { a: 19.83, b: 20.99, text: "كل حد كيرجع وكيتعلم.", hl: ["وكيتعلم."] },
  { a: 21.2, b: 23.2, text: "من بعد شهر، عادل جا بجيوب خاويين…", hl: ["خاويين…"] },
  { a: 23.26, b: 24.83, text: "وياسين بالألف وزايد.", hl: ["وزايد."] },
  { a: 25.4, b: 26.46, text: "والجد عطا لعادل…", hl: ["لعادل…"] },
  { a: 26.5, b: 27.65, text: "ألف درهم أخرى!", hl: ["أخرى!"], big: true },
  { a: 27.9, b: 29.25, text: "«ياسين ما بقاش محتاجني…", hl: ["محتاجني…"] },
  { a: 29.3, b: 30.46, text: "نتا اللي محتاج.»", hl: ["محتاج.»"], big: true },
  { a: 30.7, b: 31.34, text: "عادل حشم،", hl: ["حشم،"] },
  { a: 31.36, b: 32.66, text: "رجّع ليه الفلوس وقال:", hl: ["رجّع"] },
  { a: 32.7, b: 33.85, text: "«علّمني بحال ياسين.»", hl: ["«علّمني"], big: true },
  { a: 34.3, b: 35.5, text: "الفلوس كتسالى…", hl: ["كتسالى…"] },
  { a: 35.52, b: 36.76, text: "والعقلية كتبقى.", hl: ["والعقلية"], big: true },
  { a: 36.8, b: 38.62, text: "ونتا، شنو غادي دير بالألف؟", hl: ["بالألف؟"] },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.02, "sfx/kaching", 0.4), S(0.05, "sfx/whoosh_long", 0.3), ...[0.3, 0.7, 1.0].map((a) => S(a, "fx/cash", 0.18)), S(1.22, "sfx/boing", 0.25), S(1.25, "sfx/pop", 0.4),
  S(2.5, "sfx/swirl", 0.35), S(3.25, "sfx/swish", 0.3), S(3.6, "sfx/page", 0.35), S(3.62, "sfx/ding", 0.25), S(4.36, "sfx/pop", 0.35), ...Array.from({ length: 5 }, (_, i) => S(4.5 + i * 0.28, "sfx/page", 0.12)),
  S(6.05, "sfx/whoosh", 0.35), S(6.3, "sfx/kaching", 0.25), ...[0, 1, 2].map((d) => S(6.85 + d * 0.55, "sfx/pop", 0.3)), ...Array.from({ length: 7 }, (_, i) => S(6.5 + i * 0.22, "fx/cash", 0.14)),
  S(8.03, "sfx/slam", 0.5), S(8.05, "sfx/buzz", 0.25), S(8.07, "sfx/boing", 0.2),
  S(9.4, "sfx/whoosh_long", 0.35), ...[0, 0.33, 0.66, 0.99].map((a) => S(9.5 + a, "fx/step", 0.3)), S(10.75, "sfx/thud", 0.4), S(10.9, "sfx/stamp", 0.4), ...[0, 1, 2, 3].map((i) => S(11.0 + i * 0.4, "sfx/pop", 0.18)),
  S(12.65, "sfx/swish", 0.35), S(12.9, "sfx/pop", 0.3), S(13.3, "sfx/pop", 0.3), S(13.74, "sfx/boing", 0.3), S(13.76, "sfx/pop", 0.35),
  S(15.5, "sfx/whoosh", 0.3), S(15.7, "sfx/stamp", 0.4), S(16.4, "fx/heart", 0.2), S(17.15, "sfx/crash", 0.35), S(17.17, "sfx/impact", 0.35),
  S(18.6, "sfx/whoosh_long", 0.35), S(18.75, "sfx/riser", 0.15), ...[0, 1, 2, 3].map((i) => S(19.0 + i * 0.5, "sfx/kaching", 0.2)), ...Array.from({ length: 4 }, (_, i) => S(18.8 + i * 0.6, "sfx/page", 0.15)), S(20.1, "sfx/scribble", 0.25),
  S(21.05, "sfx/swirl", 0.35), S(22.2, "sfx/swish", 0.3), S(22.6, "sfx/boing", 0.25), S(23.25, "sfx/whoosh", 0.3), S(23.3, "sfx/gold", 0.35), S(23.35, "fx/cash", 0.3),
  S(25.3, "sfx/impact", 0.4), S(25.32, "sfx/whoosh", 0.3), S(25.6, "sfx/swish", 0.3), S(26.48, "sfx/slam", 0.5), S(26.5, "sfx/stinger", 0.25), S(26.52, "sfx/kaching", 0.3),
  S(27.75, "sfx/whoosh", 0.3), S(27.95, "sfx/pop", 0.35), S(29.22, "sfx/swish", 0.35), S(29.3, "sfx/slam", 0.4),
  S(30.55, "sfx/whoosh", 0.3), S(31.5, "sfx/swish", 0.3), S(32.2, "fx/cash", 0.25), S(32.7, "sfx/pop", 0.4), S(33.0, "sfx/gold", 0.25), S(33.05, "sfx/swirl", 0.25),
  S(34.15, "sfx/whoosh_long", 0.35), S(34.3, "sfx/pop", 0.35), S(35.5, "sfx/slam", 0.45), S(35.52, "sfx/gold", 0.3), S(36.8, "sfx/ding", 0.25), S(38.7, "sfx/kaching", 0.25),
];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const Alf: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <StarWipe at={2.55} color="#1f8a70" />
    <Whip at={6.1} dir={1} />
    <Wipe at={9.45} color="#f2b632" edge="#1f8a70" dir={1} />
    <Flash at={12.7} color="#fff3d6" dur={0.25} />
    <Iris at={15.55} x={560} y={1200} color="#1c2238" />
    <Wipe at={18.65} color="#ffb347" edge="#fff" dir={-1} />
    <StarWipe at={21.1} color="#c8432b" />
    <Flash at={25.3} color="#fff" dur={0.3} />
    <Whip at={27.8} dir={-1} />
    <Iris at={30.6} x={300} y={900} color="#2a1630" />
    <StarWipe at={34.2} color="#ff7a5c" />
    <Captions phrases={ALF_PHRASES} y={CAP_Y} />
    <Sequence from={0} durationInFrames={Math.round(38.7 * FPS)}>
      <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
      <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    </Sequence>
    <Sequence from={Math.round(38.7 * FPS)}>
      <div style={{ position: "absolute", left: 340, top: 1810, width: 400, height: 116, borderRadius: 24, background: "rgba(255,244,220,0.75)" }} />
      <SoulMark x={540} y={1868} scale={0.8} opacity={0.95} dark />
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
export const AlfCover: React.FC = () => (
  <AbsoluteFill style={{ background: "#0d5c4a" }}>
    <AbsoluteFill style={{ transform: "translateY(420px) scale(1.2)", transformOrigin: "50% 50%" }}><Freeze frame={Math.round(0.6 * FPS)}><SA /></Freeze></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,30,24,0.85) 0%, rgba(5,30,24,0.55) 40%, rgba(0,0,0,0) 62%)" }} />
    <div dir="rtl" style={{ position: "absolute", left: 30, right: 30, top: 470, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 170, lineHeight: 1.18, color: "#fff",
      WebkitTextStroke: `18px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.45)" }}>
      <span style={{ background: "#e5394b", padding: "0 34px", borderRadius: 28 }}>ضيّعها…</span>
      <br />
      <span style={{ color: "#ffd23f" }}>وعطاه 1000</span>
      <br />
      <span style={{ color: "#fff" }}>أخرى؟!</span>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
