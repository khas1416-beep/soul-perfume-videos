import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "../fonts";
import { FONT_AR } from "../fonts";
import { SMOOTH, SNAP, groundY, walkCycle, Pose } from "../stickman/stick";
import { Toon, K, INK, Expr, Acc } from "../almokalama/Toon";
import { Cam, Captions, Flash, FPS, H, Iris, Phrase, SoulMark, Svg, W, Whip, Wipe, cl, kf, OUT, BACK } from "../almokalama/lib";
import { Calendar, Jar } from "../salary/Props";
import { Door, Lights, CafeTable, PhoneUI, WallClock } from "../sahab/Props";
import { ArchWindow, Bracelet, Moon, NightCity, Note, RoomWall, SchoolWall, Sneaker, Stack, Stars, StoryScreen, Table } from "./Props";

/** «السلف» — SOUL STICKMAN STUDIO. 40 s, 1080x1920, 60 fps. Life lessons: the friend who asked for a loan. */
export const TAS_DURATION = 40 * FPS;
const A = "tasleef";
const SFXDIR = "almokalama";
const CAP_Y = 1700;

type Ch = { shirt: string; pants: string; acc: Acc[] };
const MEHDI: Ch = { shirt: "#2fa39a", pants: "#26304a", acc: ["hair"] };
const HICHAM: Ch = { shirt: "#ef5b6e", pants: "#3a3150", acc: ["cap"] };
const MOM: Ch = { shirt: "#7a2e4f", pants: "#5a2340", acc: ["hood"] };
const FR = ["#f2b632", "#5b8def", "#8e5bd8"];
const FR_ACC: Acc[][] = [["glasses"], ["beard"], ["mustache"]];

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
const PHONE = { ra1: 150, ra2: 150, la1: -20, la2: 10 };
const SIT = { ll1: 82, ll2: -82, rl1: 88, rl2: -84 };
const pop = (sec: number, at: number) => interpolate(sec - at, [0, 0.12, 0.2], [0, 1.12, 1], cl);

