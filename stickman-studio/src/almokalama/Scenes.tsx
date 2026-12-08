import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SMOOTH, SNAP, groundY, runCycle, walkCycle, Pose } from "../stickman/stick";
import { FONT_AR } from "../fonts";
import { Toon, K, INK, Expr } from "./Toon";
import { Agency, Alley, Counter, Navy, Room, Street, Warm } from "./Sets";
import { Bill, Cam, FPS, H, Khobz, Phone, Svg, W, cl, kf, OUT, BACK } from "./lib";

const idle = (tt: number, p: Pose, seed = 0): Pose => ({ ...p, y: p.y + Math.sin(tt * 0.12 + seed) * 2, la1: p.la1 + Math.sin(tt * 0.1 + seed) * 3, ra1: p.ra1 - Math.sin(tt * 0.1 + seed) * 3, head: p.head + Math.sin(tt * 0.07 + seed) * 3 });
const useT = () => {
  const f = useCurrentFrame();
  return { sec: f / FPS, t: f / 2 };
};
const pick = <T,>(sec: number, list: [number, T][]): T => {
  let v = list[0][1];
  for (const [a, x] of list) if (sec >= a) v = x;
  return v;
};

// character styles
const DAD = { shirt: "#2f9e6e", pants: "#3b3f4a", acc: ["mustache", "hair"] as const };
const SON = { shirt: "#ffc23d", pants: "#2d5d9c", acc: ["cap"] as const };
const CLERK = { shirt: "#4a7bd0", pants: "#2d2d38", acc: ["glasses", "tie", "hair"] as const };
const BAD = { shirt: "#2a2130", pants: "#1a141f", acc: ["hood"] as const };

const PHONE_EAR: Partial<Pose> = { ra1: 150, ra2: 140, head: 6 };

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; stroke?: string; rot?: number; children: React.ReactNode; out?: number; font?: string }> = ({
  sec, at, x, y, size, color = "#ffd23f", stroke = INK, rot = -4, children, out, font = FONT_AR.title,
}) => {
  const d = sec - at;
  if (d < 0) return null;
  const s = interpolate(d, [0, 0.09, 0.15, 0.22], [3, 0.9, 1.06, 1], cl);
  let o = interpolate(d, [0, 0.05], [0, 1], cl);
  if (out !== undefined) o *= interpolate(sec, [out, out + 0.15], [1, 0], cl);
  return (
    <div dir="rtl" style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`, opacity: o,
      fontFamily: font, fontSize: size, color, WebkitTextStroke: `${size * 0.11}px ${stroke}`, paintOrder: "stroke fill", whiteSpace: "nowrap",
      textShadow: "0 10px 0 rgba(0,0,0,0.35)", lineHeight: 1 }}>
      {children}
    </div>
  );
};

/* ======================= 1. HOOK (4.3 s) ======================= */
export const S1Hook: React.FC = () => {
  const { sec, t } = useT();
  const pulse = 0.5 + 0.5 * Math.sin(sec * 9);
  const z = kf(sec, [0, 0.4, 4.3], [1.5, 1, 1.12], OUT);
  const shake = sec > 2.62 && sec < 3.0 ? 16 : 2;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, rgba(255,40,70,${0.45 + pulse * 0.25}), #12060b 70%)` }}>
      <Cam cx={540} cy={900} z={z} sec={sec} shake={shake}>
        <Svg>
          {Array.from({ length: 14 }, (_, i) => {
            const st = 1.45 + i * 0.06;
            const d = sec - st;
            if (d < 0) return null;
            const a = (-160 + ((i * 47) % 140)) * (Math.PI / 180);
            const v = 900 + ((i * 131) % 600);
            const x = 540 + Math.cos(a) * v * d;
            const y = 820 + Math.sin(a) * v * d + 900 * d * d;
            return <Bill key={i} x={x} y={y} r={d * (200 + i * 40) * (i % 2 ? 1 : -1)} s={0.9 + (i % 3) * 0.2} />;
          })}
          <Phone x={540} y={820} s={1.3} ringing={sec < 3.95} sec={sec} />
          <Toon t={t} s={3.3} {...DAD} acc={[...DAD.acc]} base={{ x: 170, y: 2010 }} facing={1}
            expr={(tt) => (tt < 1.4 * 30 ? "worried" : "panic")} look={1}
            keys={[K(0, { la1: -20, ra1: 20, head: -25, lean: -10 }), K(1.4, { la1: -150, la2: -40, ra1: 150, ra2: 40, head: -25, lean: -14 }, SNAP)]}
            mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 0.6) * 4 })} />
        </Svg>
      </Cam>
      <Slam sec={sec} at={2.62} x={560} y={300} size={170} rot={-5}>5000 درهم</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 2. HOME (3.3 s) ======================= */
