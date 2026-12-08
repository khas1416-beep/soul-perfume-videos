import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "../almokalama/Toon";

/** «الصاحب» props: string lights, café table, sofa, door, rainy window, wall clock, phone UI, crutch, photo frames. */

export const Lights: React.FC<{ x1: number; x2: number; y: number; sag?: number; on?: number; t?: number; n?: number }> = ({ x1, x2, y, sag = 90, on = 1, t = 0, n = 12 }) => {
  const pt = (u: number) => [x1 + (x2 - x1) * u, y + Math.sin(u * Math.PI) * sag] as const;
  const cols = ["#ffd23f", "#ff5d8f", "#5ee0c1", "#ff9f40", "#9d7bff"];
  return (
    <g>
      <path d={`M${x1},${y} Q${(x1 + x2) / 2},${y + sag * 2} ${x2},${y}`} stroke={INK} strokeWidth={4} fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const [x, yy] = pt((i + 0.5) / n);
        const tw = 0.75 + 0.25 * Math.sin(t * 6 + i * 1.7);
        const c = cols[i % cols.length];
        return (
          <g key={i}>
            {on > 0 && <circle cx={x} cy={yy + 16} r={26} fill={c} opacity={0.35 * on * tw} />}
            <ellipse cx={x} cy={yy + 16} rx={10} ry={14} fill={on > 0.5 ? c : "#555a66"} stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
    </g>
  );
};

export const CafeTable: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-12} y={-190} width={24} height={190} fill="#6b4a33" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={80} ry={14} fill="#6b4a33" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-195} rx={150} ry={26} fill="#f2e3c9" stroke={INK} strokeWidth={6} />
    {[-70, 0, 70].map((cx, i) => (
      <g key={i} transform={`translate(${cx} -222)`}>
        <rect x={-20} y={-30} width={40} height={36} rx={6} fill={["#fff", "#ffe9b8", "#fff"][i]} stroke={INK} strokeWidth={4} />
        <path d="M20,-22 q18,0 14,14 q-4,8 -14,6" fill="none" stroke={INK} strokeWidth={4} />
        <path d="M-6,-40 q6,-10 0,-20 M8,-40 q6,-10 0,-20" stroke="#b8b8b8" strokeWidth={4} fill="none" />
      </g>
    ))}
  </g>
);

export const Sofa: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#c2553f" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-330} y={-330} width={660} height={200} rx={40} fill={color} stroke={INK} strokeWidth={8} />
    <rect x={-300} y={-160} width={600} height={110} rx={26} fill={color} stroke={INK} strokeWidth={8} />
    <line x1={0} y1={-158} x2={0} y2={-52} stroke={INK} strokeWidth={6} />
    <rect x={-380} y={-230} width={90} height={190} rx={36} fill={color} stroke={INK} strokeWidth={8} />
    <rect x={290} y={-230} width={90} height={190} rx={36} fill={color} stroke={INK} strokeWidth={8} />
    <rect x={-350} y={-50} width={30} height={50} fill={INK} />
    <rect x={320} y={-50} width={30} height={50} fill={INK} />
  </g>
);

/** door: open 0..1 swings the leaf, light spills through the gap */
export const Door: React.FC<{ x: number; y: number; open: number; knock?: number }> = ({ x, y, open, knock = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-150} y={-600} width={300} height={600} fill={open > 0 ? "#ffe6a3" : "#1a1a22"} stroke={INK} strokeWidth={10} />
    {open > 0 && <polygon points={`-150,0 150,0 ${150 + 420 * open},${180} ${-150 - 260 * open},180`} fill="#ffe6a3" opacity={0.45 * open} />}
    <g transform={`translate(${-150 + knock} 0) scale(${1 - open * 0.82} 1)`}>
      <rect x={0} y={-600} width={300} height={600} fill="#8a5a3a" stroke={INK} strokeWidth={8} />
      <rect x={40} y={-550} width={220} height={220} rx={8} fill="none" stroke="#6a4229" strokeWidth={8} />
      <rect x={40} y={-290} width={220} height={240} rx={8} fill="none" stroke="#6a4229" strokeWidth={8} />
      <circle cx={255} cy={-300} r={16} fill="#ffd23f" stroke={INK} strokeWidth={4} />
    </g>
  </g>
);

