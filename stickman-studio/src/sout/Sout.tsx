import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT } from "../almokalama/lib";
import { Car, Calendar, Coin, Jar } from "../salary/Props";
import { Wrench, Lift } from "../achra/Props";
import { CafeTable, Lights } from "../sahab/Props";
import { Moon, Stars, NightCity } from "../tasleef/Props";
import { ThoughtCloud } from "../kennach/Props";
import { LaughBubble } from "../karrossa/Props";
import { Notebook } from "../alf/Props";
import { BigX } from "../tayha/Props";
import { AMBER, CORAL, CREAM, Chalkboard, GREASE, GarageSign, HangBulb, NIGHT, NIGHT2, Pegboard, SKY, Spark, TEAL, TEAL2, TeaGlass, Tire, VIOLET, WallMirror } from "./Props";

/** «الصوت» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps.
 *  Psychology: the negative friend… and the day you hear his voice coming out of your own mouth. */
export const SOUT_DURATION = 40 * FPS;
const A = "sout";
const SFXDIR = "almokalama";
const CAP_Y = 1690;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const ANAS: Ch = { shirt: TEAL, pants: "#1d2b4f", acc: ["hair"] };
const RACH: Ch = { shirt: CORAL, pants: "#3b2433", acc: ["cap", "mustache"] };
const KID: Ch = { shirt: AMBER, pants: "#2f3e75", acc: ["hood"] };
const C1: Ch = { shirt: VIOLET, pants: "#2b2240", acc: ["glasses"] };
const C2: Ch = { shirt: "#2f6fd6", pants: "#1d2b4f", acc: ["beard"] };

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
const HUSH = { ra1: 30, ra2: 150, la1: -15, la2: 10, head: 4 };
const MOUTH = { la1: -30, la2: -150, ra1: 30, ra2: 150, head: 6, lean: 4 };
const OFFER = { ra1: 80, ra2: -10, la1: -20, la2: 10, lean: 8 };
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

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; rot?: number; until?: number; bg?: string; children: React.ReactNode }> = ({ sec, at, x, y, size, color = AMBER, rot = -4, until, bg, children }) => {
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

/** spiky shout bubble (svg) */
const Shout: React.FC<{ x: number; y: number; s: number; text: string; fill?: string; color?: string; size?: number; w?: number }> = ({ x, y, s, text, fill = "#fff", color = CORAL, size = 80, w = 330 }) => {
  if (s <= 0) return null;
  const n = 18;
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2;
    const r = i % 2 ? 1 : 1.18;
    return `${Math.cos(a) * w * r},${Math.sin(a) * 120 * r}`;
  }).join(" ");
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <polygon points={pts} fill={fill} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <text y={size * 0.33} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={size} fill={color} stroke={INK} strokeWidth={6} paintOrder="stroke" direction="rtl">{text}</text>
    </g>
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

/** NEW transition: a garage roller shutter slams down and rolls up */
const ShutterCut: React.FC<{ at: number; dur?: number; c?: string }> = ({ at, dur = 0.6, c = "#8d99a6" }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d < dur / 2 ? Easing.bezier(0.7, 0, 0.9, 0.6)(d / (dur / 2)) : 1 - Easing.bezier(0.4, 0, 0.3, 1)((d - dur / 2) / (dur / 2));
  const h = k * H;
  return (
    <Svg>
      <rect x={0} y={0} width={W} height={h} fill={c} />
      {Array.from({ length: Math.ceil(h / 64) }, (_, i) => <rect key={i} x={0} y={h - 64 - i * 64} width={W} height={10} fill="#5f6a75" />)}
      <rect x={0} y={h - 30} width={W} height={30} fill={AMBER} stroke={INK} strokeWidth={6} />
    </Svg>
  );
};

/** NEW transition: a ring of echo-letters "ما غاديش" swirls across the frame */
const EchoSwirl: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.7 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d / dur;
  const cover = Math.sin(k * Math.PI);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: GREASE, opacity: cover * 0.92 }} />
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} dir="rtl" style={{ position: "absolute", left: 540, top: 960, transform: `translate(-50%,-50%) rotate(${i * 40 + k * 260}deg) translateY(${-200 - i * 70}px) scale(${0.6 + cover * 0.8})`,
          fontFamily: FONT_AR.title, fontSize: 90, color: i % 2 ? CORAL : "#fff", WebkitTextStroke: `9px ${INK}`, paintOrder: "stroke fill", whiteSpace: "nowrap", opacity: cover }}>ما غاديش</div>
      ))}
    </AbsoluteFill>
  );
};

/* ---------- sets ---------- */
const GarageIn: React.FC<{ w: number; G: number; sec: number; night?: number; sign?: string }> = ({ w, G, sec, night = 0, sign }) => (
  <g>
    <defs>
      <linearGradient id={`gwall${w}${night}`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={night ? "#0f3640" : "#1e8f88"} />
        <stop offset="1" stopColor={night ? "#0a222b" : TEAL2} />
      </linearGradient>
    </defs>
    <rect x={-300} y={-300} width={w + 600} height={G + 300} fill={`url(#gwall${w}${night})`} />
    {Array.from({ length: Math.ceil((w + 600) / 180) }, (_, i) => <rect key={i} x={-300 + i * 180} y={-300} width={8} height={G + 300} fill="#000" opacity={0.08} />)}
    <rect x={-300} y={G - 260} width={w + 600} height={30} fill={AMBER} opacity={0.85} />
    <Pegboard x={w * 0.5 - 300} y={G - 760} w={600} h={330} />
    {sign && <GarageSign x={w * 0.5} y={G - 1000} s={0.8} text={sign} sec={sec} />}
    <HangBulb x={w * 0.22} y={-40} len={260} sec={sec} on={1} />
    <HangBulb x={w * 0.8} y={-40} len={200} sec={sec + 1} on={1} />
    <rect x={-300} y={G} width={w + 600} height={900} fill={night ? "#1b2328" : "#3a4248"} />
    <ellipse cx={w * 0.6} cy={G + 120} rx={180} ry={30} fill="#000" opacity={0.25} />
    <rect x={-300} y={G} width={w + 600} height={16} fill={INK} />
  </g>
);

const CafeNight: React.FC<{ w: number; G: number; sec: number }> = ({ w, G, sec }) => (
  <g>
    <rect x={-300} y={-300} width={w + 600} height={G + 300} fill={NIGHT} />
    <Stars sec={sec} n={40} h={700} />
    <Moon x={w - 400} y={330} r={80} />
    <NightCity y={G - 300} w={w + 600} x0={-300} sec={sec} tint={NIGHT2} seed={7} />
    <rect x={-300} y={G - 320} width={w + 600} height={320} fill="#2c1f3a" stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.ceil((w + 600) / 140) }, (_, i) => (
      <path key={i} d={`M${-300 + i * 140},${G - 320} l140,0 l0,60 q-70,40 -140,0 Z`} fill={i % 2 ? CORAL : CREAM} stroke={INK} strokeWidth={5} />
    ))}
    <text x={w / 2} y={G - 200} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={70} fill={AMBER} direction="rtl" opacity={0.9}>مقهى الحومة</text>
    <Lights x1={-40} x2={w + 40} y={G - 430} sag={60} on={1} t={sec * 30} n={14} />
    <rect x={-300} y={G} width={w + 600} height={900} fill="#2a2433" />
    {Array.from({ length: Math.ceil((w + 600) / 100) }, (_, i) => <rect key={i} x={-300 + i * 100} y={G} width={50} height={900} fill="#000" opacity={0.08} />)}
    <rect x={-300} y={G} width={w + 600} height={14} fill={INK} />
  </g>
);