const Slam: React.FC<{ sec: number; at: number; x: number; y: number; size: number; color?: string; rot?: number; font?: string; children: React.ReactNode }> = ({ sec, at, x, y, size, color = "#ffd23f", rot = -4, font, children }) => {
  const d = sec - at;
  if (d < 0) return null;
  const s = interpolate(d, [0, 0.09, 0.15, 0.22], [3, 0.9, 1.06, 1], cl);
  const o = interpolate(d, [0, 0.05], [0, 1], cl);
  return (
    <div dir={font === "Anton" ? "ltr" : "rtl"} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`, opacity: o, fontFamily: font ?? FONT_AR.title, fontSize: size, color,
      WebkitTextStroke: `${size * 0.1}px ${INK}`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 10px 0 rgba(0,0,0,0.3)", lineHeight: 1 }}>
      {children}
    </div>
  );
};

/** speech bubble in svg space */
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
    <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={`url(#${id})`} />
  </>
);

/** venetian-blind transition (new for this episode) */
const Blinds: React.FC<{ at: number; color: string; dur?: number }> = ({ at, color, dur = 0.5 }) => {
  const sec = useCurrentFrame() / FPS;
  const d = sec - (at - dur / 2);
  if (d < 0 || d > dur) return null;
  const k = d < dur / 2 ? d / (dur / 2) : 1 - (d - dur / 2) / (dur / 2);
  return (
    <AbsoluteFill>
      {Array.from({ length: 12 }, (_, i) => {
        const kk = Math.min(1, Math.max(0, k * 1.6 - (i % 2 ? 0.2 : 0)));
        return <div key={i} style={{ position: "absolute", left: 0, top: i * 160, width: W, height: 160 * kk, background: i % 2 ? color : "#ffd23f", opacity: i % 2 ? 1 : 0.95 }} />;
      })}
    </AbsoluteFill>
  );
};

/* ======================= A. HOOK 0–2.85 ======================= */
const SA: React.FC = () => {
  const { sec, t } = useT();
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 1.7, 2.85], [960, 940, 900])} z={kf(sec, [0, 0.25, 1.7, 1.85, 2.85], [1.25, 1.0, 1.04, 1.22, 1.28], OUT)} sec={sec} r={kf(sec, [1.7, 1.9], [0, 3])}
        shake={sec < 0.25 || (sec > 1.72 && sec < 1.95) ? 14 : 0}>
        <Svg>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#2b145c" />
          <g transform={`rotate(${sec * 25} 540 950)`}>
            {Array.from({ length: 18 }, (_, i) => (
              <path key={i} d="M540,950 L-600,-80 L-300,-500 Z" fill={i % 2 ? "#ff3d8b" : "#5a2bb8"} opacity={0.55} transform={`rotate(${i * 20} 540 950)`} />
            ))}
          </g>
          <circle cx={540} cy={950} r={430} fill="#ffd23f" opacity={0.18} />
          {Array.from({ length: 16 }, (_, i) => {
            const a = i * 0.39 + 0.2;
            const d = ((sec * 0.9 + i * 0.13) % 1.4) / 1.4;
            const r = 160 + d * 900;
            return <Note key={i} x={540 + Math.cos(a) * r} y={950 + Math.sin(a) * r * 1.2} r={sec * 200 + i * 40} s={0.7 + d * 0.8} />;
          })}
          <Toon t={t} s={5.2} shirt={MEHDI.shirt} pants={MEHDI.pants} acc={MEHDI.acc} base={{ x: 540, y: 1540 }} facing={1}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "shock"], [1.75, "worried"]])} look={(tt) => (tt / 30 < 1.75 ? 0 : Math.sin(tt * 0.15) * 0.9)}
            keys={[K(0, SHOCK), K(1.75, SHOCK), K(1.95, { la1: -40, la2: -120, ra1: 30, ra2: 145, head: 8 }, SMOOTH)]} mod={(tt, p) => breathe(tt, p)} />
        </Svg>
      </Cam>
      <Slam sec={sec} at={0} x={540} y={330} size={250} color="#ffd23f" rot={-5} font="Anton">5000 DH</Slam>
      {sec > 1.75 && (
        <div dir="rtl" style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", gap: 60 }}>
          {[["عطيه", "#2fbf71", 1.8], ["لا", "#e5394b", 1.95]].map(([tx, c, at]) => (
            <div key={tx as string} style={{ fontFamily: FONT_AR.title, fontSize: 84, color: "#fff", background: c as string, border: `8px solid ${INK}`, borderRadius: 30, padding: "4px 50px",
              transform: `scale(${pop(sec, at as number)}) rotate(${tx === "لا" ? 4 : -4}deg)`, boxShadow: "0 10px 0 rgba(0,0,0,0.35)" }}>{tx as string}</div>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ======================= B. SCHOOL FRIENDS 2.85–5.1 ======================= */
const SB: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const hi5 = sec > 1.15;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 1.0, 2.25], [700, 1080, 1100])} z={kf(sec, [0, 1.0, 2.25], [1.25, 1.02, 1.1])} sec={sec}>
        <Svg>
          <Sky a="#8fd6ff" b="#fff0c9" id="tasSkyB" />
          <SchoolWall y={G - 20} />
          {[[380, MEHDI, 1, 0], [700, HICHAM, -1, 3]].map(([x, c, f, sd], i) => {
            const ch = c as Ch;
            return (
              <Toon key={i} t={t + i * 5} s={2.0} shirt={ch.shirt} pants={ch.pants} acc={ch.acc} base={{ x: x as number, y: groundY(2.0, G) }} facing={f as number} seed={sd as number}
                expr={hi5 ? "happy" : "relief"} look={0.8}
                keys={[K(0, { ra1: 70, ra2: 40, la1: -20 }), K(1.1, { ra1: 70, ra2: 40 }), K(1.25, { ra1: 160, ra2: 10, la1: -30, lean: -4 }, SNAP)]}
                mod={(tt, p) => (hi5 ? laugh(tt, p, i) : breathe(tt, p, i))} />
            );
          })}
          {hi5 && Array.from({ length: 8 }, (_, i) => {
            const d = Math.min(1, (sec - 1.22) * 3);
            const a = (i / 8) * Math.PI * 2;
            return <line key={i} x1={540 + Math.cos(a) * 40 * d} y1={760 + Math.sin(a) * 40 * d} x2={540 + Math.cos(a) * 110 * d} y2={760 + Math.sin(a) * 110 * d} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" opacity={1 - d * 0.6} />;
          })}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= C. THE CALL 5.1–9.0 ======================= */
const SC: React.FC = () => {
  const { sec, t } = useT();
  const split = kf(sec, [0, 0.45], [0, 1], OUT);
  const g = sec + 5.1;
  return (
    <AbsoluteFill style={{ background: "#120b2e" }}>
      {/* top: Hicham in the night street */}
      <AbsoluteFill style={{ clipPath: `polygon(0 0, 100% 0, 100% ${44 * split + 6}%, 0 ${52 * split + 6}%)` }}>
        <Cam cx={540} cy={kf(sec, [0, 3.9], [520, 480])} z={kf(sec, [0, 3.9], [1.1, 1.18])} sec={sec}>
          <Svg>
            <Sky a="#140c3a" b="#4b2a7a" id="tasSkyC" />
            <Stars sec={sec} n={30} h={500} />
            <NightCity y={900} sec={sec} seed={2} />
            <rect x={-200} y={890} width={1500} height={400} fill="#1c1538" />
            <rect x={820} y={300} width={16} height={600} fill="#2b2447" />
            <path d="M828,300 q60,-20 90,20" stroke="#2b2447" strokeWidth={14} fill="none" />
            <polygon points="918,330 820,900 1100,900" fill="#ffe6a3" opacity={0.12} />
            <Toon t={t} s={1.7} shirt={HICHAM.shirt} pants={HICHAM.pants} acc={[...HICHAM.acc, "phoneR"]} base={{ x: 620, y: groundY(1.7, 895) }} facing={-1} seed={3}
              expr={(tt) => pick<Expr>(tt / 30 + 5.1, [[0, "cry"], [8.0, "panic"]])} look={-0.3}
              talk={(tt) => { const x = tt / 30 + 5.1; return x > 6.75 && x < 8.85; }}
              keys={[K(0, PHONE)]} mod={(tt, p) => ({ ...breathe(tt, p, 3), lean: 8 + Math.sin(tt * 0.5) * 3 })} />
          </Svg>
        </Cam>
        {g > 6.75 && (
          <Svg>
            <g transform={`translate(250 300) scale(${pop(g, 6.75)})`}>
              <rect x={-120} y={-120} width={240} height={240} rx={40} fill="#fff" stroke={INK} strokeWidth={8} />
              <rect x={-30} y={-90} width={60} height={180} fill="#e5394b" />
              <rect x={-90} y={-30} width={180} height={60} fill="#e5394b" />
            </g>
          </Svg>
        )}
      </AbsoluteFill>
      {/* bottom: Mehdi in his room */}
      <AbsoluteFill style={{ clipPath: `polygon(0 ${52 * split + 6 + 1.2}%, 100% ${44 * split + 6 + 1.2}%, 100% 100%, 0 100%)` }}>
        <Cam cx={540} cy={1000} z={kf(sec, [0, 2.9, 3.9], [1.06, 1.08, 1.16], OUT)} sec={sec} shake={g > 8.0 && g < 8.25 ? 10 : 0}>
          <Svg>
            <RoomWall y={1780} />
            <ArchWindow x={830} y={1380} sec={sec} s={0.9} />
            <Toon t={t} s={1.9} shirt={MEHDI.shirt} pants={MEHDI.pants} acc={[...MEHDI.acc, "phoneR"]} base={{ x: 420, y: groundY(1.9, 1790) }} facing={1} seed={1}
              expr={(tt) => pick<Expr>(tt / 30 + 5.1, [[0, "neutral"], [6.0, "worried"], [8.0, "shock"]])} look={0.6}
              keys={[K(0, PHONE)]} mod={(tt, p) => breathe(tt, p, 1)} />
          </Svg>
        </Cam>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: -40, top: `${48 * split + 6}%`, width: W + 80, height: 22, background: "#ffd23f", transform: "rotate(-4.2deg)", border: `5px solid ${INK}` }} />
      <Slam sec={g} at={8.05} x={560} y={1170} size={150} color="#ff6b8a" rot={-6}>سلفني!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= D. THE WEDDING JAR 9.0–11.5 ======================= */
const SD: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const pour = kf(sec, [0.6, 1.9], [0, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 1.2, 2.5], [420, 520, 600])} cy={kf(sec, [0, 2.5], [1150, 1120])} z={kf(sec, [0, 1.2, 2.5], [1.3, 1.08, 1.14])} sec={sec}>
        <Svg>
          <RoomWall y={G - 20} wall="#4a3478" />
          <ArchWindow x={540} y={760} sec={sec} />
          <Table x={300} y={G - 210} w={360} />
          <g transform={`translate(300 ${G - 230}) rotate(${kf(sec, [0.4, 0.7], [0, -55])}) translate(-300 ${-(G - 230)})`}>
            <Jar x={300} y={G - 230} s={0.9} fill={1 - pour} label="العرس" glow={1 - pour} />
          </g>
          {sec > 0.6 && sec < 2.3 && Array.from({ length: 10 }, (_, i) => {
            const d = ((sec - 0.6) * 1.6 + i * 0.1) % 1;
            return <Note key={i} x={250 + d * 520} y={G - 470 - Math.sin(d * Math.PI) * 220 + i * 6} r={d * 300 + i * 20} s={0.6} />;
          })}
          <Toon t={t} s={2.0} shirt={MEHDI.shirt} pants={MEHDI.pants} acc={MEHDI.acc} base={{ x: 150, y: groundY(2.0, G) }} facing={1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "worried"], [1.2, "relief"]])} look={0.8}
            keys={[K(0, { ra1: 90, ra2: 10 }), K(2.0, { ra1: 70, ra2: 40 })]} mod={(tt, p) => breathe(tt, p, 1)} />
          <Toon t={t} s={2.0} shirt={HICHAM.shirt} pants={HICHAM.pants} acc={HICHAM.acc} base={{ x: 820, y: groundY(2.0, G) }} facing={-1} seed={3}
            expr={(tt) => pick<Expr>(tt / 30, [[0, "sad"], [1.2, "happy"]])} look={0.8}
            talk={(tt) => tt / 30 > 1.9}
            keys={[K(0, { la1: 60, la2: 60, ra1: 60, ra2: 60 }), K(1.9, { la1: 60, la2: 60, ra1: 60, ra2: 60 }), K(2.1, { la1: -150, la2: -20, ra1: 150, ra2: 20 }, SNAP)]}
            mod={(tt, p) => breathe(tt, p, 3)}>
            {(j) => (sec > 1.1 ? <Stack x={(j.lHand[0] + j.rHand[0]) / 2} y={(j.lHand[1] + j.rHand[1]) / 2 - 10} s={0.55} n={Math.min(6, Math.floor((sec - 1.1) * 6) + 1)} /> : null)}
          </Toon>
          <Bubble x={760} y={640} s={pop(sec, 1.95) * 0.85} text="شكرا خويا!" tail={1} w={290} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= E. NO ANSWER 11.5–14.65 ======================= */
