import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import { Calendar, Coin, Envelope, Jar } from "../salary/Props";
import { Pockets } from "../alf/Props";
import { Rain } from "../karrossa/Props";
import { Moon, Stars } from "../tasleef/Props";
import { TeaGlass } from "../sout/Props";
import {
  BLUE, BarberChair, BarberShop, Banknote, BillCard, CREAM, CoinFlow, Counter, DepotSign, GOLD, INDIGO, INDIGO2, LIME, MINT, Moto, Polaroid, ROSE, SEPIA, SEPIA2, SwivelChair, TANGER,
} from "./Props";

/** «الخدمة» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps.
 *  Money & work: the delivery guy who works all day for zero… and the calm barber who owns the scooter he rides. */
export const KHEDMA_DURATION = 40 * FPS;
const A = "khedma";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const HAMID: Ch = { shirt: TANGER, pants: "#2a2350", acc: ["cap"] };
const BRAHIM: Ch = { shirt: MINT, pants: "#2b2240", acc: ["mustache", "glasses"] };
const YBRAHIM: Ch = { shirt: "#b08a5a", pants: "#5a4630", acc: ["mustache"] };
const RIDER: Ch = { shirt: "#7a5cff", pants: "#1d2b4f", acc: ["cap"] };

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
const RIDE = { lean: 18, ll1: 80, ll2: -82, rl1: 74, rl2: -76, ra1: 92, ra2: -8, la1: 86, la2: -4, head: -10 };
const TIRED = { lean: 16, head: 22, la1: -6, la2: 4, ra1: 6, ra2: -4 };
const SHRUG = { la1: -55, la2: -100, ra1: 55, ra2: 100, head: 8 };
const ASK = { ra1: 60, ra2: -60, la1: -50, la2: 60, head: -6, lean: 4 };
const CHEER = { la1: -150, la2: -30, ra1: 150, ra2: 30, head: -6 };
const pop = (sec: number, at: number) => interpolate(sec - at, [0, 0.12, 0.2], [0, 1.12, 1], cl);
const talkIn = (ranges: [number, number][]) => (tt: number) => ranges.some(([a, b]) => tt / 30 >= a && tt / 30 <= b);

const Guy: React.FC<{ ch: Ch; t: number; x: number; y: number; s?: number; facing?: number | ((tt: number) => number); seed?: number; expr: Expr | ((tt: number) => Expr); talk?: (tt: number) => boolean; keys: ReturnType<typeof K>[]; base?: Partial<Pose>; mod?: (tt: number, p: Pose) => Pose; look?: number | ((tt: number) => number); opacity?: number; children?: (j: any, h: { hx: number; hy: number; R: number }) => React.ReactNode }> = ({
  ch, t, x, y, s = 1.9, facing = 1, seed = 1, expr, talk, keys, base, mod, look = 0.8, opacity, children,
}) => (
  <Toon t={t} s={s} shirt={ch.shirt} pants={ch.pants} acc={ch.acc} base={{ x, y, ...base }} facing={facing} seed={seed} expr={expr} talk={talk} look={look} keys={keys} opacity={opacity} mod={mod ?? ((tt, p) => breathe(tt, p, seed))}>
    {children ? (j, h) => children(j, h) : undefined}
  </Toon>
);

/** Hamid riding: moto + rider glued to the seat */
const Rider: React.FC<{ t: number; x: number; y: number; ms?: number; ch?: Ch; facing?: 1 | -1; wheel: number; expr: Expr | ((tt: number) => Expr); keys?: ReturnType<typeof K>[]; bounce?: number; seed?: number; tag?: string; color?: string; talk?: (tt: number) => boolean; look?: number }> = ({
  t, x, y, ms = 1, ch = HAMID, facing = 1, wheel, expr, keys, bounce = 0, seed = 1, tag, color, talk, look = 0.9,
}) => (
  <g>
    <Moto x={x} y={y} s={ms} wheel={wheel} flip={facing === -1} bounce={bounce} tag={tag} color={color} />
    <Guy ch={ch} t={t} x={x - 60 * ms * facing} y={y + (-215 + bounce) * ms} s={1.9 * ms} facing={facing} seed={seed} expr={expr} talk={talk} look={look}
      keys={keys ?? [K(0, RIDE)]} base={RIDE} mod={(tt, p) => ({ ...p, head: p.head + Math.sin(tt * 0.3 + seed) * 3 })} />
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

/* ---------- NEW transitions ---------- */
/** venetian blinds snapping shut then open */
const BlindsCut: React.FC<{ at: number; dur?: number; c?: string }> = ({ at, dur = 0.55, c = INDIGO2 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = Math.sin((d / dur) * Math.PI);
  const n = 12, sh = H / n;
  return (
    <Svg>
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={0} y={i * sh + (sh * (1 - k)) / 2} width={W} height={sh * k + 1} fill={i % 2 ? c : TANGER} />
      ))}
    </Svg>
  );
};
/** a shower of dirham coins covers the frame */
const CoinCurtain: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.7 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d / dur;
  const cover = Math.sin(k * Math.PI);
  return (
    <Svg>
      <rect x={0} y={0} width={W} height={H} fill={INDIGO} opacity={cover * 0.85} />
      {Array.from({ length: 46 }, (_, i) => {
        const x = (i * 211) % 1180 - 50;
        const y = -200 + k * 2400 - ((i * 173) % 900);
        return <ellipse key={i} cx={x} cy={y} rx={58 * Math.abs(Math.cos(sec * 8 + i))} ry={58} fill={GOLD} stroke={INK} strokeWidth={7} />;
      })}
    </Svg>
  );
};

/* ---------- sets ---------- */
const Building: React.FC<{ x: number; G: number; w: number; h: number; c: string; lit: number; seed: number }> = ({ x, G, w, h, c, lit, seed }) => (
  <g>
    <rect x={x} y={G - h} width={w} height={h} fill={c} stroke={INK} strokeWidth={7} />
    <rect x={x - 10} y={G - h - 26} width={w + 20} height={30} fill="#000" opacity={0.18} />
    {Array.from({ length: Math.floor((h - 120) / 130) * 2 }, (_, i) => {
      const cx = x + (i % 2 ? w * 0.62 : w * 0.18);
      const cy = G - h + 70 + Math.floor(i / 2) * 130;
      const on = ((i * 7 + seed * 3) % 5) < 3 ? lit : lit * 0.2;
      return <rect key={i} x={cx} y={cy} width={w * 0.2} height={70} rx={8} fill={on > 0.5 ? GOLD : "#bfe9f2"} stroke={INK} strokeWidth={5} opacity={0.9} />;
    })}
  </g>
);