const Street: React.FC<{ w: number; G: number; sec: number }> = ({ w, G, sec }) => (
  <g>
    <defs>
      <linearGradient id="dsky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#56b8f0" /><stop offset="1" stopColor="#c8ecff" /></linearGradient>
    </defs>
    <rect x={-300} y={-300} width={w + 600} height={G + 300} fill="url(#dsky)" />
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={((i * 520 + sec * 30) % (w + 600)) - 200} cy={200 + i * 120} rx={150} ry={44} fill="#fff" opacity={0.9} />
    ))}
    {Array.from({ length: Math.ceil((w + 600) / 300) }, (_, i) => (
      <rect key={i} x={-300 + i * 300} y={G - 900 - (i % 3) * 80} width={300} height={900 + (i % 3) * 80} fill={["#f2c6a0", "#e9a07a", "#f7dcc0"][i % 3]} stroke={INK} strokeWidth={6} />
    ))}
    <rect x={-300} y={G} width={w + 600} height={60} fill="#b9b2a6" stroke={INK} strokeWidth={6} />
    <rect x={-300} y={G + 60} width={w + 600} height={900} fill="#4a4f57" />
    {Array.from({ length: Math.ceil((w + 600) / 220) }, (_, i) => <rect key={i} x={-300 + i * 220} y={G + 200} width={110} height={14} fill="#fff" opacity={0.7} />)}
  </g>
);

/* ======================= A. HOOK 0–2.9 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  const sw = sec > 1.1;
  const echoes = ["ما غاديش تنجح", "خرايف", "ضيعان الوقت", "ما عندك زهر"];
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 2.9], [960, 930])} z={kf(sec, [0, 0.2, 1.1, 1.2, 2.9], [1.5, 1.0, 1.05, 1.15, 1.22], OUT)} sec={sec} r={sw ? kf(sec, [1.1, 1.2], [3, -2]) : 0}
        shake={sec < 0.35 || (sec > 1.1 && sec < 1.4) ? 18 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={sw ? NIGHT : CORAL} />
          <Rays sec={sec} a="#000" b="#fff" o={0.08} cy={900} />
          {!sw && (
            <g>
              <Guy ch={RACH} t={t} x={560} y={1640} s={4.4} facing={-1} look={1} expr="evil" talk={talkIn([[0, 1.05]])}
                keys={[K(0, { ...POINT, ra1: 70, head: -6 }), K(0.25, { ...POINT, ra1: 92 }, SNAP)]}
                mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 2.4) * 6 })} />
              <BigX x={kf(sec, [0.25, 0.45], [800, 820], OUT)} y={520} s={pop(sec, 0.3) * 1.3} r={-8} />
            </g>
          )}
          {sw && (
            <g>
              {echoes.map((e, i) => {
                const d = sec - 1.1 - i * 0.12;
                if (d < 0) return null;
                const ang = i * 1.6 + 0.6;
                return (
                  <text key={i} x={540 + Math.cos(ang) * (260 + d * 160)} y={720 + Math.sin(ang) * (300 + d * 120)} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={70}
                    fill={i % 2 ? AMBER : CORAL} stroke={INK} strokeWidth={8} paintOrder="stroke" direction="rtl" opacity={kf(d, [0, 0.1], [0, 0.85])} transform={`rotate(${(i % 2 ? 1 : -1) * 8} 540 900)`}>{e}</text>
                );
              })}
              <Guy ch={ANAS} t={t} x={540} y={1540} s={4.4} look={kf(sec, [1.1, 2.9], [0, 0.6])} expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.9, "worried"]])}
                keys={[K(1.1, { ...SHOCK, head: -4 }), K(1.9, { ...SHOCK, head: 6 }), K(2.3, { la1: -60, la2: -110, ra1: 60, ra2: 110, head: 8 })]}
                mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 2.2) * 4 })} />
            </g>
          )}
        </Svg>
      </Cam>
      <Slam sec={sec} at={0.05} x={540} y={250} size={150} color="#fff" rot={-4} bg={GREASE} until={1.12}>ما غاديش تنجح!</Slam>
      <Slam sec={sec} at={1.15} x={540} y={250} size={104} color={AMBER} rot={3}>شحال من مرة سمعتيها؟</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. ANAS IN THE GARAGE 2.9–5.6 ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 2.9;
  const G = 1450;
  const cloud = kf(g, [4.25, 4.55], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [2.9, 4.2, 5.6], [380, 520, 600])} cy={kf(g, [2.9, 5.6], [1080, 960])} z={kf(g, [2.9, 3.6, 5.6], [1.35, 1.08, 1.02], OUT)} sec={sec}>
        <Svg>
          <GarageIn w={W} G={G} sec={sec} />
          <Lift x={640} y={G} h={kf(g, [2.9, 3.5], [200, 330], OUT)}>
            <Car x={0} y={-58} s={1.15} color="#e8e1d3" wheel={g * 120} />
          </Lift>
          <Tire x={940} y={G - 30} s={0.9} />
          <Tire x={940} y={G - 90} s={0.9} />
          <Guy ch={ANAS} t={t} x={300} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.9}
            expr={(tt) => pick<Expr>(tt / 30 + 2.9, [[0, "focus"], [4.25, "happy"]])}
            keys={[K(0, { ra1: 150, ra2: -30, la1: -40, la2: -20, head: -14 }), K(0.3, { ra1: 165, ra2: -50, head: -14 }), K(0.6, { ra1: 150, ra2: -20, head: -14 }), K(0.9, { ra1: 165, ra2: -50, head: -14 }),
              K(1.35, { la1: -30, la2: -20, ra1: 30, ra2: 20, head: -4 }, SNAP), K(1.6, { ra1: 30, ra2: 140, la1: 20, la2: 80, head: -12 })]}>
            {(j) => <Wrench x={j.rHand[0]} y={j.rHand[1]} s={0.7} r={g < 4.25 ? -30 + Math.sin(g * 18) * 20 : 30} />}
          </Guy>
          <Spark x={520} y={G - 420} sec={sec} on={g < 4.2 ? 1 : 0} />
          <ThoughtCloud x={720} y={520} s={cloud} w={300} h={230} fill={CREAM} tailX={-300} tailY={330}>
            <g transform="translate(0 30) scale(0.32)">
              <rect x={-420} y={-760} width={840} height={760} fill="#dfe5ea" stroke={INK} strokeWidth={14} />
              <rect x={-340} y={-560} width={680} height={560} fill="#20262f" stroke={INK} strokeWidth={10} />
              <rect x={-440} y={-900} width={880} height={160} rx={20} fill={GREASE} stroke={INK} strokeWidth={14} />
              <text y={-790} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={110} fill={AMBER} direction="rtl">كراج أنس</text>
            </g>
          </ThoughtCloud>
        </Svg>
      </Cam>
      <NameTag sec={g} at={2.98} text="أنس" c={TEAL} x={300} y={330} />
    </AbsoluteFill>
  );
};

/* ======================= C. THE CAFÉ 5.6–7.9 ======================= */
const CafeScene: React.FC<{ g: number; t: number; sec: number; rExpr: (tt: number) => Expr; aExpr: (tt: number) => Expr; rKeys: ReturnType<typeof K>[]; aKeys: ReturnType<typeof K>[]; rTalk?: (tt: number) => boolean; aTalk?: (tt: number) => boolean; children?: React.ReactNode; G: number; anasOpacity?: number; empty?: boolean }> = ({
  g, t, sec, rExpr, aExpr, rKeys, aKeys, rTalk, aTalk, children, G, anasOpacity = 1, empty,
}) => (
  <>
    <CafeNight w={W} G={G} sec={sec} />
    {!empty && (
      <Guy ch={ANAS} t={t} x={300} y={groundY(1.8, G + 20) + 40} s={1.8} facing={1} look={0.8} seed={2} expr={aExpr} talk={aTalk} base={SIT} keys={aKeys} opacity={anasOpacity} />
    )}
    {empty && (
      <g>
        <rect x={230} y={G - 210} width={120} height={20} rx={6} fill="#6b4a33" stroke={INK} strokeWidth={5} />
        <rect x={236} y={G - 190} width={14} height={190} fill="#6b4a33" stroke={INK} strokeWidth={4} />
        <rect x={330} y={G - 190} width={14} height={190} fill="#6b4a33" stroke={INK} strokeWidth={4} />
      </g>
    )}
    <Guy ch={RACH} t={t} x={790} y={groundY(1.8, G + 20) + 40} s={1.8} facing={-1} look={0.8} seed={6} expr={rExpr} talk={rTalk} base={SIT} keys={rKeys} />
    <CafeTable x={545} y={G} s={1.05} />
    <TeaGlass x={490} y={G - 218} s={0.8} steam={1} sec={g} />
    <TeaGlass x={600} y={G - 218} s={0.8} steam={1} sec={g + 1} />
    {children}
  </>
);

