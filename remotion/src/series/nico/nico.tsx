// "Nico y la caída": the look of the daily series in the open reel's slot (the owner, 2026-12-11). Nico knows nothing about
// the stock market, has heard that it fell a lot - AI above all - and wants to make the most of it, with his own savings (he earns 2,000 euros a month and saves about 1,000);
// every day brings one decision, voted in the comments. Shared by every episode (reels/<date>-nico-dia-<n>/slides/*.tsx):
// the room, Nico and his moods, the scoreboard (the day and the portfolio), the narration word by word, the phone, the
// chart of falls, the two answers. Everything is drawn here and moves from the frame; figures come from each episode's data/.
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

export const Frame: React.FC<{ day: number; purse: Purse; lamp?: number; captions?: boolean; children?: React.ReactNode }> = ({
  day, purse, lamp = 800, captions = true, children,
}) => {
  const film = useFilmSeconds();
  const glow = 0.42 + Math.sin(film * 1.3) * 0.03;
  return (
    <AbsoluteFill className="nk">
      <svg className="room" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="nk-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2e2a66" /><stop offset="1" stopColor="#1d1a42" /></linearGradient>
          <radialGradient id="nk-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd98a" stopOpacity={glow} /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#nk-wall)" />
        {Array.from({ length: 13 }, (_, i) => <rect key={i} x={i * 90 - 6} y="0" width="12" height="1500" fill="#ffffff" opacity="0.025" />)}
        <ellipse cx={lamp} cy="230" rx="900" ry="1250" fill="url(#nk-glow)" />
        <rect x={lamp - 4} y="0" width="8" height="150" fill="#0f0d26" />
        <path d={`M${lamp - 70} 215 Q${lamp} 110 ${lamp + 70} 215 Z`} fill="#0f0d26" />
        <ellipse cx={lamp} cy="218" rx="42" ry="16" fill="#ffe2a3" />
        <rect y="1500" width="1080" height="420" fill="#141230" />
        <rect y="1500" width="1080" height="14" fill="#0c0a22" />
      </svg>
      <div className="over">
        <header className="hud">
          <div className="day"><small>DÍA</small><b>{day}</b></div>
          <div className="purse"><small>Los ahorros de Nico</small><b>{purse.worth}{purse.note && <i className={purse.tone || ""}>{purse.note}</i>}</b></div>
        </header>
        <p className="brandline">The Market Hub · <b>Nico y la caída</b></p>
        {children}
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
            <text x={hx + 20} y={hy - 4} fontFamily="Inter, sans-serif" fontWeight="800" fontSize="25" fill={s.color}>{s.name}</text>
            <text x={hx + 20} y={hy + 30} fontFamily="Inter, sans-serif" fontWeight="900" fontSize="36" fill="#fff6e5">{es(headV, 1)} %</text>
          </g>
        );
      })}
    </svg>
  );
};