export const S2Home: React.FC = () => {
  const { sec, t } = useT();
  const G = 1450;
  const door = kf(sec, [2.25, 2.5, 2.95, 3.15], [0, 1, 1, 0]);
  const sonX = kf(sec, [0, 0.9, 2.55, 2.9], [610, 640, 905, 990]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 3.3], [500, 610])} cy={1100} z={kf(sec, [0, 3.3], [1.0, 1.12])} sec={sec}>
        <Svg>
          <Room sec={sec} door={door} />
          <Toon t={t} s={2.05} {...DAD} acc={[...DAD.acc]} base={{ x: 260, y: 1330 - 46 * 2.05 + 6 }} facing={1}
            expr={(tt) => (tt > 0.6 * 30 ? "happy" : "neutral")} look={1} talk={(tt) => tt > 0.25 * 30 && tt < 1.0 * 30}
            keys={[K(0, { ll1: 80, ll2: -80, rl1: 95, rl2: -85, lean: -5, la1: -20, ra1: 40, ra2: 60 }),
              K(1.0, { ra1: 150, ra2: 20 }, SNAP), K(1.3, { ra1: 130, ra2: 40 }), K(1.6, { ra1: 155, ra2: 15 }), K(1.9, { ra1: 130, ra2: 40 }), K(2.4, { ra1: 40, ra2: 60 })]}
            mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 0.12) * 1.5 })} />
          <g opacity={sec < 2.75 ? 1 : 0}>
            <Toon t={t} s={1.45} {...SON} acc={[...SON.acc]} base={{ x: sonX, y: groundY(1.45, G) }} seed={3}
              facing={(tt) => (tt < 0.9 * 30 ? -1 : 1)} expr="happy" look={0.8}
              keys={[K(0, { la1: -20, ra1: 20 }), K(0.5, { ra1: 150, ra2: 10 }), K(0.85, { ra1: 20 })]}
              mod={(tt, p) => (tt > 0.9 * 30 && tt < 2.6 * 30 ? { ...p, ...walkCycle(tt, 0.33), y: p.y - Math.abs(Math.sin(tt * 0.33)) * 6 } : p)} />
          </g>
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= 3a. RING (1.1 s) ======================= */
export const S3Ring: React.FC = () => {
  const { sec, t } = useT();
  const picked = sec > 0.82;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 0.55], [540, 560])} cy={kf(sec, [0, 0.55], [1150, 1290])} z={kf(sec, [0, 0.55], [1.15, 2.1], OUT)} sec={sec} shake={sec < 0.8 ? 3 : 0}>
        <Svg>
          <Room sec={sec + 3.3} />
          {!picked && <Phone x={600} y={1350} s={0.12} r={80} ringing sec={sec} />}
          <Toon t={t} s={2.05} {...DAD} acc={picked ? [...DAD.acc, "phoneR"] : [...DAD.acc]} base={{ x: 300, y: 1330 - 46 * 2.05 + 6 }} facing={1}
            expr={(tt) => (tt > 0.82 * 30 ? "neutral" : "focus")} look={1}
            keys={[K(0, { ll1: 80, ll2: -80, rl1: 95, rl2: -85, lean: -5, ra1: 40, ra2: 60 }), K(0.55, { lean: 18, ra1: 95, ra2: 20 }, SMOOTH),
              K(0.82, { lean: 22, ra1: 100, ra2: 10 }), K(1.1, { lean: -5, ...PHONE_EAR }, SMOOTH)]} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= 3b. CALL — split screen (6.95 s) ======================= */