/** wide city road; dusk 0 = bright day, 1 = night */
const CityRoad: React.FC<{ w: number; G: number; sec: number; dusk: number; rain?: number }> = ({ w, G, sec, dusk, rain = 0 }) => {
  const sky1 = interpolate(dusk, [0, 0.5, 1], [0, 0, 1]);
  const pal = ["#ffb38a", "#ff8fab", "#9b7bff", "#5ce1c6", "#ffd166", "#7ab8ff"];
  return (
    <g>
      <defs>
        <linearGradient id={`csky${Math.round(dusk * 10)}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={dusk < 0.5 ? (dusk < 0.25 ? "#56c8ff" : "#ff9a5c") : INDIGO} />
          <stop offset="1" stopColor={dusk < 0.5 ? (dusk < 0.25 ? "#d4f2ff" : "#ffd29a") : INDIGO2} />
        </linearGradient>
      </defs>
      <rect x={-300} y={-300} width={w + 600} height={G + 300} fill={`url(#csky${Math.round(dusk * 10)})`} />
      {sky1 > 0 && <g opacity={sky1}><Stars sec={sec} n={50} h={800} /><Moon x={w * 0.75} y={300} r={80} /></g>}
      {dusk < 0.5 && <circle cx={w * 0.25} cy={260 + dusk * 900} r={110} fill="#ffe17a" stroke={INK} strokeWidth={8} />}
      {Array.from({ length: Math.ceil((w + 600) / 330) }, (_, i) => (
        <Building key={i} x={-300 + i * 330} G={G - 60} w={300} h={780 + ((i * 137) % 4) * 110} c={pal[i % pal.length]} lit={dusk} seed={i} />
      ))}
      {dusk > 0.5 && <rect x={-300} y={-300} width={w + 600} height={G + 300} fill={INDIGO} opacity={0.35} />}
      <rect x={-300} y={G - 60} width={w + 600} height={60} fill="#b9b2a6" stroke={INK} strokeWidth={6} />
      <rect x={-300} y={G} width={w + 600} height={900} fill={dusk > 0.5 ? "#2b2838" : "#4a4f57"} />
      {Array.from({ length: Math.ceil((w + 600) / 240) }, (_, i) => <rect key={i} x={-300 + i * 240} y={G + 170} width={120} height={14} fill="#fff" opacity={0.7} />)}
      {Array.from({ length: Math.ceil(w / 600) + 1 }, (_, i) => (
        <g key={i}>
          <rect x={i * 600 + 100} y={G - 560} width={16} height={500} fill="#3a3550" stroke={INK} strokeWidth={4} />
          <rect x={i * 600 + 60} y={G - 590} width={90} height={34} rx={12} fill={dusk > 0.5 ? GOLD : "#ddd"} stroke={INK} strokeWidth={5} />
          {dusk > 0.5 && <path d={`M${i * 600 + 70},${G - 556} L${i * 600 + 0},${G - 60} L${i * 600 + 220},${G - 60} L${i * 600 + 140},${G - 556} Z`} fill={GOLD} opacity={0.12} />}
        </g>
      ))}
      {rain > 0 && <g transform={`translate(${-300}) scale(${(w + 600) / 1100} 1)`}><Rain sec={sec} n={90} o={rain} /></g>}
    </g>
  );
};

const Room: React.FC<{ G: number; sec: number; day: number }> = ({ G, sec, day }) => (
  <g>
    <rect x={-300} y={-300} width={W + 600} height={G + 300} fill={day > 0.5 ? "#7c62c9" : INDIGO2} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-300 + i * 140} y={-300} width={70} height={G + 300} fill="#000" opacity={0.06} />)}
    {/* window */}
    <rect x={620} y={300} width={330} height={400} rx={20} fill={day > 0.5 ? "#9fe0ff" : "#0d0a1a"} stroke={INK} strokeWidth={10} />
    {day > 0.5 ? <circle cx={800} cy={430} r={70} fill="#ffe17a" stroke={INK} strokeWidth={6} /> : <Moon x={800} y={430} r={60} />}
    {day <= 0.5 && <Stars sec={sec} n={10} h={300} />}
    <line x1={785} y1={300} x2={785} y2={700} stroke={INK} strokeWidth={8} />
    <line x1={620} y1={500} x2={950} y2={500} stroke={INK} strokeWidth={8} />
    {/* mattress & lamp */}
    <rect x={40} y={G - 120} width={520} height={120} rx={30} fill={ROSE} stroke={INK} strokeWidth={8} />
    <rect x={60} y={G - 170} width={170} height={70} rx={26} fill={CREAM} stroke={INK} strokeWidth={6} />
    <rect x={-300} y={G} width={W + 600} height={900} fill="#3a2a5a" />
    <rect x={-300} y={G} width={W + 600} height={14} fill={INK} />
  </g>
);

const BarberStreet: React.FC<{ w: number; G: number; sec: number }> = ({ w, G, sec }) => (
  <g>
    <defs>
      <linearGradient id="bsky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7fd8ff" /><stop offset="1" stopColor="#ffe3c2" /></linearGradient>
    </defs>
    <rect x={-300} y={-300} width={w + 600} height={G + 300} fill="url(#bsky)" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={((i * 610 + sec * 26) % (w + 600)) - 250} cy={180 + i * 110} rx={150} ry={42} fill="#fff" opacity={0.85} />)}
    <rect x={-300} y={G - 900} width={w + 600} height={900} fill="#ffcf9e" stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.ceil((w + 600) / 90) }, (_, i) => <rect key={i} x={-300 + i * 90} y={G - 900} width={45} height={900} fill="#fff" opacity={0.08} />)}
    <BarberShop x={w * 0.36} y={G} sec={sec} />
    {/* green door + plant to the right */}
    <rect x={w * 0.72} y={G - 560} width={240} height={560} rx={110} fill="#2fbf71" stroke={INK} strokeWidth={8} />
    <circle cx={w * 0.72 + 210} cy={G - 280} r={12} fill={GOLD} stroke={INK} strokeWidth={4} />
    <rect x={-300} y={G} width={w + 600} height={60} fill="#cfc7b8" stroke={INK} strokeWidth={6} />
    <rect x={-300} y={G + 60} width={w + 600} height={900} fill="#565b66" />
    {Array.from({ length: Math.ceil((w + 600) / 260) }, (_, i) => <rect key={i} x={-300 + i * 260} y={G + 220} width={130} height={14} fill="#fff" opacity={0.7} />)}
  </g>
);