const SC: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 5.6;
  const G = 1420;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [5.6, 7.9], [540, 600])} cy={kf(g, [5.6, 6.6, 7.9], [700, 1050, 1080])} z={kf(g, [5.6, 6.6, 7.9], [1.2, 1.05, 1.15], OUT)} sec={sec}>
        <Svg>
          <CafeScene g={g} t={t} sec={sec} G={G}
            aExpr={() => "happy"} rExpr={(tt) => pick<Expr>(tt / 30 + 5.6, [[0, "neutral"], [6.6, "evil"]])}
            aKeys={[K(0, { ra1: 60, ra2: 80 }), K(0.6, { ra1: 70, ra2: 100 })]} rKeys={[K(0, { la1: -40, la2: -60 }), K(1.0, { la1: -40, la2: -60 }), K(1.2, { la1: -90, la2: -20, head: -8 }, SNAP)]} />
        </Svg>
      </Cam>
      <NameTag sec={g} at={6.62} text="رشيد" c={CORAL} x={790} y={420} />
    </AbsoluteFill>
  );
};

/* ======================= D. "KHRAYEF" 7.9–11.45 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 7.9;
  const G = 1420;
  const cloud = kf(g, [7.95, 8.2], [0, 1], OUT) * (g < 9.0 ? 1 : 0);
  const crack = g >= 9.0;
  const shards = Array.from({ length: 10 }, (_, i) => {
    const d = Math.max(0, g - 9.0);
    return { x: 360 + (i % 5) * 40 + (i % 2 ? 1 : -1) * d * (260 + i * 30), y: 560 + Math.floor(i / 5) * 50 - d * 200 + d * d * 700, r: d * (200 + i * 40), i };
  });
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [7.9, 9.0, 9.2, 11.45], [700, 700, 560, 480])} cy={kf(g, [7.9, 9.0, 11.45], [980, 960, 900])} z={kf(g, [7.9, 8.1, 9.0, 9.15, 11.45], [1.05, 1.3, 1.32, 1.1, 1.2], OUT)} sec={sec}
        r={kf(g, [9.0, 9.15, 9.5], [0, -4, -2])} shake={g > 9.0 && g < 9.35 ? 14 : 0}>
        <Svg>
          <CafeScene g={g} t={t} sec={sec} G={G}
            aExpr={(tt) => pick<Expr>(tt / 30 + 7.9, [[0, "happy"], [8.3, "worried"], [9.1, "sad"]])}
            rExpr={(tt) => pick<Expr>(tt / 30 + 7.9, [[0, "angry"], [9.13, "evil"]])}
            rTalk={talkIn([[0.05, 3.28]])}
            aKeys={[K(0, { ra1: 70, ra2: 100 }), K(1.2, { ra1: 30, ra2: 10, head: 18, lean: 10 }, SNAP)]}
            rKeys={[K(0, { la1: -90, la2: -20 }), K(0.15, { la1: -120, la2: -10, lean: -8 }, SNAP), K(0.5, { la1: -60, la2: -90, lean: -4 }), K(1.2, { la1: -95, la2: 0, ra1: 30, ra2: 140, head: -6 }, SNAP),
              K(2.2, { la1: -50, la2: -100, ra1: 50, ra2: 100, head: -10 }), K(2.7, { la1: -95, la2: 0, head: -4 }, SNAP)]}>
            <ThoughtCloud x={430} y={620} s={cloud} w={260} h={200} fill={CREAM} tailX={-120} tailY={300}>
              <text y={30} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={70} fill={TEAL2} direction="rtl">كراج أنس</text>
            </ThoughtCloud>
            {crack && shards.map((s) => (
              <rect key={s.i} x={s.x} y={s.y} width={36} height={24} fill={s.i % 2 ? CREAM : "#e6d7bb"} stroke={INK} strokeWidth={4} transform={`rotate(${s.r} ${s.x + 30} ${s.y + 20})`} opacity={kf(g, [9.4, 9.8], [1, 0])} />
            ))}
            <Shout x={700} y={560} s={g < 9.13 ? pop(g, 7.98) : 0} text="خرايف!" size={96} w={260} />
            {g > 9.2 && [0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${260 + i * 200} ${480 - (i % 2) * 60}) scale(${pop(g, 9.2 + i * 0.5) * 0.8})`}>
                <circle r={86} fill={i === 1 ? AMBER : "#fff"} stroke={INK} strokeWidth={7} />
                <text y={22} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={52} fill={INK} direction="rtl">{["فلوس؟", "زهر؟", "0 DH"][i]}</text>
                <line x1={-60} y1={-60} x2={60} y2={60} stroke={CORAL} strokeWidth={12} strokeLinecap="round" opacity={kf(g, [9.5 + i * 0.5, 9.6 + i * 0.5], [0, 1])} />
              </g>
            ))}
          </CafeScene>
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= E. SAVING COINS 11.45–14.35 ======================= */
const SE: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 11.45;
  const G = 1440;
  const WW = 1900;
  const fill = kf(g, [11.6, 14.3], [0.05, 0.75]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [11.45, 13.1, 13.4, 14.35], [480, 520, 1380, 1420], OUT)} cy={kf(g, [11.45, 14.35], [1020, 980])} z={kf(g, [11.45, 12.0, 14.35], [1.25, 1.06, 1.1], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <GarageIn w={WW} G={G} sec={sec} night={1} />
          <Calendar x={260} y={420} s={1.1} page={kf(g, [11.5, 14.3], [0, 5.9])} />
          <Guy ch={ANAS} t={t} x={430} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.6} expr="focus"
            keys={[K(0, { ra1: 60, ra2: -20 }), ...Array.from({ length: 6 }, (_, i) => K(0.15 + i * 0.4, { ra1: i % 2 ? 60 : 100, ra2: i % 2 ? -20 : -60, head: 10 }, SNAP))]}>
            {(j) => g < 14 && <Coin x={j.rHand[0] + 10} y={j.rHand[1] - 10} s={0.6} r={g * 200} />}
          </Guy>
          <Jar x={680} y={G - 10} s={1.1} fill={fill} glow={0.4} label="الكراج" />
          {Array.from({ length: 6 }, (_, i) => {
            const at = 11.6 + i * 0.4;
            const d = g - at;
            if (d < 0 || d > 0.35) return null;
            return <Coin key={i} x={kf(d, [0, 0.35], [600, 680])} y={kf(d, [0, 0.35], [1080, 1160], Easing.in(Easing.quad))} s={0.55} r={d * 600} />;
          })}
          {/* Rashid laughing in the café window on the right */}
          <rect x={1080} y={G - 900} width={720} height={900} fill={NIGHT} stroke={INK} strokeWidth={10} />
          <Lights x1={1090} x2={1790} y={G - 820} sag={40} on={1} t={sec * 30} n={8} />
          <Guy ch={RACH} t={t} x={1430} y={groundY(1.9, G + 20)} s={1.9} facing={-1} look={0.4} seed={6} expr="happy" talk={talkIn([[1.7, 2.8]])}
            keys={[K(0, LAUGH)]} mod={(tt, p) => ({ ...p, y: p.y + Math.abs(Math.sin(tt * 0.6)) * -14, head: p.head + Math.sin(tt * 0.6) * 6 })} />
          {[0, 1, 2].map((i) => {
            const at = 13.2 + i * 0.25;
            return g > at && <LaughBubble key={i} x={1250 + i * 230} y={700 - i * 90} s={pop(g, at) * 1.4} r={(i - 1) * 10} text="هههه" />;
          })}
        </WideSvg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= F. NIGHT CLASS 14.35–17.0 ======================= */
const SF: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 14.35;
  const G = 1450;
  const rIn = kf(g, [15.8, 16.05], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [14.35, 15.8, 17.0], [520, 560, 600])} cy={kf(g, [14.35, 15.8, 17.0], [820, 940, 960])} z={kf(g, [14.35, 15.0, 15.8, 15.95, 17.0], [1.3, 1.1, 1.1, 1.22, 1.25], OUT)} sec={sec}
        shake={g > 15.85 && g < 16.1 ? 12 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#1d3a4a" />
          <rect x={-300} y={G - 200} width={W + 600} height={200} fill="#163040" />
          <Chalkboard x={560} y={520} s={1} k={kf(g, [14.4, 15.8], [0, 1])} />
          <HangBulb x={180} y={-60} len={200} sec={sec} c="#9be7ff" />
          {[300, 800].map((x, i) => (
            <g key={i}>
              <rect x={x - 150} y={G - 230} width={300} height={24} rx={6} fill="#a26a3e" stroke={INK} strokeWidth={6} />
              <rect x={x - 130} y={G - 206} width={18} height={206} fill="#7a4d2b" stroke={INK} strokeWidth={4} />
              <rect x={x + 112} y={G - 206} width={18} height={206} fill="#7a4d2b" stroke={INK} strokeWidth={4} />
            </g>
          ))}
          <Guy ch={C1} t={t} x={800} y={groundY(1.6, G + 20) + 40} s={1.6} facing={-1} look={0.2} seed={3} expr="focus" base={SIT} keys={[K(0, { ra1: 60, ra2: 60 })]} />
          <Guy ch={ANAS} t={t} x={300} y={groundY(1.8, G + 20) + 40} s={1.8} facing={1} look={-0.2} expr={(tt) => pick<Expr>(tt / 30 + 14.35, [[0, "focus"], [15.9, "sad"]])} base={SIT}
            keys={[K(0, { ra1: 60, ra2: 70, head: -12 }), ...Array.from({ length: 4 }, (_, i) => K(0.2 + i * 0.3, { ra1: i % 2 ? 66 : 56, ra2: 70, head: -12 })), K(1.55, { ra1: 30, ra2: 20, head: 14, lean: 10 }, SNAP)]} />
          <Notebook x={360} y={G - 250} s={0.6} r={-6} lines={Math.floor(kf(g, [14.4, 15.7], [1, 6]))} />
          {/* Rashid pops in from a phone-call style bubble */}
          {rIn > 0 && (
            <g transform={`translate(780 640) scale(${rIn})`}>
              <circle r={230} fill={CORAL} stroke={INK} strokeWidth={10} />
              <clipPath id="rclip"><circle r={220} /></clipPath>
              <g clipPath="url(#rclip)">
                <Guy ch={RACH} t={t} x={0} y={400} s={2.6} facing={-1} look={1} seed={6} expr="evil" talk={talkIn([[1.5, 2.5]])} keys={[K(0, LAUGH)]} />
              </g>
            </g>
          )}
        </Svg>
      </Cam>
      <Slam sec={g} at={15.9} x={540} y={250} size={130} color={CORAL} rot={-3} bg={GREASE}>ضيعان الوقت!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= G. SILENCE 17.0–19.5 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 17.0;
  const G = 1420;
  const WW = 1700;
  // first half: Anas at the café hushes and walks away; second half: alone in the garage at night, working
  const part2 = g >= 18.2;
  return (
    <AbsoluteFill>
      {!part2 ? (
        <Cam cx={kf(g, [17.0, 18.2], [540, 420])} cy={kf(g, [17.0, 18.2], [900, 960])} z={kf(g, [17.0, 17.3, 18.2], [1.35, 1.2, 1.12], OUT)} sec={sec}>
          <Svg>
            <CafeNight w={W} G={G} sec={sec} />
            <Guy ch={RACH} t={t} x={790} y={groundY(1.8, G + 20) + 40} s={1.8} facing={-1} seed={6} look={kf(g, [17.5, 18.1], [0.8, -0.4])} expr={(tt) => pick<Expr>(tt / 30 + 17, [[0, "happy"], [17.6, "shock"]])} base={SIT}
              keys={[K(0, LAUGH), K(0.6, { la1: -30, la2: -20, ra1: 30, ra2: 20 }, SNAP)]} />
            <CafeTable x={545} y={G} s={1.05} />
            <TeaGlass x={600} y={G - 218} s={0.8} />
            <Guy ch={ANAS} t={t} x={300} y={groundY(1.85, G + 20)} s={1.85} facing={(tt) => (tt / 30 < 0.6 ? 1 : -1)} look={0.6} expr={(tt) => pick<Expr>(tt / 30 + 17, [[0, "neutral"], [17.6, "focus"]])}
              keys={[K(0, HUSH), K(0.6, HUSH), K(0.7, { x: 300 }), K(1.2, { x: 60 })]}
              mod={(tt, p) => (tt / 30 > 0.62 ? { ...p, ...walkCycle(tt, 0.4) } : breathe(tt, p, 1))} />
          </Svg>
        </Cam>
      ) : (
        <Cam cx={kf(g, [18.2, 19.5], [700, 760])} cy={kf(g, [18.2, 19.5], [1000, 940])} z={kf(g, [18.2, 19.5], [1.08, 1.2])} ww={WW} sec={sec}>
          <WideSvg w={WW}>
            <GarageIn w={WW} G={G} sec={sec} night={1} />
            <Moon x={300} y={300} r={70} />
            <Lift x={980} y={G} h={300}>
              <Car x={0} y={-58} s={1.15} color="#5aa9e6" wheel={g * 200} />
            </Lift>
            <Guy ch={ANAS} t={t} x={600} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.9} expr="focus"
              keys={[K(0, { ra1: 160, ra2: -30, la1: -150, la2: 20, head: -16 }), K(0.3, { ra1: 170, ra2: -60, head: -16 }), K(0.6, { ra1: 160, ra2: -30, head: -16 }), K(0.9, { ra1: 170, ra2: -60, head: -16 }), K(1.2, { ra1: 160, ra2: -30, head: -16 })]}>
              {(j) => <Wrench x={j.rHand[0]} y={j.rHand[1]} s={0.7} r={-40 + Math.sin(g * 16) * 25} />}
            </Guy>
            <Spark x={820} y={G - 420} sec={sec} on={1} />
          </WideSvg>
        </Cam>
      )}
      <Slam sec={g} at={18.2} x={540} y={300} size={120} color="#fff" rot={-2} bg={TEAL2}>فالسكات…</Slam>
    </AbsoluteFill>
  );
};

