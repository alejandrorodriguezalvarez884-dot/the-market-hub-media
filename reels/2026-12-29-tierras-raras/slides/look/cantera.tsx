// "La cantera": the look of the A fondo reel on rare earths (2026-12-29), on the machinery of "La nave"
// (2026-11-11) and "La nevada" (2026-12-24). A quarry at night in CSS 3D with two ridges of rock, a
// column a sampled trading day (every third day of the year, then every day from 16 December): the
// front ridge, in copper, USA Rare Earth's close; the back one, in violet, MP Materials'. Each column
// is as tall as that close against the stock's highest close of the year (Yahoo Finance, data/ridge.json).
// The floor and the dust are drawing; every column and block is a real figure. Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, useVideoConfig } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./cantera.css";
import profile from "../../../../channel/instagram-profile.jpg";

export const BG = "#04060b", FG = "#f3f6fb", SOFT = "#c9d2df", DIM = "#8a96a8", ICE = "#7fe3ff", ICE2 = "#c7f4ff", AMBER = "#ffb547", UP = "#3ee6a0", DOWN = "#ff6a5e";

const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
export const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
/** From 0 to 1 between `at` and `at + takes`. */
export const prog = (t: number, at: number, takes: number) => clamp((t - at) / Math.max(takes, 1e-6));
/** Arrives fast and settles, with no bounce. */
export const ease = (p: number) => OUT(clamp(p));
/** Slow at both ends: for the camera. */
export const glide = (p: number) => INOUT(clamp(p));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const es = (n: number, decimals = 0) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: "always" as never }).replace("-", "−");
/** A number from 0 to 1 that is always the same for the same inputs. */
export const hash = (...n: number[]) => {
  let h = 2166136261;
  for (const v of n) { h ^= Math.floor(v * 1000) + 0x9e3779b9; h = Math.imul(h, 16777619); h ^= h >>> 13; }
  return ((h >>> 0) % 100000) / 100000;
};

// ---------------------------------------------------------------- the frame

/** The frame of every scene: the world behind, the haze that keeps the words readable, the grain,
 * the brand and a bar per scene. `haze` darkens the top (0 to 1) where the headline sits. */
