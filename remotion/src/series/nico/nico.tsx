// "Nico y la caída": the look of the daily series in the open reel's slot (the owner, 2026-12-11). Nico knows nothing about
// the stock market, has heard that it fell a lot - AI above all - and wants to make the most of it, with his own savings (he earns 2,000 euros a month and saves about 1,000);
// every day brings one decision, voted in the comments. Shared by every episode (reels/<date>-nico-dia-<n>/slides/*.tsx):
// his bedroom and his desk seen from behind him, the monitor every scene is shown on, his webcam and his moods, the scoreboard
// (the day and his savings), the narration word by word, the chart of falls, the answers. Everything is drawn here and moves from the frame; figures come from each episode's data/.
import React from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { logoUrl, useFilmSeconds, useProgress, useScene, useSeconds, when } from "@mh/kit";
import type { Word } from "@mh/kit";
import "./nico.css";
import profile from "../../../../channel/instagram-profile.jpg";

export const INK = "#15132b", CREAM = "#fff6e5", AMBER = "#ffb020", UP = "#2fd08a", DOWN = "#ff5a4d", SKY = "#6fb7ff", TEAL = "#2fb7a3";

const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const POP = Easing.bezier(0.3, 1.6, 0.5, 1);
export const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export const prog = (t: number, at: number, takes: number) => clamp((t - at) / Math.max(takes, 1e-6));
export const ease = (p: number) => OUT(clamp(p));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const es = (n: number, decimals = 0) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: "always" as never }).replace("-", "−");

// ---------------------------------------------------------------- the frame

/** What the scoreboard says of Nico's savings: what they are worth, and how far from what he has put in (none before he buys). */
export type Purse = { worth: string; note?: string; tone?: "g" | "r" | "" };

/** The scene. Nico's bedroom at night, seen from behind him: his monitor (the scene's content goes on it, in a box of
 * 850 x 360 px whose corner is the monitor's; `src` is its status bar), his webcam with his face (`mood`, `look`), and the
 * desk of somebody who has decided to be a day trader: energy drinks, a lava lamp, a waving cat, a duck, cold noodles. */