const SE: React.FC = () => {
  const { sec, t } = useT();
  const G = 1540;
  const g = sec + 11.5;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 3.15], [980, 960])} z={kf(sec, [0, 3.15], [1.04, 1.16])} r={kf(sec, [0, 3.15], [-3, -6])} sec={sec}>
        <Svg>
          <Sky a="#1f2a52" b="#5e4a8f" id="tasSkyE" />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-200 + i * 170} y={-200} width={70} height={2400} fill="#fff" opacity={0.03} />)}
          <WallClock x={200} y={380} sec={sec} speed={22} s={1.3} />
          <Calendar x={890} y={640} s={0.85} page={2 + sec * 1.7} />
          <rect x={-200} y={G} width={1500} height={600} fill="#2a2046" />
          <PhoneUI x={560} y={960} s={0.66} sec={g} title="مكالمة" calling="هشام" status="ما جاوبش" statusAt={13.35} tint="#1b1f3a" glow={1} />
          <Toon t={t} s={1.7} shirt={MEHDI.shirt} pants={MEHDI.pants} acc={[...MEHDI.acc, "phoneR"]} base={{ x: 180, y: groundY(1.7, G) }} facing={1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 11.5, [[0, "worried"], [13.4, "sad"]])} look={0.6}
            keys={[K(0, PHONE)]} mod={(tt, p) => ({ ...breathe(tt, p, 1), rl1: 12 + Math.max(0, Math.sin(tt * 0.8)) * 14 })} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= F. THE STORY 14.65–17.8 ======================= */
const SF: React.FC = () => {
  const { sec, t } = useT();
  const g = sec + 14.65;
  const up = kf(sec, [0, 0.5], [1500, 0], OUT);
  const zoomPhone = g > 16.55;
  return (
    <AbsoluteFill>
      <Cam cx={zoomPhone ? 700 : 540} cy={zoomPhone ? 920 : 900} z={kf(g, [16.5, 16.7], [1.0, 1.35], OUT)} sec={sec} shake={g > 16.55 && g < 16.75 ? 10 : 0}>
        <Svg>
          <Sky a="#2c1f5e" b="#14102e" id="tasSkyF" />
          {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={(i * 173) % 1080} cy={(i * 251) % 1900} r={60 + (i % 4) * 30} fill={i % 2 ? "#ff5fa2" : "#5a2bb8"} opacity={0.12} />)}
          <g transform={`translate(0 ${up})`}>
            <StoryScreen x={590} y={830} s={0.95} sec={sec} shirt={HICHAM.shirt} prog={kf(sec, [0.5, 3.1], [0, 1])} />
          </g>
          <Toon t={t} s={1.45} shirt={MEHDI.shirt} pants={MEHDI.pants} acc={[...MEHDI.acc, "phoneR"]} base={{ x: 140, y: groundY(1.45, 1560) }} facing={1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 14.65, [[0, "neutral"], [15.3, "shock"], [16.6, "angry"]])} look={0.9}
            keys={[K(0, { ra1: 70, ra2: 80 })]} mod={(tt, p) => breathe(tt, p, 1)} />
        </Svg>
      </Cam>
      {g > 16.6 && <Slam sec={g} at={16.6} x={540} y={250} size={130} color="#ffd23f" rot={-5}>تيليفون جديد؟!</Slam>}
    </AbsoluteFill>
  );
};