/* ======================= H. ONE YEAR LATER (street) 19.5–22.85 ======================= */
const SH: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 19.5;
  const G = 1380;
  const WW = 2000;
  const shut = kf(g, [20.6, 21.4], [1, 0], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [19.5, 20.5, 21.5, 22.85], [420, 700, 760, 1100], OUT)} cy={kf(g, [19.5, 20.5, 22.85], [800, 900, 960])} z={kf(g, [19.5, 20.5, 22.85], [1.25, 1.0, 1.05], OUT)} ww={WW} sec={sec}>
        <WideSvg w={WW}>
          <Street w={WW} G={G} sec={sec} />
          <Calendar x={260} y={kf(g, [19.5, 19.8], [-200, 520], OUT)} s={1.4} page={kf(g, [19.55, 20.6], [0, 11.99])} label={g > 20.6 ? "عام من بعد" : undefined} />
          {/* garage front */}
          <g transform={`translate(760 ${G})`}>
            <rect x={-420} y={-760} width={840} height={760} fill="#e8e1d3" stroke={INK} strokeWidth={10} />
            <rect x={-340} y={-600} width={680} height={600} fill="#22303a" stroke={INK} strokeWidth={8} />
            <rect x={-340} y={-600} width={680} height={600 * shut} fill="#8d99a6" stroke={INK} strokeWidth={6} />
            {Array.from({ length: Math.floor(15 * shut) }, (_, i) => <line key={i} x1={-340} y1={-580 + i * 40} x2={340} y2={-580 + i * 40} stroke="#5f6a75" strokeWidth={7} />)}
            {shut < 0.6 && <HangBulb x={0} y={-600} len={100} sec={sec} />}
          </g>
          <GarageSign x={760} y={G - 860} s={1} text="كراج أنس" on={kf(g, [20.6, 21.0], [0, 1])} sec={g} />
          <Guy ch={ANAS} t={t} x={760} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.6} opacity={kf(g, [21.0, 21.2], [0, 1])}
            expr="happy" keys={[K(0, CHEER), K(1.8, CHEER), K(2.1, { ra1: 90, ra2: -40, la1: -20, la2: 10 }, SNAP)]} />
          {/* customers & cars arriving */}
          <Car x={kf(g, [21.4, 22.2], [2300, 1450], OUT)} y={G + 100} s={1.3} color={CORAL} wheel={-g * 400} />
          <Guy ch={C2} t={t} x={kf(g, [21.6, 22.6], [2200, 1700])} y={groundY(1.8, G + 20)} s={1.8} facing={-1} seed={4} expr="happy" look={0.8} keys={[K(0, {})]} mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.34) })} />
          <Guy ch={C1} t={t} x={kf(g, [21.9, 22.85], [2300, 1880])} y={groundY(1.7, G + 20)} s={1.7} facing={-1} seed={8} expr="neutral" look={0.8} keys={[K(0, {})]} mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.34) })} />
        </WideSvg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= I. THE KID 22.85–25.95 ======================= */