export const RainWindow: React.FC<{ x: number; y: number; sec: number; flash?: number; w?: number; h?: number }> = ({ x, y, sec, flash = 0, w = 360, h = 460 }) => (
  <g transform={`translate(${x} ${y})`}>
    <clipPath id={`rw${x}`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={flash > 0 ? `rgb(${80 + flash * 170},${100 + flash * 150},${140 + flash * 115})` : "#14233a"} />
    <g clipPath={`url(#rw${x})`}>
      {Array.from({ length: 34 }, (_, i) => {
        const xx = -w / 2 + ((i * 53) % w);
        const yy = -h / 2 + ((sec * 900 + i * 97) % (h + 60)) - 40;
        return <line key={i} x1={xx} y1={yy} x2={xx - 8} y2={yy + 34} stroke="#8fb6e0" strokeWidth={3} opacity={0.7} />;
      })}
    </g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke="#e9e3d6" strokeWidth={18} />
    <line x1={0} y1={-h / 2} x2={0} y2={h / 2} stroke="#e9e3d6" strokeWidth={12} />
    <line x1={-w / 2} y1={0} x2={w / 2} y2={0} stroke="#e9e3d6" strokeWidth={12} />
    <rect x={-w / 2 - 20} y={h / 2} width={w + 40} height={22} fill="#e9e3d6" stroke={INK} strokeWidth={4} />
  </g>
);

export const WallClock: React.FC<{ x: number; y: number; sec: number; speed?: number; s?: number }> = ({ x, y, sec, speed = 1, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={80} fill="#fbf6ea" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-64} x2={0} y2={-54} stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={0} y2={-40} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${sec * 30 * speed})`} />
    <line x1={0} y1={0} x2={0} y2={-58} stroke="#e5394b" strokeWidth={5} strokeLinecap="round" transform={`rotate(${sec * 360 * speed})`} />
    <circle r={7} fill={INK} />
  </g>
);

/** photo frame with a tiny smiling face; grey 0..1 fades it to grey and tilts */
export const Frame: React.FC<{ x: number; y: number; color: string; grey?: number }> = ({ x, y, color, grey = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${grey * 12})`} opacity={1 - grey * 0.55}>
    <rect x={-60} y={-70} width={120} height={140} fill="#f6e7c8" stroke={INK} strokeWidth={6} />
    <rect x={-46} y={-56} width={92} height={112} fill={grey > 0.5 ? "#5b6170" : "#bfe6ff"} />
    <circle cx={0} cy={-12} r={22} fill="#fff" stroke={INK} strokeWidth={4} />
    <path d="M-30,56 Q0,10 30,56 Z" fill={grey > 0.5 ? "#7d8290" : color} stroke={INK} strokeWidth={4} />
    <path d="M-8,-6 q8,8 16,0" stroke={INK} strokeWidth={3} fill="none" />
  </g>
);

export const Crutch: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-30,-330 L0,0 L30,-330" stroke="#b9c2cc" strokeWidth={14} fill="none" strokeLinejoin="round" />
    <rect x={-46} y={-352} width={92} height={26} rx={12} fill="#3a3f4a" />
    <rect x={-24} y={-200} width={48} height={18} rx={8} fill="#3a3f4a" />
    <rect x={-8} y={-4} width={16} height={22} rx={5} fill={INK} />
  </g>
);

export type CallRow = { name: string; note: string; at: number; bad?: boolean };