/* ======================= G. "WHAT MONEY?" 17.8–20.85 ======================= */
const SG: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 17.8;
  const mx = kf(sec, [0, 1.0], [1250, 840]);
  const walking = sec < 1.0;
  const laughing = g > 18.9;
  return (
    <AbsoluteFill>
      <Cam cx={kf(sec, [0, 1.0, 2.0, 3.05], [700, 640, 610, 600])} cy={kf(sec, [0, 3.05], [1120, 1080])} z={kf(sec, [0, 1.0, 2.0, 3.05], [1.0, 1.05, 1.18, 1.25])} sec={sec}
        r={kf(sec, [2.0, 2.2], [0, 4])} shake={g > 19.84 && g < 20.05 ? 9 : 0}>
        <Svg>
          <Sky a="#0f2440" b="#3b2a5e" id="tasSkyG" />
          <NightCity y={1180} sec={sec} seed={5} tint="#1d2b4f" />
          <rect x={-200} y={1180} width={1500} height={900} fill="#3b2f2a" />
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-200 + i * 140} y={1180} width={130} height={900} fill={i % 2 ? "#4a3b33" : "#3b2f2a"} />)}
          <Lights x1={-60} x2={1140} y={760} sag={110} t={sec * 30} />
          <CafeTable x={230} y={G} s={1.1} />
          <rect x={360} y={G - 165} width={130} height={20} rx={8} fill="#c2553f" stroke={INK} strokeWidth={5} />
          <rect x={372} y={G - 150} width={14} height={150} fill="#7a3a2a" />
          <rect x={466} y={G - 150} width={14} height={150} fill="#7a3a2a" />
          <Toon t={t} s={1.9} shirt={HICHAM.shirt} pants={HICHAM.pants} acc={laughing ? HICHAM.acc : [...HICHAM.acc, "phoneR"]} base={{ x: 425, y: G - 172, ...SIT, lean: -6 }} facing={1} seed={3}
            expr={(tt) => pick<Expr>(tt / 30 + 17.8, [[0, "happy"], [18.6, "neutral"], [18.9, "evil"]])} look={0.8}
            talk={(tt) => { const x = tt / 30 + 17.8; return x > 19.84 && x < 20.7; }}
            keys={[K(0, { ra1: 150, ra2: 150 }), K(1.0, { ra1: 150, ra2: 150 }), K(1.15, { ra1: 60, ra2: 30, la1: -60, la2: -60 }, SMOOTH)]}
            mod={(tt, p) => (laughing ? { ...laugh(tt, p, 3), ...SIT, y: p.y } : breathe(tt, p, 3))}>
            {(j) => (
              <g>
                <Sneaker x={j.lFoot[0] + 14} y={j.lFoot[1] - 6} s={0.42} shine={kf(g, [18.4, 18.7], [0, 1])} />
                <Sneaker x={j.rFoot[0] + 14} y={j.rFoot[1] - 6} s={0.42} shine={kf(g, [18.4, 18.7], [0, 1])} />
              </g>
            )}
          </Toon>
          <Toon t={t} s={2.0} shirt={MEHDI.shirt} pants={MEHDI.pants} acc={MEHDI.acc} base={{ x: mx, y: groundY(2.0, G) }} facing={-1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 17.8, [[0, "focus"], [19.9, "shock"], [20.4, "angry"]])} look={0.8}
            talk={(tt) => { const x = tt / 30 + 17.8; return x > 18.9 && x < 19.4; }}
            keys={[K(1.0, { ra1: 20 }), K(1.2, { ra1: 95, ra2: 0, la1: -20 }, SNAP), K(2.05, { ra1: 95, ra2: 0 }), K(2.2, SHOCK, SNAP)]}
            mod={(tt, p) => (walking ? { ...p, ...walkCycle(tt, 0.3) } : breathe(tt, p, 1))} />
          <Bubble x={440} y={680} s={pop(g, 19.84) * 0.95} text="أشمن فلوس؟" tail={-1} w={310} size={82} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= H. FRIENDS + ALONE 20.85–24.05 ======================= */
