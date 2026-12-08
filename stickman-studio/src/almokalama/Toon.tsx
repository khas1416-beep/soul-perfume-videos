import React from "react";
import { Key, Pose, STAND, poseAt, solve, Joints } from "../stickman/stick";

/** SOUL STICKMAN STUDIO — expressive stick character (big white head, full face rig).
 *  Time `t` is in 30-fps units (frame60 / 2) so the nispa pose engine and cycles keep their tuning. */

export type Expr = "neutral" | "happy" | "shock" | "scared" | "sad" | "angry" | "worried" | "relief" | "evil" | "cry" | "panic" | "focus";
export type Acc = "mustache" | "cap" | "glasses" | "tie" | "hood" | "hair" | "beard" | "phoneR";

export const INK = "#1b1b1f";

export type ToonProps = {
  t: number;
  keys: Key[];
  base?: Partial<Pose>;
  s?: number;
  facing?: number | ((t: number) => number);
  shirt: string;
  pants?: string;
  expr?: Expr | ((t: number) => Expr);
  look?: number | ((t: number) => number); // pupils: -1 back … 1 forward
  talk?: (t: number) => boolean;
  acc?: Acc[];
  mod?: (t: number, p: Pose) => Pose;
  opacity?: number;
  seed?: number;
  children?: (j: Joints, h: { hx: number; hy: number; R: number }) => React.ReactNode;
};

const pts = (...a: [number, number][]) => a.map((v) => v.join(",")).join(" ");

