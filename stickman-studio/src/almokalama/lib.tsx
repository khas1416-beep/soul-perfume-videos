import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT_AR } from "../fonts";
import { INK } from "./Toon";

export const W = 1080;
export const H = 1920;
export const FPS = 60;
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const EZ = Easing.bezier(0.45, 0, 0.55, 1);
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const BACK = Easing.bezier(0.3, 1.5, 0.5, 1);

/** piecewise interpolation in seconds with easing */
export const kf = (sec: number, times: number[], vals: number[], e = EZ) => interpolate(sec, times, vals, { ...cl, easing: e });

/** cinematic camera: focus point (cx, cy) + zoom + roll, plus optional handheld noise */
export const Cam: React.FC<{ cx: number; cy: number; z: number; r?: number; shake?: number; sec: number; blur?: number; ww?: number; wh?: number; children: React.ReactNode }> = ({
  cx: cx0, cy: cy0, z: z0, r = 0, shake = 0, sec, blur = 0, ww = W, wh = H, children,
}) => {
  let cx = cx0, cy = cy0, z = z0;
  const hx = shake * (Math.sin(sec * 37) * 0.6 + Math.sin(sec * 71) * 0.4);
  const hy = shake * (Math.cos(sec * 41) * 0.6 + Math.sin(sec * 59) * 0.4);
  const hand = Math.sin(sec * 1.3) * 3 + Math.sin(sec * 2.1) * 2; // subtle handheld float
  // never show outside the set: overscale for roll/shake, clamp the focus point
  const zz = z * (1 + Math.abs(r) * 0.035 + (shake + 6) / 500);
  const hw = W / 2 / zz, hh = H / 2 / zz;
  cx = Math.min(ww - hw, Math.max(hw, cx));
  cy = Math.min(wh - hh, Math.max(hh, cy));
  z = zz;
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${W / 2 + hx}px, ${H / 2 + hy + hand}px) rotate(${r}deg) scale(${z}) translate(${-cx}px, ${-cy}px)`,
        transformOrigin: "0 0",
        filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>
    {children}
  </svg>
);

/* ---------------- captions (synced to the voice) ---------------- */
export type Phrase = { a: number; b: number; text: string; hl?: string[]; big?: boolean; y?: number };

export const Captions: React.FC<{ phrases: Phrase[]; y?: number }> = ({ phrases, y = 1430 }) => {
  const f = useCurrentFrame();
  const sec = f / FPS;
  const cur = phrases.find((p) => sec >= p.a - 0.04 && sec < p.b + 0.18);
  if (!cur) return null;
  const d = sec - (cur.a - 0.04);
  const s = interpolate(d, [0, 0.12, 0.22], [0.7, 1.06, 1], cl);
  const o = interpolate(d, [0, 0.08], [0, 1], cl) * interpolate(sec, [cur.b + 0.08, cur.b + 0.18], [1, 0], cl);
  const words = cur.text.split(" ");
  // word-by-word reveal across the phrase duration
  const n = words.length;
  const span = Math.max(0.2, cur.b - cur.a);
  return (
    <div
      dir="rtl"
      style={{
        position: "absolute", left: 60, right: 60, top: cur.y ?? y, transform: `translateY(-50%) scale(${s})`, opacity: o,
        textAlign: "center", fontFamily: FONT_AR.body, fontWeight: 900, fontSize: cur.big ? 92 : 70, lineHeight: 1.3,
        color: "#fff", WebkitTextStroke: `${cur.big ? 16 : 13}px ${INK}`, paintOrder: "stroke fill",
        textShadow: "0 8px 0 rgba(0,0,0,0.35)",
      }}
    >
      {words.map((w, i) => {
        const wt = cur.a + (i / n) * span;
        const on = sec >= wt - 0.05;
        const hot = cur.hl?.some((h) => w.includes(h));
        return (
          <span key={i} style={{ color: hot ? "#ffd23f" : "#fff", opacity: on ? 1 : 0.35, display: "inline-block", margin: "0 12px", transform: `scale(${on && hot ? 1.08 : 1})` }}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

/* ---------------- transitions (overlays centred on a cut) ---------------- */
export const Iris: React.FC<{ at: number; x: number; y: number; color?: string; dur?: number }> = ({ at, x, y, color = INK, dur = 0.5 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  // close to a point, then open
  const k = d < dur / 2 ? 1 - d / (dur / 2) : (d - dur / 2) / (dur / 2);
  const r = Math.max(0, Easing.bezier(0.6, 0, 0.4, 1)(k)) * 2300;
  return (
    <Svg>
      <defs>
        <mask id={`iris${Math.round(at * 100)}`}>
          <rect width={W} height={H} fill="#fff" />
          <circle cx={x} cy={y} r={r} fill="#000" />
        </mask>
      </defs>
      <rect width={W} height={H} fill={color} mask={`url(#iris${Math.round(at * 100)})`} />
    </Svg>
  );
};

export const Flash: React.FC<{ at: number; color?: string; dur?: number }> = ({ at, color = "#fff", dur = 0.3 }) => {
  const sec = useCurrentFrame() / FPS;
  const o = interpolate(sec, [at - dur * 0.35, at, at + dur * 0.65], [0, 1, 0], cl);
  if (o <= 0) return null;
  return <AbsoluteFill style={{ background: color, opacity: o }} />;
};