/** big phone screen: "calling" header + list of rows that stamp in at their time */
export const PhoneUI: React.FC<{ x: number; y: number; s?: number; sec: number; title: string; calling?: string; status?: string; statusAt?: number; rows?: CallRow[]; tint?: string; glow?: number }> = ({
  x, y, s = 1, sec, title, calling, status, statusAt = 99, rows = [], tint = "#16202e", glow = 0,
}) => {
  const st = sec - statusAt;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0 && <rect x={-330} y={-560} width={660} height={1120} rx={110} fill="#7cc8ff" opacity={0.18 * glow} />}
      <rect x={-290} y={-520} width={580} height={1040} rx={80} fill="#0d0d12" stroke="#000" strokeWidth={8} />
      <rect x={-262} y={-490} width={524} height={980} rx={56} fill={tint} />
      <rect x={-70} y={-480} width={140} height={30} rx={15} fill="#0d0d12" />
      <text x={0} y={-390} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={46} fill="#9fb3c8" direction="rtl">{title}</text>
      {calling && (
        <g>
          <circle cx={0} cy={-200} r={110} fill="#2a3a50" stroke="#5c7594" strokeWidth={6} />
          <circle cx={0} cy={-232} r={44} fill="#8ea4bd" />
          <path d="M-70,-130 Q0,-210 70,-130 Z" fill="#8ea4bd" />
          {sec < statusAt && [0, 1, 2].map((k) => {
            const p = (sec * 1.4 + k / 3) % 1;
            return <circle key={k} cx={0} cy={-200} r={110 + p * 120} fill="none" stroke="#5ee0c1" strokeWidth={6} opacity={1 - p} />;
          })}
          <text x={0} y={-20} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={84} fill="#fff" direction="rtl">{calling}</text>
          <text x={0} y={50} textAnchor="middle" fontFamily={FONT_AR.body} fontWeight={800} fontSize={40} fill="#9fb3c8" direction="rtl">{sec < statusAt ? "كيتعيط" + ".".repeat(1 + (Math.floor(sec * 3) % 3)) : ""}</text>
          {status && st > 0 && (
            <g transform={`translate(0 210) rotate(-8) scale(${Math.max(1, 2.6 - st * 14)})`} opacity={Math.min(1, st * 10)}>
              <rect x={-220} y={-70} width={440} height={140} rx={20} fill="none" stroke="#ff4d5e" strokeWidth={12} />
              <text y={34} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={92} fill="#ff4d5e" direction="rtl">{status}</text>
            </g>
          )}
          <circle cx={0} cy={390} r={56} fill="#e5394b" />
          <path d="M-28,390 q28,-22 56,0" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" />
        </g>
      )}
      {rows.map((r, i) => {
        const d = sec - r.at;
        if (d < 0) return null;
        const yy = -300 + i * 128;
        const sl = Math.max(0, 1 - d * 7);
        return (
          <g key={i} transform={`translate(${sl * 300} ${yy})`} opacity={1 - sl}>
            <rect x={-240} y={-52} width={480} height={108} rx={22} fill="#223047" />
            <circle cx={180} cy={2} r={36} fill="#8ea4bd" />
            <text x={124} y={18} textAnchor="end" fontFamily={FONT_AR.title} fontSize={50} fill="#fff" direction="rtl">{r.name}</text>
            <text x={-210} y={16} textAnchor="start" fontFamily={FONT_AR.body} fontWeight={800} fontSize={32} fill={r.bad ? "#ff6b78" : "#9fb3c8"} direction="rtl">{r.note}</text>
          </g>
        );
      })}
    </g>
  );
};

/** small grocery bag (bread + milk) */
export const Bag: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={-22} cy={-70} rx={34} ry={20} fill="#d99a4e" stroke={INK} strokeWidth={5} />
    <rect x={8} y={-110} width={40} height={70} rx={6} fill="#fff" stroke={INK} strokeWidth={5} />
    <rect x={8} y={-110} width={40} height={20} fill="#3d7cff" stroke={INK} strokeWidth={4} />
    <path d="M-70,-60 L70,-60 L56,60 L-56,60 Z" fill="#e8d3a8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-30,-60 q30,-50 60,0" stroke={INK} strokeWidth={6} fill="none" />
  </g>
);