const Depot: React.FC<{ w: number; G: number; sec: number; on?: number; sign?: boolean }> = ({ w, G, sec, on = 1, sign = true }) => (
  <g>
    <rect x={-300} y={-300} width={w + 600} height={G + 300} fill="#140c28" />
    {Array.from({ length: Math.ceil((w + 600) / 160) }, (_, i) => <rect key={i} x={-300 + i * 160} y={-300} width={10} height={G + 300} fill="#fff" opacity={0.05} />)}
    {sign && <DepotSign x={w * 0.5} y={520} s={1} on={on} sec={sec} />}
    {/* row of rental scooters, back wall */}
    {Array.from({ length: Math.ceil(w / 260) + 1 }, (_, i) => (
      <Moto key={i} x={-60 + i * 260} y={G - 120} s={0.55} color={[TANGER, BLUE, ROSE, LIME, MINT][i % 5]} box={i % 2 === 0} tag="كرا" />
    ))}
    <rect x={-300} y={G - 120} width={w + 600} height={14} fill="#000" opacity={0.3} />
    <rect x={-300} y={G} width={w + 600} height={900} fill="#2a2238" />
    {Array.from({ length: Math.ceil((w + 600) / 200) }, (_, i) => <rect key={i} x={-300 + i * 200} y={G} width={100} height={900} fill="#000" opacity={0.1} />)}
    <rect x={-300} y={G} width={w + 600} height={14} fill={INK} />
  </g>
);

