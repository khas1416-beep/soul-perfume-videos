import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SMOOTH, SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr } from "../almokalama/Toon";
import { Street } from "../almokalama/Sets";
import { Bill, Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT, BACK } from "../almokalama/lib";
import { Biz, Calendar, Car, Coin, Debt, Envelope, Icon, Jar, MoneyBar, Tower } from "./Props";

/** «نفس الخلصة» — SOUL STICKMAN STUDIO pilot. 30 s, 1080x1920, 60 fps. */
export const SAL_DURATION = 30 * FPS;
const A = "salary";
const SFXDIR = "almokalama";

const KARIM = { shirt: "#e2524a", pants: "#2d2d38", acc: ["hair", "tie"] as const };
const SAMIR = { shirt: "#1f9e95", pants: "#3b3f4a", acc: ["glasses"] as const };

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

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; stroke?: string; rot?: number; children: React.ReactNode; out?: number }> = ({
  sec, at, x, y, size, color = "#ffd23f", stroke = INK, rot = -4, children, out,
}) => {
  const d = sec - at;
  if (d < 0) return null;
  const s = interpolate(d, [0, 0.09, 0.15, 0.22], [3, 0.9, 1.06, 1], cl);
  let o = interpolate(d, [0, 0.05], [0, 1], cl);
  if (out !== undefined) o *= interpolate(sec, [out, out + 0.15], [1, 0], cl);
  return (
    <div dir="rtl" style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`, opacity: o, fontFamily: FONT_AR.title, fontSize: size, color,
      WebkitTextStroke: `${size * 0.1}px ${stroke}`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 10px 0 rgba(0,0,0,0.3)", lineHeight: 1 }}>
      {children}
    </div>
  );
};

const Office: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#ece6f8" />
    <rect x={90} y={330} width={900} height={620} rx={20} fill="#bfe3f7" stroke={INK} strokeWidth={8} />
    {[[140, 620, 120, 330], [280, 520, 110, 430], [410, 680, 140, 270], [570, 560, 120, 390], [710, 640, 130, 310], [860, 590, 100, 360]].map(([x, y, w, h], i) => (
      <g key={i}>
        <rect x={x} y={y} width={w} height={h} fill="#8fb3cc" />
        {Array.from({ length: Math.floor(h / 60) }, (_, k) => <rect key={k} x={x + 20} y={y + 20 + k * 60} width={w - 40} height={24} fill="#d9eefb" opacity={0.7} />)}
      </g>
    ))}
    <rect x={90} y={330} width={900} height={620} rx={20} fill="none" stroke={INK} strokeWidth={8} />
    <line x1={540} y1={330} x2={540} y2={950} stroke={INK} strokeWidth={8} />
    <rect x={0} y={1500} width={W} height={420} fill="#c9bfe0" />
    <rect x={0} y={1500} width={W} height={14} fill="#a99ccc" />
  </g>
);

/* ======================= A. HOOK 0–4.3 ======================= */
export const SA: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const split = sec >= 1.85;
  const sl = kf(sec, [1.85, 2.15], [1, 0], OUT);
  if (!split) {
    const z = kf(sec, [0, 0.5], [1.6, 1.0], OUT);
    return (
      <AbsoluteFill>
        <Cam cx={540} cy={kf(sec, [0, 0.5], [1150, 1050], OUT)} z={z} sec={sec}>
          <Svg>
            <Office />
            {[[300, 1, KARIM, 0], [780, -1, SAMIR, 4]].map(([x, fc, C, seed], i) => {
              const c = C as typeof KARIM;
              return (
                <Toon key={i} t={t} s={2.2} shirt={c.shirt} pants={c.pants} acc={[...c.acc]} base={{ x: x as number, y: groundY(2.2, G) }} facing={fc as number} expr="neutral" look={0.9} seed={seed as number}
                  keys={[K(0, { ra1: 70, ra2: 70, la1: -20 })]} mod={(tt, p) => breathe(tt, p, seed as number)}>
                  {(j) => <Envelope x={j.rHand[0]} y={j.rHand[1] - 30} s={0.9} r={(fc as number) * -8} />}
                </Toon>
              );
            })}
          </Svg>
        </Cam>
        <Slam sec={sec} at={0.15} x={540} y={830} size={260} color="#fff" rot={0}>=</Slam>
      </AbsoluteFill>
    );
  }
  const s2 = sec - 1.85;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* top: Samir, golden */}
      <AbsoluteFill style={{ clipPath: "polygon(0 0, 100% 0, 100% 930px, 0 990px)", transform: `translateX(${sl * 1080}px)` }}>
        <Svg>
          <defs>
            <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcf4d" /><stop offset="1" stopColor="#fff3c4" /></linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#gold)" />
          <path d={`M80,880 L${80 + kf(s2, [0, 1.6], [0, 1]) * 860},${880 - kf(s2, [0, 1.6], [0, 1]) * 620}`} stroke="#2fbf71" strokeWidth={34} strokeLinecap="round" />
          {s2 > 1.55 && <polygon points="940,250 990,370 870,330" fill="#2fbf71" transform="rotate(8 940 300)" />}
          {Array.from({ length: 8 }, (_, i) => {
            const d = s2 - i * 0.18;
            return d > 0 ? <Coin key={i} x={150 + i * 110} y={900 - Math.min(1, d * 2) * (120 + i * 40)} s={0.9} r={d * 200} /> : null;
          })}
          <Toon t={t} s={2.0} shirt={SAMIR.shirt} pants={SAMIR.pants} acc={[...SAMIR.acc]} base={{ x: 700, y: groundY(2.0, 940) }} facing={-1} expr="happy" look={0.6} seed={4}
            keys={[K(1.85, { la1: -30, ra1: 30 }), K(2.2, { la1: -140, la2: -30, ra1: 140, ra2: 30 }, SNAP)]} mod={(tt, p) => breathe(tt, p, 4)} />
        </Svg>
      </AbsoluteFill>
      {/* bottom: Karim, grey + debt */}
      <AbsoluteFill style={{ clipPath: "polygon(0 990px, 100% 930px, 100% 100%, 0 100%)", transform: `translateX(${-sl * 1080}px)` }}>
        <Svg>
          <rect width={W} height={H} fill="#4b5563" />
          {Array.from({ length: 50 }, (_, i) => {
            const x = (i * 97) % W, y = 900 + ((s2 * 1500 + i * 157) % 1050);
            return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 46} stroke="#a7b3c4" strokeWidth={3} opacity={0.5} />;
          })}
          <path d={`M120,1120 L${120 + kf(s2, [0, 1.6], [0, 1]) * 840},${1120 + kf(s2, [0, 1.6], [0, 1]) * 560}`} stroke="#e5394b" strokeWidth={34} strokeLinecap="round" />
          {Array.from({ length: 7 }, (_, i) => {
            const d = s2 - 0.2 - i * 0.22;
            return d > 0 ? <Debt key={i} x={130 + ((i * 173) % 820)} y={Math.min(1760 - (i % 3) * 30, 950 + d * 1100)} r={(i % 2 ? 1 : -1) * (10 + d * 40)} s={0.75} /> : null;
          })}
          <Toon t={t} s={2.0} shirt={KARIM.shirt} pants={KARIM.pants} acc={[...KARIM.acc]} base={{ x: 380, y: groundY(2.0, 1820) }} facing={1} expr={(tt) => (tt < 2.6 * 30 ? "worried" : "scared")} look={-0.3}
            keys={[K(1.85, { la1: -20, ra1: 20 }), K(2.4, { la1: -150, la2: -110, ra1: 150, ra2: 110, head: 12 }, SMOOTH)]} mod={(tt, p) => ({ ...p, y: p.y + Math.sin(tt * 1.3) * 2 })} />
        </Svg>
      </AbsoluteFill>
      <Svg>
        <polygon points={`${-1080 * sl},984 ${1080 - 1080 * sl},924 ${1080 - 1080 * sl},946 ${-1080 * sl},1006`} fill="#ffd23f" />
      </Svg>
      <Slam sec={sec} at={3.0} x={540} y={962} size={170} color="#fff" stroke={INK} rot={-3}>علاش؟</Slam>
    </AbsoluteFill>
  );
};

/* ======================= B. PAYDAY 4.3–10.0 (world 2160 wide) ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const kIcons: [Parameters<typeof Icon>[0]["kind"], number, number][] = [["coffee", 210, 520], ["shirt", 420, 400], ["burger", 660, 400], ["ticket", 870, 520], ["phone", 540, 640]];
  const drainK = kf(sec, [0.3, 1.95], [1, 0.06]);
  const sIcons: [Parameters<typeof Icon>[0]["kind"], number, number][] = [["house", 1080 + 360, 460], ["food", 1080 + 620, 400]];
  const cutOn = sec > 2.55;
  const sliceT = kf(sec, [2.95, 3.45], [0, 1], SMOOTH);
  const barS = sec < 2.95 ? 1 : sec < 4.0 ? 0.82 : kf(sec, [4.0, 5.0], [0.82, 0.08]);
  const jarFill = kf(sec, [3.4, 3.7], [0, 0.38], BACK);
  const cx = kf(sec, [0, 2.15, 2.6, 5.7], [540, 560, 1600, 1640]);
  return (
    <AbsoluteFill>
      <Cam cx={cx} cy={kf(sec, [0, 5.7], [980, 940])} z={kf(sec, [0, 2.2, 2.6, 5.7], [1.0, 1.06, 1.0, 1.08])} sec={sec} ww={2160}>
        <Svg>
          <rect x={0} y={0} width={1080} height={H} fill="#ffe1dc" />
          <rect x={1080} y={0} width={1080} height={H} fill="#dcf5ef" />
          <rect x={0} y={G} width={2160} height={H - G} fill="#e7d9cf" />
          <rect x={1080} y={G} width={1080} height={H - G} fill="#c7e7df" />
          {/* Karim side */}
          {kIcons.map(([k, x, y], i) => {
            const a = 0.3 + i * 0.32;
            const pop = interpolate(sec, [a + 0.25, a + 0.4], [0, 1], { ...cl, easing: BACK });
            const fl = kf(sec, [a, a + 0.3], [0, 1], SMOOTH);
            return (
              <g key={k}>
                {pop > 0 && <Icon kind={k} x={x} y={y} s={0.85 * pop} />}
                {fl > 0 && fl < 1 && <Bill x={760 + (x - 760) * fl} y={1350 - 560 * drainK - 200 * Math.sin(fl * Math.PI) + (y - (1350 - 560 * drainK)) * fl} r={fl * 360} s={0.8} />}
              </g>
            );
          })}
          <MoneyBar x={760} y={1350} h={drainK} color="#e98b84" />
          {sec > 1.7 && (
            <g transform={`translate(760 1250) scale(${interpolate(sec - 1.7, [0, 0.12], [0.3, 1], cl)})`}>
              <rect x={-130} y={-46} width={260} height={84} rx={18} fill="#fff" stroke={INK} strokeWidth={5} />
              <text y={16} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={46} fill="#e5394b">اللي بقا؟</text>
            </g>
          )}
          <Toon t={t} s={2.1} shirt={KARIM.shirt} pants={KARIM.pants} acc={[...KARIM.acc]} base={{ x: 320, y: groundY(2.1, G) }} facing={1}
            expr={(tt) => (tt < 1.5 * 30 ? "happy" : "worried")} look={(tt) => (tt < 1.5 * 30 ? 0.2 : 0.9)} seed={0}
            keys={[K(0, { la1: -30, ra1: 30 }), K(0.3, { la1: -140, la2: -30, ra1: 150, ra2: 20 }, SNAP), K(0.6, { la1: -120, ra1: 130 }), K(0.9, { la1: -150, ra1: 150 }), K(1.2, { la1: -120, ra1: 130 }),
              K(1.55, { la1: -20, la2: 0, ra1: 70, ra2: 60, head: 14, lean: 6 }, SMOOTH)]} mod={(tt, p) => breathe(tt, p)} />
          {/* Samir side */}
          {sIcons.map(([k, x, y], i) => {
            const a = 4.0 + i * 0.45;
            const pop = interpolate(sec, [a + 0.25, a + 0.4], [0, 1], { ...cl, easing: BACK });
            const fl = kf(sec, [a, a + 0.35], [0, 1], SMOOTH);
            return (
              <g key={k}>
                {pop > 0 && <Icon kind={k} x={x} y={y} s={0.85 * pop} />}
                {fl > 0 && fl < 1 && <Bill x={1640 + (x - 1640) * fl} y={1000 - 200 * Math.sin(fl * Math.PI) + (y - 1000) * fl} r={fl * 360} s={0.8} />}
              </g>
            );
          })}
          <MoneyBar x={1640} y={1350} h={barS} color="#4fb06d" cut={cutOn && sec < 2.95 ? 0.82 : undefined} />
          {sec > 2.95 && sliceT < 1 && (
            <g transform={`translate(${1640 + (1930 - 1640) * sliceT} ${1350 - 560 * 0.91 - 260 * Math.sin(sliceT * Math.PI) + (180) * sliceT}) rotate(${sliceT * 25})`}>
              <rect x={-80} y={-50} width={160} height={100} rx={16} fill="#4fb06d" stroke={INK} strokeWidth={6} />
              <text y={18} textAnchor="middle" fontFamily="Anton" fontSize={50} fill="#fff">DH</text>
            </g>
          )}
          <Jar x={1900} y={1500} s={1.0} fill={jarFill} glow={kf(sec, [3.4, 3.6, 5.7], [0, 1, 0.6])} />
          <Toon t={t} s={2.1} shirt={SAMIR.shirt} pants={SAMIR.pants} acc={[...SAMIR.acc]} base={{ x: 1340, y: groundY(2.1, G) }} facing={1}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "focus"], [3.45, "happy"]])} look={0.9} seed={4}
            keys={[K(2.3, { la1: -20, ra1: 30 }), K(2.6, { ra1: 95, ra2: 0, lean: 6 }, SNAP), K(3.0, { ra1: 110, ra2: -20 }), K(3.5, { la1: -150, la2: -20, ra1: 40, ra2: 30, lean: 0 }, SNAP), K(4.0, { la1: -20, ra1: 30 })]}
            mod={(tt, p) => breathe(tt, p, 4)} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= C. DEVELOPMENT 10.0–17.0 (world 3840 tall) ======================= */
const SC: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const carX = kf(sec, [0, 0.8], [1500, 760], OUT);
  const hasPhone = sec > 1.0;
  const cy = kf(sec, [0, 3.2, 3.6, 7.0], [960, 960, 2880, 2860]);
  const stage = sec < 5.5 ? 0 : sec < 6.3 ? 1 : 2;
  const bizPop = interpolate(sec, [4.6, 4.8], [0, 1], { ...cl, easing: BACK });
  const grow = sec > 5.5 && sec < 5.7 ? 1.12 : sec > 6.3 && sec < 6.5 ? 1.12 : 1;
  const chart = kf(sec, [4.8, 7.0], [0, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={cy} z={kf(sec, [0, 3.2, 3.6, 7.0], [1.0, 1.06, 1.0, 1.08])} sec={sec} wh={3840}>
        <Svg>
          <Street off={sec * 60 + 400} />
          <Calendar x={190} y={260} s={0.7} page={sec * 3} />
          <Car x={carX} y={1430} s={1.15} wheel={-carX * 0.8} />
          {sec > 1.0 && <g transform={`translate(${carX - 40} 1290) rotate(-6) scale(${interpolate(sec - 1.0, [0, 0.15], [0.3, 0.7], cl)})`}><Debt x={0} y={0} /></g>}
          {Array.from({ length: 7 }, (_, i) => {
            const a = 1.8 + i * 0.2;
            const d = sec - a;
            if (d < 0) return null;
            return <Debt key={i} x={140 + (i % 3) * 30} y={Math.min(1440 - i * 18, 500 + d * 1800)} r={(i % 2 ? 1 : -1) * 12} s={0.7} />;
          })}
          <Toon t={t} s={2.15} shirt={KARIM.shirt} pants={KARIM.pants} acc={hasPhone ? [...KARIM.acc, "phoneR"] : [...KARIM.acc]} base={{ x: 360, y: groundY(2.15, G) }} facing={1}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "happy"], [2.2, "worried"], [2.8, "scared"]])} look={(tt) => (tt < 2.2 * 30 ? 0.8 : -0.6)}
            keys={[K(0, { la1: -40, la2: -100, ra1: 40, ra2: 100 }), K(1.0, { ra1: 130, ra2: 20, la1: -40, la2: -100 }, SNAP), K(2.2, { ra1: 60, ra2: 60, la1: -30, la2: 0, head: 10 }, SMOOTH)]}
            mod={(tt, p) => breathe(tt, p)} />
          {/* Samir world */}
          <g transform="translate(0 1920)">
            <rect width={W} height={H} fill="#e6f7f2" />
            <rect y={G} width={W} height={H - G} fill="#bfe0d6" />
            <polyline points={Array.from({ length: 30 }, (_, i) => { const u = (i / 29) * chart; return `${80 + u * 920},${1000 - u * u * 520 + Math.sin(u * 14) * 20}`; }).join(" ")} fill="none" stroke="#2fbf71" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
            <Calendar x={190} y={260} s={0.7} page={sec * 3 + 4} />
            {bizPop > 0 && <g transform={`translate(700 ${G}) scale(${bizPop * grow}) translate(-700 ${-G})`}><Biz x={700} y={G} stage={stage} s={stage === 2 ? 0.95 : 1} /></g>}
            {sec > 4.4 && sec < 5.2 && Array.from({ length: 6 }, (_, i) => {
              const u = kf(sec, [4.4 + i * 0.06, 4.8 + i * 0.06], [0, 1]);
              return <Coin key={i} x={220 + u * 480} y={1150 - Math.sin(u * Math.PI) * 300 + u * 150} s={0.8} r={u * 300} />;
            })}
            <Jar x={200} y={G} s={0.75} fill={kf(sec, [4.4, 4.9], [0.4, 0.1])} />
            {sec > 3.55 && sec < 4.6 && (
              <g transform={`translate(560 640) scale(${interpolate(sec - 3.55, [0, 0.12, 0.2], [0.2, 1.1, 1], cl)}) rotate(6)`}>
                <rect x={-80} y={-150} width={160} height={300} rx={26} fill="#222" stroke={INK} strokeWidth={6} />
                <rect x={-66} y={-130} width={132} height={250} rx={14} fill="#7fa7b8" />
                <path d="M-60,-100 L-10,-30 L-40,20 L30,70 L10,120" stroke="#fff" strokeWidth={6} fill="none" />
                <path d="M40,-120 L0,-60 L50,-10" stroke="#fff" strokeWidth={5} fill="none" />
              </g>
            )}
            <Toon t={t} s={2.1} shirt={SAMIR.shirt} pants={SAMIR.pants} acc={[...SAMIR.acc]} base={{ x: 300, y: groundY(2.1, G) }} facing={1} seed={4}
              expr={(tt) => pick<Expr>(tt / 30, [[0, "focus"], [6.3, "happy"]])} look={0.9}
              keys={[K(3.4, { la1: -20, ra1: 30 }), K(3.6, { ra1: 130, ra2: 30 }, SNAP), K(4.4, { ra1: 95, ra2: 0, lean: 5 }, SNAP), K(5.0, { ra1: 60, ra2: 60, la1: -60, la2: -60 }),
                K(5.5, { ra1: 90, ra2: 40 }), K(6.0, { ra1: 60, ra2: 60 }), K(6.3, { la1: -150, la2: -20, ra1: 150, ra2: 20 }, SNAP)]}
              mod={(tt, p) => breathe(tt, p, 4)} />
          </g>
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= D. TWIST 17.0–25.2 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  if (sec < 1.05) {
    return (
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #2b4a7e, #0b1a33 70%)" }}>
        <Cam cx={540} cy={960} z={kf(sec, [0, 1.05], [1.0, 1.25])} r={kf(sec, [0, 1.05], [-4, 4])} sec={sec}>
          <Svg>
            {Array.from({ length: 10 }, (_, i) => {
              const d = (sec * 4 + i / 10) % 1;
              return <g key={i} transform={`translate(${540 + Math.cos(i) * d * 700} ${840 - d * 500 + Math.sin(i * 2) * d * 300}) rotate(${d * 300 * (i % 2 ? 1 : -1)})`} opacity={1 - d}>
                <rect x={-80} y={-60} width={160} height={120} fill="#fff" stroke={INK} strokeWidth={5} /></g>;
            })}
            <Calendar x={540} y={900} s={1.6} page={sec * 22} />
            <g transform="translate(540 900)">
              <circle r={420} fill="none" stroke="#9fc1ff" strokeWidth={6} strokeDasharray="20 18" opacity={0.6} transform={`rotate(${sec * 400})`} />
            </g>
          </Svg>
        </Cam>
      </AbsoluteFill>
    );
  }
  if (sec < 4.75) {
    const s = sec - 1.05;
    const shut = kf(s, [0.05, 0.35], [0, 1], SNAP);
    const kx = kf(s, [1.2, 3.7], [540, 170]);
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ filter: `saturate(${kf(s, [0, 0.4], [1, 0.35])})` }}>
          <Cam cx={kf(s, [0, 3.7], [540, 470])} cy={kf(s, [0, 0.5, 3.7], [760, 960, 1000])} z={kf(s, [0, 0.5, 3.7], [1.15, 1.0, 1.1])} sec={sec} shake={s > 0.3 && s < 0.65 ? 14 : 1}>
            <Svg>
              <rect width={W} height={H} fill="#5f6f82" />
              <rect y={G} width={W} height={H - G} fill="#4a5563" />
              <Tower x={540} y={G} shut={shut} />
              {Array.from({ length: 60 }, (_, i) => {
                const x = (i * 97) % W, y = ((sec * 1600 + i * 131) % 2000) - 80;
                return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 50} stroke="#c3cfdc" strokeWidth={3} opacity={0.55} />;
              })}
              {s > 2.25 && Array.from({ length: 6 }, (_, i) => {
                const a = s * 2.6 + i;
                return <Debt key={i} x={kx + 60 + Math.cos(a) * (180 + i * 18)} y={1020 + Math.sin(a * 1.3) * 160 - i * 20} r={a * 40} s={0.55} />;
              })}
              {s > 1.15 && (
                <Toon t={t} s={2.1} shirt={KARIM.shirt} pants={KARIM.pants} acc={[...KARIM.acc]} base={{ x: kx, y: groundY(2.1, G) }} facing={-1}
                  expr={(tt) => ((tt / 30 - 1.05) > 2.45 ? "scared" : "sad")} look={(tt) => ((tt / 30 - 1.05) > 2.45 ? -1 : 0.3)} seed={1}
                  keys={[K(0, { la1: 60, la2: 60, ra1: -60, ra2: -60, head: 18 })]}
                  mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.2), la1: 55, la2: 70, ra1: -55, ra2: -70, head: 16 })}>
                  {(j) => (
                    <g transform={`translate(${(j.lHand[0] + j.rHand[0]) / 2} ${(j.lHand[1] + j.rHand[1]) / 2 + 45}) scale(0.85)`}>
                      <rect x={-80} y={-60} width={160} height={110} rx={6} fill="#c98f5a" stroke={INK} strokeWidth={6} />
                      <path d="M-80,-60 L-60,-90 L60,-90 L80,-60" fill="#d9a46e" stroke={INK} strokeWidth={5} />
                    </g>
                  )}
                </Toon>
              )}
            </Svg>
          </Cam>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  const s = sec - 4.75;
  const kx = kf(s, [2.1, 3.0], [-140, 240]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(s, [0, 3.45], [600, 520])} cy={kf(s, [0, 3.45], [1000, 1040])} z={kf(s, [0, 0.4, 3.45], [1.25, 1.0, 1.08], OUT)} sec={sec}>
        <Svg>
          <Street off={900} />
          <rect width={W} height={H} fill="#fff2c8" opacity={0.25} />
          <g transform={`translate(560 1500) scale(${1.12}) translate(-560 -1500)`}><Biz x={560} y={1500} stage={2} /></g>
          {[0, 1].map((i) => {
            const cxp = kf(s, [0, 3.45], [880 - i * 120, 620 - i * 60]);
            return <Toon key={i} t={t + i * 9} s={1.2} shirt={i ? "#9b59d0" : "#f5a623"} pants="#3b3f4a" acc={i ? ["hair"] : ["cap"]} base={{ x: cxp, y: groundY(1.2, 1500) }} facing={-1} expr="happy" look={0.5} seed={7 + i}
              keys={[K(0, {})]} mod={(tt, p) => ({ ...p, ...walkCycle(tt, 0.25) })} opacity={kf(s, [2.8, 3.3], [1, 0])} />;
          })}
          <Toon t={t} s={2.1} shirt={SAMIR.shirt} pants={SAMIR.pants} acc={[...SAMIR.acc]} base={{ x: 760, y: groundY(2.1, 1500) }} facing={-1} seed={4}
            expr="happy" look={(tt) => ((tt / 30 - 4.75) > 2.2 ? 0.9 : 0.2)}
            keys={[K(4.75, { la1: -140, la2: -20, ra1: 140, ra2: 20 }), K(5.4, { la1: -20, ra1: 30 }, SMOOTH), K(6.9, { la1: -20, ra1: 30 }), K(7.3, { ra1: 92, ra2: 0, la1: -20, lean: 6 }, SNAP)]}
            mod={(tt, p) => breathe(tt, p, 4)} />
          {s > 2.0 && (
            <Toon t={t} s={2.1} shirt={KARIM.shirt} pants={KARIM.pants} acc={[...KARIM.acc]} base={{ x: kx, y: groundY(2.1, 1500) }} facing={1} seed={1}
              expr={(tt) => ((tt / 30 - 4.75) > 3.0 ? "relief" : "sad")} look={0.9}
              keys={[K(6.75, { la1: 55, la2: 70, ra1: -55, ra2: -70, head: 16 }), K(7.75, { la1: 55, la2: 70, ra1: -55, ra2: -70, head: 16 }), K(8.0, { head: 0, ra1: 80, ra2: 10, la1: 55, la2: 70 }, SMOOTH)]}
              mod={(tt, p) => ((tt / 30 - 4.75) < 3.0 ? { ...p, ...walkCycle(tt, 0.2), la1: 55, la2: 70, ra1: -55, ra2: -70 } : p)}>
              {(j) => (
                <g transform={`translate(${j.lHand[0] - 30} ${j.lHand[1] - 10})`}>
                  <rect x={-70} y={-55} width={140} height={100} rx={6} fill="#c98f5a" stroke={INK} strokeWidth={6} />
                </g>
              )}
            </Toon>
          )}
          {/* sun sparkles */}
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2 + s;
            return <circle key={i} cx={560 + Math.cos(a) * 470} cy={720 + Math.sin(a) * 200} r={8 + (i % 3) * 4} fill="#fff6b0" opacity={0.6 + Math.sin(s * 5 + i) * 0.3} />;
          })}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= E. MESSAGE 25.2–30 ======================= */
const SE: React.FC = () => {
  const { sec } = useT();
  const xOn = sec > 2.2;
  const jf = kf(sec, [2.7, 4.5], [0.1, 0.9]);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #24406f, #0b1a33 75%)" }}>
      <Cam cx={540} cy={960} z={kf(sec, [0, 4.8], [1.12, 1.0], OUT)} sec={sec}>
        <Svg>
          {/* leaking bucket = "how much you earn" */}
          <g transform="translate(290 1050)" opacity={xOn ? 0.55 : 1}>
            <path d="M-150,-220 L150,-220 L115,140 L-115,140 Z" fill="#8592a0" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <ellipse cx={0} cy={-220} rx={150} ry={34} fill="#5d6b78" stroke={INK} strokeWidth={7} />
            {[-60, 0, 60].map((hx) => <circle key={hx} cx={hx} cy={110} r={12} fill={INK} />)}
            {Array.from({ length: 9 }, (_, i) => {
              const d = (sec * 1.4 + i / 9) % 1;
              return <Coin key={i} x={(i % 3 - 1) * 60} y={i % 2 ? -560 + d * 340 : 120 + d * 420} s={0.7} r={d * 200} />;
            })}
            <rect x={-150} y={180} width={300} height={80} rx={16} fill="#fff" stroke={INK} strokeWidth={5} />
            <text y={236} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={44} fill={INK}>شحال كتربح</text>
          </g>
          {xOn && (
            <g transform={`translate(290 1000) scale(${interpolate(sec - 2.2, [0, 0.1, 0.18], [2.4, 0.9, 1], cl)})`}>
              <path d="M-170,-170 L170,170 M170,-170 L-170,170" stroke="#e5394b" strokeWidth={34} strokeLinecap="round" />
            </g>
          )}
          {/* sealed jar = "how much you keep" */}
          <Jar x={790} y={1190} s={1.25} fill={jf} glow={kf(sec, [2.7, 3.2], [0, 1])} label="شحال كتخلي" />
          {sec > 2.7 && sec < 4.6 && Array.from({ length: 5 }, (_, i) => {
            const d = (sec - 2.7 + i * 0.2) % 0.9;
            return <Coin key={i} x={790 + (i - 2) * 30} y={420 + d * 500} s={0.75} r={d * 360} />;
          })}
          {sec > 3.4 && (
            <g transform={`translate(930 690) scale(${interpolate(sec - 3.4, [0, 0.1, 0.18], [2.4, 0.9, 1], cl)})`}>
              <circle r={70} fill="#2fbf71" stroke="#fff" strokeWidth={10} />
              <path d="M-32,2 L-8,26 L36,-22" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </Svg>
      </Cam>
      {sec > 3.9 && (
        <div dir="rtl" style={{ position: "absolute", left: 540, top: 330, transform: `translate(-50%,-50%) scale(${interpolate(sec - 3.9, [0, 0.12, 0.2], [0.3, 1.08, 1], cl)})`,
          fontFamily: FONT_AR.title, fontSize: 84, color: "#ffd23f", WebkitTextStroke: `8px ${INK}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>خلّص راسك الأول</div>
      )}
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [[0, 4.3, SA], [4.3, 10.0, SB], [10.0, 17.0, SC], [17.0, 25.2, SD], [25.2, 30, SE]];