const SH: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  if (sec < 2.1) {
    return (
      <AbsoluteFill>
        <Cam cx={540} cy={kf(sec, [0, 2.1], [1000, 1060])} z={kf(sec, [0, 2.1], [1.25, 1.05], OUT)} r={kf(sec, [0, 2.1], [5, 2])} sec={sec}>
          <Svg>
            <rect x={-300} y={-300} width={1700} height={2600} fill="#ff5fa2" />
            {Array.from({ length: 14 }, (_, i) => <path key={i} d="M540,1000 L-300,-200 L100,-400 Z" fill="#ffd23f" opacity={0.28} transform={`rotate(${i * 26 + sec * 10} 540 1000)`} />)}
            <rect x={-300} y={G} width={1700} height={800} fill="#3a1f4a" />
            <Toon t={t} s={1.9} shirt={MEHDI.shirt} pants={MEHDI.pants} acc={MEHDI.acc} base={{ x: 540, y: groundY(1.9, G), lean: 6 }} facing={1} seed={1}
              expr="sad" look={-0.6} keys={[K(0, { la1: -5, la2: 0, ra1: 5, ra2: 0, head: 20 })]} mod={(tt, p) => breathe(tt, p, 1)} />
            {[[170, 0, 1], [900, 1, -1], [330, 2, 1]].map(([x, i, f]) => (
              <Toon key={i} t={t + i * 7} s={i === 2 ? 1.5 : 1.75} shirt={FR[i]} pants="#3b3f4a" acc={FR_ACC[i]} base={{ x, y: groundY(i === 2 ? 1.5 : 1.75, G + (i === 2 ? -40 : 30)) }} facing={f}
                expr="happy" look={0.8} seed={i} talk={() => true} keys={[K(0, { ra1: 95, ra2: 0, la1: 40, la2: 100 })]} mod={(tt, p) => laugh(tt, p, i)} />
            ))}
            <Bubble x={250} y={560} s={pop(sec, 0.3) * 0.75} text="ههههه" tail={-1} w={200} />
            <Bubble x={850} y={600} s={pop(sec, 1.1) * 0.9} text="بليد!" tail={1} w={220} fill="#ffd23f" />
          </Svg>
        </Cam>
      </AbsoluteFill>
    );
  }
  const s = sec - 2.1;
  return (
    <AbsoluteFill>
      <Cam cx={kf(s, [0, 1.1], [700, 560])} cy={kf(s, [0, 1.1], [700, 1080])} z={kf(s, [0, 1.1], [1.0, 1.12])} sec={sec}>
        <Svg>
          <Sky a="#0b0a24" b="#2a2160" id="tasSkyH" />
          <Stars sec={sec} n={50} />
          <Moon x={840} y={360} r={90} />
          <NightCity y={1280} sec={sec} seed={8} tint="#191540" />
          <rect x={-200} y={1300} width={1500} height={800} fill="#2b2540" />
          <rect x={-200} y={1290} width={1500} height={26} fill="#4b4270" />
          {Array.from({ length: 70 }, (_, i) => {
            const xx = (i * 61) % 1200 - 60;
            const yy = ((sec * 1300 + i * 113) % 2000) - 100;
            return <line key={i} x1={xx} y1={yy} x2={xx - 10} y2={yy + 40} stroke="#9fb3e0" strokeWidth={3} opacity={0.55} />;
          })}
          <Jar x={720} y={1420} s={0.6} fill={0} label="العرس" />
          <Toon t={t} s={1.8} shirt={MEHDI.shirt} pants={MEHDI.pants} acc={MEHDI.acc} base={{ x: 470, y: 1420 - 0, ...SIT, lean: 16, head: 22 }} facing={1} seed={1}
            expr="cry" look={-0.4} keys={[K(0, { la1: 40, la2: 60, ra1: 50, ra2: 60 })]} mod={(tt, p) => breathe(tt, p, 1)} />
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= I. KNOCK 24.05–27.35 ======================= */
const SI: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 24.05;
  const knock = g > 24.25 && g < 25.3 ? Math.max(0, Math.sin((g - 24.25) * 18)) * 8 : 0;
  const open = kf(g, [25.45, 25.9], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [24.05, 25.3, 25.9, 27.35], [540, 600, 680, 700])} cy={kf(g, [24.05, 25.9, 27.35], [1100, 1060, 1020])} z={kf(g, [24.05, 25.3, 25.9, 27.35], [1.15, 1.08, 1.2, 1.3])} sec={sec}>
        <Svg>
          <RoomWall y={G - 20} wall="#2f2560" band={["#c9a14a", "#2fa39a", "#7a2e4f"]} />
          <Door x={760} y={G} open={open} knock={knock} />
          {open > 0.3 && (
            <Toon t={t} s={1.8} shirt={MOM.shirt} pants={MOM.pants} acc={MOM.acc} base={{ x: 760, y: groundY(1.8, G) }} facing={-1} seed={6} opacity={kf(open, [0.3, 0.8], [0, 1])}
              expr={(tt) => pick<Expr>(tt / 30 + 24.05, [[0, "worried"], [26.6, "sad"]])} look={0.7}
              keys={[K(0, { la1: 50, la2: 90, ra1: 50, ra2: 90 })]} mod={(tt, p) => breathe(tt, p, 6)} />
          )}
          <Toon t={t} s={1.9} shirt={MEHDI.shirt} pants={MEHDI.pants} acc={MEHDI.acc} base={{ x: 300, y: groundY(1.9, G) }} facing={(tt) => (tt / 30 + 24.05 < 24.6 ? -1 : 1)} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 24.05, [[0, "sad"], [24.5, "worried"], [25.9, "shock"]])} look={0.8}
            keys={[K(0, { head: 20, la1: -5, ra1: 5 }), K(0.5, { head: 0 }), K(1.85, { la1: -20, ra1: 20 }), K(2.0, { la1: -60, la2: -60, ra1: 60, ra2: 60, head: -6 }, SNAP)]}
            mod={(tt, p) => breathe(tt, p, 1)} />
          {g > 24.25 && g < 25.3 && [0, 1, 2].map((k) => (
            <text key={k} x={560 + k * 30} y={880 - k * 70} fontFamily="Bangers" fontSize={90} fill="#ffd23f" stroke={INK} strokeWidth={6} paintOrder="stroke"
              opacity={interpolate(g, [24.25 + k * 0.3, 24.35 + k * 0.3], [0, 1], cl)} transform={`rotate(-12 ${560 + k * 30} ${880 - k * 70})`}>TOK</text>
          ))}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= J. THE TRUTH 27.35–32.55 ======================= */
