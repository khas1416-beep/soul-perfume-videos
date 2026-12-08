import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Actor, P, SMOOTH, SNAP, STAND, groundY, walkCycle } from "../stickman/stick";
import { Burst, COL, Cursor, Dust, Paper } from "../stickman/fx";
import { Stage, fall } from "../stickman/common";
import { FONT_AR } from "../fonts";
import type { SceneProps } from "./Video";
import type { SfxCue } from "./sfx";

// SOUL PERFUME — vertical 1080x1920 test episode (15 s, 450 frames).
const W = 1080;
const GROUND = 1320;
const S = 1.6;
const GY = groundY(S, GROUND);
const GOLD = "#c9a14a";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const SOUL_SFX: SfxCue[] = [
  [8, "scribble", 0.5],
  [70, "swish", 0.6],
  [118, "boing", 0.7],
  [150, "riser", 0.5],
  [178, "impact", 1],
  [184, "thud", 0.6],
  [228, "ding", 0.8],
  [262, "slam", 0.9],
  [290, "kaching", 0.6],
  [372, "stinger", 0.7],
];

/** Perfume bottle (SVG, centered on its base). */
const Bottle: React.FC<{ x: number; y: number; s?: number; r?: number; glow?: number }> = ({ x, y, s = 1, r = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <circle cx={0} cy={-90} r={150} fill={GOLD} opacity={0.18 * glow} />}
    <rect x={-70} y={-170} width={140} height={170} rx={26} fill="#f4e6c4" stroke={COL.ink} strokeWidth={7} />
    <rect x={-50} y={-120} width={100} height={70} rx={8} fill={GOLD} stroke={COL.ink} strokeWidth={5} />
    <text x={0} y={-75} textAnchor="middle" fontFamily="Anton" fontSize={30} fill={COL.ink}>SOUL</text>
    <rect x={-22} y={-205} width={44} height={36} fill="#d8d4c8" stroke={COL.ink} strokeWidth={6} />
    <rect x={-34} y={-250} width={68} height={48} rx={10} fill={COL.ink} />
  </g>
);

/** Wavy scent trail that fades. */
const Scent: React.FC<{ f: number; x0: number; x1: number; y: number; at: number; color?: string }> = ({ f, x0, x1, y, at, color = GOLD }) => {
  const t = interpolate(f, [at, at + 25], [0, 1], clamp);
  const o = interpolate(f, [at + 60, at + 110], [1, 0], clamp);
  if (t <= 0 || o <= 0) return null;
  return (
    <>
      {[0, 1, 2].map((k) => {
        const pts = Array.from({ length: 24 }, (_, i) => {
          const u = i / 23;
          const xx = x0 + (x1 - x0) * u * t;
          const yy = y + k * 34 + Math.sin(u * 9 + f * 0.18 + k) * 16;
          return `${i ? "L" : "M"}${xx.toFixed(1)} ${yy.toFixed(1)}`;
        }).join(" ");
        return <path key={k} d={pts} stroke={color} strokeWidth={7} strokeLinecap="round" fill="none" opacity={o * (0.9 - k * 0.2)} />;
      })}
    </>
  );
};