const VO: [string, number, number][] = [
  ["l1", 0.1, 4.03], ["l2", 4.3, 2.23], ["l3", 6.65, 3.17], ["l4", 10.05, 3.15],
  ["l5", 13.35, 3.48], ["l6", 17.05, 4.61], ["l7", 21.85, 3.34], ["l8", 26.3, 3.32],
];

export const SAL_PHRASES: Phrase[] = [
  { a: 0.1, b: 1.69, text: "نفس الخدمة، نفس الخلصة…", hl: ["الخلصة…"] },
  { a: 1.95, b: 4.13, text: "واحد ولّى غني، والآخر غارق فالكريدي!", hl: ["غني،", "فالكريدي!"], y: 1500 },
  { a: 4.3, b: 5.4, text: "كريم كيصرف الأول،", hl: ["كيصرف"] },
  { a: 5.6, b: 6.53, text: "وكيخلي اللي بقا." },
  { a: 6.65, b: 8.15, text: "سمير كيحيد جزء صغير،", hl: ["جزء", "صغير،"] },
  { a: 8.5, b: 9.82, text: "قبل ما يصرف حتى درهم." },
  { a: 10.05, b: 11.97, text: "كريم شرا طوموبيل وتيليفون" },
  { a: 12.2, b: 13.2, text: "بالكريدي، باش يبان مرتاح.", hl: ["بالكريدي،"] },
  { a: 13.35, b: 14.84, text: "سمير بقا بالتيليفون القديم،" },
  { a: 15.04, b: 16.83, text: "ودار داك الجزء فمشروع صغير.", hl: ["فمشروع"] },
  { a: 17.05, b: 17.76, text: "من بعد سنين،" },
  { a: 18.13, b: 18.93, text: "الشركة سدات…", hl: ["سدات…"], big: true },
  { a: 19.27, b: 20.23, text: "كريم بقا بلا خدمة،" },
  { a: 20.43, b: 21.66, text: "والكريديات كتسناه.", hl: ["والكريديات"] },
  { a: 21.85, b: 22.4, text: "وسمير؟", big: true },
  { a: 22.64, b: 23.66, text: "المشروع الصغير…" },
  { a: 23.75, b: 25.19, text: "ولّى هو الخدمة ديالو!", hl: ["الخدمة"] },
  { a: 26.3, b: 27.63, text: "الغنى ماشي شحال كتربح…", hl: ["كتربح…"] },
  { a: 27.9, b: 29.62, text: "الغنى هو شحال كتخلي ليك.", hl: ["كتخلي"], big: true },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/whoosh_long", 0.45), S(0.15, "sfx/slam", 0.7), S(0.5, "sfx/kaching", 0.3), S(1.85, "sfx/swish", 0.55), S(1.9, "sfx/riser", 0.3), S(2.1, "sfx/page", 0.3), S(3.0, "sfx/slam", 0.75),
  S(4.25, "sfx/whoosh", 0.5), ...[0, 1, 2, 3, 4].map((i) => S(4.6 + i * 0.32 + 0.25, "sfx/pop", 0.35)), S(6.0, "sfx/boing", 0.35),
  S(6.5, "sfx/whoosh", 0.4), S(6.85, "sfx/tick", 0.5), S(7.25, "sfx/swish", 0.5), S(7.72, "sfx/clink", 0.75), S(7.73, "sfx/ding", 0.4), S(8.55, "sfx/pop", 0.3), S(9.0, "sfx/pop", 0.3),
  S(9.97, "sfx/whoosh", 0.4), S(10.1, "sfx/horn", 0.45), S(10.8, "sfx/thud", 0.4), S(11.0, "sfx/pop", 0.4), ...[0, 1, 2, 3, 4, 5].map((i) => S(11.8 + i * 0.2, "sfx/page", 0.3)),
  S(13.25, "sfx/whoosh_long", 0.4), S(13.6, "sfx/pop", 0.4), S(14.45, "sfx/kaching", 0.4), S(14.65, "sfx/pop", 0.5), S(15.5, "sfx/pop", 0.5), S(16.3, "sfx/ding", 0.5), S(16.32, "sfx/gold", 0.35),
  S(16.97, "sfx/whoosh", 0.5), S(17.0, "sfx/riser", 0.3), S(18.1, "sfx/crash", 0.55), S(18.12, "sfx/slam", 0.45), ...[0, 1, 2, 3, 4, 5, 6].map((i) => S(19.3 + i * 0.33, "fx/step", 0.3)), S(20.3, "sfx/swirl", 0.3),
  S(21.72, "sfx/whoosh", 0.5), S(21.85, "sfx/ding", 0.5), S(24.05, "sfx/pop", 0.4),
  S(25.15, "sfx/whoosh", 0.45), S(26.3, "sfx/swirl", 0.25), S(27.4, "sfx/stamp", 0.6), S(28.6, "sfx/ding", 0.5), S(28.62, "sfx/gold", 0.35), S(29.1, "sfx/kaching", 0.3),
];
const voiceAt = (sec: number) => VO.some(([, a, d]) => sec > a - 0.15 && sec < a + d + 0.1);