const SJ: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 27.35;
  const put = kf(g, [27.6, 28.4], [0, 1], OUT);
  const reveal = g > 30.95;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: reveal ? `hue-rotate(${kf(g, [30.95, 31.3], [0, -25])}deg) saturate(${kf(g, [30.95, 31.4], [1, 1.5])})` : undefined }}>
        <Cam cx={kf(g, [27.35, 29.0, 30.9, 31.1, 32.55], [540, 560, 540, 420, 400])} cy={kf(g, [27.35, 30.9, 31.1, 32.55], [1080, 1060, 1000, 980])}
          z={kf(g, [27.35, 29.0, 30.9, 31.1, 32.55], [1.05, 1.12, 1.15, 1.6, 1.68], OUT)} r={kf(g, [30.95, 31.2], [0, -5])} sec={sec} shake={g > 30.95 && g < 31.3 ? 14 : 0}>
          <Svg>
            <RoomWall y={G - 20} wall="#3a2a66" band={["#c9a14a", "#2fa39a", "#7a2e4f"]} />
            <ArchWindow x={540} y={720} sec={sec} s={0.85} />
            <Table x={540} y={G - 200} w={440} c="#7a4a2a" />
            <g transform={`translate(${kf(put, [0, 1], [760, 590])} ${G - 236 - (1 - put) * 120})`}>
              <Stack x={0} y={0} s={0.6} n={6} />
            </g>
            {put > 0.4 && <Bracelet x={460} y={G - 240} s={0.7} shine={kf(g, [28.2, 28.6], [0, 1])} t={sec} />}
            <Toon t={t} s={1.85} shirt={MOM.shirt} pants={MOM.pants} acc={MOM.acc} base={{ x: 850, y: groundY(1.85, G) }} facing={-1} seed={6}
              expr={(tt) => pick<Expr>(tt / 30 + 27.35, [[0, "sad"], [30.9, "cry"]])} look={0.7}
              talk={(tt) => { const x = tt / 30 + 27.35; return x > 29.05 && x < 32.4; }}
              keys={[K(0, { la1: 60, la2: 40, ra1: 70, ra2: 20 }), K(0.9, { ra1: 85, ra2: 0 }, SMOOTH), K(1.6, { ra1: 30, ra2: 30, la1: 30, la2: 30 }, SMOOTH)]}
              mod={(tt, p) => breathe(tt, p, 6)} />
            <Toon t={t} s={1.95} shirt={MEHDI.shirt} pants={MEHDI.pants} acc={MEHDI.acc} base={{ x: 220, y: groundY(1.95, G) }} facing={1} seed={1}
              expr={(tt) => pick<Expr>(tt / 30 + 27.35, [[0, "shock"], [28.6, "worried"], [30.95, "panic"]])} look={0.8}
              keys={[K(0, { la1: -60, la2: -60, ra1: 60, ra2: 60 }), K(1.0, { la1: -15, ra1: 15 }, SMOOTH), K(3.55, { la1: -15, ra1: 15 }), K(3.7, SHOCK, SNAP)]}
              mod={(tt, p) => breathe(tt, p, 1)} />
            {g > 29.05 && g < 30.95 && (
              <g transform={`translate(800 600) scale(${pop(g, 29.05) * 0.9})`}>
                <rect x={-150} y={-150} width={300} height={300} rx={40} fill="#fff" stroke={INK} strokeWidth={8} />
                <rect x={-34} y={-110} width={68} height={220} fill="#e5394b" />
                <rect x={-110} y={-34} width={220} height={68} fill="#e5394b" />
                {g > 29.9 && (
                  <g opacity={kf(g, [29.9, 30.0], [0, 1])} transform={`scale(${kf(g, [29.9, 30.05], [2, 1], OUT)})`}>
                    <line x1={-170} y1={-170} x2={170} y2={170} stroke={INK} strokeWidth={46} strokeLinecap="round" />
                    <line x1={170} y1={-170} x2={-170} y2={170} stroke={INK} strokeWidth={46} strokeLinecap="round" />
                    <line x1={-170} y1={-170} x2={170} y2={170} stroke="#ff2a3c" strokeWidth={30} strokeLinecap="round" />
                    <line x1={170} y1={-170} x2={-170} y2={170} stroke="#ff2a3c" strokeWidth={30} strokeLinecap="round" />
                  </g>
                )}
              </g>
            )}
          </Svg>
        </Cam>
      </AbsoluteFill>
      <Slam sec={g} at={30.98} x={540} y={330} size={240} color="#ff3d55" rot={-6}>كذب!</Slam>
    </AbsoluteFill>
  );
};

/* ======================= K. GIVES IT BACK 32.55–35.65 ======================= */
const SK: React.FC = () => {
  const { sec, t } = useT();
  const G = 1500;
  const g = sec + 32.55;
  const slide = kf(g, [33.0, 33.9], [0, 1], SMOOTH);
  const warm = kf(g, [33.9, 35.5], [0, 1]);
  return (
    <AbsoluteFill>
      <Cam cx={kf(g, [32.55, 34.0, 35.65], [470, 540, 560])} cy={kf(g, [32.55, 35.65], [1100, 1060])} z={kf(g, [32.55, 34.0, 35.65], [1.25, 1.1, 1.14])} sec={sec}>
        <Svg>
          <RoomWall y={G - 20} wall="#3a2a66" band={["#c9a14a", "#2fa39a", "#7a2e4f"]} />
          <circle cx={540} cy={800} r={700} fill="#ffcf70" opacity={0.25 * warm} />
          <ArchWindow x={540} y={720} sec={sec} s={0.85} />
          <Table x={540} y={G - 200} w={440} c="#7a4a2a" />
          <Stack x={kf(slide, [0, 1], [500, 690])} y={G - 236} s={0.6} n={6} />
          <Bracelet x={kf(slide, [0, 1], [420, 620])} y={G - 240} s={0.7} />
          <Toon t={t} s={1.85} shirt={MOM.shirt} pants={MOM.pants} acc={MOM.acc} base={{ x: 850, y: groundY(1.85, G) }} facing={-1} seed={6}
            expr={(tt) => pick<Expr>(tt / 30 + 32.55, [[0, "cry"], [34.2, "relief"]])} look={0.7}
            keys={[K(0, { la1: 30, la2: 30, ra1: 30, ra2: 30 }), K(1.8, { ra1: 150, ra2: 120, la1: 20, head: 10 }, SMOOTH)]} mod={(tt, p) => breathe(tt, p, 6)} />
          <Toon t={t} s={1.95} shirt={MEHDI.shirt} pants={MEHDI.pants} acc={MEHDI.acc} base={{ x: 220, y: groundY(1.95, G) }} facing={1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 32.55, [[0, "sad"], [33.0, "focus"], [34.0, "relief"]])} look={0.8}
            talk={(tt) => { const x = tt / 30 + 32.55; return (x > 32.6 && x < 33.6) || (x > 34.04 && x < 35.55); }}
            keys={[K(0, { la1: -15, ra1: 15 }), K(0.4, { ra1: 85, ra2: 0, lean: 8 }, SMOOTH), K(1.4, { ra1: 85, ra2: 0, lean: 8 }), K(1.8, { ra1: 50, ra2: 120, la1: -15, lean: 0 }, SMOOTH)]}
            mod={(tt, p) => breathe(tt, p, 1)} />
          {g > 34.0 && Array.from({ length: 10 }, (_, i) => {
            const d = ((g - 34.0) * 0.6 + i * 0.1) % 1;
            return <path key={i} d="M0,-14 C-14,-30 -32,-8 0,16 C32,-8 14,-30 0,-14 Z" fill="#ff6b8a" stroke={INK} strokeWidth={3}
              transform={`translate(${300 + (i * 97) % 520} ${1000 - d * 500}) scale(${0.8 + (i % 3) * 0.3})`} opacity={1 - d} />;
          })}
        </Svg>
      </Cam>
    </AbsoluteFill>
  );
};