/** diagonal wipe in a colour band (with a lighter leading edge) */
export const Wipe: React.FC<{ at: number; color: string; edge?: string; dur?: number; dir?: 1 | -1 }> = ({ at, color, edge = "#ffd23f", dur = 0.55, dir = 1 }) => {
  const sec = useCurrentFrame() / FPS;
  const k = interpolate(sec, [at - dur / 2, at + dur / 2], [0, 1], { ...cl, easing: Easing.bezier(0.7, 0, 0.3, 1) });
  if (k <= 0 || k >= 1) return null;
  const x = interpolate(k, [0, 1], [-1.6, 1.6]) * W * dir;
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px) skewX(-18deg)` }}>
      <div style={{ position: "absolute", left: -200, top: 0, width: W + 400, height: H, background: color }} />
      <div style={{ position: "absolute", left: dir === 1 ? W + 180 : -260, top: 0, width: 80, height: H, background: edge }} />
    </AbsoluteFill>
  );
};

/** whip-pan streaks */
export const Whip: React.FC<{ at: number; dur?: number; dir?: 1 | -1 }> = ({ at, dur = 0.35, dir = -1 }) => {
  const sec = useCurrentFrame() / FPS;
  const o = interpolate(sec, [at - dur / 2, at, at + dur / 2], [0, 1, 0], cl);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Svg>
        {Array.from({ length: 26 }, (_, i) => {
          const y = (i * 137) % H;
          const len = 300 + ((i * 97) % 500);
          const x = ((sec * 5000 * dir + i * 311) % (W + len)) - len;
          return <rect key={i} x={dir === -1 ? W - x : x} y={y} width={len} height={6 + (i % 4) * 5} fill={i % 3 ? "#ffffff" : "#ffd23f"} opacity={0.75} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

/* ---------------- SOUL PERFUME mark (small + elegant) ---------------- */
export const SoulMark: React.FC<{ x: number; y: number; scale?: number; dark?: boolean; opacity?: number }> = ({ x, y, scale = 1, dark = false, opacity = 1 }) => {
  const c = dark ? "#1b1b1f" : "#fff";
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${scale})`, opacity, textAlign: "center", lineHeight: 1 }}>
      <div style={{ fontFamily: "Anton", fontSize: 40, letterSpacing: 10, color: c, paddingLeft: 10 }}>
        S<span style={{ color: "#c9a14a" }}>O</span>UL
      </div>
      <div style={{ height: 2, width: 96, margin: "6px auto", background: "linear-gradient(90deg, transparent, #c9a14a, transparent)" }} />
      <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 13, letterSpacing: 7, color: c, paddingLeft: 7 }}>PERFUME</div>
    </div>
  );
};

/* ---------------- shared props ---------------- */
export const Bill: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-36} width={140} height={72} rx={8} fill="#4f8fd8" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={0} r={22} fill="#9cc7f4" stroke={INK} strokeWidth={3} />
    <text x={0} y={9} textAnchor="middle" fontFamily="Anton" fontSize={26} fill={INK}>200</text>
  </g>
);

export const Khobz: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={46} ry={26} fill="#d99a4e" stroke={INK} strokeWidth={5} />
    <ellipse cx={-4} cy={-6} rx={30} ry={13} fill="#e8b56e" />
    {[-18, 0, 18].map((d) => <circle key={d} cx={d} cy={-4} r={2.5} fill="#7a4a1f" />)}
  </g>
);

export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; ringing?: boolean; sec: number; label?: string; sub?: string; green?: boolean }> = ({
  x, y, s = 1, r = 0, ringing, sec, label = "نمرة مجهولة", sub = "+212 6•• ••• •••", green,
}) => {
  const wob = ringing ? Math.sin(sec * 60) * 4 * (Math.sin(sec * 9) > 0 ? 1 : 0.15) : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + wob}) scale(${s})`}>
      {ringing && [0, 1, 2].map((k) => {
        const p = (sec * 1.6 + k / 3) % 1;
        return <rect key={k} x={-130 - p * 120} y={-250 - p * 120} width={260 + p * 240} height={500 + p * 240} rx={60 + p * 40} fill="none" stroke="#ff4d5e" strokeWidth={8} opacity={1 - p} />;
      })}
      <rect x={-130} y={-250} width={260} height={500} rx={44} fill="#121216" stroke="#000" strokeWidth={6} />
      <rect x={-114} y={-228} width={228} height={456} rx={30} fill={green ? "#0f3d2a" : "#1d2333"} />
      <circle cx={0} cy={-110} r={48} fill="#3a4258" />
      <circle cx={0} cy={-124} r={18} fill="#8b93a8" />
      <path d="M-30,-82 Q0,-112 30,-82 Z" fill="#8b93a8" />
      <text x={0} y={-20} textAnchor="middle" fontFamily={FONT_AR.body} fontWeight={800} fontSize={30} fill="#fff" direction="rtl">{label}</text>
      <text x={0} y={18} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={20} fill="#9aa3b8">{sub}</text>
      <circle cx={-56} cy={160} r={34} fill="#e5394b" />
      <circle cx={56} cy={160} r={34} fill="#2fbf71" />
      <path d="M-74,160 q18,-14 36,0" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M40,152 q16,18 32,0" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  );
};
