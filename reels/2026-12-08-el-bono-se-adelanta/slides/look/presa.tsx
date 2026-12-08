// "La presa": the look of the A fondo reel on the Fed and the 10-year bond (2026-12-08), on the
// machinery of "La nave" (2026-11-11) and "El estrecho" (2026-12-01). The world is a reservoir at
// night in CSS 3D, one week per step from January to 8 December 2026. The water level is the top of
// the Fed's target range (FRED, DFEDTARU: 3.75 % until 16 September, 4.00 % after). On the far row
// stand the 10-year Treasury yields (^TNX), on the near row the 3-month bill (^IRX): the last close
// of each week, from Yahoo Finance (data/weekly.json; 8 Dec at 17:52 Madrid). Heights start at 3 %,
// as the gauge at the end of the dam says. Everything that moves is moved from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, useVideoConfig } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./presa.css";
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



// ---------------------------------------------------------------- the reservoir

export const BOND = ["#ffe2b0", "#ffb547", "#8a4f0a"] as const;
export const BILL = ["#d9f7ff", "#5fc9ee", "#13506a"] as const;
export const DATES = ["2026-01-02", "2026-01-09", "2026-01-16", "2026-01-23", "2026-01-30", "2026-02-06", "2026-02-13", "2026-02-20", "2026-02-27", "2026-03-06", "2026-03-13", "2026-03-20", "2026-03-27", "2026-04-02", "2026-04-10", "2026-04-17", "2026-04-24", "2026-05-01", "2026-05-08", "2026-05-15", "2026-05-22", "2026-05-29", "2026-06-05", "2026-06-12", "2026-06-18", "2026-06-26", "2026-07-02", "2026-07-10", "2026-07-17", "2026-07-24", "2026-07-31", "2026-08-07", "2026-08-14", "2026-08-21", "2026-08-28", "2026-09-04", "2026-09-11", "2026-09-18", "2026-09-25", "2026-10-02", "2026-10-09", "2026-10-16", "2026-10-23", "2026-10-30", "2026-11-06", "2026-11-13", "2026-11-20", "2026-11-27", "2026-12-04", "2026-12-08"];
/** 10-year Treasury yield, %, last close of each week (8 Dec: 4.987 at 17:52 Madrid). */
export const TNX = [4.187, 4.171, 4.231, 4.239, 4.241, 4.206, 4.056, 4.086, 3.962, 4.133, 4.285, 4.391, 4.44, 4.313, 4.317, 4.246, 4.31, 4.378, 4.364, 4.595, 4.558, 4.453, 4.536, 4.487, 4.451, 4.372, 4.485, 4.569, 4.541, 4.679, 4.745, 4.66, 4.696, 4.738, 4.72, 4.784, 4.975, 4.998, 5.184, 5.277, 5.244, 5.098, 4.988, 4.929, 4.859, 5.154, 4.912, 4.936, 5.022, 4.987];
/** 3-month bill, %, last close of each week (8 Dec: 4.247 at 17:52 Madrid). */
export const IRX = [3.533, 3.513, 3.557, 3.582, 3.572, 3.59, 3.593, 3.595, 3.578, 3.57, 3.603, 3.618, 3.607, 3.607, 3.593, 3.6, 3.593, 3.575, 3.595, 3.588, 3.585, 3.588, 3.625, 3.618, 3.658, 3.663, 3.668, 3.695, 3.707, 3.805, 3.682, 3.71, 3.697, 3.71, 3.73, 3.757, 3.913, 3.978, 4.07, 3.993, 4.057, 4.07, 4.032, 3.973, 4.0, 4.122, 4.122, 4.153, 4.218, 4.247];
/** Top of the Fed's target range, %, each week (raised from 3.75 to 4.00 on 16-17 Sep 2026). */
export const FED = DATES.map((d) => (d >= "2026-09-17" ? 4.0 : 3.75));
/** 30 px a week, the week of 8 Dec at x = 0; 170 px a point over 3 %. */
export const WX = 30, Z = 170, BASE = 3, YB = -120, YL = 120, PW = 22;
export const wx = (i: number) => (i - (TNX.length - 1)) * WX;
export const zof = (v: number) => (v - BASE) * Z;
export const WEEK = (d: string) => DATES.indexOf(d);
export const HIKE = DATES.findIndex((d) => d >= "2026-09-17");