export const Salary: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <Wipe at={4.3} color="#e2524a" />
    <Iris at={10.0} x={540} y={960} color="#1f9e95" />
    <Flash at={17.0} dur={0.3} />
    <Flash at={18.05} color="#000" dur={0.18} />
    <Whip at={21.75} dir={1} />
    <Iris at={25.2} x={540} y={960} color="#0b1a33" />
    <Captions phrases={SAL_PHRASES} y={1460} />
    <Sequence from={0} durationInFrames={Math.round(25.2 * FPS)}>
      <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
      <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    </Sequence>
    <Sequence from={Math.round(27.4 * FPS)}>
      <SoulMark x={540} y={1740} scale={1.15} opacity={0.95} />
    </Sequence>
    <Audio src={staticFile(`${A}/score.wav`)} volume={(f) => 0.55 * (voiceAt(f / FPS) ? 0.45 : 1)} />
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
export const SalaryCover: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Freeze frame={Math.round(3.5 * FPS)}><SA /></Freeze>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.0) 55%, rgba(0,0,0,0.55) 100%)" }} />
    <div dir="rtl" style={{ position: "absolute", left: 60, right: 60, top: 1290, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 118, lineHeight: 1.15, color: "#fff",
      WebkitTextStroke: `14px ${INK}`, paintOrder: "stroke fill", textShadow: "0 12px 0 rgba(0,0,0,0.4)" }}>
      نفس <span style={{ color: "#ffd23f" }}>الخلصة</span>…<br />واحد غني وواحد <span style={{ color: "#ff4d5e" }}>فالكريدي</span>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
