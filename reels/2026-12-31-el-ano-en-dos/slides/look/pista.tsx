// "La pista": the look of the A fondo reel on the year 2026 (2026-12-31), on the machinery of "La nave"
// (2026-11-11) and "La cantera" (2026-12-29). A running track at night in CSS 3D with two lanes, a post
// every third trading day of 2026: the near lane, in amber, the S&P 500 (weighted by size); the far lane,
// in green, the S&P 500 with every company weighing the same (its fund, RSP). Each post is as tall as the
// change since the close of 31 Dec 2025 (Yahoo Finance, data/track.json), over a glowing rail that marks
// the start (0 %). The track and the dust are drawing; every post and tower is a real figure.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, useVideoConfig } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./pista.css";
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
        <filter id="pi-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0" /></filter>
        <rect width="100%" height="100%" filter="url(#pi-grain)" />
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






// ---------------------------------------------------------------- the track

/** [date, S&P 500 %, RSP %]: change since the close of 31 Dec 2025 (S&P 500 6.845,50; RSP 191,56 $),
 * Yahoo Finance daily closes; the last, today's price at 18:06 Madrid (12:06 New York). Every third
 * trading day plus the days the script names (data/track.json). */
export const DAYS: [string, number, number][] = [["2025-12-31",0.0,-0.0],["2026-01-06",1.45,2.84],["2026-01-09",1.76,3.15],["2026-01-14",1.18,3.72],["2026-01-20",-0.71,2.36],["2026-01-23",1.02,3.76],["2026-01-28",1.94,3.5],["2026-02-02",1.91,3.94],["2026-02-05",-0.69,3.65],["2026-02-10",1.41,6.02],["2026-02-13",-0.14,5.9],["2026-02-19",0.24,6.05],["2026-02-24",0.65,6.21],["2026-02-27",0.49,7.0],["2026-03-04",0.35,5.91],["2026-03-09",-0.72,3.73],["2026-03-12",-2.53,1.03],["2026-03-17",-1.89,2.34],["2026-03-20",-4.95,-0.56],["2026-03-25",-3.7,0.67],["2026-03-30",-7.33,-1.82],["2026-04-02",-3.84,0.8],["2026-04-08",-0.92,3.34],["2026-04-13",0.6,3.8],["2026-04-16",2.86,4.74],["2026-04-21",3.19,5.74],["2026-04-24",4.67,5.47],["2026-04-29",4.24,4.62],["2026-05-04",5.19,5.26],["2026-05-07",7.18,6.25],["2026-05-12",8.11,6.39],["2026-05-15",8.22,5.22],["2026-05-20",8.58,6.41],["2026-05-26",9.84,8.39],["2026-05-29",10.73,9.02],["2026-06-03",10.35,9.23],["2026-06-08",8.18,8.38],["2026-06-11",8.02,9.5],["2026-06-16",9.73,10.76],["2026-06-22",9.16,9.42],["2026-06-25",7.48,10.54],["2026-06-30",9.55,11.07],["2026-07-06",10.11,12.24],["2026-07-09",10.2,11.45],["2026-07-14",10.2,11.43],["2026-07-17",8.94,11.39],["2026-07-22",9.55,11.04],["2026-07-27",8.29,12.33],["2026-07-30",8.65,12.43],["2026-08-04",13.02,14.97],["2026-08-07",13.32,14.89],["2026-08-12",13.19,15.41],["2026-08-17",13.14,15.26],["2026-08-20",11.62,14.99],["2026-08-25",12.15,15.77],["2026-08-28",12.65,15.21],["2026-09-02",11.99,14.12],["2026-09-08",12.1,13.14],["2026-09-11",11.85,12.17],["2026-09-16",10.32,10.82],["2026-09-21",13.43,11.03],["2026-09-24",12.54,9.76],["2026-09-29",12.06,9.37],["2026-10-02",12.81,9.49],["2026-10-06",14.22,10.84],["2026-10-07",13.97,9.94],["2026-10-12",14.05,11.29],["2026-10-15",13.13,12.24],["2026-10-20",12.67,12.69],["2026-10-23",11.37,13.04],["2026-10-28",13.13,13.5],["2026-11-02",10.17,14.84],["2026-11-04",12.32,16.58],["2026-11-05",7.42,13.21],["2026-11-10",9.87,15.31],["2026-11-13",10.46,15.45],["2026-11-18",6.98,12.46],["2026-11-23",5.72,11.1],["2026-11-27",6.6,14.0],["2026-12-02",8.12,14.65],["2026-12-07",5.51,13.69],["2026-12-10",2.94,10.8],["2026-12-15",0.7,8.29],["2026-12-18",6.66,12.26],["2026-12-23",7.79,12.79],["2026-12-29",8.0,13.48],["2026-12-31",5.8,11.15]];
export const SP = 30, PW = 20, H0 = 200, K = 20, YA = 110, YB = -150;
export const N = DAYS.length;
export const dx = (i: number) => (i - (N - 1) / 2) * SP;
export const idx = (date: string) => DAYS.findIndex((d) => d[0] === date);
/** A post's height for a change of `pct` per cent. */
export const hp = (pct: number) => H0 + pct * K;
export const OCT6 = idx("2026-10-06");