/* ======================= L. MESSAGE 35.65–40 ======================= */
const SL: React.FC = () => {
  const { sec, t } = useT();
  const G = 1460;
  const g = sec + 35.65;
  return (
    <AbsoluteFill>
      <Cam cx={540} cy={kf(sec, [0, 4.35], [1100, 1000])} z={kf(sec, [0, 4.35], [1.25, 1.05], OUT)} sec={sec}>
        <Svg>
          <Sky a="#ff8a5c" b="#ffe3a3" id="tasSkyL" />
          <circle cx={540} cy={kf(sec, [0, 4.35], [1250, 1080])} r={190} fill="#fff1b8" />
          {Array.from({ length: 16 }, (_, i) => <rect key={i} x={535} y={kf(sec, [0, 4.35], [1250, 1080]) - 520} width={10} height={260} fill="#fff6d0" opacity={0.35} transform={`rotate(${i * 22.5 + sec * 6} 540 ${kf(sec, [0, 4.35], [1250, 1080])})`} />)}
          <NightCity y={1300} sec={sec} seed={3} tint="#7a3e5c" />
          <rect x={-200} y={1300} width={1500} height={800} fill="#5a2e48" />
          <rect x={-200} y={1290} width={1500} height={26} fill="#8a4a68" />
          <Toon t={t} s={2.1} shirt={MEHDI.shirt} pants={MEHDI.pants} acc={MEHDI.acc} base={{ x: 540, y: groundY(2.1, G) }} facing={1} seed={1}
            expr={(tt) => pick<Expr>(tt / 30 + 35.65, [[0, "relief"], [37.6, "focus"], [38.4, "happy"]])} look={0.2}
            keys={[K(0, { la1: -20, ra1: 20 }), K(1.9, { la1: -20, ra1: 20 }), K(2.1, { ra1: 160, ra2: 10, la1: -30 }, SNAP)]} mod={(tt, p) => breathe(tt, p, 1)} />
        </Svg>
      </Cam>
      <Slam sec={g} at={37.64} x={540} y={300} size={210} color="#fff" rot={-4}>الثقة</Slam>
      <Slam sec={g} at={38.3} x={540} y={500} size={96} color="#ffd23f" rot={3}>ما كتسلفش جوج مرات</Slam>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 2.85, SA], [2.85, 5.1, SB], [5.1, 9.0, SC], [9.0, 11.5, SD], [11.5, 14.65, SE], [14.65, 17.8, SF],
  [17.8, 20.85, SG], [20.85, 24.05, SH], [24.05, 27.35, SI], [27.35, 32.55, SJ], [32.55, 35.65, SK], [35.65, 40, SL],
];

const VO: [string, number][] = [
  ["l1", 0.05], ["l2", 2.85], ["l3", 5.15], ["l4", 9.0], ["l5", 11.6], ["l6", 14.7], ["l7", 17.9], ["l8", 20.9], ["l9", 24.1], ["l10", 27.4], ["l11", 32.6], ["l12", 35.7],
];
const VOD: Record<string, number> = { l1: 2.61, l2: 2.13, l3: 3.68, l4: 2.35, l5: 2.92, l6: 2.99, l7: 2.81, l8: 1.98, l9: 3.1, l10: 5.02, l11: 2.99, l12: 4.14 };

export const TAS_PHRASES: Phrase[] = [
  { a: 0.05, b: 1.65, text: "صاحبك طلب منك 5000 درهم…", hl: ["5000"] },
  { a: 1.77, b: 2.62, text: "واش غادي تعطيه؟", hl: ["تعطيه؟"], big: true },
  { a: 2.85, b: 4.95, text: "مهدي وهشام، صحاب من المدرسة.", hl: ["صحاب"] },
  { a: 5.15, b: 6.6, text: "ليلة، هشام عيط كيبكي:", hl: ["كيبكي:"] },
  { a: 6.8, b: 7.92, text: "«الوالدة فالسبيطار…", hl: ["فالسبيطار…"] },
  { a: 8.05, b: 8.8, text: "سلفني!»", hl: ["سلفني!»"], big: true },
  { a: 9.0, b: 10.1, text: "مهدي عطاه كاع داكشي" },
  { a: 10.15, b: 11.35, text: "اللي جمع للعرس ديالو.", hl: ["للعرس"] },
  { a: 11.6, b: 12.36, text: "داز الشهر…", hl: ["الشهر…"] },
  { a: 12.46, b: 13.1, text: "وداز التاني." },
  { a: 13.34, b: 14.5, text: "وهشام ما كيجاوبش.", hl: ["كيجاوبش."] },
  { a: 14.7, b: 16.24, text: "ومن بعد، شافو فالستوري…", hl: ["فالستوري…"] },
  { a: 16.6, b: 17.68, text: "بتيليفون جديد!", hl: ["جديد!"], big: true },
  { a: 17.9, b: 19.64, text: "مشى لعندو… وهشام ضحك:", hl: ["ضحك:"] },
  { a: 19.84, b: 20.7, text: "«أشمن فلوس؟»", hl: ["فلوس؟»"], big: true },
  { a: 20.9, b: 22.88, text: "والصحاب قالو ليه: «نتا اللي بليد.»", hl: ["بليد.»"] },
  { a: 24.1, b: 25.6, text: "وفليلة، دق الباب…", hl: ["الباب…"] },
  { a: 25.67, b: 27.2, text: "كانت مّو ديال هشام.", hl: ["مّو"], big: true },
  { a: 27.4, b: 29.0, text: "حطات قدامو الفلوس وقالت:", hl: ["الفلوس"] },
  { a: 29.05, b: 30.9, text: "«أنا عمري ما دخلت السبيطار…", hl: ["السبيطار…"] },
  { a: 30.95, b: 32.4, text: "ولدي كذب عليك.»", hl: ["كذب"], big: true },
  { a: 32.6, b: 33.63, text: "مهدي رجعها ليها:" },
  { a: 34.04, b: 35.55, text: "«الدين على هشام، ماشي عليك.»", hl: ["هشام،"] },
  { a: 35.7, b: 37.4, text: "سلف غير داكشي اللي تقدر تنساه…", hl: ["تنساه…"] },
  { a: 37.64, b: 38.08, text: "والثقة؟", hl: ["والثقة؟"], big: true },
  { a: 38.3, b: 39.85, text: "ما كتسلفش جوج مرات.", hl: ["جوج"] },
];