export const S3Call: React.FC = () => {
  const { sec, t } = useT();
  const SPLIT = 860;
  const danger = kf(sec, [0, 1.3, 4.0, 6.9], [0, 0.15, 0.4, 0.55]);
  const dadExpr: Expr = pick<Expr>(sec, [[0, "neutral"], [1.3, "shock"], [2.66, "cry"], [3.98, "panic"], [5.6, "scared"]]);
  const badLean = kf(sec, [5.5, 6.0], [0, 14], OUT);
  const zTop = kf(sec, [0, 6.95], [1.0, 1.12]);
  const zBot = kf(sec, [0, 1.3, 1.45, 6.95], [1.0, 1.0, 1.18, 1.3], OUT);
  const shake = (sec > 3.98 && sec < 4.4) || (sec > 1.3 && sec < 1.55) ? 14 : 1.5;
  const talkBad = (tt: number) => {
    const s = tt / 30;
    return (s > 1.25 && s < 2.3) || (s > 2.64 && s < 3.63) || (s > 3.96 && s < 5.22) || (s > 5.56 && s < 6.87);
  };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* bottom: dad */}
      <AbsoluteFill style={{ clipPath: `polygon(0 ${SPLIT + 60}px, 100% ${SPLIT - 60}px, 100% 100%, 0 100%)` }}>
        <Cam cx={kf(sec, [0, 6.95], [470, 440])} cy={1300} z={zBot * 1.1} sec={sec} shake={shake}>
          <Svg>
            <Room sec={sec + 4} tint={danger} />
            <Toon t={t} s={3.1} {...DAD} acc={[...DAD.acc, "phoneR"]} base={{ x: 470, y: 1930 }} facing={1} expr={dadExpr}
              look={(tt) => (tt < 1.3 * 30 ? 0.6 : Math.sin(tt * 0.25) * 0.8)}
              keys={[K(0, { ...PHONE_EAR, la1: -15 }), K(1.3, { lean: -10, head: -6 }, SNAP), K(2.7, { lean: 6, head: 14, la1: -150, la2: -110 }, SMOOTH),
                K(4.0, { lean: -12, head: -10, la1: -160, la2: -40 }, SNAP), K(5.6, { lean: 4, head: 8, la1: -40, la2: -90 })]}
              mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 0.9) * (tt > 4 * 30 ? 4 : 1) })} />
          </Svg>
        </Cam>
      </AbsoluteFill>
      {/* top: scammer */}
      <AbsoluteFill style={{ clipPath: `polygon(0 0, 100% 0, 100% ${SPLIT - 60}px, 0 ${SPLIT + 60}px)` }}>
        <Cam cx={540} cy={960} z={zTop * 1.25} sec={sec}>
          <Svg>
            <Alley sec={sec} />
            <Toon t={t} s={2.6} {...BAD} acc={[...BAD.acc, "phoneR"]} base={{ x: 640, y: 860 }} facing={-1} expr="evil" look={-0.8} talk={talkBad} seed={5}
              keys={[K(0, { ...PHONE_EAR, la1: -30 }), K(5.5, { lean: 0 }), K(6.0, { lean: -badLean, la1: -120, la2: -150 }, SNAP)]}
              mod={(tt, p) => ({ ...p, ...{ y: p.y + Math.sin(tt * 0.1) * 3 } })} />
          </Svg>
        </Cam>
      </AbsoluteFill>
      {/* divider + voice waves */}
      <Svg>
        <polygon points={`0,${SPLIT + 52} ${W},${SPLIT - 68} ${W},${SPLIT - 52} 0,${SPLIT + 68}`} fill="#ffd23f" />
        {talkBad(t) && [0, 1, 2].map((k) => {
          const y0 = SPLIT + 10 - k * 26;
          const d = Array.from({ length: 30 }, (_, i) => `${i ? "L" : "M"}${80 + i * 32},${y0 - i * 4 + Math.sin(i * 0.9 + sec * 25 + k) * 14}`).join(" ");
          return <path key={k} d={d} stroke="#ff4d5e" strokeWidth={5} fill="none" opacity={0.85 - k * 0.2} />;
        })}
      </Svg>
      <Slam sec={sec} at={3.98} x={540} y={SPLIT} size={150} color="#ff4d5e" stroke="#fff" rot={-6} out={5.45}>5000 درهم!</Slam>
      <Slam sec={sec} at={5.6} x={300} y={240} size={70} color="#fff" stroke="#c4002b" rot={-3}>🤫 ما تعيط لحد</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 4a. RUN (1.7 s) ======================= */
export const S4Run: React.FC = () => {
  const { sec, t } = useT();
  const off = sec * 1500;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 1.7], [1180, 1120])} z={1.05} r={-4} sec={sec} shake={4}>
        <Svg>
          <Street off={off} />
          {Array.from({ length: 6 }, (_, i) => {
            const d = (sec * 4 + i / 6) % 1;
            return <circle key={i} cx={640 + d * 260} cy={1490 - d * 40} r={20 + d * 40} fill="#d8cfc0" opacity={0.7 * (1 - d)} />;
          })}
          <Toon t={t} s={2.2} {...DAD} acc={[...DAD.acc, "phoneR"]} base={{ x: 540, y: groundY(2.2, 1500) }} facing={-1} expr="panic" look={1}
            keys={[K(0, {})]} mod={(tt, p) => ({ ...p, ...runCycle(tt, 0.62, 1), y: p.y - Math.abs(Math.sin(tt * 0.62)) * 22, head: -8 })} />
          {Array.from({ length: 12 }, (_, i) => {
            const y = 700 + ((i * 113) % 800);
            const x = ((sec * 3000 + i * 400) % 1600) - 300;
            return <rect key={i} x={x} y={y} width={180 + (i % 3) * 80} height={6} fill="#fff" opacity={0.6} />;
          })}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= 4b. AGENCY PRESSURE (2.5 s) ======================= */
