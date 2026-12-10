// "La pila": the look of the A fondo reel on Broadcom's results (2026-12-10), on the machinery of
// "La nave" (2026-11-11) and "La presa" (2026-12-08). A floor at night in CSS 3D with three places
// the camera travels between: today's session of Broadcom as a ribbon of 5-minute pillars (Yahoo
// Finance, read at 18:07 Madrid), its AI chip revenue as three pillars (Broadcom's 8-K of 9 Dec
// 2026), and two towers that each reach the share price, built of slabs of one year of adjusted
// profit per share: 50.7 slabs at the end of 2025 and 27.9 today. Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, useVideoConfig } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./pila.css";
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
        <filter id="pr-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0" /></filter>
        <rect width="100%" height="100%" filter="url(#pr-grain)" />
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

export const AMB = ["#ffe2b0", "#ffb547", "#8a4f0a"] as const;
export const GRN = ["#c4ffe6", "#3ee6a0", "#0d5a3c"] as const;
export const ICEC = ["#d9f7ff", "#5fc9ee", "#13506a"] as const;
const faces = (c: readonly [string, string, string]) => ({ top: c[0], front: `linear-gradient(180deg, ${c[1]}, ${c[2]})`, side: `linear-gradient(180deg, ${c[2]}, #06080d)` });

/** Broadcom (AVGO), 5-minute closes of 10 Dec 2026 from 15:30 to 18:07 Madrid (Yahoo Finance). */
export const SESSION = [331.62, 337.0, 339.89, 342.55, 343.17, 342.21, 337.0, 333.6, 332.29, 330.62, 327.87, 329.83, 327.51, 329.18, 330.27, 330.18, 328.64, 326.19, 326.89, 327.46, 329.52, 328.25, 327.67, 329.64, 328.45, 328.61, 326.91, 326.99, 328.08, 326.7, 327.14, 327.62, 327.38];
export const PREV = 316.37, HIGH = 345.7, NOW = 327.38;
export const SX0 = -1900, SW = 26, SK = 14, SBASE = 300;
export const sx = (i: number) => SX0 + i * SW;
export const sz = (v: number) => (v - SBASE) * SK;

/** The session: a pillar per five minutes over a sheet at yesterday's close. `upto`: how many stand. */
export const Session: React.FC<{ upto?: number; opacity?: number }> = ({ upto = 99, opacity = 1 }) => (
  <>
    <div className="face" style={{ left: SX0 - 40, top: -60, width: SESSION.length * SW + 80, height: 120, opacity: 0.55 * opacity,
      transform: `translateZ(${sz(PREV).toFixed(2)}px)`, background: "linear-gradient(90deg, rgba(127,227,255,0.18), rgba(127,227,255,0.06))", boxShadow: "inset 0 0 0 2px rgba(127,227,255,0.45)" }} />
    {SESSION.map((v, i) => {
      const g = clamp(upto - i);
      if (g <= 0) return null;
      return <Box key={i} x={sx(i) - 9} y={-9} w={18} d={18} h={Math.max(0.01, sz(v) * ease(g))} opacity={opacity} faces={faces(v >= 335 ? GRN : AMB)} />;
    })}
  </>
);

/** AI semiconductor revenue, billions of dollars: Q4 FY2025 (22.3 / 3.45, from the +245 %),
 * Q4 FY2026 and the guidance for Q1 FY2027 (Broadcom, 8-K of 9 Dec 2026). */
export const AI = [6.46, 22.3, 26.0];
export const AX = [-560, -380, -200], AK = 26;
export const Chips: React.FC<{ grow?: number[]; opacity?: number }> = ({ grow = [1, 1, 1], opacity = 1 }) => (
  <>
    {AI.map((v, i) => (
      <Box key={i} x={AX[i] - 55} y={-55} w={110} d={110} h={Math.max(0.01, v * AK * ease(grow[i] ?? 1))} opacity={opacity * (i === 2 ? 0.45 : 1)} faces={faces(i === 0 ? ICEC : GRN)} />
    ))}
  </>
);

/** Adjusted (non-GAAP) diluted profit per share of fiscal 2025 and 2026, and the share price at the
 * end of 2025 and today at 18:07 Madrid: the tower is the price, each slab one year of profit. */
export const EPS = [6.82, 11.72], PRICE = [346.1, NOW], KX = [430, 760], KK = 2.6, KW = 150;
export const years = (i: number) => PRICE[i] / EPS[i];
/** The two towers. `fill`: 0 to 1, how much of each is built; `ghost`: the outline of the price. */
export const Stacks: React.FC<{ fill?: [number, number]; ghost?: number; opacity?: number }> = ({ fill = [1, 1], ghost = 0, opacity = 1 }) => (
  <>
    {[0, 1].map((k) => {
      const n = years(k), slab = EPS[k] * KK, built = n * clamp(fill[k]);
      const out: React.ReactNode[] = [];
      for (let j = 0; j < Math.ceil(built); j++) {
        const part = Math.min(1, built - j);
        out.push(<Box key={`${k}-${j}`} x={KX[k] - KW / 2} y={-KW / 2} z={j * slab} w={KW} d={KW} h={Math.max(0.01, slab * part - 2)} opacity={opacity} faces={faces(k === 0 ? AMB : GRN)} />);
      }
      return (
        <React.Fragment key={k}>
          {ghost > 0 && <Box x={KX[k] - KW / 2 - 6} y={-KW / 2 - 6} w={KW + 12} d={KW + 12} h={PRICE[k] * KK} opacity={0.16 * ghost * opacity}
            faces={{ top: "rgba(220,235,255,0.9)", front: "rgba(200,220,255,0.55)", side: "rgba(160,190,230,0.45)" }} />}
          {out}
        </React.Fragment>
      );
    })}
  </>
);

/** The whole floor and what stands on it. */
export const Ground: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <>
    <Floor cx={-450} cy={0} w={3600} d={1400} />
    {children}
  </>
);

/** A label in the world. */
export const Tag: React.FC<{ x: number; y?: number; z: number; tone?: "amb" | "grn" | "ice"; opacity?: number; children: React.ReactNode }> = ({ x, y = 0, z, tone = "amb", opacity = 1, children }) => (
  <Bill x={x} y={y} z={z} opacity={opacity}><div className={`dtag ${tone}`}>{children}</div></Bill>
);
