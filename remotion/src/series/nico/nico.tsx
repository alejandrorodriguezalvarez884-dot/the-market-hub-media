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
  const shade = (cx: number, cy: number, rx: number, ry = 9, o = 0.55) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#000" opacity={o} filter="url(#nk-b6)" />;
  const can = (x: number, base: number, color: string, k: number) => (
    <g key={k}>
      {shade(x + 30, base + 2, 30)}
      <g transform={`translate(${x} ${base - 88})`}>
        <rect y="4" width="44" height="84" rx="7" fill={color} /><path d="M25 26 L13 50 h10 l-5 22 l15 -30 h-10 z" fill="#101018" opacity="0.9" />
        <rect y="4" width="44" height="84" rx="7" fill="url(#nk-cyl)" />
        <ellipse cx="22" cy="6" rx="21" ry="6" fill="#aeb4c6" /><ellipse cx="22" cy="6" rx="16" ry="4" fill="#6f7488" /><ellipse cx="25" cy="6" rx="5" ry="2" fill="#23242e" />
        <rect x="1" y="80" width="42" height="3" fill="#000" opacity="0.25" />
      </g>
    </g>
  );
  return (
    <AbsoluteFill className="nk">
      <svg className="room" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="nk-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#23223c" /><stop offset="0.6" stopColor="#1a1930" /><stop offset="1" stopColor="#0c0b1a" /></linearGradient>
          <linearGradient id="nk-led" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={led} stopOpacity="0.5" /><stop offset="0.35" stopColor={led} stopOpacity="0.12" /><stop offset="1" stopColor={led} stopOpacity="0" /></linearGradient>
          <radialGradient id="nk-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#9fc4ff" stopOpacity="0.5" /><stop offset="0.5" stopColor="#7f9fe0" stopOpacity="0.16" /><stop offset="1" stopColor="#7f9fe0" stopOpacity="0" /></radialGradient>
          <radialGradient id="nk-vig" cx="0.5" cy="0.44" r="0.75"><stop offset="0.45" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.72" /></radialGradient>
          <linearGradient id="nk-cyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity="0.6" /><stop offset="0.2" stopColor="#000" stopOpacity="0.08" /><stop offset="0.33" stopColor="#fff" stopOpacity="0.45" /><stop offset="0.46" stopColor="#fff" stopOpacity="0" /><stop offset="0.8" stopColor="#000" stopOpacity="0.2" /><stop offset="1" stopColor="#000" stopOpacity="0.65" /></linearGradient>
          <linearGradient id="nk-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b2a22" /><stop offset="0.5" stopColor="#6a4a37" /><stop offset="1" stopColor="#4d3427" /></linearGradient>
          <linearGradient id="nk-metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0c0c14" /><stop offset="0.4" stopColor="#3a3b4c" /><stop offset="0.55" stopColor="#5a5c70" /><stop offset="1" stopColor="#0c0c14" /></linearGradient>
          <linearGradient id="nk-bezel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2a36" /><stop offset="0.06" stopColor="#101018" /><stop offset="1" stopColor="#050509" /></linearGradient>
          <radialGradient id="nk-hood" cx="0.5" cy="0" r="1"><stop offset="0" stopColor="#58d4c0" /><stop offset="0.35" stopColor="#2a9c8b" /><stop offset="1" stopColor="#0c3f3a" /></radialGradient>
          <radialGradient id="nk-hair" cx="0.5" cy="0.18" r="0.9"><stop offset="0" stopColor="#6b5046" /><stop offset="0.4" stopColor="#3a2924" /><stop offset="1" stopColor="#140d0c" /></radialGradient>
          <linearGradient id="nk-chair" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#07070d" /><stop offset="0.3" stopColor="#262535" /><stop offset="0.5" stopColor="#32314a" /><stop offset="0.7" stopColor="#262535" /><stop offset="1" stopColor="#07070d" /></linearGradient>
          <linearGradient id="nk-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.8" /></linearGradient>
          <radialGradient id="nk-ball" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.7" /><stop offset="0.4" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.45" /></radialGradient>
          <filter id="nk-b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6" /></filter>
          <filter id="nk-b6" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="6" /></filter>
          <filter id="nk-b20" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22" /></filter>
        </defs>
        <rect width="1080" height="1920" fill="url(#nk-wall)" />
        {/* light: the LED strip on the ceiling, the street through the blinds, the monitor on the wall */}
        <rect width="1080" height="420" fill="url(#nk-led)" /><rect width="1080" height="7" fill={led} /><rect width="1080" height="16" fill={led} opacity="0.5" filter="url(#nk-b6)" />
        <g opacity="0.07" filter="url(#nk-b2)">{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M620 ${300 + i * 30} L1080 ${250 + i * 30} v14 L620 ${312 + i * 30} z`} fill="#ffd9a0" />)}</g>
        <ellipse cx="500" cy="820" rx="780" ry="520" fill="url(#nk-glow)" />
        {/* far things, a little out of focus: the diploma, the shelf with the three air fryers, the cactus */}
        <g filter="url(#nk-b2)">
          <g transform="rotate(-3 205 135)">
            <rect x="88" y="66" width="250" height="160" fill="#000" opacity="0.5" filter="url(#nk-b6)" />
            <rect x="80" y="56" width="250" height="160" rx="3" fill="#2a1c15" /><rect x="84" y="60" width="242" height="152" rx="2" fill="none" stroke="#5a3d2c" strokeWidth="3" />
            <rect x="94" y="70" width="222" height="132" fill="#e9dfc8" />
            <text x="205" y="106" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="24" fill="#2a2433">DIPLOMA</text>
            <text x="205" y="134" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="18" fill="#2a2433">Curso de trading</text>
            <text x="205" y="156" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="13" fill="#6b668f">2 HORAS · EN VÍDEO</text>
            <circle cx="286" cy="180" r="13" fill="#c9972c" /><circle cx="286" cy="180" r="8" fill="#e8bd55" /><path d="M120 184 q20 -14 40 0 t40 0" fill="none" stroke="#2a2433" strokeWidth="2.5" />
            <path d="M94 70 h222 v132 z" fill="#fff" opacity="0.08" />
          </g>
          {/* from day 6: a sticky note beside the diploma, after he learned an unrealised gain changes every five minutes */}
          {day >= 6 && <g transform="rotate(5 400 150)">
            <rect x="368" y="120" width="76" height="66" fill="#000" opacity="0.45" filter="url(#nk-b6)" />
            <rect x="362" y="112" width="76" height="66" fill="#f2df5c" /><path d="M362 172 h76 v6 h-76 z" fill="#000" opacity="0.12" />
            <text x="400" y="134" textAnchor="middle" fontFamily="Bradley Hand, Comic Sans MS, cursive" fontWeight="700" fontSize="11" fill="#22203a">NO MIRAR</text>
            <text x="400" y="150" textAnchor="middle" fontFamily="Bradley Hand, Comic Sans MS, cursive" fontWeight="700" fontSize="11" fill="#22203a">CADA</text>
            <text x="400" y="166" textAnchor="middle" fontFamily="Bradley Hand, Comic Sans MS, cursive" fontWeight="700" fontSize="11" fill="#c5362e">5 MIN</text>
          </g>}
          {/* from day 8 (22 Dec, the Christmas lottery draw): the office lottery ticket, pinned to the wall; it won nothing */}
          {day >= 8 && <g transform="rotate(-6 506 150)">
            <rect x="466" y="126" width="88" height="52" fill="#000" opacity="0.45" filter="url(#nk-b6)" />
            <rect x="460" y="118" width="88" height="52" fill="#efe6cf" /><rect x="460" y="118" width="88" height="12" fill="#3f6fb0" opacity="0.85" />
            <path d="M460 170 h88" stroke="#000" strokeOpacity="0.15" strokeWidth="2" strokeDasharray="3 3" />
            <text x="504" y="127.5" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="7.5" fill="#efe6cf">LOTERÍA · 22 DIC</text>
            <text x="504" y="152" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="18" fill="#22203a">48213</text>
            <text x="504" y="164" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="7" fill="#6b668f">DÉCIMO · 20 €</text>
            <path d="M460 118 h88 v52 z" fill="#fff" opacity="0.08" />
            <circle cx="504" cy="121" r="3.5" fill="#c5362e" /><circle cx="503" cy="120" r="1.2" fill="#fff" opacity="0.7" />
            <text x="540" y="186" textAnchor="middle" fontFamily="Bradley Hand, Comic Sans MS, cursive" fontWeight="700" fontSize="12" fill="#c5362e" transform="rotate(8 540 184)">nada</text>
          </g>}
          <rect x="566" y="214" width="470" height="26" fill="#000" opacity="0.5" filter="url(#nk-b6)" />
          <rect x="560" y="198" width="476" height="14" fill="#3a2a22" /><rect x="560" y="198" width="476" height="3" fill="#7a5a44" /><rect x="560" y="210" width="476" height="5" fill="#1d130f" />
          {[580, 682, 784].map((x) => (
            <g key={x}>
              <path d={`M${x + 88} 112 l10 -8 v86 l-10 8 z`} fill="#7d5e38" /><path d={`M${x} 112 l10 -8 h88 l-10 8 z`} fill="#d9b684" />
              <rect x={x} y="112" width="88" height="86" fill="#b8925d" /><rect x={x} y="112" width="88" height="86" fill="url(#nk-fade)" opacity="0.35" />
              <rect x={x + 38} y="112" width="12" height="86" fill="#d8c79c" opacity="0.5" />
              <rect x={x + 8} y="142" width="72" height="46" fill="#efe9dc" /><rect x={x + 16} y="148" width="26" height="34" rx="8" fill="#1a1a22" /><circle cx={x + 29} cy="158" r="4" fill="#ffb020" />
              <text x={x + 60} y="162" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="8" fill="#1a1a22">FREI</text>
              <text x={x + 60} y="173" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="8" fill="#1a1a22">DORA</text>
            </g>
          ))}
          {/* from day 2: one fryer is for sale ("para tener liquidez"), a handwritten note taped to its box */}
          {day >= 2 && <g transform="rotate(-7 828 128)">
            <rect x="794" y="112" width="80" height="34" fill="#000" opacity="0.4" filter="url(#nk-b6)" />
            <rect x="788" y="106" width="80" height="34" fill="#f4f1e6" /><rect x="816" y="102" width="24" height="9" fill="#e8d24f" opacity="0.8" />
            <text x="828" y="129" textAnchor="middle" fontFamily="Bradley Hand, Comic Sans MS, cursive" fontWeight="700" fontSize="13" fill="#c5362e">SE VENDE</text>
          </g>}
          {/* from day 3: his mother's offer for it, on a pink note under the first one */}
          {day >= 3 && <g transform="rotate(6 846 160)">
            <rect x="822" y="150" width="54" height="26" fill="#000" opacity="0.4" filter="url(#nk-b6)" />
            <rect x="818" y="144" width="54" height="26" fill="#f6b7c8" />
            <text x="845" y="162" textAnchor="middle" fontFamily="Bradley Hand, Comic Sans MS, cursive" fontWeight="700" fontSize="12" fill="#22203a">¿15 €?</text>
          </g>}
          {/* from day 4: the toy horse his brother-in-law brought him ("no apuesta al caballo equivocado"), on top of the middle box, with its gift bow */}
          {day >= 4 && <g transform="translate(694 50)">
            {shade(38, 54, 34, 4, 0.6)}
            <path d="M14 30 v22 M22 32 v20 M50 32 v20 M58 30 v22" stroke="#6e4426" strokeWidth="7" strokeLinecap="round" />
            <path d="M14 51 v2 M22 51 v2 M50 51 v2 M58 51 v2" stroke="#1d130f" strokeWidth="7" strokeLinecap="round" />
            <ellipse cx="36" cy="28" rx="27" ry="13" fill="#a8683c" /><ellipse cx="36" cy="28" rx="27" ry="13" fill="url(#nk-ball)" opacity="0.6" />
            <path d="M54 24 L64 4 L76 8 L70 14 L62 30 Z" fill="#a8683c" /><path d="M54 24 L64 4 L76 8 L70 14 L62 30 Z" fill="url(#nk-ball)" opacity="0.5" />
            <path d="M56 20 L63 2 L60 0 L52 18 Z" fill="#2a1a12" /><circle cx="68" cy="8" r="1.6" fill="#120c0a" /><path d="M64 4 l1 -6 l3 5 z" fill="#8a5530" />
            <path d="M10 22 q-10 4 -8 20 q4 -8 8 -12 z" fill="#2a1a12" />
            <path d="M28 16 h16 v24 h-16 z" fill="#c5362e" opacity="0.9" />
            <path d="M36 16 l-8 -8 l2 10 z M36 16 l8 -8 l-2 10 z" fill="#e8d24f" /><circle cx="36" cy="16" r="3" fill="#e8d24f" />
            {/* from day 5: the paper crown Nico put on the horse the day Nvidia rose 8.5 % */}
            {day >= 5 && <g transform="rotate(12 68 -2)">
              <path d="M59 5 L59 -8 L64 -2 L68 -12 L72 -2 L77 -8 L77 5 Z" fill="#000" opacity="0.35" transform="translate(1.5 2)" />
              <path d="M59 5 L59 -8 L64 -2 L68 -12 L72 -2 L77 -8 L77 5 Z" fill="#e8c24f" stroke="#8a6a1a" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M59 5 L59 -8 L64 -2 L68 -12 L72 -2 L77 -8 L77 5 Z" fill="url(#nk-ball)" opacity="0.4" />
              <circle cx="68" cy="0" r="1.6" fill="#c5362e" /><rect x="59" y="2" width="18" height="2" fill="#b38a2a" />
            </g>}
          </g>}
          <g transform="translate(915 108)">
            <path d="M14 90 h44 l-6 -28 h-32 z" fill="#9a4a34" /><path d="M14 90 h44 l-6 -28 h-32 z" fill="url(#nk-cyl)" /><rect x="16" y="58" width="40" height="8" rx="3" fill="#b5593f" />
            <rect x="22" y="12" width="28" height="50" rx="14" fill="#2f7d54" /><rect x="4" y="32" width="14" height="24" rx="7" fill="#2f7d54" /><rect x="54" y="26" width="14" height="26" rx="7" fill="#2f7d54" />
            <rect x="22" y="12" width="28" height="50" rx="14" fill="url(#nk-cyl)" opacity="0.6" />
            <path d="M20 16 Q36 -24 56 12 Z" fill="#c5362e" /><rect x="18" y="10" width="38" height="9" rx="4" fill="#f1efe9" /><circle cx="58" cy="10" r="7" fill="#f1efe9" />
          </g>
        </g>
        {/* the monitor */}
        <rect x="40" y="620" width="930" height="470" rx="30" fill="#000" opacity="0.55" filter="url(#nk-b20)" />
        <rect x="486" y="1040" width="108" height="62" fill="url(#nk-metal)" />
        <rect x="52" y="598" width="898" height="452" rx="20" fill="url(#nk-bezel)" /><rect x="53" y="599" width="896" height="450" rx="19" fill="none" stroke="#4a4a5c" strokeWidth="1.5" opacity="0.7" />
        <rect x="64" y="610" width="874" height="424" rx="6" fill="#0d0c22" />
        <circle cx="501" cy="1042" r="3" fill={led} />
        <g transform="rotate(5 1004 640)"><rect x="962" y="606" width="92" height="84" fill="#000" opacity="0.5" filter="url(#nk-b6)" /><rect x="958" y="598" width="92" height="84" fill="#e8d24f" /><path d="M958 598 h92 v84 z" fill="#fff" opacity="0.12" /><rect x="958" y="598" width="92" height="14" fill="#000" opacity="0.08" />
          <text x="1004" y="640" textAnchor="middle" fontFamily="Bradley Hand, Comic Sans MS, cursive" fontWeight="700" fontSize="19" fill="#22203a">comprar</text>
          <text x="1004" y="664" textAnchor="middle" fontFamily="Bradley Hand, Comic Sans MS, cursive" fontWeight="700" fontSize="19" fill="#22203a">pan</text></g>
        {/* the desk: wood, the monitor's light on it, its front edge */}
        <path d="M0 1082 H1080 V1166 H0 Z" fill="url(#nk-wood)" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${1090 + i * 9} C270 ${1086 + i * 9 + (i % 3) * 3} 700 ${1096 + i * 9 - (i % 2) * 4} 1080 ${1089 + i * 9}`} fill="none" stroke="#2a1c15" strokeWidth="1.5" opacity="0.35" />)}
        <ellipse cx="500" cy="1104" rx="430" ry="26" fill="#a9c8ff" opacity="0.42" filter="url(#nk-b20)" />
        <rect y="1082" width="1080" height="10" fill="#000" opacity="0.35" filter="url(#nk-b6)" />
        <rect y="1166" width="1080" height="24" fill="#2c1e17" /><rect y="1166" width="1080" height="2.5" fill="#b89274" opacity="0.6" /><rect y="1190" width="1080" height="730" fill="#07060f" />
        <rect y="1190" width="1080" height="60" fill="#000" opacity="0.6" filter="url(#nk-b6)" />
        {shade(540, 1104, 150, 10, 0.6)}<ellipse cx="540" cy="1100" rx="140" ry="13" fill="#15151d" /><ellipse cx="540" cy="1098" rx="140" ry="12" fill="url(#nk-metal)" />
        {/* from day 7: the coin he tossed to break the day-6 tie; it landed on its edge, and he left it standing */}
        {day >= 7 && <g transform="translate(640 1062)">
          {shade(0, 36, 22, 5, 0.7)}
          <circle cx="0" cy="18" r="18" fill="#8a6a1a" /><circle cx="-2" cy="18" r="17" fill="#e0b84a" /><circle cx="-2" cy="18" r="12.5" fill="none" stroke="#a8832a" strokeWidth="2" />
          <text x="-2" y="24" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="15" fill="#8a6a1a">1</text>
          <circle cx="-2" cy="18" r="17" fill="url(#nk-ball)" opacity="0.7" />
        </g>}
        {/* an old laptop with candles on it */}
        {shade(170, 1150, 120, 10)}
        <path d="M84 1052 h172 a6 6 0 0 1 6 6 v84 h-184 v-84 a6 6 0 0 1 6 -6 z" fill="#17171f" /><rect x="88" y="1060" width="164" height="78" fill="#07100f" />
        {candles.map((h, i) => <g key={i}><rect x={103 + i * 18} y={1128 - h - (i % 3) * 6 - 5} width="2" height={h + 10} fill={i % 3 === 1 ? "#ff5a4d" : "#2fd08a"} /><rect x={99 + i * 18} y={1128 - h - (i % 3) * 6} width="10" height={h} fill={i % 3 === 1 ? "#ff5a4d" : "#2fd08a"} /></g>)}
        <path d="M88 1060 h164 v78 z" fill="#fff" opacity="0.05" />
        <path d="M64 1142 h212 l14 14 h-240 z" fill="#2a2a36" /><path d="M50 1156 h240 v5 h-240 z" fill="#0d0d14" /><path d="M84 1145 h172 l6 7 h-184 z" fill="#111118" />
        <ellipse cx="170" cy="1146" rx="90" ry="8" fill="#2fd08a" opacity="0.22" filter="url(#nk-b6)" />
        {can(300, 1150, "#86d61f", 1)}{can(350, 1158, "#8a5be0", 2)}
        {/* the third can, on its side */}
        {shade(214, 1168, 46, 6)}
        <g transform="translate(176 1140)"><rect width="78" height="30" rx="6" fill="#86d61f" /><rect width="78" height="30" rx="6" fill="url(#nk-fade)" opacity="0.7" /><rect y="4" width="78" height="5" fill="#fff" opacity="0.35" /><ellipse cx="77" cy="15" rx="5" ry="15" fill="#8e94a8" /><ellipse cx="78" cy="15" rx="2" ry="6" fill="#23242e" /></g>
        {/* the keyboard, either side of him, and the mouse */}
        {shade(540, 1164, 240, 8, 0.5)}
        <path d="M330 1128 h420 l14 34 h-448 z" fill="#101018" /><path d="M316 1162 h448 v5 h-448 z" fill="#05050a" />
        {[0, 1, 2].map((r) => Array.from({ length: 21 }, (_, i) => <rect key={`${r}-${i}`} x={340 + i * 19.4 - r * 3 + (r * i) * 0.3} y={1132 + r * 10} width={15 + r} height="6.5" rx="1.5" fill={`hsl(${(hue + i * 14 + r * 30) % 360} 85% ${52 - r * 4}%)`} opacity="0.85" />))}
        <ellipse cx="540" cy="1146" rx="230" ry="14" fill={led} opacity="0.18" filter="url(#nk-b6)" />
        {/* cold noodles */}
        {shade(712, 1152, 34)}
        <g transform="translate(676 1068)">
          <path d="M26 6 L46 -48 M38 6 L66 -40" stroke="#b8925d" strokeWidth="5" strokeLinecap="round" />
          <path d="M0 4 h68 l-9 78 h-50 z" fill="#ece6d8" /><path d="M2.4 24 h63 l-3 26 h-57 z" fill="#c5362e" /><path d="M0 4 h68 l-9 78 h-50 z" fill="url(#nk-cyl)" opacity="0.75" />
          <ellipse cx="34" cy="4" rx="34" ry="6" fill="#d9d2c0" /><ellipse cx="34" cy="4" rx="29" ry="4" fill="#b08a3a" />
          <path d={`M16 ${-12 - steam * 34} q12 -14 0 -28 q-12 -14 0 -28`} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity={0.3 * (1 - steam)} filter="url(#nk-b2)" />
        </g>
        {/* the lava lamp, and its light */}
        <ellipse cx="804" cy="1090" rx="90" ry="90" fill="#ff4f9a" opacity="0.2" filter="url(#nk-b20)" />
        {shade(804, 1150, 36)}
        <g transform="translate(770 1012)">
          <path d="M16 112 L24 16 h20 l8 96 z" fill="#ff4f9a" opacity="0.75" /><circle cx="34" cy={68 + blob * 26} r="11" fill="#ffd7ea" /><circle cx="36" cy={80 - blob * 22} r="7" fill="#ffd7ea" /><ellipse cx="34" cy="104" rx="14" ry="6" fill="#ffd7ea" />
          <path d="M16 112 L24 16 h20 l8 96 z" fill="url(#nk-cyl)" opacity="0.6" />
          <path d="M6 138 h56 l-10 -28 h-36 z" fill="#3a3b4c" /><path d="M6 138 h56 l-10 -28 h-36 z" fill="url(#nk-cyl)" /><path d="M24 16 h20 l-4 -16 h-12 z" fill="#3a3b4c" /><path d="M24 16 h20 l-4 -16 h-12 z" fill="url(#nk-cyl)" />
        </g>
        {/* the waving cat */}
        {shade(888, 1152, 42)}
        <g transform="translate(846 1042)">
          <ellipse cx="42" cy="78" rx="34" ry="30" fill="#f1efe9" /><circle cx="42" cy="34" r="27" fill="#f1efe9" />
          <path d="M20 18 l4 -20 l14 12 z M64 18 l-4 -20 l-14 12 z" fill="#f1efe9" /><path d="M24 14 l3 -9 l6 6 z M60 14 l-3 -9 l-6 6 z" fill="#e0707f" />
          <ellipse cx="42" cy="78" rx="34" ry="30" fill="url(#nk-ball)" opacity="0.6" /><circle cx="42" cy="34" r="27" fill="url(#nk-ball)" opacity="0.6" />
          <path d="M30 32 q4 -5 8 0 M46 32 q4 -5 8 0" fill="none" stroke="#15132b" strokeWidth="3" strokeLinecap="round" /><path d="M38 42 q4 4 8 0" fill="none" stroke="#c5362e" strokeWidth="3" strokeLinecap="round" />
          <rect x="24" y="56" width="36" height="8" rx="4" fill="#c5362e" /><circle cx="42" cy="68" r="7" fill="#d9a520" /><circle cx="40" cy="66" r="2.5" fill="#fff2b0" />
          <g transform={`rotate(${wave} 68 62)`}><rect x="60" y="20" width="17" height="46" rx="8" fill="#f1efe9" /><circle cx="68" cy="22" r="11" fill="#f1efe9" /><rect x="60" y="20" width="17" height="46" rx="8" fill="url(#nk-cyl)" opacity="0.35" /></g>
          {/* from day 10 (24 Dec, Christmas Eve): a Santa hat on the cat, a little too big, its tip falling to one side */}
          {day >= 10 && <g>
            <path d="M14 16 C18 -14 44 -30 70 -22 C84 -18 92 -4 88 8 C80 -2 70 -6 62 -2 C66 6 68 12 70 16 Z" fill="#c5362e" />
            <path d="M14 16 C18 -14 44 -30 70 -22 C84 -18 92 -4 88 8 C80 -2 70 -6 62 -2 C66 6 68 12 70 16 Z" fill="url(#nk-ball)" opacity="0.55" />
            <circle cx="89" cy="11" r="8" fill="#f4f1ea" /><circle cx="89" cy="11" r="8" fill="url(#nk-ball)" opacity="0.5" />
            <rect x="8" y="10" width="68" height="13" rx="6.5" fill="#f4f1ea" /><rect x="8" y="10" width="68" height="13" rx="6.5" fill="url(#nk-cyl)" opacity="0.45" />
          </g>}
        </g>
        {/* days 9 and 10 (23-24 Dec): a bar of turrón, half unwrapped, in front of the cat; it went to Christmas Eve dinner and did not come back */}
        {day >= 9 && day < 11 && <g transform="translate(838 1146) rotate(-4)">
          {shade(52, 22, 58, 6, 0.7)}
          <path d="M0 8 h104 l6 -8 h-104 z" fill="#e8d6a8" /><path d="M0 8 h104 v12 h-104 z" fill="#d9c08a" />
          {[12, 30, 47, 66, 84].map((x, i) => <ellipse key={x} cx={x} cy={i % 2 ? 13 : 15} rx="5" ry="3" fill="#a5672e" />)}
          <path d="M44 -2 h66 l-6 8 v14 h-60 z" fill="#c5362e" /><path d="M44 6 h60 v14 h-60 z" fill="#a8261f" />
          <rect x="44" y="9" width="60" height="5" fill="#e0b84a" /><path d="M44 6 h60 v14 h-60 z" fill="url(#nk-cyl)" opacity="0.5" />
          <path d="M44 -2 l-6 10 v12" fill="none" stroke="#e0b84a" strokeWidth="1.5" opacity="0.8" />
        </g>}
        {/* from day 11 (28 Dec): the mug the brother-in-law gave him at Christmas Eve dinner, «TU ASESOR», where the turrón was */}
        {day >= 11 && <g transform="translate(856 1092)">
          {shade(34, 66, 44, 6, 0.7)}
          <path d="M54 16 q24 0 24 21 q0 21 -24 21" fill="none" stroke="#e9e4d8" strokeWidth="9" strokeLinecap="round" />
          <path d="M54 16 q24 0 24 21 q0 21 -24 21" fill="none" stroke="#000" strokeWidth="9" strokeLinecap="round" opacity="0.25" />
          <path d="M0 4 h58 v54 a8 8 0 0 1 -8 8 h-42 a8 8 0 0 1 -8 -8 z" fill="#f4f1ea" />
          <text x="29" y="30" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="12" fill="#c5362e">TU</text>
          <text x="29" y="45" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="11" fill="#c5362e">ASESOR</text>
          <path d="M0 4 h58 v54 a8 8 0 0 1 -8 8 h-42 a8 8 0 0 1 -8 -8 z" fill="url(#nk-cyl)" opacity="0.7" />
          <ellipse cx="29" cy="4" rx="29" ry="6" fill="#d9d4c8" /><ellipse cx="29" cy="5" rx="24" ry="4" fill="#2a1a12" />
          {/* from day 12 (29 Dec): he has started using it; hot coffee, steam rising */}
          {day >= 12 && <g fill="none" stroke="#fff6e5" strokeWidth="3" strokeLinecap="round" opacity="0.35">
            <path d="M20 -4 q-7 -10 0 -20 q7 -10 0 -20" /><path d="M36 -6 q7 -9 0 -18 q-7 -9 0 -18" />
          </g>}
        </g>}
        {/* from day 13 (30 Dec): a bowl with the twelve grapes for New Year's Eve, in front of the old laptop; he has counted them */}
        {day >= 13 && <g transform="translate(52 1112)">
          {shade(44, 46, 50, 6, 0.75)}
          {[[18, 14], [32, 10], [46, 12], [60, 15], [24, 2], [38, -1], [52, 2], [31, -11], [45, -10], [72, 20], [12, 22], [38, -21]].map(([x, y], i) => (
            <g key={i}><circle cx={x + 2} cy={y + 8} r="8.5" fill={i % 3 ? "#7fae3a" : "#94c24a"} /><circle cx={x + 2} cy={y + 8} r="8.5" fill="url(#nk-ball)" opacity="0.8" /></g>
          ))}
          <path d="M0 22 h88 c-4 22 -20 30 -44 30 c-24 0 -40 -8 -44 -30 z" fill="#d9e6f2" opacity="0.5" />
          <path d="M0 22 h88 c-4 22 -20 30 -44 30 c-24 0 -40 -8 -44 -30 z" fill="url(#nk-cyl)" opacity="0.6" />
          <ellipse cx="44" cy="22" rx="44" ry="5" fill="none" stroke="#eef6ff" strokeWidth="2" opacity="0.7" />
        </g>}
        {/* the duck */}
        {shade(984, 1158, 36, 7)}
        <g transform="translate(950 1102)">
          <ellipse cx="34" cy="38" rx="32" ry="20" fill="#f2c21d" /><circle cx="50" cy="16" r="17" fill="#f2c21d" /><ellipse cx="34" cy="38" rx="32" ry="20" fill="url(#nk-ball)" opacity="0.7" /><circle cx="50" cy="16" r="17" fill="url(#nk-ball)" opacity="0.7" />
          <path d="M64 13 q14 2 20 7 q-8 6 -20 5 z" fill="#e8742a" /><circle cx="55" cy="11" r="3.5" fill="#15132b" /><circle cx="56" cy="10" r="1.2" fill="#fff" />
          {/* from day 14 (31 Dec, New Year's Eve): a paper party hat on the duck, a little crooked */}
          {day >= 14 && <g transform="rotate(10 50 0)">
            <path d="M36 3 L52 -36 L66 3 Z" fill="#8a5be0" />
            <path d="M40 -6 L62 -6 M44 -17 L59 -17 M48 -27 L56 -27" stroke="#ffd34d" strokeWidth="4" />
            <path d="M36 3 L52 -36 L66 3 Z" fill="url(#nk-cyl)" opacity="0.6" />
            <ellipse cx="51" cy="3" rx="15" ry="3.5" fill="#5b3aa6" />
            <circle cx="52" cy="-37" r="5.5" fill="#ffd34d" /><circle cx="52" cy="-37" r="5.5" fill="url(#nk-ball)" opacity="0.6" />
          </g>}
        </g>
        {/* Nico, from behind, in his chair */}
        <g transform={`translate(0 ${bob})`}>
          <path d="M306 1920 V1480 C306 1340 404 1280 540 1280 C676 1280 774 1340 774 1480 V1920 Z" fill="url(#nk-hood)" />
          <path d="M306 1920 V1480 C306 1340 404 1280 540 1280 C676 1280 774 1340 774 1480" fill="none" stroke="#bfe0ff" strokeWidth="5" opacity="0.35" filter="url(#nk-b2)" />
          <path d="M420 1326 C450 1262 630 1262 660 1326 C640 1372 440 1372 420 1326 Z" fill="#1d7a6d" /><path d="M420 1326 C450 1262 630 1262 660 1326" fill="none" stroke="#8fe6d8" strokeWidth="4" opacity="0.5" />
          <path d="M360 1420 q20 40 10 110 M720 1420 q-20 40 -10 110" fill="none" stroke="#0a2f2b" strokeWidth="6" opacity="0.5" strokeLinecap="round" />
          <rect x="496" y="1240" width="88" height="66" rx="28" fill="#c79670" /><rect x="496" y="1262" width="88" height="44" rx="20" fill="#000" opacity="0.3" />
          <g transform={`rotate(${sway} 540 1290)`}>
            <ellipse cx="437" cy="1190" rx="17" ry="22" fill="#d6a47c" /><ellipse cx="643" cy="1190" rx="17" ry="22" fill="#d6a47c" />
            <ellipse cx="540" cy="1172" rx="102" ry="108" fill="url(#nk-hair)" />
            <path d="M528 1070 C534 1036 566 1028 586 1042 C568 1048 560 1060 558 1076 Z" fill="#3a2924" />
            {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${540 + (i - 6) * 4} 1078 Q${540 + (i - 6) * 19} 1170 ${540 + (i - 6) * 14} 1272`} fill="none" stroke={i % 2 ? "#0e0908" : "#7a5c50"} strokeWidth="2.5" opacity="0.4" />)}
            <path d="M452 1124 Q540 1050 628 1124" fill="none" stroke="#b9d4ff" strokeWidth="7" strokeLinecap="round" opacity="0.55" filter="url(#nk-b2)" />
            <path d="M430 1176 C430 1026 650 1026 650 1176" fill="none" stroke="#08080d" strokeWidth="20" strokeLinecap="round" /><path d="M434 1160 C440 1034 640 1034 646 1160" fill="none" stroke="#565869" strokeWidth="3" opacity="0.8" />
            {[406, 630].map((x) => <g key={x}><rect x={x} y="1134" width="44" height="100" rx="20" fill="#0b0b12" /><rect x={x} y="1134" width="44" height="100" rx="20" fill="url(#nk-cyl)" opacity="0.7" /><rect x={x + 14} y="1150" width="16" height="68" rx="8" fill="#1c1c28" />
              <circle cx={x + 22} cy="1184" r="5" fill={led} /><circle cx={x + 22} cy="1184" r="14" fill={led} opacity="0.35" filter="url(#nk-b6)" /></g>)}
          </g>
        </g>
        {/* the chair */}
        <path d="M388 1920 V1420 C388 1350 440 1326 540 1326 C640 1326 692 1350 692 1420 V1920 Z" fill="url(#nk-chair)" />
        <path d="M430 1340 V1920 M650 1340 V1920" stroke="#b4261f" strokeWidth="20" /><path d="M430 1340 V1920 M650 1340 V1920" stroke="#000" strokeWidth="20" opacity="0.25" />
        <path d="M444 1344 V1920 M636 1344 V1920" stroke="#d8d8e6" strokeWidth="1.5" strokeDasharray="7 6" opacity="0.35" />
        <path d="M392 1410 C392 1350 444 1330 540 1330 C636 1330 688 1350 688 1410" fill="none" stroke="#9fb6e6" strokeWidth="3" opacity="0.4" />
        <rect y="1500" width="1080" height="420" fill="url(#nk-fade)" />
        <rect width="1080" height="1920" fill="url(#nk-vig)" />
      </svg>
      <div className="grain" />
      <div className="over">
        <header className="hud">
          <div className="day"><small>DÍA</small><b>{day}</b></div>
          <div className="purse"><small>Los ahorros de Nico</small><b>{purse.worth}{purse.note && <i className={purse.tone || ""}>{purse.note}</i>}</b></div>
        </header>
        <div className="cam"><Nico x={12} y={8} size={170} mood={mood} look={look} /><small><i style={{ opacity: film % 1.2 < 0.7 ? 1 : 0.25 }} />Cam</small></div>
        <p className="brandline">The Market Hub · <b>Nico y la caída</b></p>
        {title && <h1>{title}</h1>}
        <div className="mon">{children}{src && <p className="src">{src}</p>}<i className="glare" /></div>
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
