import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SMOOTH, SNAP, groundY, walkCycle, runCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT, BACK } from "../almokalama/lib";
import { Calendar } from "../salary/Props";
import { Cane, Cart, Key, Lamp, LaughBubble, Medina, Rain, Shop, Truck } from "./Props";

/** «الكروسة» — SOUL STICKMAN STUDIO. 30 s, 1080x1920, 60 fps. Success stories. */
export const KAR_DURATION = 30 * FPS;
const A = "karrossa";
const SFXDIR = "almokalama";
const CAP_Y = 1655;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const OMAR: Ch = { shirt: "#ff7a2f", pants: "#2f3b52", acc: ["hair"] };
const HAJ: Ch = { shirt: "#efe6d6", pants: "#7a5a3a", acc: ["glasses", "mustache"] };
const NB = ["#5b8def", "#e5394b", "#8e5bd8", "#2fa36b", "#f2b632", "#ff5d8f"];
const NB_ACC: Acc[][] = [["cap"], ["hair"], ["glasses"], ["beard"], ["mustache"], ["hood"]];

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
const clap = (tt: number, p: Pose, seed = 0): Pose => {
  const b = Math.abs(Math.sin(tt * 0.6 + seed));
  return { ...p, la1: 60 + b * 20, la2: 60 - b * 40, ra1: 60 - b * 0, ra2: 40 + b * 30, y: p.y - b * 6 };
};
const PUSH = { la1: 55, la2: 0, ra1: 58, ra2: 0, lean: 8 };

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; rot?: number; children: React.ReactNode }> = ({ sec, at, x, y, size, color = "#ffd23f", rot = -4, children }) => {
  const d = sec - at;
  if (d < 0) return null;
  const s = interpolate(d, [0, 0.09, 0.15, 0.22], [3, 0.9, 1.06, 1], cl);
  const o = interpolate(d, [0, 0.05], [0, 1], cl);
  return (
    <div dir="rtl" style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`, opacity: o, fontFamily: FONT_AR.title, fontSize: size, color,
      WebkitTextStroke: `${size * 0.1}px ${INK}`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 10px 0 rgba(0,0,0,0.3)", lineHeight: 1 }}>
      {children}
    </div>
  );
};

const pop = (sec: number, at: number) => interpolate(sec - at, [0, 0.12, 0.2], [0, 1.12, 1], cl);

const Sky: React.FC<{ a: string; b: string; id: string }> = ({ a, b, id }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
    </defs>
    <rect x={-200} y={-200} width={4000} height={H + 400} fill={`url(#${id})`} />
  </>
);
const Ground: React.FC<{ G: number; w?: number; c?: string; d?: string }> = ({ G, w = 2400, c = "#c9a27e", d = "#b38b66" }) => (
  <g>
    <rect x={-100} y={G} width={w + 200} height={H - G + 100} fill={c} />
    <rect x={-100} y={G} width={w + 200} height={12} fill={d} />
    {Array.from({ length: Math.ceil(w / 90) * 4 }, (_, i) => {
      const r = Math.floor(i / Math.ceil(w / 90)), k = i % Math.ceil(w / 90);
      return <rect key={i} x={k * 90 + (r % 2) * 45} y={G + 40 + r * 70} width={70} height={36} rx={14} fill={d} opacity={0.55} />;
    })}
  </g>
);

/* ======================= A. HOOK 0–3.3 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  const G = 1460;
  const cx = kf(sec, [0, 1.3], [300, 780], OUT);
  const wheel = ((cx - 300) / 65) * 57.3;
  const omarX = cx - 503;
  const moving = sec < 1.3;
  const nb: [number, number, number, number][] = [[150, 0, 1.4, 1395], [420, 1, 1.35, 1390], [930, 2, 1.45, 1400], [1010, 3, 1.75, 1500]];
  const bubbles: [number, number, number, number, string][] = [[150, 760, 0.25, -6, "ههههه"], [430, 700, 0.55, 5, "كروسة؟"], [920, 720, 0.85, -4, "ههههه"], [980, 900, 1.15, 6, "واااو"]];
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 1.3, 1.85, 3.3], [540, 560, 640, 660])} cy={kf(sec, [0, 1.3, 1.85, 3.3], [1000, 990, 930, 900])} z={kf(sec, [0, 1.3, 1.85, 3.3], [1.0, 1.02, 1.2, 1.3], OUT)}
        r={kf(sec, [1.85, 2.1, 3.3], [0, -4, -2])} sec={sec} shake={sec > 1.85 && sec < 2.15 ? 12 : 0}>
        <Svg>
          <Sky a="#7fd6d0" b="#fff0c9" id="karSkyA" />
          <circle cx={820} cy={430} r={110} fill="#fff6c9" />
          <Medina y={1330} w={1300} x0={-60} />
          <Ground G={1330} w={1200} c="#d8b48c" d="#c29a70" />
          {nb.slice(0, 3).map(([x, i, s, g]) => (
            <Toon key={i} t={t + i * 9} s={s} shirt={NB[i]} pants="#3b3f4a" acc={NB_ACC[i]} base={{ x, y: groundY(s, g) }} facing={x < 600 ? 1 : -1} expr="happy" look={0.7} seed={i}
              talk={() => true} keys={[K(0, { ra1: 95, ra2: -10, la1: 30, la2: 100 })]} mod={(tt, p) => laugh(tt, p, i)} />
          ))}
          <Cart x={cx} y={G} s={1.25} wheel={wheel} />
          <Toon t={t} s={2.0} shirt={OMAR.shirt} pants={OMAR.pants} acc={OMAR.acc} base={{ x: omarX, y: groundY(2.0, G) }} facing={1}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "focus"], [1.4, "worried"], [2.3, "focus"]])} look={(tt) => (tt / 30 < 1.4 ? 0.8 : -0.8)}
            keys={[K(0, PUSH), K(1.3, PUSH), K(1.5, { la1: -10, la2: 0, ra1: 10, ra2: 0, head: -10 }, SNAP), K(2.4, { head: 6, la1: -14, ra1: 14 })]}
            mod={(tt, p) => (moving ? { ...p, ...walkCycle(tt, 0.32), ...PUSH } : breathe(tt, p))} />
          {nb.slice(3).map(([x, i, s, g]) => (
            <Toon key={i} t={t + i * 9} s={s} shirt={NB[i]} pants="#3b3f4a" acc={NB_ACC[i]} base={{ x, y: groundY(s, g) }} facing={-1} expr="happy" look={0.7} seed={i}
              talk={() => true} keys={[K(0, { ra1: 95, ra2: -10, la1: 30, la2: 100 })]} mod={(tt, p) => laugh(tt, p, i)} />
          ))}
          {bubbles.map(([x, y, at, r, tx], i) => sec > at && <LaughBubble key={i} x={x} y={y + Math.sin(sec * 6 + i) * 6} s={pop(sec, at) * 0.95} r={r} text={tx} />)}
        </Svg>
      </Cam>
      <Slam sec={sec} at={1.9} x={540} y={400} size={150} color="#ffd23f" rot={-5}>كروسة؟!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. PROBLEM 3.3–9.85 ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const G = 1450;
  const hajX = kf(sec, [2.6, 3.35], [1650, 1420]);
  const walking = sec > 2.6 && sec < 3.35;
  const bub = interpolate(sec, [3.85, 4.0], [0, 1], { ...cl, easing: BACK });
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 1.1, 2.0, 2.6, 3.8, 6.55], [640, 640, 1300, 1420, 1330, 1300])} cy={kf(sec, [0, 2.0, 3.8, 6.55], [1060, 990, 1000, 980])}
        z={kf(sec, [0, 1.1, 2.0, 2.6, 3.8, 6.55], [1.25, 1.18, 1.0, 1.1, 1.08, 1.16])} sec={sec} ww={2160}>
        <Svg>
          <Sky a="#9ee6ff" b="#fff3d6" id="karSkyB" />
          <Medina y={1300} w={2400} x0={-40} seed={2} palette={["#f7d6b0", "#e9b38a", "#f2c9c0", "#eed8a7"]} />
          <Ground G={1300} w={2200} />
          <Shop x={1650} y={G} s={1.0} />
          <Cart x={900} y={G} s={1.25} flip={-1} />
          <Toon t={t} s={2.0} shirt={OMAR.shirt} pants={OMAR.pants} acc={OMAR.acc} base={{ x: 560, y: groundY(2.0, G) }} facing={1}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "happy"], [3.9, "focus"]])} look={0.8} seed={1}
            keys={[K(0, { ra1: 70, ra2: 40, la1: 40, la2: 60 })]}
            mod={(tt, p) => ({ ...breathe(tt, p), ra1: 70 + Math.sin(tt * 0.35) * 18, la1: 40 - Math.sin(tt * 0.35) * 14 })} />
          <Toon t={t} s={2.05} shirt={HAJ.shirt} pants={HAJ.pants} acc={HAJ.acc} base={{ x: hajX, y: groundY(2.05, G) }} facing={-1} seed={4}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "neutral"], [3.85, "evil"], [5.3, "angry"]])} look={0.8}
            talk={(tt) => { const g = tt / 30 + 3.3; return (g > 5.95 && g < 6.97) || (g > 7.17 && g < 8.66); }}
            keys={[K(2.6, { la1: 50, la2: 110, ra1: 50, ra2: 110 }), K(3.4, { la1: 50, la2: 110, ra1: 50, ra2: 110 }), K(3.85, { ra1: 95, ra2: 0, la1: 50, la2: 110, lean: -6 }, SNAP),
              K(5.3, { ra1: 150, ra2: 20, la1: 50, la2: 110, lean: 0 }, SNAP)]}
            mod={(tt, p) => (walking ? { ...p, ...walkCycle(tt, 0.25), la1: 50, la2: 110, ra1: 50, ra2: 110 } : breathe(tt, p, 4))} />
          {bub > 0 && (
            <g transform={`translate(1130 560) scale(${bub})`}>
              <path d="M-300,-110 Q-300,-170 -240,-170 L240,-170 Q300,-170 300,-110 L300,40 Q300,100 240,100 L120,100 L150,175 L60,100 L-240,100 Q-300,100 -300,40 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
              <text x={0} y={-5} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill={INK} direction="rtl">{sec > 5.3 ? "هادي لعب!" : "ماشي تجارة!"}</text>
            </g>
          )}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= C. CONFLICT 9.85–17.05 ======================= */
const SC: React.FC = () => {
  const { sec, t } = useT();
  const G = 1450;
  if (sec < 3.85) {
    const seg = sec < 1.25 ? 0 : sec < 2.5 ? 1 : 2;
    const ls = sec - [0, 1.25, 2.5][seg];
    const skies: [string, string][] = [["#5d6f86", "#9fb3c8"], ["#ff9b3d", "#ffe08a"], ["#2b2f6b", "#f6a6b2"]];
    const shut = kf(ls, [0.55, 1.0], [1, 0.1]);
    const sunA = (sec / 3.85) * Math.PI * 2.2;
    const cust = seg + 1;
    return (
      <AbsoluteFill>
        <Cam cx={560} cy={kf(sec, [0, 3.85], [1100, 960])} z={kf(sec, [0, 3.85], [1.16, 1.02])} sec={sec}>
          <Svg>
            <Sky a={skies[seg][0]} b={skies[seg][1]} id={`karSkyC${seg}`} />
            <g transform={`rotate(${(sunA * 180) / Math.PI} 540 1300)`}>
              <circle cx={540} cy={560} r={70} fill={seg === 2 ? "#f6f2e6" : "#ffe17a"} stroke={INK} strokeWidth={5} opacity={seg === 0 ? 0.35 : 1} />
            </g>
            <Medina y={1300} w={1300} x0={-80} seed={4} palette={seg === 0 ? ["#8a93a6", "#7b8597", "#949db0"] : seg === 1 ? ["#f7c98a", "#f2a96b", "#f6d4a0"] : ["#7d6a9c", "#9a7fb0", "#8c78a8"]} />
            <Ground G={1300} w={1200} c={seg === 0 ? "#8f8a86" : "#d8b48c"} d={seg === 0 ? "#78736f" : "#c29a70"} />
            <Lamp x={120} y={G} on={seg === 2 ? 1 : seg === 0 ? 0.6 : 0} h={980} />
            <Shop x={1220} y={G} s={0.85} shut={shut} />
            <Cart x={600} y={G} s={1.1} flip={-1} />
            {Array.from({ length: cust }, (_, i) => (
              <Toon key={i} t={t + i * 11} s={1.55} shirt={NB[(i + 3) % 6]} pants="#3b3f4a" acc={NB_ACC[(i + 2) % 6]} base={{ x: 300 - i * 120, y: groundY(1.55, G + 20) }} facing={1}
                expr="happy" look={0.8} seed={i} keys={[K(0, { ra1: 60, ra2: 40 })]} mod={(tt, p) => breathe(tt, p, i)} />
            ))}
            <Toon t={t} s={1.9} shirt={OMAR.shirt} pants={OMAR.pants} acc={OMAR.acc} base={{ x: 930, y: groundY(1.9, G) }} facing={-1} seed={1}
              expr={seg === 1 ? "worried" : "focus"} look={0.6}
              keys={[K(0, { ra1: 80, ra2: 30, la1: 30, la2: 50 })]}
              mod={(tt, p) => (seg === 1 && ls > 0.5 && ls < 1.0 ? { ...breathe(tt, p), ra1: 150, ra2: 130, head: 10 } : { ...breathe(tt, p), ra1: 80 + Math.sin(tt * 0.4) * 20 })} />
            {seg === 0 && <Rain sec={sec} />}
            {seg === 1 && Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${100 + i * 100},${200 + Math.sin(sec * 5 + i) * 20} q10,-20 0,-40 q-10,-20 0,-40`} stroke="#fff1c9" strokeWidth={5} fill="none" opacity={0.6} />)}
            <Calendar x={190} y={420} s={0.75} page={sec * 3.2 + 2} />
          </Svg>
        </Cam>
      </AbsoluteFill>
    );
  }
  // the truck takes the cart
  const s = sec - 3.85;
  const tx = kf(s, [0.05, 0.65, 1.2, 1.9], [-700, 60, 60, -1400], SMOOTH);
  const towed = s > 1.05;
  const cartX = towed ? Math.min(600, tx + 540) : 600;
  const grey = kf(s, [1.4, 2.2], [0, 1]);
  const ox = kf(s, [0, 1.2, 1.75], [930, 930, 470], SMOOTH);
  const running = s > 1.2 && s < 1.75;
  return (
    <AbsoluteFill>
    <AbsoluteFill style={{ filter: `saturate(${1 - grey * 0.75})` }}>
      <Cam cx={kf(s, [0, 1.0, 1.8, 3.35], [540, 540, 520, 500])} cy={kf(s, [0, 1.8, 3.35], [1000, 1050, 1080])} z={kf(s, [0, 1.0, 1.8, 3.35], [1.0, 1.0, 1.12, 1.22])}
        r={kf(s, [1.5, 2.0], [0, -6])} sec={sec} shake={(s > 0.6 && s < 0.8) || (s > 1.4 && s < 1.65) ? 10 : 0}>
        <Svg>
          <Sky a="#6f7d92" b="#c7cfda" id="karSkyC3" />
          <Medina y={1300} w={1300} x0={-80} seed={4} palette={["#b9a58f", "#a89684", "#c2ae98"]} />
          <Ground G={1300} w={1200} c="#a39a90" d="#8c847b" />
          <Lamp x={120} y={G} on={0} h={980} />
          <Shop x={1220} y={G} s={0.85} shut={0.1} />
          {towed && <line x1={tx + 290} y1={G - 70} x2={cartX - 225} y2={G - 120} stroke={INK} strokeWidth={8} strokeDasharray="14 8" />}
          <Cart x={cartX} y={G} s={1.1} flip={-1} tilt={towed ? -4 : 0} wheel={towed ? (600 - cartX) * -0.9 : 0} />
          <Truck x={tx} y={G + 10} s={0.9} facing={-1} wheel={tx * 0.8} />
          <Toon t={t} s={1.9} shirt={OMAR.shirt} pants={OMAR.pants} acc={OMAR.acc} base={{ x: ox, y: groundY(1.9, G) }} facing={-1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 - 3.85, [[0, "focus"], [0.55, "shock"], [1.2, "panic"], [1.75, "sad"], [2.4, "cry"]])} look={(tt) => (tt / 30 - 3.85 < 1.75 ? 0.9 : -0.5)}
            keys={[K(3.85, { ra1: 80, ra2: 30 }), K(4.4, { la1: -120, la2: -40, ra1: 120, ra2: 40, head: -10 }, SNAP), K(5.6, { la1: -120, la2: -40, ra1: 120, ra2: 40 }),
              K(5.8, { ll1: -60, ll2: 95, rl1: 50, rl2: 90, lean: 14, head: 26, la1: -10, la2: 0, ra1: 10, ra2: 0 }, SMOOTH)]}
            mod={(tt, p) => (running ? { ...p, ...runCycle(tt, 0.55) } : s > 1.75 ? { ...p, y: groundY(1.9, G) + 60 + Math.sin(tt * 0.12) * 2 } : breathe(tt, p, 1))} />
        </Svg>
      </Cam>
    </AbsoluteFill>
      {s > 1.55 && (
        <div style={{ position: "absolute", left: 540, top: 470, transform: `translate(-50%,-50%) scale(${interpolate(s - 1.55, [0, 0.1, 0.18], [3, 0.92, 1], cl)}) rotate(-6deg)`,
          fontFamily: "Anton", fontSize: 330, lineHeight: 1, color: "#e5394b", WebkitTextStroke: `26px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.35)" }}>0</div>
      )}
    </AbsoluteFill>
  );
};

/* ======================= D. "WHERE IS OMAR?" 17.05–19.9 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const G = 1450;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 1.45, 2.85], [430, 450, 820])} cy={kf(sec, [0, 1.45, 2.85], [1040, 1040, 1020])} z={kf(sec, [0, 1.45, 2.85], [1.12, 1.12, 1.4])} sec={sec}>
        <Svg>
          <Sky a="#b8a9d9" b="#f4e3f0" id="karSkyD" />
          <Medina y={1300} w={1300} x0={-80} seed={6} palette={["#d9b8c4", "#c9a6b8", "#e2c6cf"]} />
          <Ground G={1300} w={1200} c="#c8b3a6" d="#b39d90" />
          <Shop x={1000} y={G} s={0.9} />
          <rect x={300} y={G - 260} width={330} height={250} rx={18} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="22 16" opacity={0.85} />
          {[[150, 0], [330, 1], [520, 2]].map(([x, i]) => (
            <g key={i}>
              <Toon t={t + i * 7} s={1.6} shirt={NB[(i + 3) % 6]} pants="#3b3f4a" acc={NB_ACC[(i + 2) % 6]} base={{ x, y: groundY(1.6, G + 30) }} facing={i === 1 ? -1 : 1}
                expr="worried" look={(tt) => Math.sin(tt * 0.08 + i * 2)} seed={i} keys={[K(0, { la1: -55, la2: -100, ra1: 55, ra2: 100, head: 8 })]} mod={(tt, p) => ({ ...breathe(tt, p, i), head: Math.sin(tt * 0.08 + i * 2) * 14 })} />
              <text x={x + 10} y={860 + Math.sin(sec * 5 + i) * 12} textAnchor="middle" fontFamily="Bangers" fontSize={120} fill="#ffd23f" stroke={INK} strokeWidth={6} paintOrder="stroke"
                opacity={interpolate(sec, [0.2 + i * 0.25, 0.35 + i * 0.25], [0, 1], cl)}>?</text>
            </g>
          ))}
          <Toon t={t} s={1.9} shirt={HAJ.shirt} pants={HAJ.pants} acc={HAJ.acc} base={{ x: 860, y: groundY(1.9, G) }} facing={-1} seed={4}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "neutral"], [1.4, "worried"]])} look={0.9}
            keys={[K(0, { la1: 50, la2: 110, ra1: 50, ra2: 110 }), K(1.5, { ra1: 30, ra2: 145, la1: 25, la2: 80, head: 10 }, SMOOTH)]} mod={(tt, p) => breathe(tt, p, 4)} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= E. TWIST 19.9–27.0 ======================= */
const Memory: React.FC<{ x: number; y: number; r: number; kind: number; s: number; sec: number }> = ({ x, y, r, kind, s, sec }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-120} y={-130} width={240} height={270} fill="#fffaf0" stroke={INK} strokeWidth={6} />
    <rect x={-100} y={-110} width={200} height={190} fill={["#7b8aa0", "#ffb35c", "#5b4f8f"][kind]} />
    {kind === 0 && Array.from({ length: 10 }, (_, i) => <line key={i} x1={-90 + i * 20} y1={-100 + ((sec * 300 + i * 40) % 160)} x2={-96 + i * 20} y2={-80 + ((sec * 300 + i * 40) % 160)} stroke="#dde8f5" strokeWidth={3} />)}
    {kind === 1 && <circle cx={50} cy={-60} r={30} fill="#ffe17a" stroke={INK} strokeWidth={4} />}
    {kind === 2 && <circle cx={-50} cy={-62} r={22} fill="#f6f2e6" />}
    <g transform="translate(-20 70) scale(0.28)"><Cart x={0} y={0} s={1} flip={-1} sign={false} /></g>
    <circle cx={60} cy={10} r={16} fill="#fbfaf6" stroke={INK} strokeWidth={4} />
    <rect x={52} y={26} width={16} height={46} rx={6} fill={OMAR.shirt} stroke={INK} strokeWidth={3} />
  </g>
);