/* ======================= A. HOOK 0–2.2 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  const val = kf(sec, [0.1, 1.05], [1500, 0], Easing.in(Easing.quad));
  const zero = sec >= 1.05;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 2.2], [980, 940])} z={kf(sec, [0, 0.2, 1.05, 1.15, 2.2], [1.45, 1.0, 1.04, 1.14, 1.2], OUT)} sec={sec}
        r={zero ? kf(sec, [1.05, 1.2], [-3, 2]) : 0} shake={sec < 0.3 || (zero && sec < 1.4) ? 18 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={zero ? ROSE : INDIGO} />
          <Rays sec={sec} a="#000" b="#fff" o={zero ? 0.12 : 0.06} cy={1000} />
          {/* banknotes flying out */}
          {Array.from({ length: 14 }, (_, i) => {
            const d = sec - 0.08 * i;
            if (d < 0) return null;
            const ang = -Math.PI / 2 + ((i % 7) - 3) * 0.34;
            const v = 900 + (i % 3) * 200;
            return <Banknote key={i} x={540 + Math.cos(ang) * v * d} y={1100 + Math.sin(ang) * v * d + 600 * d * d} r={d * (i % 2 ? 300 : -300)} s={0.9} c={i % 3 ? "#3fae6b" : "#2b8f57"} />;
          })}
          <Guy ch={HAMID} t={t} x={540} y={1660} s={4.6} look={kf(sec, [0, 2.2], [0, 0.4])} expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.05, "panic"]])}
            keys={[K(0, { ...SHOCK, head: -6 }), K(1.05, { la1: -60, la2: -150, ra1: 60, ra2: 150, head: 6 }, SNAP)]}
            mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 2.2) * 5 })} />
          <Counter x={540} y={560} s={kf(sec, [0, 0.2], [0.4, 1.05], OUT) * (zero ? 1 + 0.12 * Math.max(0, 1 - (sec - 1.05) * 6) : 1)} value={val} c={zero ? "#fff" : LIME} r={zero ? -3 : 0} />
        </Svg>
      </Cam>
      <Slam sec={sec} at={0.08} x={540} y={250} size={120} color="#fff" rot={-3} bg={TANGER} until={1.02}>خدام نهار كامل…</Slam>
      <Slam sec={sec} at={1.05} x={540} y={250} size={140} color={GOLD} rot={3}>وديما زيرو؟!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. RIDING ALL DAY 2.2–4.9 ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 2.2;
  const G = 1500;
  const WW = 2600;
  const mx = kf(g, [2.2, 4.9], [300, 2150]);
  const dusk = kf(g, [3.6, 4.6], [0, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={mx + 120} cy={kf(g, [2.2, 4.9], [1150, 1050])} z={kf(g, [2.2, 2.8, 4.9], [1.3, 1.05, 1.1], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <CityRoad w={WW} G={G} sec={sec} dusk={dusk} />
          <Rider t={t} x={mx} y={G + 120} wheel={g * 900} expr={(tt) => pick<Expr>(tt / 30 + 2.2, [[0, "focus"], [4.0, "worried"]])} bounce={Math.sin(g * 30) * 3} />
          {/* speed lines */}
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={mx - 520 - ((g * 900 + i * 140) % 300)} y={G - 200 + i * 40} width={180} height={8} rx={4} fill="#fff" opacity={0.6} />)}
          {/* sun -> clock badge */}
        </WideSvg>
      </Cam>
      <NameTag sec={g} at={2.3} text="حميد" c={TANGER} x={540} y={330} />
      <div style={{ position: "absolute", left: 540, top: 520, transform: `translate(-50%,-50%) scale(${pop(g, 3.7)})`, fontFamily: "Anton", fontSize: 110, color: "#fff", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", opacity: g > 3.7 ? 1 : 0 }}>
        {`${String(Math.floor(kf(g, [3.7, 4.8], [8, 23]))).padStart(2, "0")}:00`}
      </div>
    </AbsoluteFill>
  );
};

/* ======================= C. SALARY IN AT NIGHT, OUT IN THE MORNING 4.9–7.95 ======================= */
const SC: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 4.9;
  const G = 1460;
  const day = g >= 6.7 ? 1 : 0;
  const env = kf(g, [5.05, 5.5], [-300, 0], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [4.9, 6.7, 7.95], [480, 520, 560])} cy={kf(g, [4.9, 6.7, 7.95], [1050, 980, 960])} z={kf(g, [4.9, 5.4, 6.7, 6.8, 7.95], [1.3, 1.1, 1.12, 1.22, 1.15], OUT)} sec={sec}
        shake={g > 6.7 && g < 6.95 ? 12 : 0}>
        <Svg>
          <Room G={G} sec={sec} day={day} />
          <Guy ch={HAMID} t={t} x={400} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.6}
            expr={(tt) => pick<Expr>(tt / 30 + 4.9, [[0, "happy"], [6.7, "shock"], [7.2, "sad"]])}
            keys={[K(0, { ra1: 70, ra2: 70, la1: -70, la2: -70, head: -6 }), K(1.6, CHEER, SNAP), K(1.8, { ...SHOCK }, SNAP), K(2.4, { ...SHRUG }, SNAP)]}>
            {(j) => g < 6.7 ? <Envelope x={j.rHand[0] + 20} y={j.rHand[1] - 20 + env} s={0.9} r={-10} open={kf(g, [5.6, 5.9], [0, 1])} /> : null}
          </Guy>
          {g > 5.7 && g < 6.7 && <Jar x={760} y={G - 10} s={1.0} fill={0.9} glow={0.6} label="الخلصة" />}
          {/* morning: the money escapes through the window */}
          {day > 0 && Array.from({ length: 10 }, (_, i) => {
            const d = g - 6.75 - i * 0.07;
            if (d < 0) return null;
            return <Banknote key={i} x={kf(d, [0, 0.8], [420, 820])} y={kf(d, [0, 0.8], [960, 420]) + Math.sin(d * 12 + i) * 40} r={d * 400} s={0.8} />;
          })}
        </Svg>
      </Cam>
      <Slam sec={g} at={6.72} x={540} y={260} size={120} color="#fff" rot={-3} bg={ROSE}>فالصباح… طار!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= D. THE BILLS 7.95–10.3 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 7.95;
  const bills: { at: number; label: string; kind: "moto" | "phone" | "cafe"; x: number; y: number; r: number; c: string }[] = [
    { at: 8.05, label: "كرا الموطور", kind: "moto", x: 540, y: 420, r: -4, c: TANGER },
    { at: 8.9, label: "الكريدي", kind: "phone", x: 290, y: 720, r: 5, c: BLUE },
    { at: 9.45, label: "القهوة", kind: "cafe", x: 790, y: 740, r: -6, c: ROSE },
  ];
  const wallet = 1 - kf(g, [8.1, 10.1], [0, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [7.95, 10.3], [980, 940])} z={kf(g, [7.95, 8.2, 10.3], [1.3, 1.02, 1.08], OUT)} sec={sec} shake={[8.05, 8.9, 9.45].some((a) => g > a && g < a + 0.18) ? 12 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={INDIGO} />
          <Rays sec={sec} a={INDIGO2} b={INDIGO} o={0.9} cy={1200} speed={-14} />
          {bills.map((b, i) => g > b.at && (
            <g key={i}>
              <BillCard x={b.x} y={b.y + Math.sin(g * 3 + i) * 8} s={pop(g, b.at) * 1.05} r={b.r} label={b.label} kind={b.kind} c={b.c} />
              {/* coins sucked from Hamid towards the bill */}
              <CoinFlow ax={540} ay={1200} bx={b.x} by={b.y + 100} k={kf(g, [b.at + 0.1, b.at + 0.5], [0, 1])} sec={g + i} n={5} lift={120} />
            </g>
          ))}
          <Counter x={540} y={1010} s={0.62} value={wallet * 1500} c={wallet < 0.3 ? ROSE : LIME} r={-2} />
          <Guy ch={HAMID} t={t} x={540} y={groundY(2.2, 1800)} s={2.2} look={0.2} expr={(tt) => pick<Expr>(tt / 30 + 7.95, [[0, "worried"], [9.5, "scared"]])}
            keys={[K(0, { ra1: 70, ra2: 60, la1: -70, la2: -60 }), K(1.0, { ra1: 75, ra2: 50, la1: -75, la2: -50, head: 8 }), K(1.6, { ...SHOCK }, SNAP)]} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= E. MORE WORK, EMPTY POCKET 10.3–14.3 ======================= */
const SE: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 10.3;
  const G = 1480;
  const WW = 2200;
  const part2 = g >= 12.85;
  const mx = kf(g, [10.3, 12.85], [1900, 250]);
  return (
    <AbsoluteFill>
      {!part2 ? (
        <Cam cx={mx - 80} cy={kf(g, [10.3, 12.85], [1000, 1080])} z={kf(g, [10.3, 10.8, 12.85], [1.25, 1.05, 1.12], OUT)} ww={WW} sec={sec} r={kf(g, [10.3, 12.85], [-2, 2])}>
          <WideSvg w={WW}>
            <CityRoad w={WW} G={G} sec={sec} dusk={1} rain={1} />
            <Calendar x={kf(g, [10.3, 12.85], [1500, 640])} y={720} s={1.1} page={kf(g, [10.4, 11.9], [0, 6.99])} label={g > 11.85 ? "الحد" : undefined} />
            <Rider t={t} x={mx} y={G + 120} facing={-1} wheel={-g * 900} expr={(tt) => pick<Expr>(tt / 30 + 10.3, [[0, "angry"], [11.9, "sad"]])} bounce={Math.sin(g * 26) * 4} seed={3} />
          </WideSvg>
        </Cam>
      ) : (
        <Cam cx={540} cy={kf(g, [12.85, 14.3], [1050, 1000])} z={kf(g, [12.85, 13.0, 14.3], [1.5, 1.25, 1.32], OUT)} sec={sec} shake={g < 13.05 ? 10 : 0}>
          <Svg>
            <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#120a24" />
            <circle cx={540} cy={1000} r={520} fill={TANGER} opacity={0.1} />
            <g transform={`translate(0 0)`}><Rain sec={sec} n={60} o={0.5} /></g>
            <Guy ch={HAMID} t={t} x={540} y={groundY(2.4, 1520)} s={2.4} look={-0.3} expr="sad" keys={[K(0, { ...TIRED })]} />
            <Pockets x={540} y={groundY(2.4, 1520) + 10} s={2.2} out={kf(g, [12.95, 13.2], [0, 1], OUT)} t={t} />
            {/* a moth flies out of the pocket */}
            {g > 13.3 && <g transform={`translate(${540 + Math.sin(g * 6) * 80} ${1240 - (g - 13.3) * 300})`}>
              <ellipse rx={16} ry={10} fill="#8a8a8a" stroke={INK} strokeWidth={4} />
              <path d={`M0,0 L${-26},${-18 * Math.abs(Math.sin(g * 30))} L-6,6 Z M0,0 L26,${-18 * Math.abs(Math.sin(g * 30))} L6,6 Z`} fill="#bdbdbd" stroke={INK} strokeWidth={3} />
            </g>}
          </Svg>
        </Cam>
      )}
      {g < 12.85 && <Slam sec={g} at={10.4} x={540} y={270} size={120} color={GOLD} rot={-3} bg={INDIGO2}>نزيد نخدم!</Slam>}
      {part2 && <Slam sec={g} at={12.92} x={540} y={280} size={130} color="#fff" rot={3} bg={ROSE}>خاوي!</Slam>}
    </AbsoluteFill>
  );
};