const GarageDuo: React.FC<{ g: number; t: number; sec: number; G: number; kidX: number; kidExpr: (tt: number) => Expr; anasExpr: (tt: number) => Expr; anasKeys: ReturnType<typeof K>[]; kidKeys: ReturnType<typeof K>[]; anasTalk?: (tt: number) => boolean; kidTalk?: (tt: number) => boolean; kidMod?: (tt: number, p: Pose) => Pose; children?: (j: any, h: any) => React.ReactNode; kidChildren?: (j: any, h: any) => React.ReactNode }> = ({
  g, t, sec, G, kidX, kidExpr, anasExpr, anasKeys, kidKeys, anasTalk, kidTalk, kidMod, children, kidChildren,
}) => (
  <>
    <GarageIn w={W} G={G} sec={sec} sign="كراج أنس" />
    <Car x={200} y={G - 50} s={1.1} color="#5aa9e6" />
    <Guy ch={ANAS} t={t} x={330} y={groundY(1.9, G + 20)} s={1.9} facing={1} look={0.8} expr={anasExpr} talk={anasTalk} keys={anasKeys}>{children}</Guy>
    <Guy ch={KID} t={t} x={kidX} y={groundY(1.35, G + 20)} s={1.35} facing={-1} seed={9} look={0.8} expr={kidExpr} talk={kidTalk} keys={kidKeys} mod={kidMod}>{kidChildren}</Guy>
  </>
);