const SE: React.FC = () => {
  const { sec, t } = useT();
  const G = 1450;
  if (sec < 2.6) {
    const shut = kf(sec, [0.15, 1.5], [0, 1], SMOOTH);
    return (
      <AbsoluteFill>
        <Cam cx={kf(sec, [0, 2.6], [560, 420])} cy={kf(sec, [0, 2.6], [1000, 1020])} z={kf(sec, [0, 2.6], [1.02, 1.25])} sec={sec}>
          <Svg>
            <Sky a="#6b4c9a" b="#ff9a76" id="karSkyE1" />
            <circle cx={820} cy={1120} r={150} fill="#ffcf70" opacity={0.85} />
            <Medina y={1300} w={1300} x0={-80} seed={1} palette={["#c77a6a", "#b56a66", "#d48c72"]} />
            <Ground G={1300} w={1200} c="#b58a6a" d="#9c7558" />
            <Shop x={640} y={G} s={0.95} shut={shut} night={1} />
            <Toon t={t} s={1.95} shirt={HAJ.shirt} pants={HAJ.pants} acc={sec > 1.7 ? [...HAJ.acc, "phoneR"] : HAJ.acc} base={{ x: 260, y: groundY(1.95, G), lean: 8 }} facing={1} seed={4}
              expr={(tt) => pick<Expr>(tt / 30, [[0, "sad"], [1.7, "neutral"]])} look={(tt) => (tt / 30 < 1.6 ? 0.8 : -0.3)}
              talk={(tt) => tt / 30 > 2.0}
              keys={[K(0, { ra1: 110, ra2: 30, la1: 20, la2: 10, lean: 10 }), K(1.5, { ra1: 60, ra2: 20, la1: 20, lean: 12, head: 16 }), K(1.75, { ra1: 150, ra2: 150, la1: 20, lean: 6, head: 6 }, SNAP)]}
              mod={(tt, p) => breathe(tt, p, 4)}>
              {(j) => <Cane x={j.lHand[0] + 6} y={G} r={-6} s={1.1} />}
            </Toon>
          </Svg>
        </Cam>
      </AbsoluteFill>
    );
  }
  const s = sec - 2.6;
  const ox = kf(s, [0, 0.7], [1180, 730]);
  const walking = s < 0.7;
  const shine = kf(s, [0.7, 0.95], [0, 1]);
  const flip = s < 3.23 ? 1 : Math.cos(kf(s, [3.23, 3.6], [0, Math.PI * 2]));
  const named = s > 3.32;
  const glow = kf(s, [3.4, 3.9], [0, 1]);
  const shut = kf(s, [3.6, 4.4], [1, 0], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(s, [0, 0.7, 1.0, 1.85, 2.15, 3.1, 3.4, 4.5], [560, 560, 520, 520, 540, 540, 560, 560])} cy={kf(s, [0, 0.7, 1.0, 1.85, 2.15, 3.1, 3.4, 4.5], [1020, 1020, 1060, 1060, 950, 950, 900, 960])}
        z={kf(s, [0, 0.7, 1.0, 1.85, 2.15, 3.1, 3.4, 4.5], [1.05, 1.05, 1.4, 1.4, 1.02, 1.02, 1.08, 1.04], OUT)} sec={sec} shake={s > 3.3 && s < 3.5 ? 6 : 0}>
        <Svg>
          <Sky a="#4b3b7a" b="#ff9a76" id="karSkyE2" />
          <circle cx={820} cy={1180} r={150} fill="#ffcf70" opacity={0.8} />
          <Medina y={1300} w={1300} x0={-80} seed={1} palette={["#c77a6a", "#b56a66", "#d48c72"]} />
          <Ground G={1300} w={1200} c="#b58a6a" d="#9c7558" />
          <Shop x={540} y={G} s={0.95} shut={shut} night={1} name={named ? "حانوت عمر" : "حانوت الحاج"} signFlip={flip} glow={glow} />
          <Toon t={t} s={1.95} shirt={HAJ.shirt} pants={HAJ.pants} acc={HAJ.acc} base={{ x: 330, y: groundY(1.95, G), lean: 6 }} facing={1} seed={4}
            expr={(tt) => pick<Expr>(tt / 30 - 22.5 + 19.9, [[0, "neutral"], [0.6, "happy"], [3.3, "relief"]])} look={0.8}
            talk={(tt) => { const g = tt / 30 + 19.9; return (g > 24.45 && g < 25.56) || (g > 25.73 && g < 26.84); }}
            keys={[K(2.6, { ra1: 20, ra2: 10, la1: 20 }), K(3.1, { ra1: 88, ra2: 0, la1: 20, lean: 8 }, SNAP), K(5.2, { ra1: 88, ra2: 0, la1: 20 }), K(5.5, { ra1: 30, ra2: 20, la1: 20 }, SMOOTH)]}
            mod={(tt, p) => breathe(tt, p, 4)}>
            {(j) => (
              <g>
                <Cane x={j.lHand[0] + 6} y={G} r={-6} s={1.1} />
                {s > 0.45 && s < 2.9 && <Key x={j.rHand[0] + 30} y={j.rHand[1] - 10} s={0.55} r={-70} shine={shine} t={sec} />}
              </g>
            )}
          </Toon>
          <Toon t={t} s={1.95} shirt={OMAR.shirt} pants={OMAR.pants} acc={OMAR.acc} base={{ x: ox, y: groundY(1.95, G) }} facing={-1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 - 22.5 + 19.9, [[0, "sad"], [0.75, "shock"], [2.9, "cry"], [3.45, "happy"]])} look={0.85}
            keys={[K(2.6, {}), K(3.4, { la1: -120, la2: -40, ra1: 120, ra2: 40, head: -8 }, SNAP), K(5.4, { la1: -60, la2: -20, ra1: 85, ra2: 0 }, SMOOTH), K(6.1, { la1: -150, la2: -20, ra1: 150, ra2: 20 }, SNAP)]}
            mod={(tt, p) => (walking ? { ...p, ...walkCycle(tt, 0.26) } : breathe(tt, p, 1))}>
            {(j) => (s >= 2.9 && s < 3.6 ? <Key x={j.rHand[0] - 20} y={j.rHand[1] - 10} s={0.55} r={70} shine={1 - kf(s, [3.2, 3.6], [0, 1])} t={sec} /> : null)}
          </Toon>
          {s > 1.95 && s < 3.15 && [[260, 560, -8, 0], [540, 520, 4, 1], [820, 560, 9, 2]].map(([x, y, r, k], i) => (
            <Memory key={i} x={x} y={y} r={r} kind={k} s={pop(s, 1.95 + i * 0.12) * 0.9} sec={sec} />
          ))}
          {s > 3.4 && Array.from({ length: 14 }, (_, i) => {
            const d = (s - 3.4 + i * 0.17) % 1.6;
            return <circle key={i} cx={540 + Math.cos(i * 1.9) * (120 + d * 260)} cy={760 + Math.sin(i * 1.9) * (60 + d * 120) - d * 120} r={7} fill="#ffe17a" opacity={1 - d / 1.6} />;
          })}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= F. MESSAGE 27.0–30 ======================= */