export const S4Agency: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const timer = Math.max(0, 59 - Math.floor(sec * 9));
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 2.5], [560, 470])} cy={kf(sec, [0, 2.5], [1000, 950])} z={kf(sec, [0, 2.5], [1.0, 1.18])} r={kf(sec, [0, 2.5], [0, 3])} sec={sec} shake={sec > 1.05 && sec < 1.4 ? 10 : 1}>
        <Svg>
          <Agency sec={sec} clockSpeed={4} />
          <Toon t={t} s={2.0} {...CLERK} acc={[...CLERK.acc]} base={{ x: 820, y: groundY(2.0, G) - 60 }} facing={-1} expr="neutral" look={0.6} seed={2}
            keys={[K(0, { la1: -30, ra1: 30, ra2: -40 })]} mod={(tt, p) => idle(tt, p, 1)} />
          <Counter />
          <Toon t={t} s={2.2} {...DAD} acc={[...DAD.acc, "phoneR"]} base={{ x: 340, y: groundY(2.2, G) }} facing={1} expr={(tt) => (tt < 1.05 * 30 ? "worried" : "panic")} look={0.3}
            keys={[K(0, { ...PHONE_EAR, la1: -40, la2: -60 })]}
            mod={(tt, p) => ({ ...p, rl1: 12 + Math.max(0, Math.sin(tt * 1.4)) * 14, y: p.y + Math.sin(tt * 1.4) * 2 })} />
          {/* "زرب!" bubble from the phone */}
          {sec > 1.05 && (
            <g transform={`translate(560 640) scale(${interpolate(sec - 1.05, [0, 0.1, 0.18], [0.2, 1.15, 1], cl)}) rotate(-6)`}>
              <polygon points="-210,-90 -150,-150 -40,-120 40,-170 120,-110 220,-130 200,-30 250,40 150,80 90,150 0,90 -120,140 -150,60 -250,30" fill="#e5394b" stroke={INK} strokeWidth={8} />
              <text x={0} y={30} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={110} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">زرب!</text>
            </g>
          )}
        </Svg>
      </Cam>
      <div style={{ position: "absolute", left: 100, top: 150, fontFamily: "Anton", fontSize: 72, color: "#e5394b", background: "#fff", border: `6px solid ${INK}`, borderRadius: 18, padding: "4px 26px", transform: `rotate(-3deg) scale(${1 + (Math.floor(sec * 9) % 2) * 0.04})` }}>
        00:{String(timer).padStart(2, "0")}
      </div>
    </AbsoluteFill>
  );
};