export const Toon: React.FC<ToonProps> = ({
  t, keys, base, s = 2, facing = 1, shirt, pants = "#3b3f4a", expr = "neutral", look = 0.4, talk, acc = [], mod, opacity = 1, seed = 0, children,
}) => {
  const b = { ...STAND, ...base };
  let p = poseAt(t, keys, b);
  if (mod) p = mod(t, p);
  const fc = typeof facing === "function" ? facing(t) : facing;
  const j = solve(p, s, fc);
  const ex = typeof expr === "function" ? expr(t) : expr;
  const lk = typeof look === "function" ? look(t) : look;
  const R = 24 * s * 1.55;
  // head sits on the neck along the head direction
  const dx = j.headC[0] - j.neck[0];
  const dy = j.headC[1] - j.neck[1];
  const dl = Math.hypot(dx, dy) || 1;
  const hx = j.neck[0] + (dx / dl) * (R * 0.95);
  const hy = j.neck[1] + (dy / dl) * (R * 0.95);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
  const lw = 9 * s;
  const shoulder: [number, number] = [j.neck[0] * 0.9 + j.hip[0] * 0.1, j.neck[1] * 0.9 + j.hip[1] * 0.1];
  const mid = (a: [number, number], c: [number, number], k = 0.5): [number, number] => [a[0] + (c[0] - a[0]) * k, a[1] + (c[1] - a[1]) * k];

  // blink every ~3.4 s (in 30-fps units: 102)
  const bt = (t + seed * 37) % 102;
  const blink = bt > 96 ? 0.12 : 1;
  const talking = talk ? talk(t) : false;
  const mouthOpen = talking ? 0.35 + 0.65 * Math.abs(Math.sin(t * 0.9 + seed)) : 0;

  const limb = (a: [number, number], m: [number, number], c: [number, number], col: string, w: number) => (
    <>
      <polyline points={pts(a, m, c)} stroke={INK} strokeWidth={w + 5 * s} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <polyline points={pts(a, m, c)} stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  );

  // ---------- face ----------
  const e = R * 0.22; // eye radius
  const ox = R * 0.2; // face turned toward facing
  const eyeY = -R * 0.1;
  const pupil = (cx: number) => {
    let px = cx + lk * e * 0.45;
    let py = eyeY;
    let pr = e * 0.5;
    if (ex === "shock" || ex === "panic") pr = e * 0.32;
    if (ex === "scared") { px += Math.sin(t * 2.3) * e * 0.12; pr = e * 0.36; }
    if (ex === "sad" || ex === "cry") py += e * 0.25;
    if (ex === "evil") pr = e * 0.42;
    return <circle cx={px} cy={py} r={pr} fill={INK} />;
  };
  const brows = () => {
    const L = ox - R * 0.32, Rr = ox + R * 0.32, y = eyeY - e * 1.45;
    const br = (x: number, a: number, dy = 0) => (
      <line x1={x - e * 0.9} y1={y + dy - Math.sin((a * Math.PI) / 180) * e} x2={x + e * 0.9} y2={y + dy + Math.sin((a * Math.PI) / 180) * e}
        stroke={INK} strokeWidth={3.6 * s} strokeLinecap="round" />
    );
    switch (ex) {
      case "angry": case "evil": return <>{br(L, 28)}{br(Rr, -28)}</>;
      case "sad": case "cry": case "worried": case "scared": return <>{br(L, -24, -2)}{br(Rr, 24, -2)}</>;
      case "shock": case "panic": return <>{br(L, -8, -e * 0.7)}{br(Rr, 8, -e * 0.7)}</>;
      case "focus": return <>{br(L, 10)}{br(Rr, -10)}</>;
      default: return <>{br(L, -4, -e * 0.2)}{br(Rr, 4, -e * 0.2)}</>;
    }
  };
  const mouth = () => {
    const mx = ox + R * 0.02, my = R * 0.45, w = R * 0.34;
    if (talking && ex !== "evil") {
      return <ellipse cx={mx} cy={my} rx={w * 0.55} ry={R * 0.06 + R * 0.16 * mouthOpen} fill={INK} />;
    }
    switch (ex) {
      case "happy": case "relief":
        return <path d={`M${mx - w},${my - R * 0.06} Q${mx},${my + R * 0.32} ${mx + w},${my - R * 0.06} Z`} fill={INK} />;
      case "shock":
        return <ellipse cx={mx} cy={my + R * 0.04} rx={w * 0.42} ry={R * 0.2} fill={INK} />;
      case "panic":
        return <ellipse cx={mx} cy={my + R * 0.04} rx={w * 0.75} ry={R * 0.24 + Math.sin(t * 1.7) * R * 0.03} fill={INK} />;
      case "scared": {
        const d = Array.from({ length: 7 }, (_, i) => `${i ? "L" : "M"}${mx - w + (i * 2 * w) / 6},${my + (i % 2 ? -1 : 1) * R * 0.05}`).join(" ");
        return <path d={d} stroke={INK} strokeWidth={3.4 * s} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
      }
      case "sad": case "cry": case "worried":
        return <path d={`M${mx - w * 0.8},${my + R * 0.1} Q${mx},${my - R * 0.14} ${mx + w * 0.8},${my + R * 0.1}`} stroke={INK} strokeWidth={3.6 * s} fill="none" strokeLinecap="round" />;
      case "angry":
        return <rect x={mx - w * 0.7} y={my - R * 0.05} width={w * 1.4} height={R * 0.12} rx={R * 0.05} fill={INK} />;
      case "evil":
        return (
          <>
            <path d={`M${mx - w * 1.1},${my - R * 0.1} Q${mx},${my + R * 0.36} ${mx + w * 1.1},${my - R * 0.1} Z`} fill={INK} />
            <path d={`M${mx - w * 0.9},${my - R * 0.04} L${mx + w * 0.9},${my - R * 0.04}`} stroke="#fff" strokeWidth={3 * s} strokeDasharray={`${3 * s} ${2 * s}`} />
          </>
        );
      case "focus":
        return <line x1={mx - w * 0.5} y1={my} x2={mx + w * 0.5} y2={my} stroke={INK} strokeWidth={3.6 * s} strokeLinecap="round" />;
      default:
        return <path d={`M${mx - w * 0.6},${my} Q${mx},${my + R * 0.1} ${mx + w * 0.6},${my}`} stroke={INK} strokeWidth={3.4 * s} fill="none" strokeLinecap="round" />;
    }
  };
  const eyeScale = ex === "shock" || ex === "panic" ? 1.22 : ex === "focus" || ex === "evil" ? 0.8 : 1;

  return (
    <g opacity={opacity}>
      {/* legs (pants) + shoes */}
      {limb([j.hip[0], j.hip[1]], j.lKnee, j.lFoot, pants, lw * 1.5)}
      {limb([j.hip[0], j.hip[1]], j.rKnee, j.rFoot, pants, lw * 1.5)}
      {[j.lFoot, j.rFoot].map((f, i) => (
        <ellipse key={i} cx={f[0] + fc * 6 * s} cy={f[1] + 2 * s} rx={10 * s} ry={5.5 * s} fill={INK} />
      ))}
      {/* torso (shirt) */}
      <line x1={shoulder[0]} y1={shoulder[1]} x2={j.hip[0]} y2={j.hip[1]} stroke={INK} strokeWidth={34 * s} strokeLinecap="round" />
      <line x1={shoulder[0]} y1={shoulder[1]} x2={j.hip[0]} y2={j.hip[1]} stroke={shirt} strokeWidth={28 * s} strokeLinecap="round" />
      {acc.includes("tie") && (
        <polygon points={pts(mid(shoulder, j.hip, 0.05), [mid(shoulder, j.hip, 0.6)[0] - 5 * s, mid(shoulder, j.hip, 0.6)[1]], [mid(shoulder, j.hip, 0.7)[0], mid(shoulder, j.hip, 0.72)[1]], [mid(shoulder, j.hip, 0.6)[0] + 5 * s, mid(shoulder, j.hip, 0.6)[1]])}
          fill="#c62c3a" stroke={INK} strokeWidth={2 * s} strokeLinejoin="round" />
      )}
      {/* arms: sleeve on the upper arm, bare forearm, round hand */}
      {[["l", j.lElbow, j.lHand], ["r", j.rElbow, j.rHand]].map(([k, el, ha]) => {
        const E = el as [number, number], H = ha as [number, number];
        return (
          <g key={k as string}>
            <polyline points={pts(shoulder, E, H)} stroke={INK} strokeWidth={lw} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <line x1={shoulder[0]} y1={shoulder[1]} x2={mid(shoulder, E, 0.8)[0]} y2={mid(shoulder, E, 0.8)[1]} stroke={INK} strokeWidth={lw * 2.3} strokeLinecap="round" />
            <line x1={shoulder[0]} y1={shoulder[1]} x2={mid(shoulder, E, 0.8)[0]} y2={mid(shoulder, E, 0.8)[1]} stroke={shirt} strokeWidth={lw * 1.5} strokeLinecap="round" />
            <circle cx={H[0]} cy={H[1]} r={6.5 * s} fill={INK} />
          </g>
        );
      })}
      {acc.includes("phoneR") && (
        <g transform={`translate(${j.rHand[0]} ${j.rHand[1]}) rotate(${fc * 12})`}>
          <rect x={-6 * s} y={-15 * s} width={12 * s} height={22 * s} rx={2.5 * s} fill="#222" stroke="#000" strokeWidth={1.5 * s} />
          <rect x={-4.5 * s} y={-12.5 * s} width={9 * s} height={15 * s} rx={1.5 * s} fill="#5ad1ff" />
        </g>
      )}
      {/* head */}
      <g transform={`translate(${hx} ${hy}) rotate(${ang})`}>
        {acc.includes("hood") && <circle r={R * 1.22} fill="#141018" />}
        <circle r={R} fill="#fbfaf6" stroke={INK} strokeWidth={4.5 * s} />
        <g transform={`scale(${fc} 1)`}>
          {acc.includes("hair") && (
            <path d={`M${-R * 0.95},${-R * 0.25} Q${-R * 0.9},${-R * 1.12} ${R * 0.1},${-R * 1.04} Q${R * 0.85},${-R * 1.0} ${R * 0.95},${-R * 0.35} Q${R * 0.5},${-R * 0.72} ${-R * 0.1},${-R * 0.7} Q${-R * 0.6},${-R * 0.66} ${-R * 0.95},${-R * 0.25} Z`} fill={INK} />
          )}
          {acc.includes("cap") && (
            <>
              <path d={`M${-R * 0.98},${-R * 0.22} Q${-R * 0.95},${-R * 1.12} 0,${-R * 1.08} Q${R * 0.95},${-R * 1.12} ${R * 0.98},${-R * 0.22} Z`} fill="#d33b2c" stroke={INK} strokeWidth={3.5 * s} />
              <path d={`M${R * 0.55},${-R * 0.3} L${R * 1.45},${-R * 0.18} Q${R * 1.5},${-R * 0.02} ${R * 0.7},${-R * 0.12} Z`} fill="#d33b2c" stroke={INK} strokeWidth={3.5 * s} strokeLinejoin="round" />
            </>
          )}
          {/* eyes */}
          {[ox - R * 0.32, ox + R * 0.32].map((cx, i) => (
            <g key={i} transform={`translate(${cx} ${eyeY}) scale(${eyeScale} ${eyeScale * blink}) translate(${-cx} ${-eyeY})`}>
              <ellipse cx={cx} cy={eyeY} rx={e} ry={e * 1.15} fill="#fff" stroke={INK} strokeWidth={2.6 * s} />
              {pupil(cx)}
              {ex === "evil" && <circle cx={cx + lk * e * 0.45} cy={eyeY} r={e * 0.18} fill="#ff2a3c" />}
            </g>
          ))}
          {acc.includes("glasses") && (
            <>
              {[ox - R * 0.32, ox + R * 0.32].map((cx, i) => (
                <rect key={i} x={cx - e * 1.35} y={eyeY - e * 1.25} width={e * 2.7} height={e * 2.4} rx={e * 0.5} fill="none" stroke={INK} strokeWidth={3.2 * s} />
              ))}
              <line x1={ox - R * 0.32 + e * 1.35} y1={eyeY} x2={ox + R * 0.32 - e * 1.35} y2={eyeY} stroke={INK} strokeWidth={3 * s} />
            </>
          )}
          {brows()}
          {acc.includes("mustache") && (
            <path d={`M${ox - R * 0.42},${R * 0.3} Q${ox - R * 0.2},${R * 0.14} ${ox},${R * 0.26} Q${ox + R * 0.2},${R * 0.14} ${ox + R * 0.42},${R * 0.3} Q${ox + R * 0.2},${R * 0.36} ${ox},${R * 0.31} Q${ox - R * 0.2},${R * 0.36} ${ox - R * 0.42},${R * 0.3} Z`}
              fill={INK} />
          )}
          {mouth()}
          {acc.includes("beard") && <path d={`M${-R * 0.7},${R * 0.35} Q${ox},${R * 1.25} ${R * 0.9},${R * 0.3} Q${ox},${R * 0.85} ${-R * 0.7},${R * 0.35} Z`} fill={INK} opacity={0.85} />}
          {(ex === "happy" || ex === "relief") && (
            <>
              <ellipse cx={ox - R * 0.55} cy={R * 0.22} rx={R * 0.12} ry={R * 0.07} fill="#ff8fa3" opacity={0.7} />
              <ellipse cx={ox + R * 0.62} cy={R * 0.22} rx={R * 0.12} ry={R * 0.07} fill="#ff8fa3" opacity={0.7} />
            </>
          )}
          {(ex === "scared" || ex === "worried" || ex === "panic") && (
            <path d={`M${-R * 0.75},${-R * 0.55} q${-R * 0.1},${R * 0.2} 0,${R * 0.26} q${R * 0.1},${-R * 0.06} 0,${-R * 0.26} Z`} fill="#7cc8ff" stroke={INK} strokeWidth={2 * s}
              transform={`translate(0 ${((t * 1.5) % 20) * s * 0.6})`} />
          )}
          {ex === "cry" && [ox - R * 0.32, ox + R * 0.32].map((cx, i) => (
            <path key={i} d={`M${cx},${eyeY + e} q${-R * 0.06},${R * 0.2 + ((t + i * 7) % 14) * 0.6 * s} 0,${R * 0.28 + ((t + i * 7) % 14) * 0.6 * s}`} stroke="#5cb8ff" strokeWidth={4 * s} fill="none" strokeLinecap="round" />
          ))}
        </g>
      </g>
      {children?.(j, { hx, hy, R })}
    </g>
  );
};

/** key helper: seconds → 30-fps key frames */
export const K = (sec: number, p: Partial<Pose>, e?: (t: number) => number): Key => ({ f: sec * 30, p, ...(e ? { e } : {}) });