const SF: React.FC = () => {
  const { sec, t } = useT();
  const G = 1450;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 3], [1060, 1000])} z={kf(sec, [0, 3], [1.22, 1.06], OUT)} sec={sec}>
        <Svg>
          <Sky a="#8fe3ff" b="#fff1c2" id="karSkyF" />
          <circle cx={180} cy={420} r={100} fill="#fff1a8" />
          <Medina y={1300} w={1300} x0={-80} seed={3} />
          <Ground G={1300} w={1200} c="#e0bf95" d="#c9a77c" />
          <Shop x={620} y={G} s={0.95} name="حانوت عمر" glow={0.7} />
          <rect x={60} y={G - 150} width={150} height={20} rx={8} fill="#8a5a33" stroke={INK} strokeWidth={5} />
          <rect x={80} y={G - 130} width={16} height={130} fill="#8a5a33" stroke={INK} strokeWidth={4} />
          <rect x={174} y={G - 130} width={16} height={130} fill="#8a5a33" stroke={INK} strokeWidth={4} />
          <Toon t={t} s={1.8} shirt={HAJ.shirt} pants={HAJ.pants} acc={HAJ.acc} base={{ x: 140, y: G - 150 - 6 - 1.8 * 0 - 0, ll1: 82, ll2: -82, rl1: 88, rl2: -84 }} facing={1} expr="relief" look={0.9} seed={4}
            keys={[K(0, { ra1: 70, ra2: 60 })]} mod={(tt, p) => breathe(tt, p, 4)}>
            {(j) => <rect x={j.rHand[0] - 12} y={j.rHand[1] - 36} width={24} height={36} rx={4} fill="#c9f0d3" stroke={INK} strokeWidth={4} />}
          </Toon>
          <Toon t={t} s={2.0} shirt={OMAR.shirt} pants={OMAR.pants} acc={OMAR.acc} base={{ x: 600, y: groundY(2.0, G) }} facing={1} expr="happy" look={0.6} seed={1}
            keys={[K(0, { la1: -40, ra1: 80, ra2: 20 }), K(2.15, { la1: -150, la2: -20, ra1: 150, ra2: 20 }, SNAP)]} mod={(tt, p) => breathe(tt, p, 1)} />
          {[[860, 0, -1], [990, 2, -1]].map(([x, i, f]) => (
            <Toon key={i} t={t + i * 5} s={1.7} shirt={NB[i]} pants="#3b3f4a" acc={NB_ACC[i]} base={{ x, y: groundY(1.7, G + 30) }} facing={f} expr="happy" look={0.7} seed={i}
              keys={[K(0, {})]} mod={(tt, p) => clap(tt, p, i)} />
          ))}
          {sec > 0.3 && Array.from({ length: 26 }, (_, i) => {
            const y = ((sec - 0.3) * 520 + i * 83) % 1500;
            return <rect key={i} x={(i * 151) % 1080 + Math.sin(sec * 3 + i) * 20} y={y} width={16} height={26} fill={NB[i % 6]} transform={`rotate(${sec * 220 + i * 40} ${(i * 151) % 1080} ${y})`} />;
          })}
        </Svg>
      </Cam>
      <Slam sec={sec} at={2.15} x={540} y={330} size={190} color="#ffd23f" rot={-4}>كمّل!</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [[0, 3.3, SA], [3.3, 9.85, SB], [9.85, 17.05, SC], [17.05, 19.9, SD], [19.9, 27.0, SE], [27.0, 30, SF]];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 3.3], ["l3", 5.95], ["l4", 9.9], ["l5", 13.85], ["l6", 17.15], ["l7", 20.0], ["l8", 22.65], ["l9", 27.1],
];
const VOD: Record<string, number> = { l1: 3.05, l2: 2.55, l3: 2.71, l4: 3.71, l5: 3.02, l6: 2.33, l7: 2.47, l8: 4.19, l9: 2.62 };

