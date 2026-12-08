import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile } from "remotion";
import "../fonts";
import { Captions, Flash, FPS, Iris, Phrase, SoulMark, Whip, Wipe, cl } from "./lib";
import { S1Hook, S2Home, S3Ring, S3Call, S4Run, S4Agency, S5Tap, S6Message, S7Twist, S8End } from "./Scenes";

/** «المكالمة» — SOUL STICKMAN STUDIO episode. 45 s, 1080x1920, 60 fps. */
export const DURATION = 45 * FPS;
const A = "almokalama";

const SCENES: [number, number, React.FC][] = [
  [0, 4.3, S1Hook],
  [4.3, 7.6, S2Home],
  [7.6, 8.7, S3Ring],
  [8.7, 15.65, S3Call],
  [15.65, 17.35, S4Run],
  [17.35, 19.85, S4Agency],
  [19.85, 26.5, S5Tap],
  [26.5, 32.3, S6Message],
  [32.3, 40.9, S7Twist],
  [40.9, 45, S8End],
];

// narration: file, start (s), length (s)
const VO: [string, number, number][] = [
  ["l1", 0.15, 3.99], ["l2", 4.4, 3.1], ["l3", 8.7, 6.87], ["l4", 15.8, 3.85],
  ["l5", 19.9, 6.44], ["l6", 26.6, 5.56], ["l7", 32.4, 8.38], ["l8", 40.95, 3.92],
];

export const PHRASES: Phrase[] = [
  { a: 0.15, b: 1.0, text: "هاد التيليفون…" },
  { a: 1.42, b: 3.88, text: "كان غادي يخسرني 5000 درهم فدقيقة وحدة!", hl: ["5000", "درهم"] },
  { a: 4.4, b: 5.06, text: "صباح الجمعة،" },
  { a: 5.24, b: 7.5, text: "صيفطت ولدي ياسين يجيب الخبز من الحانوت.", hl: ["ياسين", "الخبز"] },
  { a: 8.7, b: 9.28, text: "قال ليا:" , y: 1010 },
  { a: 9.95, b: 10.99, text: "ولدك دار أكسيدون،", hl: ["أكسيدون"] , y: 1010 },
  { a: 11.34, b: 12.33, text: "وخاصو عملية دابا!", hl: ["عملية"] , y: 1010 },
  { a: 12.66, b: 13.92, text: "صيفط 5000 درهم،", hl: ["5000"] , y: 1010 },
  { a: 14.26, b: 15.57, text: "وما تعيط لحتى واحد!", hl: ["تعيط"] , y: 1010 },
  { a: 15.8, b: 17.11, text: "وصلت لوكالة التحويل،" },
  { a: 17.28, b: 19.64, text: "وهو كيزيد يضغط: زرب! الوقت كيدوز!", hl: ["زرب!"] },
  { a: 19.9, b: 21.49, text: "وأنا نمد الفلوس للموظف…" },
  { a: 21.81, b: 23.36, text: "شي حد ضرب ليا على كتفي.", hl: ["كتفي"] },
  { a: 23.53, b: 24.05, text: "تلفتت…" },
  { a: 24.46, b: 26.34, text: "لقيت ياسين، والخبز فيدو!", hl: ["ياسين", "والخبز"] },
  { a: 26.6, b: 28.68, text: "النصاب كيلعب على الخوف والزربة.", hl: ["الخوف", "والزربة"] },
  { a: 29.25, b: 30.68, text: "قبل ما تصيفط حتى درهم،" },
  { a: 30.89, b: 32.16, text: "عيط للشخص نيشان.", hl: ["عيط", "نيشان"], big: true },
  { a: 32.4, b: 33.99, text: "ولكن المفاجأة…", hl: ["المفاجأة"], big: true },
  { a: 34.18, b: 35.56, text: "الموظف شاف النمرة وقال ليا:" },
  { a: 35.69, b: 39.25, text: "هاد النمرة عيطات ليا البارح بنفس القصة…", hl: ["البارح"] },
  { a: 39.78, b: 40.78, text: "وأنا صيفطت!", hl: ["صيفطت!"], big: true },
  { a: 40.95, b: 42.79, text: "بارطاجي هاد الفيديو مع واليديك…", hl: ["واليديك"] },
  { a: 42.95, b: 43.8, text: "يقدر ينقذهم.", hl: ["ينقذهم"] },
  { a: 44.21, b: 44.87, text: "وتابعني.", big: true },
];