export const Frame: React.FC<{ day: number; purse: Purse; title?: React.ReactNode; src?: React.ReactNode; mood?: Mood; look?: [number, number]; captions?: boolean; children?: React.ReactNode }> = ({
  day, purse, title, src, mood = "flat", look = [0, 0.4], captions = true, children,
}) => {
  const film = useFilmSeconds();
  const hue = (film * 14) % 360;
  const led = `hsl(${hue} 90% 62%)`;
  const bob = Math.sin(film * 2.2) * 4;
  const sway = Math.sin(film * 0.9) * 2.5;
  const wave = Math.sin(film * 6) * 18;
  const blob = Math.sin(film * 0.8);
  const steam = (film * 0.5) % 1;
  const candles = [38, 30, 44, 26, 36, 22, 30, 16 + Math.sin(film * 3) * 8];
  const HAIR = "#3b2a25", SKIN2 = "#e3b088";
  const can = (x: number, color: string, k: number) => (
    <g key={k} transform={`translate(${x} 1062)`}>
      <rect width="40" height="82" rx="8" fill={color} /><rect width="40" height="10" rx="5" fill="#d9d6ee" />
      <path d="M23 22 L12 46 h9 l-5 20 l14 -28 h-9 z" fill="#15132b" />
    </g>
  );
  return (
    <AbsoluteFill className="nk">
      <svg className="room" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="nk-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2660" /><stop offset="1" stopColor="#191638" /></linearGradient>
          <linearGradient id="nk-led" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={led} stopOpacity="0.4" /><stop offset="1" stopColor={led} stopOpacity="0" /></linearGradient>
          <radialGradient id="nk-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#8fb8ff" stopOpacity="0.34" /><stop offset="1" stopColor="#8fb8ff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#nk-wall)" />
        {Array.from({ length: 13 }, (_, i) => <rect key={i} x={i * 90 - 6} y="0" width="12" height="1100" fill="#ffffff" opacity="0.02" />)}
        {/* the LED strip along the ceiling */}
        <rect width="1080" height="330" fill="url(#nk-led)" /><rect width="1080" height="10" fill={led} />
        {/* his diploma */}
        <g transform="rotate(-3 205 135)">
          <rect x="80" y="56" width="250" height="160" rx="6" fill="#3a2a22" /><rect x="92" y="68" width="226" height="136" fill="#fff6e5" />
          <text x="205" y="104" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="24" fill="#15132b">DIPLOMA</text>
          <text x="205" y="134" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="18" fill="#15132b">Curso de trading</text>
          <text x="205" y="158" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="14" fill="#6b668f">2 HORAS · EN VÍDEO</text>
          <circle cx="290" cy="182" r="13" fill="#ffb020" /><path d="M120 184 q20 -14 40 0 t40 0" fill="none" stroke="#15132b" strokeWidth="3" />
        </g>
        {/* the shelf: the three air fryers, still in their boxes, and a cactus dressed for December */}
        <rect x="560" y="200" width="470" height="12" rx="4" fill="#0f0d26" />
        {[580, 678, 776].map((x) => (
          <g key={x}><rect x={x} y="112" width="88" height="88" rx="6" fill="#c9a26b" /><rect x={x} y="112" width="88" height="20" fill="#a8824f" />
            <rect x={x + 24} y="146" width="40" height="42" rx="10" fill="#15132b" /><circle cx={x + 44} cy="158" r="6" fill="#ffb020" />
            <text x={x + 44} y="127" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="11" fill="#15132b">FREIDORA</text></g>
        ))}
        <g transform="translate(905 110)">
          <path d="M14 90 h44 l-6 -26 h-32 z" fill="#b5563c" /><rect x="22" y="14" width="28" height="52" rx="14" fill="#3f9d6b" />
          <rect x="4" y="34" width="14" height="24" rx="7" fill="#3f9d6b" /><rect x="54" y="28" width="14" height="26" rx="7" fill="#3f9d6b" />
          <path d="M20 18 Q36 -22 56 14 Z" fill="#e0433a" /><rect x="18" y="12" width="38" height="9" rx="4" fill="#fff" /><circle cx="58" cy="12" r="7" fill="#fff" />
        </g>
        {/* the monitor and its light */}
        <ellipse cx="500" cy="830" rx="760" ry="560" fill="url(#nk-glow)" />
        <rect x="470" y="1040" width="140" height="50" fill="#0b0920" /><rect x="400" y="1078" width="280" height="14" rx="7" fill="#0b0920" />
        <rect x="52" y="598" width="898" height="452" rx="26" fill="#0b0920" /><rect x="64" y="610" width="874" height="424" rx="14" fill="#14122f" />
        <circle cx="501" cy="1042" r="4" fill={led} />
        <g transform="rotate(6 1004 640)"><rect x="960" y="600" width="92" height="80" fill="#ffe66b" />
          <text x="1006" y="634" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="17" fill="#15132b">comprar</text>
          <text x="1006" y="658" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="17" fill="#15132b">pan</text></g>
        {/* the desk */}
        <rect y="1090" width="1080" height="66" fill="#5a4034" /><rect y="1150" width="1080" height="26" fill="#3d2a22" /><rect y="1176" width="1080" height="744" fill="#100e28" />
        {/* an old laptop with candles on it */}
        <rect x="84" y="1050" width="170" height="92" rx="8" fill="#0b0920" /><rect x="92" y="1058" width="154" height="76" rx="4" fill="#0f1c1a" />
        {candles.map((h, i) => <rect key={i} x={100 + i * 18} y={1126 - h - (i % 3) * 6} width="10" height={h} rx="2" fill={i % 3 === 1 ? DOWN : UP} />)}
        <path d="M70 1142 h198 l10 12 h-218 z" fill="#1d1a3c" />
        {can(276, "#a4f03a", 1)}{can(322, "#c08bff", 2)}
        <g transform="rotate(90 190 1160)"><rect x="176" y="1118" width="34" height="70" rx="7" fill="#a4f03a" /><rect x="176" y="1118" width="34" height="9" rx="4" fill="#d9d6ee" /></g>
        {/* cold noodles */}
        <g transform="translate(672 1068)">
          <path d="M0 0 h64 l-8 76 h-48 z" fill="#fff6e5" /><path d="M2 20 h60 l-3 24 h-54 z" fill="#e0433a" />
          <path d="M22 4 L44 -46 M34 4 L62 -40" stroke="#c9a26b" strokeWidth="5" strokeLinecap="round" />
          <path d={`M14 ${-10 - steam * 30} q10 -12 0 -24 q-10 -12 0 -24`} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity={0.35 * (1 - steam)} />
        </g>
        {/* the lava lamp, the waving cat, the duck */}
        <g transform="translate(770 1010)">
          <path d="M8 134 h52 l-8 -24 h-36 z" fill="#2a2660" /><path d="M16 110 L24 16 h20 l8 94 z" fill="#ff5fa2" opacity="0.5" />
          <circle cx="34" cy={66 + blob * 26} r="11" fill="#ffd0e6" /><circle cx="36" cy={78 - blob * 22} r="7" fill="#ffd0e6" /><path d="M24 16 h20 l-4 -14 h-12 z" fill="#2a2660" />
        </g>
        <g transform="translate(846 1040)">
          <ellipse cx="42" cy="78" rx="34" ry="30" fill="#fff" /><circle cx="42" cy="34" r="27" fill="#fff" />
          <path d="M20 18 l4 -20 l14 12 z M64 18 l-4 -20 l-14 12 z" fill="#fff" /><path d="M24 14 l3 -9 l6 6 z M60 14 l-3 -9 l-6 6 z" fill="#ff8fa0" />
          <path d="M30 32 q4 -5 8 0 M46 32 q4 -5 8 0" fill="none" stroke="#15132b" strokeWidth="3" strokeLinecap="round" /><path d="M38 42 q4 4 8 0" fill="none" stroke="#e0433a" strokeWidth="3" strokeLinecap="round" />
          <rect x="26" y="56" width="32" height="8" rx="4" fill="#e0433a" /><circle cx="42" cy="68" r="6" fill="#ffb020" />
          <g transform={`rotate(${wave} 68 62)`}><rect x="60" y="20" width="17" height="46" rx="8" fill="#fff" /><circle cx="68" cy="22" r="11" fill="#fff" /></g>
        </g>
        <g transform="translate(948 1096)">
          <ellipse cx="34" cy="38" rx="32" ry="20" fill="#ffd23f" /><circle cx="50" cy="16" r="17" fill="#ffd23f" /><path d="M64 14 l18 6 l-18 6 z" fill="#ff8a3d" /><circle cx="54" cy="12" r="3.5" fill="#15132b" />
        </g>
        {/* Nico, from behind, in his chair */}
        <g transform={`translate(0 ${bob})`}>
          <path d="M318 1920 V1470 C318 1330 410 1276 540 1276 C670 1276 762 1330 762 1470 V1920 Z" fill={TEAL} />
          <rect x="492" y="1236" width="96" height="70" rx="30" fill={SKIN2} />
          <g transform={`rotate(${sway} 540 1290)`}>
            <circle cx="436" cy="1188" r="19" fill={SKIN2} /><circle cx="644" cy="1188" r="19" fill={SKIN2} />
            <ellipse cx="540" cy="1172" rx="102" ry="108" fill={HAIR} />
            <path d="M528 1070 C534 1036 566 1028 586 1042 C568 1048 560 1060 558 1076 Z" fill={HAIR} />
            <path d="M462 1104 Q540 1060 618 1104" fill="none" stroke="#8fb8ff" strokeWidth="5" strokeLinecap="round" opacity="0.4" />
            <path d="M430 1176 C430 1030 650 1030 650 1176" fill="none" stroke="#0b0920" strokeWidth="16" strokeLinecap="round" />
            <rect x="410" y="1140" width="38" height="92" rx="16" fill="#0b0920" /><rect x="632" y="1140" width="38" height="92" rx="16" fill="#0b0920" />
            <circle cx="429" cy="1186" r="6" fill={led} /><circle cx="651" cy="1186" r="6" fill={led} />
          </g>
        </g>
        <rect x="372" y="1330" width="336" height="590" rx="70" fill="#1b1838" /><rect x="372" y="1330" width="336" height="590" rx="70" fill="none" stroke="#0b0920" strokeWidth="8" />
        <rect x="430" y="1330" width="18" height="590" fill="#e0433a" /><rect x="632" y="1330" width="18" height="590" fill="#e0433a" />
      </svg>
      <div className="over">
        <header className="hud">
          <div className="day"><small>DÍA</small><b>{day}</b></div>
          <div className="purse"><small>Los ahorros de Nico</small><b>{purse.worth}{purse.note && <i className={purse.tone || ""}>{purse.note}</i>}</b></div>
        </header>
        <div className="cam"><Nico x={12} y={8} size={170} mood={mood} look={look} /><small><i style={{ opacity: film % 1.2 < 0.7 ? 1 : 0.25 }} />Cam</small></div>
        <p className="brandline">The Market Hub · <b>Nico y la caída</b></p>
        {title && <h1>{title}</h1>}
        <div className="mon">{children}{src && <p className="src">{src}</p>}</div>
        {captions && <Captions />}
      </div>
    </AbsoluteFill>
  );
};