/** The lake bed, the water at the Fed's ceiling (a step up in September), and the gauge. */
const Lake: React.FC<{ water: number }> = ({ water }) => {
  const film = useFilmSeconds();
  const x0 = wx(0) - 200, xh = wx(HIKE) - WX / 2, x1 = 260;
  const sheet = (l: number, r: number, v: number, k: string) => (
    <div key={k} className="face" style={{ left: l, top: -320, width: r - l, height: 640, opacity: water,
      transform: `translateZ(${zof(v).toFixed(2)}px)`,
      background: [
        `repeating-linear-gradient(${(14 + Math.sin(film * 0.5) * 2).toFixed(2)}deg, rgba(170,255,235,0.07) 0 2px, transparent 2px 44px)`,
        "linear-gradient(180deg, rgba(40,150,140,0.30), rgba(20,110,120,0.22))"].join(", "),
      boxShadow: "inset 0 0 0 2px rgba(150,255,230,0.30)" }} />
  );
  return (
    <>
      <div className="face" style={{ left: x0, top: -320, width: x1 - x0, height: 640,
        background: [
          "repeating-linear-gradient(0deg, rgba(150,200,255,0.08) 0 1.5px, transparent 1.5px 60px)",
          "repeating-linear-gradient(90deg, rgba(150,200,255,0.08) 0 1.5px, transparent 1.5px 60px)",
          "radial-gradient(60% 60% at 60% 50%, #0b1622, #04060b 100%)"].join(", ") }} />
      {sheet(x0, xh, 3.75, "a")}
      {sheet(xh, x1, 4.0, "b")}
      {/* the gauge: a post at the end of the dam, a tick a point */}
      <Box x={150} y={-20} w={14} d={14} h={zof(5.6)} faces={{ top: "#e8eef6", front: "linear-gradient(180deg, #e8eef6, #6d7684)", side: "#4a525e" }} />
      {[3, 4, 5].map((v) => (
        <Bill key={v} x={200} y={-13} z={zof(v)} anchor="middle"><div className="tick">{v} %</div></Bill>
      ))}
    </>
  );
};

/** The two rows of pillars. `upto`: how many weeks stand (may be fractional); `bond`/`bill`:
 * opacity; `lit`: weeks [from, to] drawn bright, the rest dimmed (none: all bright). */
export const Dam: React.FC<{ upto?: number; bond?: number; bill?: number; water?: number; lit?: [number, number] }> = ({ upto = 99, bond = 1, bill = 1, water = 1, lit }) => (
  <>
    <Lake water={water} />
    {TNX.map((v, i) => {
      const g = clamp(upto - i);
      if (g <= 0) return null;
      const on = !lit || (i >= lit[0] && i <= lit[1]);
      return (
        <React.Fragment key={i}>
          {bond > 0 && <Box x={wx(i) - PW / 2} y={YB - PW / 2} w={PW} d={PW} h={Math.max(0.01, zof(v) * ease(g))} opacity={bond * (on ? 1 : 0.3)}
            faces={{ top: BOND[0], front: `linear-gradient(180deg, ${BOND[1]}, ${BOND[2]})`, side: `linear-gradient(180deg, ${BOND[2]}, #06080d)` }} />}
          {bill > 0 && <Box x={wx(i) - PW / 2} y={YL - PW / 2} w={PW} d={PW} h={Math.max(0.01, zof(IRX[i]) * ease(g))} opacity={bill * (on ? 1 : 0.3)}
            faces={{ top: BILL[0], front: `linear-gradient(180deg, ${BILL[1]}, ${BILL[2]})`, side: `linear-gradient(180deg, ${BILL[2]}, #06080d)` }} />}
        </React.Fragment>
      );
    })}
    {([["ene", "2026-01-02"], ["mar", "2026-03-06"], ["may", "2026-05-01"], ["jul", "2026-07-02"], ["sep", "2026-09-04"], ["nov", "2026-11-06"]] as const).map(([l, d]) => (
      <Bill key={l} x={wx(WEEK(d))} y={0} z={2} anchor="middle"><div className="gmark">{l}</div></Bill>
    ))}
  </>
);

/** A label over the pillar of week `i` of a row. */
export const Over: React.FC<{ i: number; row: "bond" | "bill"; opacity?: number; children: React.ReactNode }> = ({ i, row, opacity = 1, children }) => (
  <Bill x={wx(i)} y={row === "bond" ? YB : YL} z={zof(row === "bond" ? TNX[i] : IRX[i]) + 18} opacity={opacity}>
    <div className={`dtag${row === "bill" ? " bill" : ""}`}>{children}</div>
  </Bill>
);