/* ======================= F. THE CALM BARBER 14.3–18.45 ======================= */
const SF: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 14.3;
  const G = 1480;
  const WW = 1900;
  const mx = kf(g, [14.3, 16.2, 17.2], [-300, 1300, 1500], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [14.3, 15.2, 17.0, 18.45], [1150, 900, 720, 640])} cy={kf(g, [14.3, 17.0, 18.45], [1000, 1080, 1040])} z={kf(g, [14.3, 15.0, 17.0, 18.45], [1.0, 1.0, 1.25, 1.32], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <BarberStreet w={WW} G={G} sec={sec} />
          <BarberChair x={1000} y={G} s={0.9} />
          <Guy ch={BRAHIM} t={t} x={985} y={groundY(1.9, G + 20) + 30} s={1.9} facing={1} look={kf(g, [15.6, 16.2], [0.3, 1])} seed={5}
            expr={(tt) => pick<Expr>(tt / 30 + 14.3, [[0, "relief"], [17.1, "happy"]])} base={SIT}
            keys={[K(0, { ra1: 40, ra2: 110, head: -4 }), K(1.0, { ra1: 60, ra2: 120, head: -10 }), K(1.6, { ra1: 40, ra2: 110, head: -4 }), K(2.8, { ra1: 60, ra2: 120, head: -10 })]}>
            {(j) => <TeaGlass x={j.rHand[0] + 6} y={j.rHand[1] + 10} s={0.7} steam={1} sec={g} />}
          </Guy>
          <Rider t={t} x={mx} y={G + 140} wheel={g * 700 * (g < 16.2 ? 1 : 0.1)} expr={(tt) => pick<Expr>(tt / 30 + 14.3, [[0, "sad"], [16.0, "worried"]])} seed={2}
            bounce={g < 16.2 ? Math.sin(g * 26) * 4 : 0} look={kf(g, [15.6, 16.2], [0.9, -0.6])} />
        </WideSvg>
      </Cam>
      <NameTag sec={g} at={15.3} text="سي إبراهيم" c={MINT} x={540} y={330} size={84} />
    </AbsoluteFill>
  );
};

/* ======================= G. THE QUESTION 18.45–23.75 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 18.45;
  const G = 1480;
  const WW = 1900;
  const hit = g >= 22.08;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [18.45, 20.7, 22.0, 23.75], [1180, 1240, 1080, 1060], OUT)} cy={kf(g, [18.45, 22.0, 23.75], [1060, 1020, 1000])} z={kf(g, [18.45, 19.0, 20.7, 22.0, 22.1, 23.75], [1.35, 1.2, 1.2, 1.15, 1.3, 1.35], OUT)} ww={WW} sec={sec}
        shake={hit && g < 22.3 ? 10 : 0}>
        <WideSvg w={WW}>
          <BarberStreet w={WW} G={G} sec={sec} />
          <Moto x={1580} y={G + 140} s={1} wheel={0} />
          <BarberChair x={1000} y={G} s={0.9} />
          <Guy ch={BRAHIM} t={t} x={985} y={groundY(1.9, G + 20) + 30} s={1.9} facing={1} look={0.9} seed={5}
            expr={(tt) => pick<Expr>(tt / 30 + 18.45, [[0, "neutral"], [20.72, "happy"], [22.0, "focus"]])} base={SIT}
            talk={talkIn([[2.3, 2.7], [3.65, 5.15]])}
            keys={[K(0, { ra1: 40, ra2: 110 }), K(2.27, LAUGH, SNAP), K(3.0, LAUGH), K(3.4, { ...POINT, ra1: 85 }, SNAP)]}
            mod={(tt, p) => (tt / 30 > 2.27 && tt / 30 < 3.2 ? { ...p, y: p.y - Math.abs(Math.sin(tt * 0.6)) * 10 } : breathe(tt, p, 5))}>
            {(j) => g < 20.7 ? <TeaGlass x={j.rHand[0] + 6} y={j.rHand[1] + 10} s={0.7} steam={1} sec={g} /> : null}
          </Guy>
          <Guy ch={HAMID} t={t} x={1340} y={groundY(1.9, G + 20)} s={1.9} facing={-1} look={0.9} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 18.45, [[0, "worried"], [19.4, "angry"], [20.72, "neutral"], [22.1, "shock"]])}
            talk={talkIn([[1.0, 2.1]])}
            keys={[K(0, TIRED), K(0.4, ASK, SNAP), K(1.0, { ...ASK, ra1: 90, ra2: -90 }), K(1.6, { ...SHRUG }, SNAP), K(3.6, { la1: -20, la2: 10, ra1: 20, ra2: 10 }), K(3.7, SHOCK, SNAP)]} />
          {/* thought: "who is the owner?" key spin */}
          {hit && (
            <g transform={`translate(1180 720) scale(${pop(g, 22.1)})`}>
              <circle r={120} fill={CREAM} stroke={INK} strokeWidth={8} />
              <g transform={`rotate(${g * 200}) scale(0.9)`}>
                <circle cx={-30} cy={0} r={34} fill="none" stroke={GOLD} strokeWidth={16} />
                <rect x={0} y={-8} width={80} height={16} fill={GOLD} stroke={INK} strokeWidth={4} />
                <rect x={56} y={8} width={12} height={22} fill={GOLD} stroke={INK} strokeWidth={4} />
              </g>
            </g>
          )}
        </WideSvg>
      </Cam>
      <Slam sec={g} at={19.45} x={540} y={270} size={110} color="#fff" rot={-3} bg={TANGER} until={20.7}>علاش نتا هاني؟</Slam>
      <Slam sec={g} at={22.1} x={540} y={270} size={110} color={GOLD} rot={3} bg={INDIGO2}>خلص الكرا!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= H. THE DEPOT 23.75–26.1 ======================= */
const SH: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 23.75;
  const G = 1500;
  const WW = 1800;
  const hx = kf(g, [23.8, 25.2], [260, 560]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [23.75, 25.0, 26.1], [620, 760, 800], OUT)} cy={kf(g, [23.75, 26.1], [960, 1060])} z={kf(g, [23.75, 24.3, 26.1], [1.1, 1.0, 1.08], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <Depot w={WW} G={G} sec={sec} on={kf(g, [23.9, 24.3], [0, 1])} />
          {/* desk + chair back */}
          <rect x={840} y={G - 300} width={420} height={30} rx={8} fill="#6b4a33" stroke={INK} strokeWidth={7} />
          <rect x={860} y={G - 270} width={24} height={270} fill="#6b4a33" stroke={INK} strokeWidth={5} />
          <rect x={1216} y={G - 270} width={24} height={270} fill="#6b4a33" stroke={INK} strokeWidth={5} />
          <Coin x={960} y={G - 330} s={0.6} /><Coin x={1010} y={G - 340} s={0.6} /><Coin x={1050} y={G - 330} s={0.6} />
          <SwivelChair x={1050} y={G} s={1} turn={0} />
          <Guy ch={HAMID} t={t} x={hx} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.9} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 23.75, [[0, "neutral"], [25.3, "worried"]])}
            keys={[K(0, {}), K(1.5, { ra1: 70, ra2: -20 })]}
            mod={(tt, p) => (tt / 30 < 1.45 ? { ...p, ...walkCycle(tt, 0.4) } : breathe(tt, p, 2))}>
            {(j) => g > 25.2 ? <Banknote x={j.rHand[0] + 30} y={j.rHand[1]} s={0.7} r={-10} /> : null}
          </Guy>
        </WideSvg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= I. REVEAL 26.1–31.55 ======================= */