/* ======================= 5. THE TAP (6.65 s) ======================= */
export const S5Tap: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const turned = sec > 3.72;
  const drop = sec > 5.0;
  // camera: hands → shoulder close-up → reveal
  const cx = kf(sec, [0, 1.6, 2.6, 3.7, 4.1, 6.65], [620, 600, 330, 330, 390, 420]);
  const cy = kf(sec, [0, 1.6, 2.6, 3.7, 4.1, 6.65], [1080, 1080, 980, 980, 1080, 1100]);
  const z = kf(sec, [0, 1.6, 2.6, 3.7, 4.1, 6.65], [1.35, 1.55, 1.9, 1.9, 1.0, 1.08], OUT);
  const sonIn = kf(sec, [2.55, 2.95], [-200, 150], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={cx} cy={cy} z={z} sec={sec} shake={sec > 2.95 && sec < 3.15 ? 8 : 0.6}>
        <Svg>
          <Agency sec={sec * 0.15 + 2.5} clockSpeed={sec > 2.95 ? 0 : 1} />
          <Toon t={t} s={2.0} {...CLERK} acc={[...CLERK.acc]} base={{ x: 820, y: groundY(2.0, G) - 60 }} facing={-1}
            expr={(tt) => (tt > 4.6 * 30 ? "happy" : "focus")} look={0.8} seed={2}
            keys={[K(0, { la1: -30, ra1: 30, ra2: -40 }), K(1.2, { la1: -95, la2: -10 }, SMOOTH), K(4.6, { la1: -30, la2: 0 })]} />
          <Counter />
          {/* son: enters behind dad and taps his shoulder */}
          <Toon t={t} s={1.45} {...SON} acc={[...SON.acc]} base={{ x: sonIn, y: groundY(1.45, G) }} facing={1} seed={3}
            expr={(tt) => (tt > 4.4 * 30 ? "happy" : "neutral")} look={0.6} talk={(tt) => tt > 4.5 * 30 && tt < 5.1 * 30}
            keys={[K(2.55, { ra1: 30, la1: -20 }), K(2.92, { ra1: 150, ra2: -20 }, SNAP), K(3.05, { ra1: 135, ra2: -10 }), K(3.2, { ra1: 150, ra2: -20 }),
              K(3.5, { ra1: 30, la1: -40, la2: -60 }), K(4.5, { la1: -160, la2: -20 }, SNAP), K(5.8, { la1: -60, la2: -90, ra1: 60, ra2: 90 }, SMOOTH)]}
            mod={(tt, p) => (tt > 2.55 * 30 && tt < 2.95 * 30 ? { ...p, ...walkCycle(tt, 0.4) } : p)}>
            {(j) => <Khobz x={j.lHand[0]} y={j.lHand[1] - 20} s={1.1} r={-10} />}
          </Toon>
          <Toon t={t} s={2.2} {...DAD} acc={[...DAD.acc]} base={{ x: 420, y: groundY(2.2, G) }} facing={turned ? -1 : 1}
            expr={(tt) => { const s = tt / 30; return s < 2.95 ? "worried" : s < 4.5 ? "shock" : s < 5.3 ? "relief" : "cry"; }}
            look={(tt) => (tt > 3.72 * 30 ? 0.9 : 0.8)}
            keys={[K(0, { ra1: 30, ra2: 0, la1: -20 }), K(1.4, { ra1: 85, ra2: 5, lean: 8 }, SMOOTH), K(2.95, { ra1: 88, ra2: 5 }), K(3.1, { head: -14, lean: -6, ra1: 70 }, SNAP),
              K(3.72, { lean: 0, head: 0, ra1: 120, ra2: 30, la1: -40 }), K(4.5, { la1: -120, la2: -30, ra1: 120, ra2: 30 }, SNAP),
              K(5.6, { la1: -70, la2: -80, ra1: 70, ra2: 80, lean: 22, y: groundY(2.2, G) + 40, ll1: -40, ll2: 70, rl1: 30, rl2: 60 }, SMOOTH)]}>
            {(j) => (!drop ? (
              <g transform={`translate(${j.rHand[0]} ${j.rHand[1]})`}>{[0, 1, 2, 3].map((k) => <Bill key={k} x={k * 6} y={-k * 6} r={-8 + k * 5} s={0.7} />)}</g>
            ) : null)}
          </Toon>
          {/* bills fluttering down */}
          {drop && Array.from({ length: 6 }, (_, i) => {
            const d = sec - 5.0;
            return <Bill key={i} x={560 + i * 30 + Math.sin(d * 4 + i) * 60} y={1000 + d * 260 + i * 10} r={Math.sin(d * 3 + i) * 50} s={0.7} />;
          })}
          {/* "?" over dad at the tap */}
          {sec > 3.0 && sec < 3.8 && (
            <text x={430} y={520} textAnchor="middle" fontFamily="Anton" fontSize={150} fill="#ffd23f" stroke={INK} strokeWidth={8} paintOrder="stroke"
              transform={`rotate(-8 430 520) scale(${interpolate(sec - 3.0, [0, 0.12], [0.3, 1], cl)})`} style={{ transformOrigin: "430px 520px" }}>?</text>
          )}
          {/* son's bubble */}
          {sec > 4.5 && (
            <g transform={`translate(250 930) scale(${interpolate(sec - 4.5, [0, 0.12, 0.2], [0.2, 1.1, 1], cl)})`}>
              <rect x={-130} y={-70} width={260} height={130} rx={60} fill="#fff" stroke={INK} strokeWidth={7} />
              <polygon points="-20,55 20,55 -10,110" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
              <rect x={-26} y={48} width={50} height={14} fill="#fff" />
              <text x={0} y={22} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={66} fill={INK}>بابا؟</text>
            </g>
          )}
        </Svg>
      </Cam>
      {/* freeze tint at the tap */}
      <AbsoluteFill style={{ background: "#9fd3ef", opacity: interpolate(sec, [2.95, 3.0, 3.6], [0, 0.35, 0], cl), mixBlendMode: "screen" }} />
    </AbsoluteFill>
  );
};

