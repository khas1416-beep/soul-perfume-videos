import React from "react";
import { FONT_AR } from "../fonts";
import { INK } from "./Toon";
import { W, H } from "./lib";

/** Backgrounds. Every set is a full 1080x1920 SVG group. */

const Zellige: React.FC<{ y: number; h: number }> = ({ y, h }) => {
  const n = Math.ceil(W / h) + 1;
  return (
    <g>
      <rect x={0} y={y} width={W} height={h} fill="#f7f1e3" />
      {Array.from({ length: n }, (_, i) => {
        const cx = i * h + h / 2, cy = y + h / 2, r = h * 0.42;
        const star = Array.from({ length: 16 }, (_, k) => {
          const a = (k * Math.PI) / 8, rr = k % 2 ? r * 0.55 : r;
          return `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`;
        }).join(" ");
        return (
          <g key={i}>
            <polygon points={star} fill={i % 2 ? "#1f7a6b" : "#2b5ea8"} />
            <circle cx={cx} cy={cy} r={r * 0.28} fill="#f2c14e" />
            <rect x={i * h} y={y} width={h} height={h} fill="none" stroke="#e2d6bb" strokeWidth={3} />
          </g>
        );
      })}
      <rect x={0} y={y - 10} width={W} height={10} fill="#8a5a33" />
      <rect x={0} y={y + h} width={W} height={10} fill="#8a5a33" />
    </g>
  );
};

const Arch: React.FC<{ x: number; y: number; w: number; h: number; fill: string; stroke?: string }> = ({ x, y, w, h, fill, stroke = INK }) => (
  <path d={`M${x},${y + h} L${x},${y + w * 0.55} Q${x},${y} ${x + w / 2},${y - w * 0.12} Q${x + w},${y} ${x + w},${y + w * 0.55} L${x + w},${y + h} Z`} fill={fill} stroke={stroke} strokeWidth={6} />
);

/** Moroccan living room. G = floor line. */
export const Room: React.FC<{ sec: number; door?: number; tint?: number }> = ({ sec, door = 0, tint = 0 }) => {
  const G = 1450;
  return (
    <g>
      <rect width={W} height={H} fill="#f2d3a2" />
      <rect width={W} height={H} fill="url(#roomGlow)" />
      <defs>
        <radialGradient id="roomGlow" cx="0.25" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff4d6" stopOpacity={0.8} />
          <stop offset="1" stopColor="#d9a86c" stopOpacity={0.25} />
        </radialGradient>
        <linearGradient id="sunRay" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff6c9" stopOpacity={0.55} />
          <stop offset="1" stopColor="#fff6c9" stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* window */}
      <Arch x={90} y={520} w={300} h={420} fill="#9fd3ef" />
      <rect x={110} y={760} width={260} height={10} fill={INK} opacity={0.5} />
      <line x1={240} y1={470} x2={240} y2={940} stroke={INK} strokeWidth={8} />
      <polygon points={`120,560 380,560 ${780 + Math.sin(sec) * 10},1450 ${380 + Math.sin(sec) * 10},1450`} fill="url(#sunRay)" />
      {/* lantern */}
      <line x1={620} y1={0} x2={620} y2={260} stroke={INK} strokeWidth={5} />
      <g transform={`translate(620 300) rotate(${Math.sin(sec * 1.4) * 3})`}>
        <polygon points="-40,-40 40,-40 55,30 0,80 -55,30" fill="#e8a33d" stroke={INK} strokeWidth={6} />
        <polygon points="-22,-20 22,-20 30,25 0,50 -30,25" fill="#ffe08a" opacity={0.9} />
      </g>
      {/* door */}
      <g>
        <Arch x={830} y={760} w={220} h={690} fill="#3a2418" />
        <g transform={`translate(840 0) scale(${1 - door * 0.85} 1) translate(-840 0)`}>
          <Arch x={840} y={772} w={200} h={678} fill="#8a4f2a" />
          <circle cx={1010} cy={1150} r={12} fill="#f2c14e" stroke={INK} strokeWidth={4} />
        </g>
      </g>
      <Zellige y={1220} h={110} />
      <rect x={0} y={1330} width={W} height={H - 1330} fill="#b8794a" />
      <rect x={0} y={1330} width={W} height={18} fill="#9a6138" />
      {Array.from({ length: 10 }, (_, i) => (
        <line key={i} x1={i * 130 - 200} y1={H} x2={i * 130 + 40} y2={G - 120} stroke="#a76c40" strokeWidth={4} />
      ))}
      {/* sedari */}
      <rect x={-20} y={1260} width={470} height={130} rx={24} fill="#a8323a" stroke={INK} strokeWidth={6} />
      <rect x={-20} y={1190} width={470} height={90} rx={24} fill="#c4434b" stroke={INK} strokeWidth={6} />
      <rect x={-20} y={1300} width={470} height={14} fill="#e2b04a" />
      {/* tea table */}
      <ellipse cx={600} cy={1395} rx={150} ry={30} fill="#7b4a28" stroke={INK} strokeWidth={6} />
      <rect x={585} y={1395} width={30} height={90} fill="#7b4a28" stroke={INK} strokeWidth={5} />
      <g transform="translate(560 1330)">
        <path d="M-35,45 Q-45,0 0,-5 Q45,0 35,45 Z" fill="#cfd5dc" stroke={INK} strokeWidth={5} />
        <path d="M35,15 Q75,5 70,-25" stroke={INK} strokeWidth={6} fill="none" />
        <path d="M-12,-5 L0,-30 L12,-5 Z" fill="#cfd5dc" stroke={INK} strokeWidth={4} />
      </g>
      {[640, 680].map((x) => (
        <rect key={x} x={x} y={1340} width={22} height={38} rx={4} fill="#e7b14a" opacity={0.85} stroke={INK} strokeWidth={3} />
      ))}
      {tint > 0 && <rect width={W} height={H} fill="#5b0712" opacity={tint} />}
    </g>
  );
};