export const AMB = ["#fff1d6", "#ffb547", "#7a4506"] as const; // the S&P 500
export const AMB_D = ["#d9c6a4", "#8a6a38", "#2c1d08"] as const;
export const GRN = ["#c4ffe6", "#3ee6a0", "#0d5a3c"] as const; // every company the same
export const GRN_D = ["#a9d6c3", "#3f7a62", "#0b2a1f"] as const;
export const RED = ["#ffd9d4", "#ff6a5e", "#6a1410"] as const;
export const ICEC = ["#e6fbff", "#7fe3ff", "#0e4a5c"] as const;
export const VIO = ["#eadcff", "#9a6cff", "#2e1766"] as const;
export const faces = (c: readonly [string, string, string]) => ({ top: c[0], front: `linear-gradient(180deg, ${c[1]}, ${c[2]})`, side: `linear-gradient(180deg, ${c[2]}, #06080d)` });

/** The two lanes of posts. `upto`: how many stand (fractions grow); `from`/`to`: the lit stretch (the
 * rest dims by `dim`); `a`/`b`: opacity of each lane. */
export const Posts: React.FC<{ upto?: number; from?: number; to?: number; dim?: number; a?: number; b?: number }> = ({ upto = 999, from = 0, to = 999, dim = 0, a = 1, b = 1 }) => (
  <>
    {DAYS.map(([d, s, r], i) => {
      const g = clamp(upto - i);
      if (g <= 0) return null;
      const lit = i >= from && i <= to;
      const op = lit ? 1 : 1 - 0.7 * dim;
      return (
        <React.Fragment key={d}>
          {b > 0 && <Box x={dx(i) - PW / 2} y={YB} w={PW} d={60} h={hp(r) * ease(g)} opacity={op * b} faces={faces(lit ? GRN : GRN_D)} />}
          {a > 0 && <Box x={dx(i) - PW / 2} y={YA} w={PW} d={60} h={hp(s) * ease(g)} opacity={op * a} faces={faces(lit ? AMB : AMB_D)} glow={lit && dim > 0 ? "0 0 26px rgba(255,181,71,0.4)" : undefined} />}
        </React.Fragment>
      );
    })}
  </>
);