/* ======================= 6. MESSAGE: puppet strings (5.8 s) ======================= */
export const S6Message: React.FC = () => {
  const { sec, t } = useT();
  const G = 1460;
  const cut = 2.7;
  const jerk = sec < cut ? Math.sin(sec * 9) : 0;
  const handX = 540 + Math.sin(sec * 2.2) * 40;
  const call = sec > 4.35;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 5.8], [960, 930])} z={kf(sec, [0, 5.8], [1.0, 1.08])} r={kf(sec, [0, 5.8], [-1.5, 1.5])} sec={sec}>
        <Svg>
          <Navy sec={sec} />
          <Toon t={t} s={2.4} {...DAD} acc={call ? [...DAD.acc, "phoneR"] : [...DAD.acc]} base={{ x: 540, y: groundY(2.4, G) }} facing={1}
            expr={(tt) => { const s = tt / 30; return s < cut ? "scared" : s < 4.35 ? "focus" : "happy"; }} look={(tt) => (tt / 30 < cut ? -0.5 : 0.6)}
            keys={[K(0, {}), K(cut, {}), K(cut + 0.25, { la1: -30, ra1: 30, head: 0 }, SNAP), K(4.35, { ...PHONE_EAR, la1: -20 }, SMOOTH)]}
            mod={(tt, p) => (tt / 30 < cut ? { ...p, la1: -100 - jerk * 50, la2: -30, ra1: 100 + jerk * 50 * -1, ra2: 30, head: jerk * 10, y: p.y - Math.abs(jerk) * 20, ll1: -12 + jerk * 10, rl1: 12 + jerk * 10 } : p)}>
            {(j) => (
              <>
                {[[j.lHand, "الخوف", -1], [j.rHand, "الزربة", 1]].map(([hand, label, side], i) => {
                  const hd = hand as [number, number];
                  const fall = Math.max(0, sec - cut);
                  const topX = handX + (side as number) * 120;
                  const o = interpolate(fall, [0, 0.5], [1, 0], cl);
                  const midY = (hd[1] + 260) / 2;
                  return (
                    <g key={i} opacity={o} transform={`translate(0 ${fall * fall * 900})`}>
                      <line x1={topX} y1={260} x2={hd[0]} y2={hd[1]} stroke="#dfe7f5" strokeWidth={4} />
                      <g transform={`translate(${(topX + hd[0]) / 2} ${midY}) rotate(${(side as number) * -6 + jerk * 4})`}>
                        <rect x={-110} y={-40} width={220} height={80} rx={14} fill="#e5394b" stroke={INK} strokeWidth={5} />
                        <text x={0} y={18} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={52} fill="#fff">{label as string}</text>
                      </g>
                    </g>
                  );
                })}
              </>
            )}
          </Toon>
          {/* puppeteer hand */}
          <g transform={`translate(${handX} ${kf(sec, [cut, cut + 0.6], [190, -260], OUT)}) rotate(${Math.sin(sec * 2.2) * 6})`}>
            <rect x={-190} y={30} width={380} height={30} rx={12} fill="#3a2a46" stroke={INK} strokeWidth={6} />
            {[-120, -40, 40, 120].map((x, i) => (
              <rect key={i} x={x - 26} y={-90 + Math.sin(sec * 6 + i) * 10} width={52} height={130} rx={24} fill="#2a2130" stroke={INK} strokeWidth={6} />
            ))}
            <rect x={-60} y={-260} width={120} height={180} fill="#2a2130" stroke={INK} strokeWidth={6} />
            <rect x={-70} y={-280} width={140} height={40} fill="#c4002b" />
          </g>
          {/* scissors snap */}
          {sec > cut - 0.25 && sec < cut + 0.5 && (
            <g transform={`translate(${kf(sec, [cut - 0.25, cut + 0.2], [-150, 1200])} 470)`}>
              {[-1, 1].map((k) => (
                <g key={k} transform={`rotate(${k * (12 + Math.abs(Math.sin(sec * 30)) * 18)})`}>
                  <path d="M0,0 L150,-12 L150,12 Z" fill="#d9e2ec" stroke={INK} strokeWidth={5} transform={`scale(1 ${k})`} />
                  <circle cx={-40} cy={k * 26} r={26} fill="none" stroke="#e5394b" strokeWidth={12} />
                </g>
              ))}
            </g>
          )}
          {/* call card */}
          {call && (
            <g transform={`translate(800 560) scale(${interpolate(sec - 4.35, [0, 0.14, 0.24], [0.2, 1.1, 1], cl)}) rotate(5)`}>
              <Phone x={0} y={0} s={0.85} sec={sec} label="ياسين ❤️" sub="كيعيط…" green />
              {sec > 5.1 && (
                <g transform={`translate(110 -210) scale(${interpolate(sec - 5.1, [0, 0.12, 0.2], [2.5, 0.9, 1], cl)})`}>
                  <circle r={70} fill="#2fbf71" stroke="#fff" strokeWidth={10} />
                  <path d="M-32,2 L-8,26 L36,-22" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}
            </g>
          )}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= 7. TWIST (8.6 s) ======================= */
export const S7Twist: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const cx = kf(sec, [0, 0.35, 1.7, 2.0, 3.3, 3.6, 7.4, 7.5, 8.6], [480, 800, 800, 600, 600, 560, 540, 760, 760], OUT);
  const cy = kf(sec, [0, 0.35, 1.7, 2.0, 3.3, 3.6, 7.4, 7.5, 8.6], [1000, 1010, 1010, 1000, 1000, 960, 960, 1010, 1010], OUT);
  const z = kf(sec, [0, 0.35, 1.7, 2.0, 3.3, 3.6, 7.4, 7.5, 8.6], [1.0, 1.9, 2.0, 1.5, 1.55, 1.0, 1.06, 1.8, 1.95], OUT);
  const fb = kf(sec, [3.4, 3.75], [0, 1], BACK);
  const lost = sec > 7.45;
  const clerkExpr: Expr = pick<Expr>(sec, [[0, "focus"], [2.9, "shock"], [3.4, "sad"], [7.45, "cry"]]);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ filter: `saturate(${kf(sec, [0, 1], [1, 0.55])}) contrast(1.1)` }}>
        <Cam cx={cx} cy={cy} z={z} sec={sec} shake={(sec > 0 && sec < 0.3) || (sec > 7.45 && sec < 7.9) ? 12 : 0.8}>
          <Svg>
            <Agency sec={2.9} clockSpeed={0} dark={0.25} />
            <Toon t={t} s={2.0} {...CLERK} acc={[...CLERK.acc]} base={{ x: 820, y: groundY(2.0, G) - 60 }} facing={-1} expr={clerkExpr} seed={2}
              look={(tt) => (tt < 2.9 * 30 ? 0.9 : 0.3)} talk={(tt) => { const s = tt / 30; return (s > 3.39 && s < 6.9) || (s > 7.48 && s < 8.4); }}
              keys={[K(0, { la1: -30, ra1: 30, head: 14, lean: -6 }), K(2.9, { head: -6, lean: 4 }, SNAP), K(3.4, { la1: -100, la2: -60, head: 10 }, SMOOTH),
                K(7.45, { la1: -150, la2: -120, ra1: 150, ra2: 120, head: 18, lean: 10 }, SNAP)]} />
            <Counter dark={0.25} />
            <Toon t={t} s={1.45} {...SON} acc={[...SON.acc]} base={{ x: 170, y: groundY(1.45, G) }} facing={1} expr={(tt) => (tt > 7.45 * 30 ? "shock" : "neutral")} look={0.9} seed={3}
              keys={[K(0, { la1: -40, la2: -60 })]}>{(j) => <Khobz x={j.lHand[0]} y={j.lHand[1] - 18} s={1.1} />}</Toon>
            <Toon t={t} s={2.2} {...DAD} acc={[...DAD.acc, "phoneR"]} base={{ x: 420, y: groundY(2.2, G) }} facing={1} expr={(tt) => (tt > 7.45 * 30 ? "shock" : tt > 3.4 * 30 ? "worried" : "neutral")} look={0.9}
              keys={[K(0, { ra1: 100, ra2: -20, la1: -40, la2: -60 }), K(7.45, { la1: -140, la2: -40, ra1: 120, ra2: 0, lean: -8 }, SNAP)]} />
          </Svg>
        </Cam>
        {/* number reveal */}
        {sec > 1.85 && sec < 3.45 && (
          <div style={{ position: "absolute", left: 540, top: 480, transform: `translate(-50%,-50%) scale(${interpolate(sec - 1.85, [0, 0.12, 0.2], [0.3, 1.1, 1], cl)}) rotate(-3deg)`,
            background: "#121216", border: "8px solid #ff4d5e", borderRadius: 30, padding: "26px 44px", boxShadow: `0 0 ${40 + Math.sin(sec * 20) * 20}px #ff4d5e` }}>
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 66, color: "#fff", letterSpacing: 3 }}>+212 6•• •• 47 13</div>
          </div>
        )}
        {/* flashback bubble: yesterday */}
        {sec > 3.4 && (
          <div style={{ position: "absolute", left: 540, top: 470, width: 640, height: 640, transform: `translate(-50%,-50%) scale(${fb})`, borderRadius: "50%", overflow: "hidden",
            border: "10px solid #fff", boxShadow: "0 0 0 8px #1b1b1f, 0 20px 60px rgba(0,0,0,0.5)", filter: "sepia(0.85) contrast(1.05)" }}>
            <svg width={640} height={640} viewBox="160 650 760 760">
              <Room sec={sec} />
              <Toon t={t} s={2.0} {...CLERK} acc={[...CLERK.acc, "phoneR"]} base={{ x: 560, y: groundY(2.0, 1450) }} facing={1} expr={sec > 5.2 ? "panic" : "worried"} seed={4}
                keys={[K(0, { ...PHONE_EAR, la1: -60, la2: -60 })]} mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 1.2) * 3 })} />
              {lost && Array.from({ length: 8 }, (_, i) => {
                const d = sec - 7.45;
                return <Bill key={i} x={560 + Math.cos(i) * d * 600} y={1000 - d * 500 - i * 20} r={d * 300 * (i % 2 ? 1 : -1)} s={0.8} />;
              })}
            </svg>
            <div style={{ position: "absolute", left: "50%", top: 40, transform: "translateX(-50%) rotate(-4deg)", background: "#ffd23f", border: "5px solid #1b1b1f", borderRadius: 14, padding: "2px 26px", fontFamily: FONT_AR.title, fontSize: 56 }}>البارح</div>
          </div>
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{ boxShadow: `inset 0 0 ${kf(sec, [0, 1, 7.45, 8.6], [80, 220, 260, 420])}px rgba(160,0,20,0.85)` }} />
      <Slam sec={sec} at={7.5} x={540} y={1200} size={130} color="#ff4d5e" stroke="#fff" rot={-5}>صيفط!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= 8. END (4.1 s) ======================= */