const ArText: React.FC<{ f: number; at: number; out?: number; y: number; size: number; color?: string; bg?: string; font?: string; children: React.ReactNode }> = ({
  f, at, out, y, size, color = COL.ink, bg, font = FONT_AR.body, children,
}) => {
  if (f < at) return null;
  const t = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: SNAP });
  let o = interpolate(f, [at, at + 6], [0, 1], clamp);
  if (out !== undefined) o *= interpolate(f, [out, out + 8], [1, 0], clamp);
  return (
    <div
      dir="rtl"
      style={{
        position: "absolute", left: W / 2, top: y, width: W * 0.86,
        transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * t})`, opacity: o,
        fontFamily: font, fontWeight: 900, fontSize: size, color, textAlign: "center", lineHeight: 1.35,
        background: bg, padding: bg ? "18px 34px" : undefined, borderRadius: 22,
      }}
    >
      {children}
    </div>
  );
};

export const S01Soul: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [8, 50], [0, 1], clamp);
  // the passer-by walks right → left and leaves a scent trail
  const pxX = interpolate(f, [60, 130], [1300, -250], clamp);
  // bottle falls and lands at frame 178
  const bottleY = fall(f, 160, -300, GROUND, 18);
  const picked = f >= 210;
  const zoom = interpolate(f, [330, 372], [1, 1.25], { ...clamp, easing: SMOOTH });

  return (
    <Stage
      hits={[178, 262]}
      power={22}
      cam={{ z: zoom, y: interpolate(f, [330, 372], [0, -60], clamp) }}
      bg={<Paper ground={GROUND} />}
      svg={
        <>
          <Scent f={f} x0={1150} x1={-150} y={GY - 220} at={70} />
          {f >= 60 && f <= 135 && (
            <Actor f={f} color={COL.blue} scale={S} base={{ x: pxX, y: GY }} facing={-1} accessory="scarf"
              mod={(t, p) => ({ ...p, ...walkCycle(t) })} keys={[{ f: 0, p: {} }]} />
          )}
          {!picked && f >= 150 && <Bottle x={W / 2 + 230} y={bottleY} s={1} glow={interpolate(f, [178, 200], [0, 1], clamp)} />}
          <Burst x={W / 2 + 230} y={GROUND - 120} at={178} f={f} size={240} color={GOLD} />
          <Dust x={W / 2 + 230} y={GROUND} at={178} f={f} spread={220} />
          <Actor
            f={f}
            color={COL.orange}
            scale={S}
            draw={draw}
            base={{ x: W / 2 - 120, y: GY }}
            face={f > 115 ? "happy" : "eyes"}
            keys={[
              { f: 50, p: {} },
              { f: 100, p: { ...P.think } },
              { f: 118, p: { ...P.shock }, e: SNAP },
              { f: 150, p: { ...P.stand, y: GY, head: -20 } },
              { f: 180, p: { ...P.shock, y: GY + 20 }, e: SNAP },
              { f: 200, p: { ...P.crouch, x: W / 2 + 60, y: GY + 40 }, e: SMOOTH },
              { f: 215, p: { ...STAND, ...P.hold, x: W / 2 + 60, y: GY }, e: SMOOTH },
              { f: 235, p: { ...STAND, ...P.cheer, x: W / 2 + 60, y: GY }, e: SNAP },
              { f: 290, p: { ...STAND, ...P.cheer, x: W / 2 + 60, y: GY - 60 }, e: SNAP },
              { f: 300, p: { ...STAND, ...P.cheer, x: W / 2 + 60, y: GY }, e: SMOOTH },
            ]}
            facing={(t) => (t < 70 || t > 135 ? 1 : -1)}
          >
            {(j) => (picked ? <Bottle x={j.rHand[0]} y={j.rHand[1] + 40} s={0.55} r={-10} glow={1} /> : null)}
          </Actor>
          {f < 52 && <Cursor x={interpolate(f, [0, 8, 50], [900, W / 2 - 120, W / 2 - 60], clamp)} y={interpolate(f, [0, 8, 50], [700, GY - 220, GY + 140], clamp)} pressed={f > 8 && f < 50} />}
        </>
      }
      html={
        <>
          <ArText f={f} at={60} out={150} y={330} size={66} bg="#fff">واش عمرك حسيتي بشي واحد دازو خلّا الريحة ديالو موراه؟</ArText>
          <ArText f={f} at={160} out={255} y={330} size={66} bg="#fff">العطر هو أول حاجة كيتفكرها فيك الناس</ArText>
          {f >= 262 && (
            <div style={{ position: "absolute", left: W / 2, top: 360, transform: `translate(-50%,-50%) scale(${interpolate(f - 262, [0, 5, 9, 13], [3, 0.92, 1.05, 1], clamp)})`,
              fontFamily: "Anton", fontSize: 150, color: COL.ink, letterSpacing: 6, whiteSpace: "nowrap" }}>
              SOUL <span style={{ color: GOLD }}>PERFUME</span>
            </div>
          )}
          <ArText f={f} at={290} y={520} size={62} color="#fff" bg={COL.ink} font={FONT_AR.title}>ريحة كتبقى معاك نهار كامل</ArText>
          <ArText f={f} at={380} y={1560} size={54} color={COL.ink}>طلب دابا 👇</ArText>
        </>
      }
    />
  );
};