/** The track: two lanes on a dark infield, white lane lines, month marks, and the start rail at 0 %. */
export const Track: React.FC<{ rail?: number; children?: React.ReactNode }> = ({ rail = 1, children }) => {
  const L = N * SP + 200;
  return (
    <>
      <div className="face" style={{ left: -3200, top: -1800, width: 6400, height: 3600,
        background: [
          "radial-gradient(40% 40% at 50% 50%, rgba(255,181,71,0.08), transparent 75%)",
          `repeating-linear-gradient(90deg, rgba(200,220,255,0.05) 0 1.5px, transparent 1.5px 120px)`,
          "radial-gradient(60% 60% at 50% 50%, #101722, #04060b 100%)",
        ].join(", ") }} />
      {[YA, YB].map((y) => (
        <div key={y} className="face" style={{ left: -L / 2, top: y - 40, width: L, height: 140,
          background: "linear-gradient(180deg, rgba(255,255,255,0.55) 0 3px, #3a1f1a 3px calc(100% - 3px), rgba(255,255,255,0.55) calc(100% - 3px))" }} />
      ))}
      {MONTHS.map(([lab, d]) => { const i = DAYS.findIndex((x) => x[0] >= d); return i < 0 ? null : (
        <div key={d} className="face month" style={{ left: dx(i) - 10, top: YA + 120, width: 160, height: 50 }}>{lab}</div>); })}
      <div className="face" style={{ left: dx(N - 1) + 30, top: YB - 40, width: 14, height: YA - YB + 140,
        background: "repeating-linear-gradient(0deg, #fff 0 14px, #111 14px 28px)" }} />
      {rail > 0 && [YA, YB].map((y) => (
        <div key={`r${y}`} className="face" style={{ left: -L / 2, top: y + 26, width: L, height: 8, opacity: rail,
          background: "rgba(199,244,255,0.85)", boxShadow: "0 0 18px rgba(127,227,255,0.8)", transform: `translateZ(${H0}px)` }} />
      ))}
      {children}
    </>
  );
};
export const MONTHS: [string, string][] = [["ene", "2026-01-02"], ["abr", "2026-04-01"], ["jul", "2026-07-01"], ["oct", "2026-10-01"], ["dic", "2026-12-01"]];

/** A label in the world. */
export const Tag: React.FC<{ x: number; y?: number; z: number; tone?: "amb" | "grn" | "ice" | "red" | "vio"; opacity?: number; small?: boolean; children: React.ReactNode }> = ({ x, y = 0, z, tone = "amb", opacity = 1, small, children }) => (
  <Bill x={x} y={y} z={z} opacity={opacity}><div className={`dtag ${tone}${small ? " sm" : ""}`}>{children}</div></Bill>
);
/** The label over a day's post, on the S&P 500 lane ("a") or the equal-weight one ("b"). */
export const DayTag: React.FC<{ date: string; on?: "a" | "b"; tone?: "amb" | "grn" | "ice" | "red" | "vio"; opacity?: number; small?: boolean; lift?: number; children: React.ReactNode }> = ({ date, on = "a", lift = 24, ...rest }) => {
  const i = idx(date), d = DAYS[i];
  return <Tag x={dx(i)} y={(on === "a" ? YA : YB) + 30} z={hp(on === "a" ? d[1] : d[2]) + lift} {...rest} />;
};

/** Specks of light in the air: drawing, it says nothing. Moved from the frame. */
export const Dust: React.FC<{ n?: number }> = ({ n = 40 }) => {
  const film = useFilmSeconds();
  const { width, height } = useVideoConfig();
  return (
    <div className="dust">
      {Array.from({ length: n }, (_, i) => {
        const s = 2 + hash(i, 1) * 3, v = 8 + hash(i, 2) * 20;
        const y = ((hash(i, 3) * height - film * v) % (height + 40) + height + 40) % (height + 40) - 20;
        const x = (hash(i, 4) * width + Math.sin(film * 0.4 + i) * 24 + width) % width;
        return <i key={i} style={{ left: x, top: y, width: s, height: s, opacity: 0.12 + hash(i, 5) * 0.3 }} />;
      })}
    </div>
  );
};

/** The podium in the infield, past the finish: a tower per sector, as tall as its change in 2026
 * (TK px a point). */
export const TK = 13, TX = 1700;
export const Tower: React.FC<{ x: number; y?: number; pct: number; grow?: number; c: readonly [string, string, string]; glow?: string }> = ({ x, y = -90, pct, grow = 1, c, glow }) => (
  <Box x={x} y={y} w={130} d={130} h={Math.max(pct, 0) * TK * ease(grow)} faces={faces(c)} glow={glow} />
);