const SI: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 26.1;
  const G = 1500;
  const WW = 1800;
  const turn = kf(g, [26.1, 26.35], [0, 1], OUT);
  const part2 = g >= 27.4;
  const flow = kf(g, [27.6, 28.3], [0, 1]);
  return (
    <AbsoluteFill>
      {!part2 ? (
        <Cam cx={kf(g, [26.1, 26.35, 27.4], [1010, 990, 980])} cy={kf(g, [26.1, 27.4], [1080, 1000])} z={kf(g, [26.1, 26.35, 27.4], [1.3, 1.6, 1.7], OUT)} ww={WW} sec={sec}
          r={kf(g, [26.15, 26.3, 26.6], [0, -5, -3])} shake={g < 26.55 ? 18 : 0}>
          <WideSvg w={WW}>
            <Depot w={WW} G={G} sec={sec} sign={false} />
            <rect x={840} y={G - 300} width={420} height={30} rx={8} fill="#6b4a33" stroke={INK} strokeWidth={7} />
            <SwivelChair x={1050} y={G} s={1} turn={turn} />
            {turn > 0.5 && (
              <Guy ch={BRAHIM} t={t} x={1020} y={groundY(1.9, G + 20) + 30} s={1.9} facing={-1} look={0.9} seed={5} expr="happy" base={SIT}
                keys={[K(0, { ra1: 40, ra2: 110 }), K(0.3, { ra1: 150, ra2: 20, head: -6 }, SNAP)]} />
            )}
            <Rays sec={sec} a={GOLD} b="transparent" cx={1020} cy={900} o={0.15 * turn} speed={30} />
          </WideSvg>
        </Cam>
      ) : (
        <Cam cx={540} cy={kf(g, [27.4, 31.55], [1000, 960])} z={kf(g, [27.4, 27.7, 31.55], [1.25, 1.05, 1.12], OUT)} sec={sec}>
          <Svg>
            <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={INDIGO} />
            <Rays sec={sec} a={INDIGO2} b={INDIGO} o={1} cy={900} speed={-10} />
            {/* left: Hamid sweating on the scooter, right: Brahim calm with jar */}
            <Rider t={t} x={330} y={1480} ms={0.85} wheel={g * 800} expr={(tt) => pick<Expr>(tt / 30 + 27.4, [[0, "shock"], [29.7, "sad"]])} bounce={Math.sin(g * 28) * 4} seed={4} />
            {Array.from({ length: 4 }, (_, i) => {
              const d = (g * 1.2 + i * 0.25) % 1;
              return <path key={i} d="M0,0 q-10,18 0,26 q10,-8 0,-26 Z" fill="#7fd8ff" stroke={INK} strokeWidth={3} transform={`translate(${260 + i * 24} ${960 + d * 120})`} opacity={1 - d} />;
            })}
            <Guy ch={BRAHIM} t={t} x={820} y={groundY(1.9, 1500)} s={1.9} facing={-1} look={0.6} seed={5} expr="relief" keys={[K(0, { ra1: 40, ra2: 110, la1: -30, la2: -20 })]}>
              {(j) => <TeaGlass x={j.rHand[0] - 6} y={j.rHand[1] + 10} s={0.7} steam={1} sec={g} />}
            </Guy>
            <Jar x={950} y={1500} s={0.75} fill={kf(g, [27.6, 31.4], [0.2, 0.95])} glow={0.5} label="إبراهيم" />
            <CoinFlow ax={330} ay={1150} bx={950} by={1300} k={flow} sec={g} n={9} lift={420} />
          </Svg>
        </Cam>
      )}
      {!part2 && <Slam sec={g} at={26.2} x={540} y={300} size={140} color={GOLD} rot={-4} bg={ROSE}>هو سي إبراهيم!</Slam>}
      {part2 && <Slam sec={g} at={29.8} x={540} y={300} size={104} color="#fff" rot={3} bg={TANGER}>الموطور خدام ليه!</Slam>}
    </AbsoluteFill>
  );
};