/** dark alley for the scammer (top half) */
export const Alley: React.FC<{ sec: number }> = ({ sec }) => (
  <g>
    <rect width={W} height={H} fill="#1a1226" />
    {Array.from({ length: 16 }, (_, r) =>
      Array.from({ length: 7 }, (_, c) => (
        <rect key={`${r}-${c}`} x={c * 170 - (r % 2) * 85} y={r * 62} width={160} height={54} fill="#271b35" stroke="#120c1b" strokeWidth={4} />
      )),
    )}
    <radialGradient id="lamp" cx="0.22" cy="0.18" r="0.5">
      <stop offset="0" stopColor="#ff3a5c" stopOpacity={0.35 + Math.sin(sec * 9) * 0.05} />
      <stop offset="1" stopColor="#ff3a5c" stopOpacity={0} />
    </radialGradient>
    <rect width={W} height={H} fill="url(#lamp)" />
    {Array.from({ length: 40 }, (_, i) => {
      const x = (i * 97) % W, y = ((sec * 1400 + i * 211) % 1100) - 100;
      return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + 50} stroke="#8fa0c8" strokeWidth={2.5} opacity={0.35} />;
    })}
  </g>
);

/** Moroccan street with parallax. off = camera travel in px (grows to the right). */
export const Street: React.FC<{ off: number }> = ({ off }) => {
  const G = 1500;
  const far = (k: number) => ((k % 1) + 1) % 1;
  return (
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb36b" />
          <stop offset="1" stopColor="#ffe2b0" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sky)" />
      <circle cx={820} cy={420} r={120} fill="#fff1c2" opacity={0.9} />
      {/* far skyline */}
      {Array.from({ length: 9 }, (_, i) => {
        const x = far((i * 170 + off * 0.25) / 1530) * 1530 - 230;
        const h = 300 + ((i * 53) % 180);
        return (
          <g key={i}>
            <rect x={x} y={G - 260 - h} width={150} height={h + 260} fill="#e9a978" />
            {i % 3 === 0 && <rect x={x + 60} y={G - 330 - h} width={30} height={80} fill="#e9a978" />}
          </g>
        );
      })}
      {/* near shops */}
      {Array.from({ length: 5 }, (_, i) => {
        const x = far((i * 360 + off) / 1800) * 1800 - 360;
        const cols = ["#f4e2c4", "#e8cfa6", "#f1d9b5", "#e2c39a", "#f6e6cc"];
        const signs = ["حانوت", "مخبزة", "قهوة", "تيليبوتيك", "خضار"];
        return (
          <g key={i}>
            <rect x={x} y={G - 820} width={350} height={820} fill={cols[i]} stroke={INK} strokeWidth={6} />
            <path d={`M${x + 50},${G} L${x + 50},${G - 300} Q${x + 175},${G - 430} ${x + 300},${G - 300} L${x + 300},${G} Z`} fill="#3a2418" stroke={INK} strokeWidth={6} />
            <rect x={x + 60} y={G - 280} width={230} height={22} fill={i % 2 ? "#2b5ea8" : "#1f7a6b"} />
            <rect x={x + 70} y={G - 560} width={210} height={80} rx={10} fill={i % 2 ? "#1f7a6b" : "#c4434b"} stroke={INK} strokeWidth={5} />
            <text x={x + 175} y={G - 505} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={48} fill="#fff">{signs[i]}</text>
            {[0, 1].map((k) => (
              <Arch key={k} x={x + 60 + k * 130} y={G - 760} w={90} h={140} fill="#5fa8d3" />
            ))}
          </g>
        );
      })}
      <rect x={0} y={G} width={W} height={H - G} fill="#9b9488" />
      <rect x={0} y={G} width={W} height={16} fill="#6f6a60" />
      {Array.from({ length: 8 }, (_, i) => {
        const x = far((i * 180 + off * 1.4) / 1440) * 1440 - 180;
        return <rect key={i} x={x} y={G + 160} width={110} height={14} rx={7} fill="#e9e3d6" opacity={0.8} />;
      })}
    </g>
  );
};