/** The narration, three words at a time (a new group after a pause mark), the word being said in amber. */
export const Captions: React.FC = () => {
  const { words } = useScene();
  const t = useSeconds();
  const groups: Word[][] = [];
  let now: Word[] = [];
  for (const w of words) {
    now.push(w);
    if (now.length >= 3 || /[.,:;?!…]$/.test(w.word)) { groups.push(now); now = []; }
  }
  if (now.length) groups.push(now);
  const at = groups.findIndex((g, k) => t >= g[0].at - 0.04 && t < (groups[k + 1] ? groups[k + 1][0].at - 0.04 : g[g.length - 1].end + 0.6));
  if (at < 0) return null;
  const group = groups[at];
  const p = POP(prog(t, group[0].at - 0.04, 0.16));
  return (
    <p className="cap" style={{ transform: `scale(${0.9 + 0.1 * p})` }}>
      {group.map((w, i) => <span key={i} className={t >= w.at - 0.04 && t < w.end + 0.08 ? "on" : ""}>{w.word}</span>)}
    </p>
  );
};

/** Something that comes in on its cue: pops (default) or rises. */
export const In: React.FC<{ say?: string | number; how?: "pop" | "rise"; tilt?: number; takes?: number; className?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({
  say, how = "pop", tilt = 0, takes = 0.45, className, style, children,
}) => {
  const raw = useProgress(say, takes);
  const p = how === "pop" ? POP(raw) : OUT(raw);
  const move = how === "pop" ? `scale(${0.5 + 0.5 * p}) rotate(${tilt}deg)` : `translateY(${(1 - p) * 50}px) rotate(${tilt}deg)`;
  return <div className={className} style={{ ...style, opacity: clamp(raw * 3), transform: move }}>{children}</div>;
};

export const Logo: React.FC<{ name: string; size?: number }> = ({ name, size = 74 }) => (
  <span className="logo" style={{ width: size, height: size }}><Img src={logoUrl(name)} alt={name} style={{ width: size * 0.7, height: size * 0.7 }} /></span>
);

/** The account's picture and a line beside it, to close an episode. */
export const Me: React.FC<{ style?: React.CSSProperties; small?: string; children?: React.ReactNode }> = ({ style, small, children }) => (
  <div className="me" style={style}><Img src={profile} alt="" /><span>{small && <small>{small}</small>}{children}</span></div>
);

// ---------------------------------------------------------------- Nico

export type Mood = "flat" | "wow" | "happy" | "think" | "doubt";

/** Nico, from the chest up, `size` px wide (and 1.3 times as tall), his left-top corner at x, y. `look` moves his eyes
 * (-1 to 1 each way); `phone` puts his phone in his hands. He breathes and blinks on his own. */
export const Nico: React.FC<{ x: number; y: number; size?: number; mood?: Mood; look?: [number, number]; phone?: boolean; flip?: boolean }> = ({
  x, y, size = 400, mood = "flat", look = [0, 0], phone, flip,
}) => {
  const film = useFilmSeconds();
  const bob = Math.sin(film * 2.2) * 5;
  const tilt = Math.sin(film * 1.1) * 2 + (mood === "doubt" ? -6 : mood === "think" ? 5 : 0);
  const blink = film % 3.4 < 0.13;
  const eye = blink ? 3 : mood === "wow" ? 32 : 26;
  const px = look[0] * 9, py = look[1] * 8;
  const SKIN = "#f4cba3", SKIN2 = "#e3b088", HAIR = "#3b2a25", DARK = "#2a1a1f";
  const brows: Record<Mood, [string, string]> = {
    flat: ["M134 150 Q160 142 184 150", "M216 150 Q240 142 266 150"],
    wow: ["M132 132 Q160 112 186 130", "M214 130 Q240 112 268 132"],
    happy: ["M134 148 Q160 134 184 146", "M216 146 Q240 134 266 148"],
    think: ["M134 152 Q160 146 184 154", "M214 136 Q240 120 268 138"],
    doubt: ["M132 136 Q160 122 186 142", "M216 156 Q240 148 266 150"],
  };
  const mouth: Record<Mood, React.ReactNode> = {
    flat: <path d="M178 252 Q200 262 222 252" fill="none" stroke={DARK} strokeWidth="7" strokeLinecap="round" />,
    wow: <ellipse cx="200" cy="258" rx="15" ry="20" fill={DARK} />,
    happy: <path d="M170 244 Q200 284 230 244 Z" fill={DARK} />,
    think: <path d="M184 256 Q204 248 222 258" fill="none" stroke={DARK} strokeWidth="7" strokeLinecap="round" />,
    doubt: <path d="M176 258 Q190 246 202 256 Q214 266 228 252" fill="none" stroke={DARK} strokeWidth="7" strokeLinecap="round" />,
  };
  return (
    <svg viewBox="0 0 400 520" width={size} height={size * 1.3} style={{ position: "absolute", left: x, top: y, transform: flip ? "scaleX(-1)" : undefined, overflow: "visible" }}>
      <g transform={`translate(0 ${bob})`}>
        <path d="M50 520 C50 404 104 346 200 346 C296 346 350 404 350 520 Z" fill={TEAL} />
        <path d="M118 378 C150 410 250 410 282 378 C262 352 138 352 118 378 Z" fill="#23917f" />
        <path d="M178 398 v44 M222 398 v44" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
        <rect x="170" y="270" width="60" height="96" rx="26" fill={SKIN2} />
        <g transform={`rotate(${tilt} 200 300)`}>
          <circle cx="98" cy="194" r="21" fill={SKIN2} /><circle cx="302" cy="194" r="21" fill={SKIN2} />
          <ellipse cx="200" cy="182" rx="104" ry="110" fill={SKIN} />
          <path d="M94 176 C82 92 138 50 206 54 C278 58 322 102 306 178 C292 134 262 112 228 120 C198 100 150 104 128 130 C112 142 102 156 94 176 Z" fill={HAIR} />
          <path d="M186 62 C192 28 222 18 244 32 C226 38 218 50 216 66 Z" fill={HAIR} />
          <path d={brows[mood][0]} fill="none" stroke={HAIR} strokeWidth="9" strokeLinecap="round" />
          <path d={brows[mood][1]} fill="none" stroke={HAIR} strokeWidth="9" strokeLinecap="round" />
          <ellipse cx="160" cy="192" rx="24" ry={eye} fill="#fff" /><ellipse cx="240" cy="192" rx="24" ry={eye} fill="#fff" />
          {!blink && <><circle cx={160 + px} cy={194 + py} r="12" fill={DARK} /><circle cx={240 + px} cy={194 + py} r="12" fill={DARK} />
            <circle cx={164 + px} cy={189 + py} r="4" fill="#fff" /><circle cx={244 + px} cy={189 + py} r="4" fill="#fff" /></>}
          <circle cx="128" cy="236" r="15" fill="#ff8f8f" opacity="0.45" /><circle cx="272" cy="236" r="15" fill="#ff8f8f" opacity="0.45" />
          {mouth[mood]}
        </g>
        {mood === "think" && <><path d="M304 488 Q338 392 262 312" fill="none" stroke={TEAL} strokeWidth="52" strokeLinecap="round" /><circle cx="256" cy="296" r="27" fill={SKIN} /></>}
        {phone && <>
          <rect x="146" y="392" width="108" height="150" rx="16" fill="#0b0920" />
          <rect x="156" y="402" width="88" height="130" rx="9" fill="#bfe0ff" opacity={0.75 + Math.sin(film * 5) * 0.08} />
          <circle cx="142" cy="466" r="26" fill={SKIN} /><circle cx="258" cy="466" r="26" fill={SKIN} />
        </>}
      </g>
    </svg>
  );
};

// ---------------------------------------------------------------- the chart of falls

export type Fall = { name: string; pct: number[]; color: string; say?: string | number };

/** Lines of what each thing has lost since a date (real daily closes, in % from the first), each drawn from its cue with
 * its name and its figure riding on its head. `floor` is the lowest % of the scale (negative). */
export const Falls: React.FC<{ series: Fall[]; floor: number; from: string; to: string; style?: React.CSSProperties; width?: number; height?: number }> = ({
  series, floor, from, to, style, width = 860, height = 600,
}) => {
  const scene = useScene();
  const t = useSeconds();
  const L = 78, R = 250, T = 34, B = 46;
  const w = width - L - R, h = height - T - B;
  const X = (i: number, n: number) => L + (i / (n - 1)) * w;
  const Y = (v: number) => T + (clamp(v / floor, -0.06, 1.02)) * h;
  const lines: number[] = [];
  for (let v = 0; v >= floor; v -= 10) lines.push(v);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ position: "absolute", ...style }}>
      <rect width={width} height={height} rx="28" fill="#0f0d26" stroke="rgba(255,246,229,0.14)" strokeWidth="3" />
      {lines.map((v) => (
        <g key={v}>
          <line x1={L} x2={L + w} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? "rgba(255,246,229,0.55)" : "rgba(255,246,229,0.1)"} strokeWidth={v === 0 ? 3 : 2} strokeDasharray={v === 0 ? "10 8" : undefined} />
          <text x={L - 12} y={Y(v) + 8} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="21" fill="#b9b4dc">{v === 0 ? "0" : `${es(v)} %`}</text>
        </g>
      ))}
      <text x={L} y={height - 12} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="20" fill="#b9b4dc">{from}</text>
      <text x={L + w} y={height - 12} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="20" fill="#b9b4dc">{to}</text>
      {series.map((s) => {
        const start = when(scene, s.say);
        const p = ease(prog(t, start, 1.5));
        if (t < start) return null;
        const n = s.pct.length;
        const upto = p * (n - 1);
        const last = Math.floor(upto), part = upto - last;
        const pts = s.pct.slice(0, last + 1).map((v, i) => `${X(i, n).toFixed(1)},${Y(v).toFixed(1)}`);
        const headV = last < n - 1 ? mix(s.pct[last], s.pct[last + 1], part) : s.pct[n - 1];
        const hx = X(upto, n), hy = Y(headV);
        pts.push(`${hx.toFixed(1)},${hy.toFixed(1)}`);
        return (
          <g key={s.name}>
            <polyline points={pts.join(" ")} fill="none" stroke={s.color} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={hx} cy={hy} r="11" fill={s.color} stroke="#0f0d26" strokeWidth="4" />
            {height < 450
              ? <text x={hx + 18} y={hy + 9} fontFamily="Inter, sans-serif" fontWeight="800" fontSize="21" fill={s.color}>{s.name} <tspan fontWeight="900" fontSize="24" fill="#fff6e5">{es(headV, 1)} %</tspan></text>
              : <><text x={hx + 20} y={hy - 4} fontFamily="Inter, sans-serif" fontWeight="800" fontSize="25" fill={s.color}>{s.name}</text>
                <text x={hx + 20} y={hy + 30} fontFamily="Inter, sans-serif" fontWeight="900" fontSize="36" fill="#fff6e5">{es(headV, 1)} %</text></>}
          </g>
        );
      })}
    </svg>
  );
};