const SI: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 22.85;
  const G = 1440;
  const cloud = kf(g, [24.2, 24.5], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [22.85, 24.2, 25.95], [700, 640, 620])} cy={kf(g, [22.85, 24.2, 25.95], [1100, 1000, 980])} z={kf(g, [22.85, 23.6, 25.95], [1.3, 1.08, 1.12], OUT)} sec={sec}>
        <Svg>
          <GarageDuo g={g} t={t} sec={sec} G={G} kidX={kf(g, [22.85, 23.9], [1250, 760], OUT)}
            anasExpr={() => "happy"} kidExpr={(tt) => pick<Expr>(tt / 30 + 22.85, [[0, "worried"], [24.2, "happy"]])}
            anasKeys={[K(0, { ra1: 30, ra2: 20 }), K(0.8, { ra1: 70, ra2: 80, head: 10 })]}
            kidKeys={[K(0, {}), K(1.3, { ra1: 150, ra2: 20, la1: -20, la2: 10 }, SNAP)]} kidTalk={talkIn([[1.35, 2.9]])}
            kidMod={(tt, p) => (tt / 30 < 1.05 ? { ...p, ...walkCycle(tt, 0.4) } : breathe(tt, p, 9))} />
          <ThoughtCloud x={780} y={760} s={cloud * 0.9} w={260} h={200} fill={CREAM} tailX={20} tailY={300}>
            <g transform="translate(0 10)">
              <rect x={-150} y={-90} width={300} height={70} rx={14} fill={GREASE} stroke={INK} strokeWidth={6} />
              <text y={-38} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={40} fill={AMBER} direction="rtl">كراج ديالي</text>
              <Wrench x={0} y={70} s={0.7} r={30} />
            </g>
          </ThoughtCloud>
        </Svg>
      </Cam>
      <NameTag sec={g} at={23.25} until={24.15} text="دري صغير" c={AMBER} x={760} y={560} size={80} />
    </AbsoluteFill>
  );
};

/* ======================= J. THE WORDS 25.95–29.4 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 25.95;
  const G = 1440;
  const hit = g >= 27.96;
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [25.95, 27.9, 28.0, 29.4], [540, 460, 520, 600], OUT)} cy={kf(g, [25.95, 27.9, 29.4], [980, 880, 960])} z={kf(g, [25.95, 27.9, 28.0, 29.4], [1.1, 1.45, 1.25, 1.3], OUT)} sec={sec}
        r={hit ? kf(g, [27.96, 28.1], [0, 4]) : 0} shake={hit && g < 28.3 ? 14 : 0}>
        <Svg>
          <GarageDuo g={g} t={t} sec={sec} G={G} kidX={760}
            anasExpr={(tt) => pick<Expr>(tt / 30 + 25.95, [[0, "happy"], [27.0, "evil"]])}
            kidExpr={(tt) => pick<Expr>(tt / 30 + 25.95, [[0, "happy"], [28.1, "sad"], [28.8, "cry"]])}
            anasTalk={talkIn([[0.05, 3.13]])}
            anasKeys={[K(0, { ra1: 70, ra2: 80, head: 10 }), K(0.6, LAUGH, SNAP), K(1.6, LAUGH), K(2.0, { ...POINT, ra1: 100 }, SNAP)]}
            kidKeys={[K(0, { ra1: 150, ra2: 20 }), K(2.1, { ra1: 20, ra2: 0, la1: -10, la2: 0, head: 22, lean: 8 }, SNAP)]} />
          {g > 26.6 && g < 27.9 && <LaughBubble x={470} y={700} s={pop(g, 26.6) * 1.3} r={-8} text="هههه" />}
          <Shout x={520} y={520} s={hit ? pop(g, 27.96) : 0} text="ما غاديش تنجح!" size={74} w={380} color={CORAL} />
          {/* the kid's dream cracks */}
          {hit && <BigX x={860} y={880} s={pop(g, 28.4) * 0.8} r={6} />}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= K. FREEZE / MIRROR 29.4–32.05 ======================= */