/** money-transfer agency interior. dark = twist grading */
export const Agency: React.FC<{ sec: number; clockSpeed?: number; dark?: number }> = ({ sec, clockSpeed = 1, dark = 0 }) => {
  const G = 1500;
  const a = sec * 6 * clockSpeed * 60;
  return (
    <g>
      <rect width={W} height={H} fill="#d9e6ee" />
      <rect x={0} y={0} width={W} height={300} fill="#c4d6e2" />
      {/* sign */}
      <rect x={130} y={340} width={820} height={150} rx={18} fill="#ffd23f" stroke={INK} strokeWidth={7} />
      <text x={540} y={438} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={70} fill={INK} direction="rtl">وكالة تحويل الأموال</text>
      {/* clock */}
      <g transform="translate(870 650)">
        <circle r={86} fill="#fff" stroke={INK} strokeWidth={8} />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={0} y1={-70} x2={0} y2={-58} stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />
        ))}
        <line x1={0} y1={0} x2={0} y2={-42} stroke={INK} strokeWidth={9} strokeLinecap="round" transform={`rotate(${a / 720 + 300})`} />
        <line x1={0} y1={0} x2={0} y2={-64} stroke="#e5394b" strokeWidth={4} strokeLinecap="round" transform={`rotate(${a})`} />
        <circle r={8} fill={INK} />
      </g>
      {/* poster */}
      <rect x={110} y={560} width={250} height={320} rx={12} fill="#fff" stroke={INK} strokeWidth={6} />
      <rect x={135} y={590} width={200} height={130} rx={8} fill="#2fbf71" />
      <text x={235} y={672} textAnchor="middle" fontFamily="Anton" fontSize={64} fill="#fff">$ → DH</text>
      {[760, 800, 840].map((y) => <rect key={y} x={140} y={y} width={190} height={14} rx={7} fill="#cfd8df" />)}
      <rect x={0} y={G} width={W} height={H - G} fill="#8fa4b3" />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={i * 200} y1={G} x2={i * 200 - 300} y2={H} stroke="#7d93a3" strokeWidth={5} />)}
      {dark > 0 && <rect width={W} height={H} fill="#140a1e" opacity={dark} />}
    </g>
  );
};

/** counter drawn ON TOP of the clerk */
export const Counter: React.FC<{ dark?: number }> = ({ dark = 0 }) => (
  <g>
    <rect x={560} y={760} width={540} height={420} fill="#bfe3f5" opacity={0.28} stroke="#7aa6bd" strokeWidth={6} />
    <rect x={540} y={1160} width={560} height={40} fill="#e9eef2" stroke={INK} strokeWidth={6} />
    <rect x={560} y={1200} width={540} height={300} fill="#4a6b85" stroke={INK} strokeWidth={6} />
    <rect x={600} y={1260} width={460} height={18} fill="#ffd23f" />
    <text x={830} y={1400} textAnchor="middle" fontFamily={FONT_AR.title} fontSize={54} fill="#fff" direction="rtl">الشباك 2</text>
    {dark > 0 && <rect x={540} y={760} width={560} height={740} fill="#140a1e" opacity={dark} />}
  </g>
);

/** navy explainer stage */
export const Navy: React.FC<{ sec: number }> = ({ sec }) => (
  <g>
    <defs>
      <radialGradient id="navyG" cx="0.5" cy="0.45" r="0.7">
        <stop offset="0" stopColor="#1f4a86" />
        <stop offset="1" stopColor="#0b1a33" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#navyG)" />
    {Array.from({ length: 14 }, (_, r) =>
      Array.from({ length: 8 }, (_, c) => (
        <circle key={`${r}${c}`} cx={c * 150 + 75} cy={r * 150 + ((sec * 20) % 150)} r={3} fill="#5f86c4" opacity={0.35} />
      )),
    )}
    <ellipse cx={540} cy={1460} rx={360} ry={40} fill="#081428" opacity={0.6} />
  </g>
);

/** warm end-card stage */
export const Warm: React.FC<{ sec: number }> = ({ sec }) => (
  <g>
    <defs>
      <radialGradient id="warmG" cx="0.5" cy="0.4" r="0.8">
        <stop offset="0" stopColor="#fff6dd" />
        <stop offset="1" stopColor="#f0c98a" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#warmG)" />
    {Array.from({ length: 12 }, (_, i) => (
      <polygon key={i} points={`540,700 ${540 + Math.cos((i / 12) * Math.PI * 2 + sec * 0.2) * 1600},${700 + Math.sin((i / 12) * Math.PI * 2 + sec * 0.2) * 1600} ${540 + Math.cos(((i + 0.45) / 12) * Math.PI * 2 + sec * 0.2) * 1600},${700 + Math.sin(((i + 0.45) / 12) * Math.PI * 2 + sec * 0.2) * 1600}`}
        fill="#fff" opacity={0.18} />
    ))}
    <ellipse cx={540} cy={1440} rx={420} ry={44} fill="#d9a65e" opacity={0.5} />
  </g>
);
