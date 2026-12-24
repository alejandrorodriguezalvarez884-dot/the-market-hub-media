// "La nevada": the look of the A fondo reel on the Santa Claus rally (2026-12-24), on the machinery
// of "La nave" (2026-11-11) and "El calendario" (2026-12-22). A snowed field at night in CSS 3D, a
// row a decade and a pillar a year from 1950 to 2025: each pillar as tall as what the S&P 500 did in
// that year's seven Christmas sessions (green up, red down; Yahoo Finance closes, computed here in
// data/santa.json), this year's window lit in amber, and two piles of cubes, one a year, for what the
// following year did after a Christmas that failed and after one that came. The snow and the floor
// are drawing; every pillar and cube is a real figure. Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, useVideoConfig } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./nieve.css";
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
  const cold = `radial-gradient(70% 40% at ${50 + Math.sin(film * 0.3) * 6}% 72%, rgba(255,150,60,0.07), transparent 70%)`;
  return (
    <AbsoluteFill className={`mp${width > height ? " wide" : ""}`}>
      <div className="world">{world}</div>
      <div className="haze" style={{ background: [top, bottom, cold].join(", ") }} />
      <svg className="grain" width="100%" height="100%">
        <filter id="nv-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0" /></filter>
        <rect width="100%" height="100%" filter="url(#nv-grain)" />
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





// ---------------------------------------------------------------- the snowed field

export const GRN = ["#c4ffe6", "#3ee6a0", "#0d5a3c"] as const;
export const RED = ["#ffc4bd", "#ff6a5e", "#6a1a14"] as const;
export const AMB = ["#ffe2b0", "#ffb547", "#8a4f0a"] as const;
export const SNOW = ["#ffffff", "#cfe0f2", "#5d7186"] as const;
export const faces = (c: readonly [string, string, string]) => ({ top: c[0], front: `linear-gradient(180deg, ${c[1]}, ${c[2]})`, side: `linear-gradient(180deg, ${c[2]}, #06080d)` });

/** The S&P 500 in the seven Christmas sessions of each year (the last five of the year and the first
 * two of the next), in %: from the close before them to the close of the second session of the new
 * year. Yahoo Finance daily closes, computed here (data/santa.json). */
export const YEARS: [number, number][] = [
  [1950, 3.55], [1951, 1.57], [1952, 1.79], [1953, 1.66], [1954, 2.97], [1955, -0.9], [1956, 1.15], [1957, 3.52],
  [1958, 3.63], [1959, 2.43], [1960, 1.69], [1961, 0.38], [1962, 1.72], [1963, 2.29], [1964, 0.57], [1965, 0.08],
  [1966, -1.4], [1967, 0.3], [1968, -1.16], [1969, 3.58], [1970, 1.89], [1971, 1.34], [1972, 3.12], [1973, 6.69],
  [1974, 7.2], [1975, 4.34], [1976, 0.82], [1977, -0.3], [1978, 3.26], [1979, -2.2], [1980, 1.97], [1981, -1.85],
  [1982, 1.17], [1983, 1.99], [1984, -0.57], [1985, 1.11], [1986, 2.37], [1987, 2.16], [1988, 0.92], [1989, 4.05],
  [1990, -2.97], [1991, 5.68], [1992, -1.07], [1993, -0.1], [1994, 0.22], [1995, 1.77], [1996, 0.15], [1997, 4.04],
  [1998, 1.32], [1999, -4.04], [2000, 5.7], [2001, 1.78], [2002, 1.25], [2003, 2.39], [2004, -1.82], [2005, 0.42],
  [2006, 0.003], [2007, -2.51], [2008, 7.45], [2009, 1.42], [2010, 1.07], [2011, 1.86], [2012, 2.04], [2013, 0.18],
  [2014, -2.96], [2015, -2.3], [2016, 0.43], [2017, 1.06], [2018, 1.29], [2019, 0.34], [2020, 1.0], [2021, 1.43],
  [2022, 0.8], [2023, -0.88], [2024, -0.53], [2025, -0.11],
];
/** This year's window, open since today: S&P 500 7,434.91 at 18:06 Madrid against 7,378.44 on the 23rd. */
export const TODAY = 0.77;

export const GX = 150, GY = 190, PW = 84, K = 52;
/** Where a year stands: a row a decade (1950s at the back), a column a year of the decade. */
export const gx = (year: number) => ((year % 10) - 4.5) * GX;
export const gy = (year: number) => (Math.floor(year / 10) - 198.5) * GY;
export const gz = (pct: number) => Math.max(5, Math.abs(pct) * K);

/** The pillars: `upto` years since 1950 stand (fractions grow); `only` lights some years and dims the rest. */
export const Pillars: React.FC<{ upto?: number; only?: number[]; dim?: number; today?: number }> = ({ upto = 999, only, dim = 0, today = 1 }) => (
  <>
    {YEARS.map(([y, v], i) => {
      const g = clamp(upto - i);
      if (g <= 0) return null;
      const lit = !only || only.includes(y);
      return <Box key={y} x={gx(y) - PW / 2} y={gy(y) - PW / 2} w={PW} d={PW} h={gz(v) * ease(g)} opacity={lit ? 1 : 1 - 0.7 * dim} faces={faces(v > 0 ? GRN : RED)} />;
    })}
    {today > 0 && <Box x={gx(2026) - PW / 2} y={gy(2026) - PW / 2} w={PW} d={PW} h={gz(TODAY) * ease(today)} faces={faces(AMB)} glow="0 0 60px rgba(255,181,71,0.6)" />}
  </>
);

/** The decades written on the snow, at the head of each row. */
export const Decades: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => (
  <>
    {[1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020].map((d) => (
      <div key={d} className="face decade" style={{ left: gx(d) - GX * 1.55, top: gy(d) - 30, width: 150, height: 60, opacity }}>{d}s</div>
    ))}
  </>
);

/** The two piles: what the following year did, a cube a year. After the 17 Christmases that failed
 * (with a whole year after), 12 years up and 5 down; after the 58 that came, 43 up and 15 down
 * (data/santa.json). */
export const PILES = [
  { up: 12, down: 5, x: 1150, cols: 3, lab: "Tras una Navidad en rojo" },
  { up: 43, down: 15, x: 1650, cols: 4, lab: "Tras una Navidad en verde" },
];
export const CU = 56;
export const Piles: React.FC<{ grow?: number; second?: number; opacity?: number }> = ({ grow = 1, second = 1, opacity = 1 }) => (
  <>
    {PILES.map((p, k) => {
      const g = k === 0 ? grow : second;
      const n = p.up + p.down;
      const per = p.cols * p.cols;
      return Array.from({ length: n }, (_, i) => {
        const show = clamp(g * n - i);
        if (show <= 0) return null;
        const layer = Math.floor(i / per), r = i % per;
        const cx = p.x + (r % p.cols) * CU - (p.cols * CU) / 2, cy = Math.floor(r / p.cols) * CU - (p.cols * CU) / 2;
        // the years that went down are the top of the pile, laid last
        const c = i < p.up ? GRN : RED;
        return <Box key={`${k}-${i}`} x={cx + 2} y={cy + 2} z={layer * CU + (1 - ease(show)) * 120} w={CU - 4} d={CU - 4} h={CU - 4} opacity={opacity * clamp(show * 2)} faces={faces(c)} />;
      });
    })}
  </>
);
export const pileTop = (k: number) => { const p = PILES[k]; return Math.ceil((p.up + p.down) / (p.cols * p.cols)) * CU; };

/** The snowed floor, and what stands on it. */
export const Ground: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <>
    <div className="face" style={{ left: -2600, top: -1500, width: 5200, height: 3000,
      background: [
        "radial-gradient(45% 50% at 40% 50%, rgba(255,255,255,0.10), transparent 75%)",
        `repeating-linear-gradient(0deg, rgba(200,225,255,0.07) 0 1.5px, transparent 1.5px ${GY}px)`,
        "radial-gradient(60% 60% at 45% 50%, #1b2638, #070a12 100%)",
      ].join(", ") }} />
    {children}
  </>
);