const SK: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 29.4;
  const morph = kf(g, [30.05, 30.6], [0, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [29.4, 32.05], [960, 900])} z={kf(g, [29.4, 30.05, 30.2, 32.05], [1.0, 1.05, 1.16, 1.24], OUT)} sec={sec} shake={g > 30.05 && g < 30.4 ? 16 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={g < 30.05 ? "#20303a" : "#2a0f1a"} />
          <Rays sec={sec} a={CORAL} b="#000" o={0.12 * morph} cy={900} speed={-8} />
          <WallMirror x={540} y={900} s={1.18} id="soutmirror" glow={morph}>
            <rect x={-320} y={-420} width={640} height={840} fill={g < 30.05 ? "#bfe3ee" : "#f0b8b8"} />
            {/* reflection: Anas, then Rashid's cap & mustache take over */}
            <g opacity={1 - morph}>
              <Guy ch={ANAS} t={t} x={0} y={620} s={3.9} facing={-1} look={0} expr={(tt) => pick<Expr>(tt / 30 + 29.4, [[0, "shock"]])} keys={[K(0, MOUTH)]} mod={(tt, p) => p} />
            </g>
            <g opacity={morph}>
              <Guy ch={RACH} t={t} x={0} y={620} s={3.9} facing={-1} look={0} expr="evil" talk={talkIn([[0.7, 2.4]])} keys={[K(0, LAUGH)]} />
            </g>
          </WallMirror>
          
        </Svg>
      </Cam>
      <Slam sec={g} at={30.05} x={540} y={200} size={110} color="#fff" rot={-3} bg={CORAL}>الصوت ديال رشيد!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= L. THE WRENCH 32.05–34.9 ======================= */
const SL: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 32.05;
  const G = 1440;
  const glow = kf(g, [33.06, 33.5], [0, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [32.05, 33.0, 34.9], [560, 580, 560])} cy={kf(g, [32.05, 33.0, 34.9], [1100, 1060, 1000])} z={kf(g, [32.05, 33.0, 34.9], [1.35, 1.25, 1.12], OUT)} sec={sec}>
        <Svg>
          <GarageDuo g={g} t={t} sec={sec} G={G} kidX={760}
            anasExpr={(tt) => pick<Expr>(tt / 30 + 32.05, [[0, "worried"], [32.6, "happy"]])}
            kidExpr={(tt) => pick<Expr>(tt / 30 + 32.05, [[0, "sad"], [33.2, "shock"], [33.6, "happy"]])}
            anasTalk={talkIn([[1.0, 2.0]])}
            anasKeys={[K(0, { la1: -20, la2: 10, ra1: 20, ra2: 10, head: 14 }), K(0.5, { ...OFFER, ra1: 70 }, SNAP), K(1.0, { ...OFFER, ra1: 82 })]}
            kidKeys={[K(0, { ra1: 20, ra2: 0, head: 22, lean: 8 }), K(1.2, { ra1: 20, ra2: 0, head: 22, lean: 8 }), K(1.4, { la1: -80, la2: -10, head: -6 }, SNAP), K(2.0, CHEER, SNAP)]}
            children={(j) => g < 33.4 ? <Wrench x={j.rHand[0] + 10} y={j.rHand[1]} s={0.75} r={80} /> : null}
            kidChildren={(j) => g >= 33.4 ? <Wrench x={j.lHand[0]} y={j.lHand[1] - 20} s={0.75} r={-20} /> : null} />
          {glow > 0 && <circle cx={720} cy={900} r={220 * glow} fill={AMBER} opacity={0.18 * glow} />}
          <Spark x={720} y={820} sec={sec} on={glow} seed={2} />
        </Svg>
      </Cam>
      <Slam sec={g} at={33.1} x={540} y={280} size={120} color={AMBER} rot={-3} bg={TEAL2}>يالاه، نعلمك!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= M. MESSAGE 34.9–40 ======================= */
const SM: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 34.9;
  const G = 1380;
  const split = kf(g, [36.9, 37.3], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(g, [34.9, 40], [1080, 1060])} z={kf(g, [34.9, 35.4, 40], [1.4, 1.2, 1.28], OUT)} sec={sec}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={NIGHT} />
          <Rays sec={sec} a={TEAL2} b={NIGHT} o={0.5} cy={850} speed={-10} />
          <circle cx={540} cy={860} r={420} fill={AMBER} opacity={0.08} />
          {/* café chair, empty, on the left (the negative voice left behind) */}
          <g>
            <Guy ch={RACH} t={t} x={260} y={groundY(1.8, G + 20)} s={1.8} facing={1} seed={6} look={0.6} expr="evil" keys={[K(0, LAUGH)]} opacity={kf(g, [34.9, 35.3], [1, 0.9]) * (1 - split)} />
            <Guy ch={ANAS} t={t} x={540} y={groundY(1.9, G + 20)} s={1.9} facing={-1} look={0.6} expr={(tt) => pick<Expr>(tt / 30 + 34.9, [[0, "worried"], [36.9, "relief"]])}
              keys={[K(0, HUSH), K(2.0, HUSH), K(2.2, { la1: -20, la2: 10, ra1: 20, ra2: 10 }, SNAP)]} />
          </g>
          <Guy ch={KID} t={t} x={820} y={groundY(1.35, G + 20)} s={1.35} facing={-1} seed={9} look={0.6} expr="happy" keys={[K(0, CHEER)]}>
            {(j) => <Wrench x={j.lHand[0]} y={j.lHand[1] - 20} s={0.7} r={-20} />}
          </Guy>
          <rect x={-300} y={G} width={W + 600} height={600} fill="#081a22" />
          <rect x={-300} y={G} width={W + 600} height={12} fill={INK} />
        </Svg>
      </Cam>
      <Slam sec={g} at={36.97} x={540} y={300} size={120} color={AMBER} rot={-3} bg={GREASE}>رد البال…</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.9, SA], [2.9, 5.6, SB], [5.6, 7.9, SC], [7.9, 11.45, SD], [11.45, 14.35, SE], [14.35, 17.0, SF], [17.0, 19.5, SG],
  [19.5, 22.85, SH], [22.85, 25.95, SI], [25.95, 29.4, SJ], [29.4, 32.05, SK], [32.05, 34.9, SL], [34.9, 40, SM],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 2.95], ["l3", 5.65], ["l4", 7.95], ["l5", 11.5], ["l6", 14.4], ["l7", 17.05], ["l8", 19.6], ["l9", 22.9], ["l10", 26.0], ["l11", 29.45], ["l12", 32.1], ["l13", 34.95], ["l14", 36.95],
];
const VOD: Record<string, number> = { l1: 2.56, l2: 2.56, l3: 2.17, l4: 3.23, l5: 2.7, l6: 2.42, l7: 2.24, l8: 3.0, l9: 2.81, l10: 3.08, l11: 2.35, l12: 2.0, l13: 1.81, l14: 2.17 };