// sound effects synced to the action: [sec, file, volume]
const steps = (a: number, b: number, dt: number, v: number): [number, string, number][] => {
  const o: [number, string, number][] = [];
  for (let s = a; s < b; s += dt) o.push([s, "fx/step", v]);
  return o;
};
const SFX: [number, string, number][] = [
  [0, "fx/ring", 0.55], [0.02, "sfx/impact", 0.5], [1.0, "fx/heart", 0.8], [1.45, "sfx/whoosh_long", 0.45], [2.62, "sfx/slam", 0.85], [2.64, "sfx/kaching", 0.35],
  [4.12, "sfx/whoosh", 0.55],
  ...steps(5.2, 6.9, 0.3, 0.35), [6.55, "fx/door", 0.6], [7.3, "sfx/thud", 0.35],
  [7.6, "fx/ring", 0.7], [8.42, "sfx/pop", 0.4], [8.68, "sfx/swish", 0.5],
  [10.0, "fx/heart", 0.9], [10.0, "sfx/stinger", 0.35], [11.36, "fx/heart", 0.9], [12.68, "sfx/slam", 0.85], [12.68, "fx/heart", 0.8], [14.3, "fx/heart", 0.9], [14.3, "sfx/riser", 0.45],
  [15.62, "sfx/whoosh_long", 0.6], ...steps(15.7, 17.3, 0.17, 0.45),
  [17.33, "sfx/swish", 0.55], [18.4, "sfx/buzz", 0.45],
  [19.83, "sfx/whoosh", 0.35], [20.2, "fx/cash", 0.6], [22.8, "fx/tap", 1.0], [22.8, "sfx/freeze", 0.45], [23.57, "sfx/swish", 0.7], [24.35, "sfx/ding", 0.55], [24.36, "sfx/pop", 0.4], [24.85, "sfx/page", 0.35],
  [26.47, "sfx/whoosh", 0.5], [26.6, "sfx/swirl", 0.35], [29.2, "sfx/clink", 0.8], [29.2, "sfx/shatter", 0.35], [30.85, "sfx/pop", 0.55], [31.6, "sfx/stamp", 0.6], [31.62, "sfx/ding", 0.45],
  [32.3, "sfx/impact", 0.75], [34.15, "sfx/buzz", 0.35], [35.7, "sfx/page", 0.55], [39.75, "sfx/crash", 0.55], [39.77, "sfx/slam", 0.6],
  [40.88, "sfx/whoosh", 0.45], [41.0, "sfx/pop", 0.45], [44.1, "sfx/pop", 0.65], [44.12, "sfx/ding", 0.4],
];

const voiceAt = (sec: number) => VO.some(([, a, d]) => sec > a - 0.15 && sec < a + d + 0.1);

export const Almokalama: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <C />
      </Sequence>
    ))}

    {/* transitions */}
    <Iris at={4.3} x={540} y={820} />
    <Flash at={8.7} dur={0.28} />
    <Whip at={15.65} dir={-1} />
    <Wipe at={17.35} color="#2f9e6e" />
    <Flash at={19.85} dur={0.2} />
    <Wipe at={26.5} color="#0b1a33" dir={-1} />
    <Flash at={32.3} color="#ff2a3c" dur={0.35} />
    <Iris at={40.9} x={540} y={960} color="#fff8e6" />

    <Captions phrases={PHRASES} />

    {/* small SOUL PERFUME mark */}
    <Sequence from={0} durationInFrames={Math.round(40.9 * FPS)}>
      <div style={{ position: "absolute", left: 870, top: 70, width: 170, height: 96, borderRadius: 18, background: "rgba(10,10,14,0.38)" }} />
      <SoulMark x={955} y={118} scale={0.72} opacity={0.95} />
    </Sequence>
    <Sequence from={Math.round(41.3 * FPS)}>
      <SoulMark x={540} y={1745} scale={1.25} dark />
    </Sequence>

    {/* sound */}
    <Audio src={staticFile(`${A}/score.wav`)} volume={(f) => {
      const sec = f / FPS;
      const duck = voiceAt(sec) ? 0.42 : 1;
      return 0.5 * duck * interpolate(sec, [0, 0.1], [0, 1], cl);
    }} />
    {VO.map(([n, a]) => (
      <Sequence key={n} from={Math.round(a * FPS)} layout="none">
        <Audio src={staticFile(`${A}/voice/${n}.wav`)} volume={1} />
      </Sequence>
    ))}
    {SFX.map(([s, n, v], i) => (
      <Sequence key={i} from={Math.round(s * FPS)} layout="none">
        <Audio src={staticFile(`${A}/${n}.wav`)} volume={v * (n === "fx/heart" ? 0.45 : n === "fx/tap" ? 0.5 : 0.72)} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