/** A label in the world. */
export const Tag: React.FC<{ x: number; y?: number; z: number; tone?: "amb" | "grn" | "ice" | "red"; opacity?: number; small?: boolean; children: React.ReactNode }> = ({ x, y = 0, z, tone = "amb", opacity = 1, small, children }) => (
  <Bill x={x} y={y} z={z} opacity={opacity}><div className={`dtag ${tone}${small ? " sm" : ""}`}>{children}</div></Bill>
);
/** The label over a year's pillar. */
export const YearTag: React.FC<{ year: number; tone?: "amb" | "grn" | "ice" | "red"; opacity?: number; children: React.ReactNode }> = ({ year, ...rest }) => {
  const v = year === 2026 ? TODAY : (YEARS.find(([y]) => y === year)?.[1] ?? 0);
  return <Tag x={gx(year)} y={gy(year)} z={gz(v) + 24} {...rest} />;
};

/** Snow falling over the world: drawing, it says nothing. Moved from the frame. */
export const Snow: React.FC<{ n?: number }> = ({ n = 70 }) => {
  const film = useFilmSeconds();
  const { width, height } = useVideoConfig();
  return (
    <div className="snow">
      {Array.from({ length: n }, (_, i) => {
        const s = 2 + hash(i, 1) * 5, v = 40 + hash(i, 2) * 70;
        const y = ((hash(i, 3) * height + film * v) % (height + 40)) - 20;
        const x = (hash(i, 4) * width + Math.sin(film * 0.6 + i) * 18 + width) % width;
        return <i key={i} style={{ left: x, top: y, width: s, height: s, opacity: 0.25 + hash(i, 5) * 0.5 }} />;
      })}
    </div>
  );
};