export const KAR_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.75, text: "الحومة كاملة ضحكات على عمر…", hl: ["ضحكات"] },
  { a: 1.85, b: 3.1, text: "حيت خرج بكروسة!", hl: ["بكروسة!"], big: true },
  { a: 3.3, b: 4.32, text: "كروسة ديال البطاطا،", hl: ["البطاطا،"] },
  { a: 4.45, b: 5.75, text: "قدام حانوت الحاج.", hl: ["الحاج."] },
  { a: 5.95, b: 6.97, text: "والحاج كل صباح:" },
  { a: 7.17, b: 8.66, text: "«هادي ماشي تجارة، هادي لعب!»", hl: ["لعب!»"] },
  { a: 9.9, b: 11.44, text: "عمر ما جاوبش.", hl: ["جاوبش."] },
  { a: 11.56, b: 13.61, text: "الشتا، الشمس… كل نهار هو الأول.", hl: ["الأول."] },
  { a: 13.85, b: 15.2, text: "نهار، داو ليه الكروسة…", hl: ["الكروسة…"] },
  { a: 15.25, b: 16.87, text: "ورجع للصفر.", hl: ["للصفر."], big: true },
  { a: 17.15, b: 18.52, text: "ولكن الكليان بقاو كيسولو:", hl: ["الكليان"] },
  { a: 18.7, b: 19.48, text: "فين عمر؟", hl: ["عمر؟"], big: true },
  { a: 20.0, b: 21.45, text: "الحاج كبر، وبغا يرتاح…" },
  { a: 21.58, b: 22.47, text: "وعيط لعمر.", hl: ["لعمر."] },
  { a: 22.65, b: 24.42, text: "عطاه الساروت ديال الحانوت:", hl: ["الساروت"] },
  { a: 24.45, b: 25.56, text: "«شفتك كل صباح…", hl: ["صباح…"] },
  { a: 25.73, b: 26.84, text: "نتا اللي تستاهلو.»", hl: ["تستاهلو.»"], big: true },
  { a: 27.1, b: 28.9, text: "اللي كيضحك عليك… راه كيتفرج.", hl: ["كيتفرج."] },
  { a: 29.17, b: 29.8, text: "كمّل!", hl: ["كمّل!"], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/whoosh_long", 0.35), ...[0, 0.3, 0.6, 0.9, 1.2].map((a) => S(a + 0.05, "fx/step", 0.3)), S(0.25, "sfx/pop", 0.35), S(0.55, "sfx/pop", 0.35), S(0.85, "sfx/pop", 0.35), S(1.15, "sfx/pop", 0.35),
  S(1.3, "sfx/thud", 0.35), S(1.88, "sfx/slam", 0.5), S(1.9, "sfx/boing", 0.3),
  S(3.2, "sfx/whoosh", 0.4), S(4.45, "sfx/whoosh_long", 0.35), S(5.9, "fx/door", 0.3), ...[0, 0.25, 0.5].map((a) => S(5.95 + a, "fx/step", 0.28)), S(7.15, "sfx/pop", 0.4), S(8.6, "sfx/stamp", 0.45), S(8.62, "sfx/buzz", 0.2),
  S(9.75, "sfx/whoosh_long", 0.4), S(11.1, "sfx/swish", 0.35), S(11.12, "sfx/clink", 0.25), S(12.35, "sfx/swish", 0.35), ...Array.from({ length: 8 }, (_, i) => S(10.1 + i * 0.45, "sfx/page", 0.18)),
  S(13.6, "sfx/whoosh", 0.35), S(13.95, "sfx/horn", 0.4), S(14.45, "sfx/impact", 0.35), S(14.9, "sfx/chains", 0.45), S(15.1, "sfx/whoosh_long", 0.35), S(15.4, "sfx/slam", 0.45), S(15.45, "sfx/shatter", 0.18),
  S(17.0, "sfx/swish", 0.35), S(17.3, "sfx/boing", 0.18), S(17.55, "sfx/boing", 0.18), S(17.8, "sfx/boing", 0.18), S(18.55, "sfx/whoosh", 0.3),
  S(19.85, "sfx/whoosh_long", 0.35), S(20.1, "sfx/riser", 0.15), S(21.6, "fx/ring", 0.35),
  S(22.45, "sfx/whoosh", 0.35), ...[0, 0.3, 0.6].map((a) => S(22.5 + a, "fx/step", 0.28)), S(23.3, "sfx/gold", 0.4), S(23.32, "sfx/ding", 0.35),
  S(24.5, "sfx/pop", 0.3), S(24.62, "sfx/pop", 0.3), S(24.74, "sfx/pop", 0.3), S(25.75, "sfx/swirl", 0.3), S(25.95, "sfx/kaching", 0.35), S(26.2, "sfx/stinger", 0.25),
  S(26.95, "sfx/whoosh", 0.35), S(27.3, "fx/cash", 0.3), S(29.15, "sfx/slam", 0.45), S(29.17, "sfx/gold", 0.3),
];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const Karrossa: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <Iris at={3.3} x={900} y={1100} color="#2d9c8f" />
    <Wipe at={9.85} color="#f2b632" edge="#ff7a2f" dir={1} />
    <Whip at={11.1} dir={1} />
    <Whip at={12.35} dir={1} />
    <Flash at={13.72} color="#fff" dur={0.25} />
    <Iris at={17.05} x={460} y={1200} color="#3b2e4a" />
    <Wipe at={19.9} color="#6b4c9a" edge="#ffcf70" dir={-1} />
    <Flash at={22.5} color="#ffe6a3" dur={0.25} />
    <Flash at={25.95} color="#fff6c9" dur={0.35} />
    <Iris at={27.0} x={620} y={900} color="#ffcf70" />
    <Captions phrases={KAR_PHRASES} y={CAP_Y} />
    <Sequence from={0} durationInFrames={Math.round(27.0 * FPS)}>
      <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
      <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    </Sequence>
    <Sequence from={Math.round(27.3 * FPS)}>
      <SoulMark x={540} y={1830} scale={1.0} opacity={0.95} />
    </Sequence>
    <Audio src={staticFile(`${A}/score.wav`)} volume={(f) => 0.5 * (voiceAt(f / FPS) ? 0.42 : 1)} />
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
export const KarrossaCover: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Freeze frame={Math.round(2.6 * FPS)}><SA /></Freeze>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.0) 50%, rgba(0,0,0,0.6) 100%)" }} />
    <div dir="rtl" style={{ position: "absolute", left: 50, right: 50, top: 1480, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 112, lineHeight: 1.15, color: "#fff",
      WebkitTextStroke: `14px ${INK}`, paintOrder: "stroke fill", textShadow: "0 12px 0 rgba(0,0,0,0.4)" }}>
      ضحكو على <span style={{ color: "#ffd23f" }}>الكروسة</span>…<br />والنهاية؟ <span style={{ color: "#ff9f40" }}>صدمة!</span>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