/* ======================= J. SEPIA FLASHBACK 31.55–35.6 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 31.55;
  const stage = g < 32.75 ? 0 : g < 34.15 ? 1 : 2;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [31.55, 35.6], [1000, 940])} z={kf(g, [31.55, 31.9, 35.6], [1.2, 1.02, 1.1], OUT)} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#3a2a1a" />
          {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 137) % W} cy={(i * 251 + sec * 40) % H} r={2 + (i % 3)} fill="#fff" opacity={0.12} />)}
          <text x={540} y={300} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={70} fill={SEPIA} opacity={0.8} direction="rtl">من قبل…</text>
          {/* frame 1: young Brahim saving coins */}
          <Polaroid x={kf(g, [31.55, 31.9], [540, 300], OUT)} y={kf(g, [31.55, 32.75], [880, 760])} w={440} h={520} r={-6} s={stage === 0 ? 1.05 : 0.78} id="pf1" label="شوية بشوية">
            <rect x={-220} y={180} width={440} height={100} fill={SEPIA2} opacity={0.5} />
            <Guy ch={YBRAHIM} t={t} x={-70} y={groundY(1.5, 200)} s={1.5} facing={1} look={0.6} seed={7} expr="focus"
              keys={[K(0, { ra1: 60, ra2: -20 }), ...Array.from({ length: 5 }, (_, i) => K(0.2 + i * 0.25, { ra1: i % 2 ? 60 : 95, ra2: i % 2 ? -20 : -50 }, SNAP))]} />
            <Jar x={110} y={200} s={0.7} fill={kf(g, [31.6, 32.7], [0.1, 0.9])} label="موطور" />
          </Polaroid>
          {/* frame 2: one scooter rented out */}
          {g > 32.75 && (
            <Polaroid x={760} y={980} w={440} h={420} r={5} s={pop(g, 32.75) * (stage === 1 ? 1.0 : 0.8)} id="pf2" label="موطور واحد…">
              <rect x={-220} y={120} width={440} height={100} fill={SEPIA2} opacity={0.5} />
              <Moto x={0} y={150} s={0.6} sepia wheel={g * 300} tag="كرا" />
              <Banknote x={140} y={-120} s={0.6} c={SEPIA2} r={-10} />
            </Polaroid>
          )}
          {/* frame 3: two scooters */}
          {g > 34.15 && (
            <Polaroid x={420} y={1300} w={460} h={360} r={-3} s={pop(g, 34.15)} id="pf3" label="ومن بعد الثاني">
              <rect x={-230} y={90} width={460} height={100} fill={SEPIA2} opacity={0.5} />
              <Moto x={-110} y={130} s={0.48} sepia tag="كرا" />
              <Moto x={120} y={130} s={0.48} sepia tag="كرا" />
            </Polaroid>
          )}
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#704214" opacity={0.12} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= K. MESSAGE 35.6–40 ======================= */
const SK: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 35.6;
  const G = 1420;
  const k2 = g >= 37.3;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [35.6, 40], [1060, 1020])} z={kf(g, [35.6, 36.0, 40], [1.35, 1.15, 1.24], OUT)} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={INDIGO} />
          <Rays sec={sec} a={k2 ? TANGER : INDIGO2} b={INDIGO} o={k2 ? 0.35 : 0.8} cy={900} speed={-10} />
          <circle cx={540} cy={900} r={440} fill={GOLD} opacity={0.07} />
          <Stars sec={sec} n={30} h={600} />
          <Guy ch={HAMID} t={t} x={430} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.7} seed={2}
            expr={(tt) => pick<Expr>(tt / 30 + 35.6, [[0, "worried"], [37.3, "focus"], [38.6, "happy"]])}
            keys={[K(0, TIRED), K(1.7, { ra1: 70, ra2: -30, la1: -10, la2: 5, head: -4 }, SNAP), K(1.95, { ra1: 95, ra2: -60 }, SNAP)]}>
            {(j) => g > 37.3 ? <Coin x={j.rHand[0] + 10} y={j.rHand[1] - 10} s={0.6} r={g * 200} /> : null}
          </Guy>
          <Jar x={720} y={G - 10} s={1.0} fill={kf(g, [37.6, 39.4], [0.02, 0.22])} glow={kf(g, [38.4, 38.8], [0, 1])} label="موطوري" />
          {g > 37.55 && [0, 1, 2].map((i) => {
            const d = g - 37.55 - i * 0.5;
            if (d < 0 || d > 0.35) return null;
            return <Coin key={i} x={kf(d, [0, 0.35], [640, 720])} y={kf(d, [0, 0.35], [1050, 1200], Easing.in(Easing.quad))} s={0.5} r={d * 600} />;
          })}
          <rect x={-300} y={G} width={W + 600} height={600} fill="#0d0a1a" />
          <rect x={-300} y={G} width={W + 600} height={12} fill={INK} />
        </Svg>
      </Cam>
      <Slam sec={g} at={35.72} x={540} y={300} size={104} color="#fff" rot={-3} bg={INDIGO2} until={37.25}>كتخدم على الفلوس…</Slam>
      <Slam sec={g} at={37.35} x={540} y={300} size={104} color={GOLD} rot={3} bg={TANGER}>والفلوس ديالك؟</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.2, SA], [2.2, 4.9, SB], [4.9, 7.95, SC], [7.95, 10.3, SD], [10.3, 14.3, SE], [14.3, 18.45, SF],
  [18.45, 23.75, SG], [23.75, 26.1, SH], [26.1, 31.55, SI], [31.55, 35.6, SJ], [35.6, 40, SK],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 2.25], ["l3", 4.95], ["l4", 8.02], ["l5", 10.35], ["l6", 12.9], ["l7", 14.35], ["l8", 17.1],
  ["l9", 18.55], ["l10", 20.72], ["l11", 23.8], ["l12", 26.15], ["l16", 27.4], ["l13", 31.62], ["l14", 35.7], ["l15", 37.3],
];
const VOD: Record<string, number> = { l1: 1.97, l2: 2.55, l3: 2.92, l4: 2.14, l5: 2.41, l6: 1.29, l7: 2.62, l8: 1.3, l9: 2.02, l10: 2.89, l11: 2.14, l12: 1.08, l16: 4.07, l13: 3.88, l14: 1.42, l15: 2.21 };

