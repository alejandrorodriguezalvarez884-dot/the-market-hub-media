// "La obra": the look of the A fondo reel on Oracle's results (2026-12-15), on the machinery of
// "La nave" (2026-11-11) and "La pila" (2026-12-10). A building site at night in CSS 3D with three
// places the camera travels between: Oracle's year as a row of weekly closing pillars (Yahoo
// Finance, read at 18:06 Madrid), its signed contracts (RPO) against a quarter's revenue, and the
// site itself: a tower of 1,000-million slabs of what it invested in the quarter against what its
// business left it, and the money raised to pay for it (Oracle's results of 14 Dec 2026).
// Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, useVideoConfig } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./obra.css";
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
        <filter id="ob-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0" /></filter>
        <rect width="100%" height="100%" filter="url(#ob-grain)" />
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
export const Head: React.FC<{ kick?: React.ReactNode; tone?: "amber" | "up" | "gold" | "violet"; style?: React.CSSProperties; children: React.ReactNode }> = ({ kick, tone, style, children }) => {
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




// ---------------------------------------------------------------- the stack

// ---------------------------------------------------------------- the site

export const AMB = ["#ffe2b0", "#ffb547", "#8a4f0a"] as const;
export const GRN = ["#c4ffe6", "#3ee6a0", "#0d5a3c"] as const;
export const ICEC = ["#d9f7ff", "#5fc9ee", "#13506a"] as const;
export const RED = ["#ffc4bd", "#ff6a5e", "#6a1a14"] as const;
export const VIO = ["#eadcff", "#9a6cff", "#33206a"] as const;
export const GREY = ["#dfe6f0", "#7d8796", "#2a313c"] as const;
export const faces = (c: readonly [string, string, string]) => ({ top: c[0], front: `linear-gradient(180deg, ${c[1]}, ${c[2]})`, side: `linear-gradient(180deg, ${c[2]}, #06080d)` });

/** Oracle (ORCL), a closing price about every week from 15 Dec 2025 (every fifth session), with
 * the year's highest close (248.15 $, 1 Jun 2026), Monday 14 Dec (98.60 $) and today at 18:06
 * Madrid (109.04 $). Yahoo Finance. */
export const YEAR = [184.92, 198.38, 197.21, 192.84, 193.61, 178.18, 169.01, 136.48, 156.48, 148.08, 145.4, 152.96, 155.11, 149.68, 139.66, 145.54, 155.62, 177.58, 172.96, 180.29, 193.84, 186.61, 193.06, 248.15, 205.81, 188.33, 157.53, 142.5, 144.22, 124.21, 120.04, 127.56, 143.47, 156.22, 142.07, 151.94, 154.04, 150.28, 147.61, 137.1, 142.3, 141.4, 128.23, 126.16, 130.67, 116.1, 125.35, 101.19, 110.44, 94.8, 98.6, 109.04];
export const PEAK_I = 23, PEAK = 248.15, PREV = 98.6, NOW = 109.04;
export const YX0 = -2300, YW = 30, YK = 2.6;
export const yx = (i: number) => YX0 + i * YW;
export const yz = (v: number) => v * YK;

/** The year: a pillar a week. `upto`: how many stand; the last one (today) is green. */
export const Year: React.FC<{ upto?: number; opacity?: number; peak?: number }> = ({ upto = 99, opacity = 1, peak = 0 }) => (
  <>
    {YEAR.map((v, i) => {
      const g = clamp(upto - i);
      if (g <= 0) return null;
      const last = i === YEAR.length - 1;
      const c = last ? GRN : i === PEAK_I && peak > 0 ? ICEC : AMB;
      return <Box key={i} x={yx(i) - 11} y={-11} w={22} d={22} h={Math.max(0.01, yz(v) * ease(g))} opacity={opacity} faces={faces(c)} />;
    })}
  </>
);

/** Signed contracts still to be delivered (RPO, 638 bn $) and the quarter's revenue (22.1 bn $),
 * as two blocks on the same base, their height to scale. */
export const RPO = 638, REV = 22.089, CK = 1.15, CX = 250, CW = 200;
export const Contracts: React.FC<{ grow?: [number, number]; opacity?: number }> = ({ grow = [1, 1], opacity = 1 }) => (
  <>
    <Box x={CX - CW / 2} y={-CW / 2} w={CW} d={CW} h={Math.max(0.01, REV * CK * ease(grow[0]))} opacity={opacity} faces={faces(GRN)} />
    <Box x={CX + 160} y={-CW / 2} w={CW} d={CW} h={Math.max(0.01, RPO * CK * ease(grow[1]))} opacity={opacity * 0.92} faces={faces(ICEC)}
      front={<div className="ribs" />} />
  </>
);

/** The site: slabs of 1,000 million dollars. Invested in the quarter (capex, 30.8), what the
 * business left (operating cash flow, 6.4), and the money raised (10 in notes, 10 in shares). */
export const CAPEX = 30.825, OCF = 6.407, DEBT = 10, SHARES = 10, SLAB = 20, BX = 900, BW = 170;
/** A stack of `n` slabs (n may end in a part slab) at (x, 0), raised `z0`; `fill` 0 to 1. */
export const Slabs: React.FC<{ x: number; n: number; z0?: number; fill?: number; c: readonly [string, string, string]; opacity?: number }> = ({ x, n, z0 = 0, fill = 1, c, opacity = 1 }) => {
  const built = n * clamp(fill);
  const out: React.ReactNode[] = [];
  for (let j = 0; j < Math.ceil(built); j++) {
    const part = Math.min(1, built - j);
    out.push(<Box key={j} x={x - BW / 2} y={-BW / 2} z={z0 + j * SLAB} w={BW} d={BW} h={Math.max(0.01, SLAB * part - 2)} opacity={opacity} faces={faces(c)} />);
  }
  return <>{out}</>;
};
/** The outline of a stack that is not there: the money that is missing. */
export const Ghost: React.FC<{ x: number; n: number; z0?: number; opacity?: number }> = ({ x, n, z0 = 0, opacity = 1 }) => (
  <Box x={x - BW / 2 - 4} y={-BW / 2 - 4} z={z0} w={BW + 8} d={BW + 8} h={n * SLAB} opacity={0.28 * opacity}
    faces={{ top: "rgba(255,106,94,0.6)", front: "repeating-linear-gradient(135deg, rgba(255,106,94,0.75) 0 6px, rgba(255,106,94,0.12) 6px 22px)", side: "rgba(255,106,94,0.35)" }} />
);
/** The whole site: `cap` and `ocf` how much of each tower stands, `gap` the missing part's outline,
 * `debt` and `eq` how much of the raised money has come in, on top of the cash tower. */
export const Site: React.FC<{ cap?: number; ocf?: number; gap?: number; debt?: number; eq?: number; opacity?: number }> = ({ cap = 1, ocf = 1, gap = 0, debt = 0, eq = 0, opacity = 1 }) => (
  <>
    <Slabs x={BX} n={CAPEX} fill={cap} c={AMB} opacity={opacity} />
    <Slabs x={BX + 260} n={OCF} fill={ocf} c={GRN} opacity={opacity} />
    {debt > 0 && <Slabs x={BX + 260} n={DEBT} z0={OCF * SLAB} fill={debt} c={ICEC} opacity={opacity} />}
    {eq > 0 && <Slabs x={BX + 260} n={SHARES} z0={(OCF + DEBT) * SLAB} fill={eq} c={VIO} opacity={opacity} />}
    {gap > 0 && <Ghost x={BX + 260} n={CAPEX - OCF} z0={OCF * SLAB} opacity={gap * opacity} />}
    <Crane opacity={opacity} />
  </>
);
/** A crane over the site: drawing only, no figure in it. */
const Crane: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => {
  const film = useFilmSeconds();
  const sw = Math.sin(film * 0.25) * 4;
  return (
    <>
      <Box x={BX + 470} y={-14} w={28} d={28} h={820} opacity={opacity * 0.85} faces={{ top: "#ffd27a", front: "repeating-linear-gradient(0deg, #d99a2b 0 4px, transparent 4px 46px), linear-gradient(90deg, rgba(217,154,43,0.5), rgba(217,154,43,0.2))", side: "rgba(120,80,20,0.6)" }} />
      <div className="face" style={{ left: BX + 484 - 520, top: -8, width: 700, height: 16, opacity: opacity * 0.8, transformOrigin: "520px 8px",
        transform: `translateZ(820px) rotateZ(${sw.toFixed(2)}deg)`, background: "repeating-linear-gradient(90deg, #d99a2b 0 5px, transparent 5px 30px), rgba(217,154,43,0.35)" }} />
    </>
  );
};

/** The whole floor and what stands on it. */
export const Ground: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <>
    <Floor cx={-600} cy={0} w={4200} d={1500} />
    {children}
  </>
);

/** A label in the world. */
export const Tag: React.FC<{ x: number; y?: number; z: number; tone?: "amb" | "grn" | "ice" | "red" | "vio"; opacity?: number; children: React.ReactNode }> = ({ x, y = 0, z, tone = "amb", opacity = 1, children }) => (
  <Bill x={x} y={y} z={z} opacity={opacity}><div className={`dtag ${tone}`}>{children}</div></Bill>
);