export const S8End: React.FC = () => {
  const { sec, t } = useT();
  const G = 1400;
  const follow = sec > 3.2;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 4.1], [980, 940])} z={kf(sec, [0, 4.1], [1.08, 1.0], OUT)} sec={sec}>
        <Svg>
          <Warm sec={sec} />
          <Toon t={t} s={2.1} {...DAD} acc={[...DAD.acc]} base={{ x: 400, y: groundY(2.1, G) }} facing={1} expr="happy" look={0.7}
            keys={[K(0, { ra1: 70, ra2: 60, la1: -20 })]} mod={(tt, p) => idle(tt, p)} />
          <Toon t={t} s={1.45} {...SON} acc={[...SON.acc]} base={{ x: 580, y: groundY(1.45, G) }} facing={-1} expr="happy" look={0.7} seed={3}
            keys={[K(0, { ra1: 150, ra2: 10 }), K(0.4, { ra1: 130, ra2: 30 }), K(0.8, { ra1: 150, ra2: 10 }), K(1.2, { ra1: 130, ra2: 30 }), K(1.6, { ra1: 20, ra2: 0 })]}>
            {(j) => <Khobz x={j.lHand[0]} y={j.lHand[1] - 10} s={0.95} />}
          </Toon>
          <Toon t={t} s={1.9} {...CLERK} acc={[...CLERK.acc]} base={{ x: 850, y: groundY(1.9, G) }} facing={-1} expr="sad" look={0.6} seed={2}
            keys={[K(0, { la1: -60, la2: -110, head: 10 })]} mod={(tt, p) => idle(tt, p, 2)} />
          {/* share icon */}
          <g transform={`translate(540 520) scale(${interpolate(sec, [0.1, 0.3, 0.4], [0, 1.15, 1], cl) * (1 + Math.sin(sec * 6) * 0.03)})`}>
            <circle r={150} fill="#fff" stroke={INK} strokeWidth={8} />
            <line x1={-50} y1={0} x2={50} y2={-55} stroke={INK} strokeWidth={14} />
            <line x1={-50} y1={0} x2={50} y2={55} stroke={INK} strokeWidth={14} />
            {[[-50, 0], [50, -55], [50, 55]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={30} fill={i ? "#2fbf71" : "#ff4d5e"} stroke={INK} strokeWidth={7} />)}
          </g>
        </Svg>
      </Cam>
      {/* follow button */}
      {follow && (
        <div dir="rtl" style={{ position: "absolute", left: 540, top: 1590, transform: `translate(-50%,-50%) scale(${interpolate(sec - 3.2, [0, 0.12, 0.2], [0.3, 1.15, 1], cl) * (1 + Math.max(0, Math.sin((sec - 3.4) * 10)) * 0.04)})`,
          background: "#e5394b", color: "#fff", fontFamily: FONT_AR.title, fontSize: 70, padding: "10px 60px", borderRadius: 60, border: `7px solid ${INK}`, boxShadow: "0 10px 0 #1b1b1f" }}>
          + تابعني
        </div>
      )}
    </AbsoluteFill>
  );
};