export const SOUT_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.1, text: "ما غاديش تنجح!", hl: ["تنجح!"], big: true },
  { a: 1.13, b: 2.6, text: "شحال من مرة سمعتيها؟", hl: ["سمعتيها؟"], big: true },
  { a: 2.95, b: 4.18, text: "أنس، ميكانيسيان صغير،", hl: ["أنس،"] },
  { a: 4.21, b: 5.5, text: "كيحلم يحل كراج ديالو.", hl: ["كراج"] },
  { a: 5.65, b: 6.57, text: "وكل ليلة فالقهوة،", hl: ["فالقهوة،"] },
  { a: 6.59, b: 7.8, text: "صاحبو رشيد كيقول ليه:", hl: ["رشيد"] },
  { a: 7.95, b: 9.1, text: "خليك من الخرايف!", hl: ["الخرايف!"], big: true },
  { a: 9.13, b: 11.16, text: "نتا ما عندك لا فلوس، لا زهر.", hl: ["فلوس،", "زهر."] },
  { a: 11.5, b: 13.15, text: "أنس بدا يجمع درهم على درهم…", hl: ["درهم", "درهم…"] },
  { a: 13.18, b: 14.18, text: "ورشيد كيضحك.", hl: ["كيضحك."], big: true },
  { a: 14.4, b: 15.85, text: "تسجل فكورس ديال الليل؟", hl: ["فكورس"] },
  { a: 15.88, b: 16.8, text: "ضيعان الوقت!", hl: ["ضيعان"], big: true },
  { a: 17.05, b: 18.16, text: "نهار، أنس سكت…", hl: ["سكت…"] },
  { a: 18.19, b: 19.27, text: "وخدم فالسكات.", hl: ["فالسكات."], big: true },
  { a: 19.6, b: 21.5, text: "عام من بعد، حل كراج صغير،", hl: ["عام", "كراج"] },
  { a: 21.52, b: 22.58, text: "والكليان بداو كيجيو.", hl: ["والكليان"] },
  { a: 22.9, b: 24.17, text: "حتى نهار، جاه دري:", hl: ["دري:"] },
  { a: 24.2, b: 25.69, text: "بغيت نتعلم ونحل كراج بحالك.", hl: ["نتعلم", "كراج"] },
  { a: 26.0, b: 27.93, text: "وأنس، بلا ما يحس، قال ليه:", hl: ["يحس،"] },
  { a: 27.96, b: 29.06, text: "ما غاديش تنجح!", hl: ["تنجح!"], big: true },
  { a: 29.45, b: 30.0, text: "وتجمد…", hl: ["وتجمد…"], big: true },
  { a: 30.03, b: 31.78, text: "هادي هي الكلمة ديال رشيد!", hl: ["رشيد!"], big: true },
  { a: 32.1, b: 33.03, text: "مد ليه الكلي:", hl: ["الكلي:"] },
  { a: 33.06, b: 34.08, text: "يالاه، نعلمك.", hl: ["نعلمك."], big: true },
  { a: 34.95, b: 36.76, text: "الناس السلبيين ماشي غير حداك…", hl: ["السلبيين"], big: true },
  { a: 36.95, b: 37.7, text: "رد البال…", hl: ["البال…"], big: true },
  { a: 37.73, b: 39.1, text: "لا تولي واحد منهم.", hl: ["تولي", "منهم."], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.05, "sfx/slam", 0.35), S(0.3, "sfx/stamp", 0.35), S(1.1, "sfx/whoosh", 0.3), S(1.15, "sfx/stinger", 0.25), ...[1.15, 1.27, 1.39, 1.51].map((x) => S(x, "sfx/pop", 0.15)),
  S(2.9, "sfx/swish", 0.3), ...[3.0, 3.3, 3.6, 3.9].map((x) => S(x, "sfx/clink", 0.2)), S(2.98, "sfx/pop", 0.3), S(4.25, "sfx/swirl", 0.25), S(4.3, "sfx/ding", 0.25),
  S(5.6, "sfx/whoosh", 0.25), S(5.8, "sfx/clink", 0.15), S(6.62, "sfx/pop", 0.3),
  S(7.95, "sfx/slam", 0.35), S(7.98, "sfx/boing", 0.2), S(9.0, "sfx/shatter", 0.4), S(9.02, "sfx/impact", 0.3), ...[9.2, 9.7, 10.2].map((x) => S(x, "sfx/pop", 0.25)), ...[9.5, 10.0, 10.5].map((x) => S(x, "sfx/scribble", 0.2)),
  S(11.45, "sfx/whoosh", 0.25), ...Array.from({ length: 6 }, (_, i) => S(11.93 + i * 0.4, "sfx/kaching", 0.18)), S(13.2, "sfx/boing", 0.25), ...[13.2, 13.45, 13.7].map((x) => S(x, "sfx/pop", 0.2)),
  S(14.35, "sfx/swish", 0.25), ...Array.from({ length: 5 }, (_, i) => S(14.45 + i * 0.28, "sfx/scribble", 0.14)), S(15.8, "sfx/buzz", 0.3), S(15.85, "sfx/slam", 0.35), S(15.9, "sfx/stinger", 0.2),
  S(17.0, "sfx/whoosh", 0.25), S(17.6, "sfx/freeze", 0.2), ...Array.from({ length: 4 }, (_, i) => S(17.7 + i * 0.12, "fx/step", 0.2)), S(18.2, "sfx/slam", 0.25), ...[18.3, 18.6, 18.9, 19.2].map((x) => S(x, "sfx/clink", 0.18)),
  S(19.5, "sfx/whoosh_long", 0.25), ...Array.from({ length: 8 }, (_, i) => S(19.6 + i * 0.12, "sfx/page", 0.12)), S(20.6, "sfx/chains", 0.35), S(20.65, "sfx/riser", 0.15), S(21.0, "sfx/gold", 0.3), S(21.05, "sfx/ding", 0.25),
  S(21.5, "sfx/horn", 0.25), S(22.2, "sfx/thud", 0.2), ...Array.from({ length: 6 }, (_, i) => S(21.7 + i * 0.17, "fx/step", 0.12)),
  S(22.85, "fx/door", 0.3), ...Array.from({ length: 6 }, (_, i) => S(22.95 + i * 0.17, "fx/step", 0.15)), S(23.25, "sfx/pop", 0.25), S(24.2, "sfx/swirl", 0.2), S(24.25, "sfx/ding", 0.2),
  S(25.95, "sfx/swish", 0.25), ...[26.6, 26.85, 27.1].map((x) => S(x, "sfx/pop", 0.18)), S(27.96, "sfx/slam", 0.4), S(27.97, "sfx/impact", 0.4), S(28.4, "sfx/stamp", 0.3), S(28.8, "sfx/thud", 0.2),
  S(29.4, "sfx/freeze", 0.35), S(30.05, "sfx/shatter", 0.3), S(30.06, "sfx/stinger", 0.3), S(30.1, "sfx/slam", 0.3),
  S(32.05, "sfx/swirl", 0.25), S(32.6, "sfx/clink", 0.25), S(33.06, "sfx/gold", 0.35), S(33.1, "sfx/ding", 0.3), S(33.4, "sfx/kaching", 0.2),
  S(34.9, "sfx/whoosh_long", 0.3), S(36.97, "sfx/slam", 0.3), S(37.75, "sfx/thud", 0.35), S(39.3, "sfx/ding", 0.25),
];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const Sout: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <ShutterCut at={2.9} />
    <Whip at={5.6} dir={1} />
    <Flash at={7.9} color={CORAL} dur={0.3} />
    <Wipe at={11.45} color={TEAL2} edge={AMBER} dir={1} />
    <Iris at={14.35} x={560} y={600} color={NIGHT} />
    <Wipe at={17.0} color={GREASE} edge={CORAL} dir={-1} />
    <ShutterCut at={19.5} c="#6f7c88" />
    <Whip at={22.85} dir={-1} />
    <Flash at={25.95} color="#fff" dur={0.22} />
    <EchoSwirl at={29.4} />
    <Iris at={32.05} x={720} y={900} color={AMBER} />
    <Flash at={34.9} color={SKY} dur={0.3} />
    <Captions phrases={SOUT_PHRASES} y={CAP_Y} />
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    <Sequence from={Math.round(39.15 * FPS)}>
      <div style={{ position: "absolute", left: 340, top: 1640, width: 400, height: 116, borderRadius: 24, background: "rgba(8,26,34,0.92)" }} />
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

/** cover / thumbnail: huge shocked Anas face, Rashid's shadow in the mirror, hook text in the middle */
export const SoutCover: React.FC = () => (
  <AbsoluteFill style={{ background: GREASE }}>
    <Svg>
      <rect x={0} y={0} width={W} height={H} fill="#2a0f1a" />
      <Rays sec={0.3} a={CORAL} b="#000" o={0.16} cy={1300} />
      <circle cx={540} cy={1300} r={600} fill={CORAL} opacity={0.12} />
      <WallMirror x={820} y={480} s={0.62} id="covmirror" glow={1}>
        <rect x={-320} y={-420} width={640} height={840} fill="#f0b8b8" />
        <Guy ch={RACH} t={10} x={0} y={620} s={3.9} facing={-1} look={0} expr="evil" keys={[K(0, LAUGH)]} mod={(tt, p) => p} />
      </WallMirror>
      <Guy ch={ANAS} t={10} x={480} y={2260} s={5.6} look={0.2} expr="shock" keys={[K(0, MOUTH)]} mod={(tt, p) => p} />
    </Svg>
    <div dir="rtl" style={{ position: "absolute", left: 20, right: 20, top: 700, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 176, lineHeight: 1.2, color: "#fff",
      WebkitTextStroke: `20px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.5)" }}>
      <div>ولّيت أنا</div>
      <div><span style={{ background: CORAL, padding: "0 40px", borderRadius: 30, border: `10px solid ${INK}` }}>هو رشيد!</span></div>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