export const KHEDMA_PHRASES: Phrase[] = [
  { a: 0.05, b: 0.98, text: "خدام نهار كامل…", hl: ["كامل…"], big: true },
  { a: 1.05, b: 2.02, text: "وديما زيرو؟", hl: ["زيرو؟"], big: true },
  { a: 2.25, b: 3.65, text: "حميد، ليفرور،", hl: ["حميد،"] },
  { a: 3.7, b: 4.8, text: "من الصباح لليل.", hl: ["لليل."] },
  { a: 4.95, b: 6.25, text: "الخلصة كتدخل فالليل…", hl: ["الخلصة"] },
  { a: 6.72, b: 7.87, text: "وكتخرج فالصباح.", hl: ["وكتخرج"], big: true },
  { a: 8.02, b: 8.85, text: "كرا الموطور،", hl: ["الموطور،"] },
  { a: 8.9, b: 10.16, text: "الكريدي، القهوة…", hl: ["الكريدي،", "القهوة…"] },
  { a: 10.35, b: 11.68, text: "قال: نزيد نخدم!", hl: ["نخدم!"], big: true },
  { a: 11.85, b: 12.76, text: "حتى نهار الحد.", hl: ["الحد."] },
  { a: 12.9, b: 14.19, text: "والجيب بقا خاوي.", hl: ["خاوي."], big: true },
  { a: 14.35, b: 14.95, text: "وكل صباح،", hl: ["صباح،"] },
  { a: 15.17, b: 16.97, text: "كيدوز قدام الحجام سي إبراهيم…", hl: ["إبراهيم…"] },
  { a: 17.1, b: 18.4, text: "هاني، كيشرب أتاي…", hl: ["هاني،"], big: true },
  { a: 18.55, b: 19.26, text: "حميد سولو:", hl: ["سولو:"] },
  { a: 19.45, b: 20.57, text: "علاش نتا هاني وأنا لا؟", hl: ["هاني", "لا؟"], big: true },
  { a: 20.72, b: 21.63, text: "ضحك وقال ليه:", hl: ["ضحك"] },
  { a: 22.08, b: 23.61, text: "سير خلص كرا الموطور.", hl: ["كرا", "الموطور."], big: true },
  { a: 23.8, b: 24.85, text: "مشى حميد يخلص…", hl: ["يخلص…"] },
  { a: 24.88, b: 25.94, text: "ولقا مول الموطورات…", hl: ["مول"] },
  { a: 26.15, b: 27.23, text: "هو سي إبراهيم!", hl: ["إبراهيم!"], big: true },
  { a: 27.4, b: 29.68, text: "الموطور اللي حميد كيتقتل عليه…", hl: ["كيتقتل"] },
  { a: 29.77, b: 31.47, text: "كان كيخدم لسي إبراهيم.", hl: ["كيخدم", "إبراهيم."], big: true },
  { a: 31.62, b: 32.72, text: "خبا شوية بشوية،", hl: ["شوية", "بشوية،"] },
  { a: 32.76, b: 34.1, text: "شرا موطور وكراه…", hl: ["وكراه…"] },
  { a: 34.16, b: 35.5, text: "ومن بعد الثاني.", hl: ["الثاني."], big: true },
  { a: 35.7, b: 37.12, text: "نتا كتخدم على الفلوس…", hl: ["الفلوس…"], big: true },
  { a: 37.3, b: 38.57, text: "ولكن واش شي درهم ديالك", hl: ["درهم"], big: true },
  { a: 38.66, b: 39.55, text: "كيخدم عليك؟", hl: ["كيخدم", "عليك؟"], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.05, "sfx/slam", 0.3), ...Array.from({ length: 7 }, (_, i) => S(0.1 + i * 0.13, "sfx/swish", 0.12)), S(1.05, "sfx/buzz", 0.35), S(1.06, "sfx/slam", 0.35), S(1.1, "sfx/stinger", 0.25),
  S(2.2, "sfx/whoosh", 0.3), S(2.3, "sfx/pop", 0.3), S(2.4, "sfx/horn", 0.2), S(3.7, "sfx/tick", 0.25), S(4.3, "sfx/tick", 0.2),
  S(4.9, "sfx/swish", 0.25), S(5.1, "fx/cash", 0.3), S(5.6, "sfx/page", 0.25), S(5.75, "sfx/gold", 0.25), S(6.7, "sfx/whoosh_long", 0.3), S(6.72, "sfx/slam", 0.3), ...[6.8, 6.95, 7.1].map((x) => S(x, "sfx/swish", 0.15)),
  S(7.95, "sfx/whoosh", 0.25), S(8.05, "sfx/stamp", 0.35), S(8.9, "sfx/stamp", 0.35), S(9.45, "sfx/stamp", 0.35), ...[8.2, 9.05, 9.6].map((x) => S(x, "sfx/kaching", 0.18)), S(9.6, "sfx/boing", 0.15),
  S(10.3, "sfx/whoosh", 0.25), S(10.4, "sfx/slam", 0.3), ...Array.from({ length: 7 }, (_, i) => S(10.45 + i * 0.21, "sfx/page", 0.1)), S(11.9, "sfx/ding", 0.2),
  S(12.85, "sfx/thud", 0.35), S(12.92, "sfx/slam", 0.3), S(13.0, "sfx/freeze", 0.2), S(13.3, "sfx/boing", 0.2),
  S(14.3, "sfx/swish", 0.25), S(14.6, "sfx/whoosh_long", 0.15), S(15.3, "sfx/pop", 0.3), S(16.2, "sfx/thud", 0.15), S(17.1, "sfx/clink", 0.25), S(17.9, "sfx/clink", 0.2),
  S(18.45, "fx/step", 0.2), S(19.45, "sfx/slam", 0.3), S(20.72, "sfx/boing", 0.2), S(22.08, "sfx/slam", 0.35), S(22.1, "sfx/gold", 0.25),
  S(23.75, "sfx/whoosh", 0.25), ...Array.from({ length: 6 }, (_, i) => S(23.85 + i * 0.24, "fx/step", 0.15)), S(23.95, "sfx/buzz", 0.25), S(25.25, "fx/cash", 0.2),
  S(26.12, "sfx/swirl", 0.3), S(26.2, "sfx/slam", 0.4), S(26.22, "sfx/impact", 0.4), S(26.25, "sfx/stinger", 0.3),
  S(27.4, "sfx/whoosh", 0.25), ...Array.from({ length: 8 }, (_, i) => S(27.7 + i * 0.45, "sfx/kaching", 0.12)), S(29.8, "sfx/slam", 0.3),
  S(31.55, "sfx/whoosh_long", 0.25), ...Array.from({ length: 5 }, (_, i) => S(31.75 + i * 0.25, "sfx/clink", 0.15)), S(32.75, "sfx/pop", 0.3), S(34.15, "sfx/pop", 0.3), S(34.2, "sfx/ding", 0.2),
  S(35.6, "sfx/whoosh", 0.25), S(35.72, "sfx/slam", 0.25), S(37.35, "sfx/slam", 0.3), ...[37.9, 38.4, 38.9].map((x) => S(x, "sfx/clink", 0.25)), S(38.45, "sfx/gold", 0.25), S(39.4, "sfx/ding", 0.25),
];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const Khedma: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <Whip at={2.2} dir={1} />
    <BlindsCut at={4.9} />
    <Flash at={7.95} color={ROSE} dur={0.3} />
    <Wipe at={10.3} color={INDIGO2} edge={TANGER} dir={-1} />
    <Iris at={14.3} x={540} y={900} color={INDIGO} />
    <Whip at={18.45} dir={-1} />
    <BlindsCut at={23.75} c="#120a24" />
    <Flash at={26.1} color="#fff" dur={0.25} />
    <CoinCurtain at={31.55} />
    <Wipe at={35.6} color={TANGER} edge={GOLD} dir={1} />
    <Captions phrases={KHEDMA_PHRASES} y={CAP_Y} />
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    <Sequence from={Math.round(39.6 * FPS)}>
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

/** cover: huge panicked Hamid face, the zero counter, money flying, hook text in the middle */
export const KhedmaCover: React.FC = () => (
  <AbsoluteFill style={{ background: INDIGO }}>
    <Svg>
      <rect x={0} y={0} width={W} height={H} fill={INDIGO} />
      <Rays sec={0.4} a={ROSE} b="#000" o={0.22} cy={1350} />
      <circle cx={540} cy={1350} r={620} fill={ROSE} opacity={0.14} />
      {Array.from({ length: 9 }, (_, i) => <Banknote key={i} x={120 + (i * 137) % 860} y={200 + ((i * 211) % 420)} r={(i % 2 ? 1 : -1) * (20 + i * 9)} s={1.0} />)}
      <Guy ch={HAMID} t={10} x={540} y={2130} s={5.8} look={0.1} expr="panic" keys={[K(0, { la1: -60, la2: -150, ra1: 60, ra2: 150, head: 4 })]} mod={(tt, p) => p} />
    </Svg>
    <div dir="rtl" style={{ position: "absolute", left: 20, right: 20, top: 560, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 168, lineHeight: 1.2, color: "#fff",
      WebkitTextStroke: `20px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.5)" }}>
      <div>خدام بزاف…</div>
      <div><span style={{ background: ROSE, color: GOLD, padding: "0 40px", borderRadius: 30, border: `10px solid ${INK}` }}>وزيرو درهم!</span></div>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