export const Frame: React.FC<{ world?: React.ReactNode; haze?: number; low?: number; children?: React.ReactNode }> = ({ world, haze = 0.85, low = 0.94, children }) => {
  const t = useSeconds();
  const scene = useScene();
  const { width, height } = useVideoConfig();
  const film = useFilmSeconds();
  const top = `linear-gradient(180deg, rgba(4,6,11,${haze}) 0%, rgba(4,6,11,${(haze * 0.85).toFixed(3)}) 24%, rgba(4,6,11,${(haze * 0.25).toFixed(3)}) 44%, rgba(4,6,11,0) 56%)`;
  const bottom = `linear-gradient(0deg, rgba(4,6,11,${low}) 0%, rgba(4,6,11,${low}) 18%, rgba(4,6,11,${(low * 0.6).toFixed(3)}) 26%, rgba(4,6,11,0) 37%)`;
  const cold = `radial-gradient(70% 40% at ${50 + Math.sin(film * 0.3) * 6}% 72%, rgba(190,120,255,0.07), transparent 70%)`;
  return (
    <AbsoluteFill className={`mp${width > height ? " wide" : ""}`}>
      <div className="world">{world}</div>
      <div className="haze" style={{ background: [top, bottom, cold].join(", ") }} />
      <svg className="grain" width="100%" height="100%">
        <filter id="ct-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0" /></filter>
        <rect width="100%" height="100%" filter="url(#ct-grain)" />
      </svg>
      <div className="over">
        <header className="hud">
          <div className="row">
            <span>The Market Hub · <b>A fondo</b></span>
            <span><b>{String(scene.index + 1).padStart(2, "0")}</b> / {String(scene.count).padStart(2, "0")}</span>
          </div>
          <div className="bars">
            {Array.from({ length: scene.count }, (_, i) => (
              <i key={i}><span style={{ transform: `scaleX(${i < scene.index ? 1 : i === scene.index ? clamp(t / Math.max(scene.seconds, 0.1)) : 0})` }} /></i>
            ))}
          </div>
        </header>
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** The headline block, with a kicker over it (what the scene is about). */
export const Head: React.FC<{ kick?: React.ReactNode; tone?: "amber" | "up" | "down" | "gold" | "violet"; style?: React.CSSProperties; children: React.ReactNode }> = ({ kick, tone, style, children }) => {
  const t = useSeconds();
  const p = ease(prog(t, 0, 0.6));
  return (
    <div className="head" style={style}>
      {kick && <p className={`kick${tone ? ` ${tone}` : ""}`} style={{ opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>{kick}</p>}
      {children}
    </div>
  );
};

const LIT: Record<string, [string, string]> = { ice: [ICE, ICE2], amber: [AMBER, "#ffe2b0"], up: [UP, "#c4ffe6"], down: [DOWN, "#ffc4bd"], gold: ["#f0b53a", "#fff0c2"], violet: ["#9a6cff", "#eadcff"] };
/** The words of the headline that carry it: colour sweeps over them when their cue is said (with
 * no cue, they are lit from the first frame). */
export const Hi: React.FC<{ say?: string | number; tone?: "ice" | "amber" | "up" | "down" | "gold" | "violet"; children: React.ReactNode }> = ({ say, tone = "ice", children }) => {
  const at = useSay(say);
  const t = useSeconds();
  const p = say === undefined ? 1 : ease(prog(t, at - 0.05, 0.6));
  const [a, b] = LIT[tone];
  const edge = (p * 100).toFixed(1);
  return <span className="hi" style={{ backgroundImage: `linear-gradient(90deg, ${a} 0%, ${b} ${edge}%, ${FG} ${edge}%)` }}>{children}</span>;
};

/** A panel that rises into place when its cue is said (with no cue, it is there from the first
 * frame); `gone`, a cue at which it leaves. Give it left/top (and width) in `style`. */
export const Card: React.FC<{ say?: string | number; gone?: string | number; tone?: "key" | "ice" | "amber" | "up" | "down" | "gold" | "violet"; className?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({
  say, gone, tone, className = "", style, children,
}) => {
  const t = useSeconds();
  const at = useSay(say), out = useSay(gone);
  const p = say === undefined ? 1 : ease(prog(t, at, 0.55));
  const q = gone === undefined ? 0 : ease(prog(t, out, 0.4));
  if (p <= 0 || q >= 1) return null;
  return (
    <div className={`card${tone ? ` ${tone}` : ""} ${className}`}
      style={{ ...style, opacity: clamp(p * 1.8) * (1 - q), transform: `translateY(${((1 - p) * 34 - q * 20).toFixed(2)}px) scale(${(0.96 + 0.04 * p).toFixed(4)})` }}>
      {children}
    </div>
  );
};

/** A figure that counts up to `to` when its cue is said, written the Spanish way. */
export const Num: React.FC<{ to: number; from?: number; decimals?: number; prefix?: string; suffix?: string; say?: string | number; takes?: number; className?: string; style?: React.CSSProperties }> = ({
  to, from = 0, decimals = 0, prefix = "", suffix = "", say, takes = 1.2, className = "num", style,
}) => {
  const t = useSeconds();
  const at = useSay(say);
  const p = ease(prog(t, at, takes));
  return <span className={className} style={style}>{prefix}{es(mix(from, to, p), decimals)}{suffix}</span>;
};

export const Logo: React.FC<{ name: string; h?: number; style?: React.CSSProperties }> = ({ name, h = 64, style }) => (
  <span className="logo" style={{ height: h, ...style }}><Img src={logoUrl(name)} alt={name} /></span>
);

export const Src: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <p className="src" style={style}>{children}</p>;

// ---------------------------------------------------------------- the world

export type Cam = { rx: number; rz: number; x: number; y: number; z?: number; oy?: number };
const CamContext = createContext<Cam>({ rx: 60, rz: -30, x: 0, y: 0 });
export const useCam = () => useContext(CamContext);
/** A camera between two framings, `p` from 0 to 1. */
export const between = (a: Cam, b: Cam, p: number): Cam => ({
  rx: mix(a.rx, b.rx, p), rz: mix(a.rz, b.rz, p), x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), z: mix(a.z ?? 0, b.z ?? 0, p), oy: mix(a.oy ?? 0, b.oy ?? 0, p),
});

/** The camera: looks at (x, y) on the floor from `rx` degrees above (90 is straight down... and 0
 * is level), turned `rz` degrees; `z` brings it closer, `oy` moves the point looked at down the screen. */
export const World: React.FC<{ cam: Cam; children: React.ReactNode }> = ({ cam, children }) => (
  <CamContext.Provider value={cam}>
    <div className="cam" style={{ transform: `translate3d(0px, ${(cam.oy ?? 0).toFixed(2)}px, ${(cam.z ?? 0).toFixed(2)}px) rotateX(${cam.rx.toFixed(3)}deg) rotateZ(${cam.rz.toFixed(3)}deg) translate3d(${(-cam.x).toFixed(2)}px, ${(-cam.y).toFixed(2)}px, 0px)` }}>
      {children}
    </div>
  </CamContext.Provider>
);

type Faces = { top?: string; front?: string; side?: string; sideL?: string; back?: string };
/** A box standing on the floor: its corner at (x, y), raised `z`, `w` along x, `d` along y, `h`
 * tall. `faces` are CSS backgrounds; `front` and `top` may hold drawings (children). */
export const Box: React.FC<{
  x: number; y: number; z?: number; w: number; d: number; h: number; faces: Faces;
  front?: React.ReactNode; top?: React.ReactNode; glow?: string; opacity?: number; back?: boolean;
}> = ({ x, y, z = 0, w, d, h, faces, front, top, glow, opacity = 1, back = false }) => {
  if (h <= 0.01 || opacity <= 0) return null;
  const f = (n: number) => n.toFixed(2);
  const base: React.CSSProperties = { opacity };
  return (
    <>
      <div className="face" style={{ ...base, left: x, top: y, width: w, height: d, background: faces.top, transform: `translateZ(${f(z + h)}px)` }}>{top}</div>
      <div className="face" style={{ ...base, left: x, top: y + d - h, width: w, height: h, background: faces.front, transformOrigin: "50% 100%", transform: `translateZ(${f(z)}px) rotateX(-90deg)`, boxShadow: glow }}>{front}</div>
      <div className="face" style={{ ...base, left: x + w - h, top: y, width: h, height: d, background: faces.side, transformOrigin: "100% 50%", transform: `translateZ(${f(z)}px) rotateY(90deg)` }} />
      <div className="face" style={{ ...base, left: x, top: y, width: h, height: d, background: faces.sideL ?? faces.side, transformOrigin: "0% 50%", transform: `translateZ(${f(z)}px) rotateY(-90deg)` }} />
      {back && <div className="face" style={{ ...base, left: x, top: y, width: w, height: h, background: faces.back ?? faces.side, transformOrigin: "50% 0%", transform: `translateZ(${f(z)}px) rotateX(90deg)` }} />}
    </>
  );
};

/** Something flat that always faces the camera, its foot at (x, y, z): a label, a figure, a logo. */
export const Bill: React.FC<{ x: number; y: number; z?: number; anchor?: "foot" | "middle"; opacity?: number; scale?: number; children: React.ReactNode }> = ({
  x, y, z = 0, anchor = "foot", opacity = 1, scale = 1, children,
}) => {
  const cam = useCam();
  if (opacity <= 0) return null;
  return (
    <div className="face" style={{ left: 0, top: 0, opacity, transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateZ(${(-cam.rz).toFixed(3)}deg) rotateX(${(-cam.rx).toFixed(3)}deg) scale(${scale}) translate(-50%, ${anchor === "foot" ? "-100%" : "-50%"})` }}>
      {children}
    </div>
  );
};

/** The floor: a dark plane with a fine grid, centred on (cx, cy). */
export const Floor: React.FC<{ cx?: number; cy?: number; w: number; d: number; step?: number; glow?: string; children?: React.ReactNode }> = ({ cx = 0, cy = 0, w, d, step = 60, glow, children }) => (
  <div className="face" style={{
    left: cx - w / 2, top: cy - d / 2, width: w, height: d,
    background: [
      glow ?? "radial-gradient(50% 50% at 50% 50%, rgba(127,227,255,0.07), transparent 75%)",
      `repeating-linear-gradient(0deg, rgba(150,200,255,0.10) 0 1.5px, transparent 1.5px ${step}px)`,
      `repeating-linear-gradient(90deg, rgba(150,200,255,0.10) 0 1.5px, transparent 1.5px ${step}px)`,
      "radial-gradient(60% 60% at 50% 50%, #0b1220, #04060b 100%)",
    ].join(", "),
  }}>{children}</div>
);

/** The account's picture with a line beside it, to close the reel. */
export const Sign: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div className="sign" style={style}><Img src={profile} alt="" /><span>{children}</span></div>
);






// ---------------------------------------------------------------- the quarry

/** [date, USA Rare Earth close, MP Materials close] in $: Yahoo Finance daily closes read at 18:06
 * Madrid on 29 Dec 2026 (the last one, today's price at that time). Every third trading day, then every
 * day from 16 Dec (data/ridge.json). */
export const DAYS: [string, number, number][] = [["2025-12-29",12.7,51.93],["2026-01-02",14.15,54.97],["2026-01-07",17.19,62.5],["2026-01-12",17.74,65.34],["2026-01-15",16.79,66.7],["2026-01-21",19.33,64.65],["2026-01-26",26.72,63.44],["2026-01-29",22.07,62.16],["2026-02-03",25.97,64.61],["2026-02-06",21.84,61.26],["2026-02-11",21.77,60.58],["2026-02-17",19.02,56.95],["2026-02-20",17.23,55.34],["2026-02-25",20.08,58.66],["2026-03-02",20.87,63.73],["2026-03-05",19.1,58.48],["2026-03-10",20.45,61.58],["2026-03-13",19.46,57.21],["2026-03-18",18.4,57.54],["2026-03-23",17.39,53.28],["2026-03-26",16,51.7],["2026-03-31",15.135,48.26],["2026-04-06",15.28,51.17],["2026-04-09",16.72,53.9],["2026-04-14",16.99,57.36],["2026-04-17",19.95,60.99],["2026-04-22",25.41,69.19],["2026-04-27",23.51,64.92],["2026-04-30",25.97,66.04],["2026-05-05",27.42,68.06],["2026-05-06",28.6,72.65],["2026-05-08",26.96,67.43],["2026-05-13",25.42,63.73],["2026-05-18",21.275,56.67],["2026-05-21",24.29,61.74],["2026-05-27",26.7,65.21],["2026-06-01",29.43,69.29],["2026-06-02",30.7,72.24],["2026-06-04",27.1,65.46],["2026-06-09",20.9,54.3],["2026-06-12",21.99,57.55],["2026-06-17",23.55,60.84],["2026-06-23",22.89,58.9],["2026-06-26",20.47,53.9],["2026-07-01",19.98,54.28],["2026-07-07",17.78,50.49],["2026-07-10",18.48,52.21],["2026-07-15",17.31,49.46],["2026-07-20",15.23,45.7],["2026-07-23",15.14,44.65],["2026-07-28",14.06,41.28],["2026-07-31",14.95,41.37],["2026-08-05",17.16,47.91],["2026-08-10",19.04,54.66],["2026-08-13",18.61,55.66],["2026-08-18",18.51,56.67],["2026-08-21",19.26,60.05],["2026-08-26",18.92,59.31],["2026-08-31",17.82,54.75],["2026-09-03",17.69,53.78],["2026-09-09",17.06,54.3],["2026-09-14",15.71,50.68],["2026-09-17",15.63,49.38],["2026-09-22",16.99,51.04],["2026-09-25",15.18,48.83],["2026-09-30",14.08,47.29],["2026-10-05",13.65,46.84],["2026-10-08",12.63,46.14],["2026-10-13",11.28,42.43],["2026-10-16",10.54,40.17],["2026-10-21",10.23,39.5],["2026-10-26",8.91,37.47],["2026-10-29",10.52,41.64],["2026-11-03",8.71,37.83],["2026-11-06",8.225,35.41],["2026-11-11",8.265,36.73],["2026-11-16",7.13,36.09],["2026-11-19",6.87,36.66],["2026-11-24",6.68,35.91],["2026-11-30",6.75,37.14],["2026-12-03",8,41.82],["2026-12-08",6.375,36.45],["2026-12-11",6.38,35.23],["2026-12-16",4.46,32.52],["2026-12-17",4.95,33.2],["2026-12-18",5.09,35.11],["2026-12-21",5.2,35.83],["2026-12-22",5.58,40.83],["2026-12-23",5.82,40.08],["2026-12-24",6.095,41.56],["2026-12-28",6.895,42.09],["2026-12-29",7.2589,43.18]];
export const MAXU = 30.7, MAXM = 72.65; // highest closes of the year: 2 Jun and 6 May 2026
export const SP = 30, CW = 24, H = 520, YU = 120, YM = -170;
export const N = DAYS.length;
export const dx = (i: number) => (i - (N - 1) / 2) * SP;
export const idx = (date: string) => DAYS.findIndex((d) => d[0] === date);
export const hu = (p: number) => (p / MAXU) * H;
export const hm = (p: number) => (p / MAXM) * H;

export const CU_ = ["#ffd9b3", "#e8893a", "#5a2c0c"] as const; // copper: USA Rare Earth
export const VI_ = ["#eadcff", "#9a6cff", "#2e1766"] as const; // violet: MP Materials
export const HOT_U = ["#fff1d6", "#ffb547", "#8a4f0a"] as const;
export const HOT_M = ["#f6efff", "#c4a6ff", "#4a2a99"] as const;
export const GRN = ["#c4ffe6", "#3ee6a0", "#0d5a3c"] as const;
export const ICEC = ["#e6fbff", "#7fe3ff", "#0e4a5c"] as const;
export const faces = (c: readonly [string, string, string]) => ({ top: c[0], front: `linear-gradient(180deg, ${c[1]}, ${c[2]})`, side: `linear-gradient(180deg, ${c[2]}, #06080d)` });

export const REB = idx("2026-12-16");
/** The two ridges. `upto`: how many columns stand (fractions grow); `hot`: from which column they are
 * lit; `dim`: dims the rest; `over`: heights to draw instead of the close, by date (for the intraday
 * swing of 23 Dec). */
export const Ridges: React.FC<{ upto?: number; hot?: number; dim?: number; mp?: number; over?: Record<string, [number?, number?]> }> = ({ upto = 999, hot = REB, dim = 0, mp = 1, over = {} }) => (
  <>
    {DAYS.map(([d, u, m], i) => {
      const g = clamp(upto - i);
      if (g <= 0) return null;
      const lit = i >= hot;
      const o = over[d] ?? [];
      const op = lit ? 1 : 1 - 0.65 * dim;
      return (
        <React.Fragment key={d}>
          {mp > 0 && <Box x={dx(i) - CW / 2} y={YM} w={CW} d={70} h={hm(o[1] ?? m) * ease(g)} opacity={op * mp} faces={faces(lit ? HOT_M : VI_)} />}
          <Box x={dx(i) - CW / 2} y={YU} w={CW} d={70} h={hu(o[0] ?? u) * ease(g)} opacity={op} faces={faces(lit ? HOT_U : CU_)} glow={lit ? "0 0 30px rgba(255,181,71,0.45)" : undefined} />
        </React.Fragment>
      );
    })}
  </>
);

/** The quarry floor, terraced, and what stands on it. */
export const Ground: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <>
    <div className="face" style={{ left: -3000, top: -1600, width: 6000, height: 3200,
      background: [
        "radial-gradient(40% 45% at 50% 50%, rgba(255,170,90,0.10), transparent 75%)",
        `repeating-linear-gradient(90deg, rgba(255,210,170,0.06) 0 1.5px, transparent 1.5px ${SP * 21}px)`,
        `repeating-linear-gradient(0deg, rgba(200,170,255,0.06) 0 1.5px, transparent 1.5px 145px)`,
        "radial-gradient(60% 60% at 50% 50%, #1c1622, #07060a 100%)",
      ].join(", ") }} />
    {MONTHS.map(([lab, d]) => { const i = DAYS.findIndex((x) => x[0] >= d); return i < 0 ? null : (
      <div key={d} className="face month" style={{ left: dx(i) - 10, top: YU + 100, width: 160, height: 50 }}>{lab}</div>); })}
    {children}
  </>
);
export const MONTHS: [string, string][] = [["ene", "2026-01-02"], ["abr", "2026-04-01"], ["jun", "2026-06-02"], ["sep", "2026-09-02"], ["dic", "2026-12-01"]];

/** A label in the world. */
export const Tag: React.FC<{ x: number; y?: number; z: number; tone?: "amb" | "grn" | "ice" | "red" | "vio"; opacity?: number; small?: boolean; children: React.ReactNode }> = ({ x, y = 0, z, tone = "amb", opacity = 1, small, children }) => (
  <Bill x={x} y={y} z={z} opacity={opacity}><div className={`dtag ${tone}${small ? " sm" : ""}`}>{children}</div></Bill>
);
/** The label over a day's column, on the USA Rare Earth ridge ("u") or MP's ("m"). */
export const DayTag: React.FC<{ date: string; on?: "u" | "m"; tone?: "amb" | "grn" | "ice" | "red" | "vio"; opacity?: number; small?: boolean; lift?: number; children: React.ReactNode }> = ({ date, on = "u", lift = 24, ...rest }) => {
  const i = idx(date), d = DAYS[i];
  return <Tag x={dx(i)} y={(on === "u" ? YU : YM) + 35} z={(on === "u" ? hu(d[1]) : hm(d[2])) + lift} {...rest} />;
};

/** Dust in the air: drawing, it says nothing. Moved from the frame. */
export const Dust: React.FC<{ n?: number }> = ({ n = 50 }) => {
  const film = useFilmSeconds();
  const { width, height } = useVideoConfig();
  return (
    <div className="dust">
      {Array.from({ length: n }, (_, i) => {
        const s = 2 + hash(i, 1) * 4, v = 10 + hash(i, 2) * 25;
        const y = ((hash(i, 3) * height - film * v) % (height + 40) + height + 40) % (height + 40) - 20;
        const x = (hash(i, 4) * width + Math.sin(film * 0.4 + i) * 24 + width) % width;
        return <i key={i} style={{ left: x, top: y, width: s, height: s, opacity: 0.15 + hash(i, 5) * 0.35 }} />;
      })}
    </div>
  );
};

/** Blocks for the scene of MP's business: each as tall as millions of dollars (K px a million). */
export const BK = 3.2, BX = 1750;
export const Block: React.FC<{ x: number; y?: number; m: number; grow?: number; c: readonly [string, string, string]; glow?: string }> = ({ x, y = -60, m, grow = 1, c, glow }) => (
  <Box x={x} y={y} w={150} d={150} h={m * BK * ease(grow)} faces={faces(c)} glow={glow} />
);