const S = (sec: number, n: string, v: number): [number, string, number] => [sec, n, v];
const SFX: [number, string, number][] = [
  S(0, "sfx/impact", 0.5), S(0.02, "sfx/kaching", 0.35), S(0.05, "sfx/whoosh_long", 0.3), S(1.75, "sfx/swish", 0.35), S(1.8, "sfx/pop", 0.4), S(1.95, "sfx/pop", 0.4),
  S(2.78, "sfx/whoosh", 0.35), S(4.1, "sfx/clink", 0.35), S(4.12, "sfx/pop", 0.3),
  S(5.05, "sfx/swish", 0.35), S(5.2, "fx/ring", 0.35), S(6.75, "sfx/pop", 0.35), S(8.03, "sfx/slam", 0.5), S(8.05, "sfx/boing", 0.18),
  S(8.95, "sfx/whoosh", 0.35), S(9.4, "sfx/swirl", 0.3), ...Array.from({ length: 6 }, (_, i) => S(9.65 + i * 0.22, "fx/cash", 0.18)), S(11.0, "sfx/ding", 0.3),
  S(11.45, "sfx/whoosh_long", 0.35), ...Array.from({ length: 6 }, (_, i) => S(11.7 + i * 0.5, "sfx/tick", 0.2)), S(11.8, "fx/ring", 0.25), S(12.5, "sfx/page", 0.3), S(13.35, "sfx/stamp", 0.45), S(13.37, "sfx/buzz", 0.18),
  S(14.6, "sfx/whoosh", 0.4), S(15.0, "sfx/swish", 0.25), S(16.55, "sfx/impact", 0.4), S(16.6, "sfx/slam", 0.4), S(16.62, "sfx/gold", 0.25),
  ...[0, 0.33, 0.66].map((a) => S(17.85 + a, "fx/step", 0.3)), S(18.45, "sfx/ding", 0.25), S(18.95, "sfx/boing", 0.2), S(19.84, "sfx/pop", 0.4), S(19.86, "sfx/stinger", 0.2),
  S(20.8, "sfx/swish", 0.35), S(21.15, "sfx/pop", 0.3), S(21.95, "sfx/stamp", 0.4), S(22.0, "sfx/boing", 0.18), S(22.9, "sfx/whoosh_long", 0.3),
  S(23.95, "sfx/swish", 0.3), S(24.25, "fx/tap", 0.55), S(24.55, "fx/tap", 0.55), S(24.85, "fx/tap", 0.55), S(25.45, "fx/door", 0.45), S(25.7, "sfx/riser", 0.15), S(26.0, "sfx/stinger", 0.25),
  S(27.3, "sfx/whoosh", 0.3), S(27.65, "sfx/thud", 0.35), S(28.1, "fx/cash", 0.25), S(28.25, "sfx/gold", 0.3), S(29.05, "sfx/pop", 0.35), S(29.9, "sfx/stamp", 0.45),
  S(30.93, "sfx/impact", 0.5), S(30.95, "sfx/slam", 0.5), S(30.98, "sfx/shatter", 0.2), S(31.2, "fx/heart", 0.35),
  S(32.5, "sfx/whoosh", 0.3), S(33.0, "sfx/swish", 0.3), S(33.3, "fx/cash", 0.25), S(34.05, "sfx/swirl", 0.25), S(34.1, "sfx/gold", 0.2),
  S(35.6, "sfx/whoosh_long", 0.35), S(37.62, "sfx/slam", 0.45), S(38.28, "sfx/slam", 0.4), S(38.3, "sfx/gold", 0.3), S(39.0, "sfx/ding", 0.25),
];
const voiceAt = (sec: number) => VO.some(([n, a]) => sec > a - 0.15 && sec < a + VOD[n] + 0.1);

export const Tasleef: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}
    <Blinds at={2.85} color="#2fa39a" />
    <Whip at={5.1} dir={1} />
    <Iris at={9.0} x={300} y={1200} color="#4a3478" />
    <Wipe at={11.5} color="#1f2a52" edge="#ff5fa2" dir={-1} />
    <Flash at={14.65} color="#ff5fa2" dur={0.3} />
    <Whip at={17.8} dir={-1} />
    <Blinds at={20.85} color="#ff5fa2" />
    <Iris at={22.95} x={540} y={1200} color="#0b0a24" dur={0.6} />
    <Wipe at={24.05} color="#2f2560" edge="#c9a14a" dir={1} />
    <Flash at={27.35} color="#ffe6a3" dur={0.25} />
    <Flash at={30.95} color="#fff" dur={0.3} />
    <Iris at={32.55} x={540} y={1000} color="#3a2a66" />
    <Wipe at={35.65} color="#ff8a5c" edge="#fff1b8" dir={-1} />
    <Captions phrases={TAS_PHRASES} y={CAP_Y} />
    <Sequence from={0} durationInFrames={Math.round(38.6 * FPS)}>
      <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
      <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    </Sequence>
    <Sequence from={Math.round(38.6 * FPS)}>
      <SoulMark x={540} y={1868} scale={0.8} opacity={0.95} dark />
    </Sequence>
    <Audio src={staticFile(`${A}/score.wav`)} volume={(f) => 0.5 * (voiceAt(f / FPS) ? 0.4 : 1)} />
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
export const TasleefCover: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <AbsoluteFill style={{ background: "#2b145c" }} />
    <AbsoluteFill style={{ transform: "translateY(-190px) scale(1.12)", transformOrigin: "50% 40%" }}><Freeze frame={Math.round(0.9 * FPS)}><SA /></Freeze></AbsoluteFill>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.55) 100%)" }} />
    <div style={{ position: "absolute", left: 540, top: 300, transform: "translate(-50%,-50%) rotate(-5deg)", fontFamily: "Anton", fontSize: 230, color: "#ffd23f", WebkitTextStroke: `22px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.4)", whiteSpace: "nowrap", lineHeight: 1 }}>5000 DH</div>
    <div dir="rtl" style={{ position: "absolute", left: 40, right: 40, top: 1180, textAlign: "center", fontFamily: FONT_AR.title, fontSize: 145, lineHeight: 1.12, color: "#fff",
      WebkitTextStroke: `16px ${INK}`, paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,0.45)" }}>
      <span style={{ background: "#e5394b", padding: "0 30px", borderRadius: 26 }}>سلفتيه</span>
      <br />
      <span style={{ color: "#ffd23f" }}>وضحك عليك؟</span>
    </div>
    <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
    <SoulMark x={955} y={118} scale={0.72} />
  </AbsoluteFill>
);
