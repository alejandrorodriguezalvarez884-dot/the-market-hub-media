// "El estrecho": the look of the A fondo reel on Hormuz and the stock market (2026-12-01), on the
// machinery of "La nave" (2026-11-11) and "La avenida" (2026-11-26). The world is a channel of night
// sea in CSS 3D, one week per step from January to 1 December 2026. On the north bank the oil rises
// out of the water: a pillar per week, as tall as the last close of the week of the WTI future
// (CL=F). On the south bank the S&P 500 sinks under the surface: a pillar per week, as deep as the
// index then stood under its highest close so far (^GSPC). Yahoo Finance, data/weekly.json. Three
// tankers sail out of the channel at its end. Everything that moves is moved from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, useVideoConfig } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./estrecho.css";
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
        <filter id="es-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0" /></filter>
        <rect width="100%" height="100%" filter="url(#es-grain)" />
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


// ---------------------------------------------------------------- the channel

export const OIL = ["#ffe2b0", "#ffb547", "#8a4f0a"] as const;
export const ICEC = ["#d9f7ff", "#5fc9ee", "#13506a"] as const;
export const DATES = ["2026-01-02","2026-01-09","2026-01-16","2026-01-23","2026-01-30","2026-02-06","2026-02-13","2026-02-20","2026-02-27","2026-03-06","2026-03-13","2026-03-20","2026-03-27","2026-04-02","2026-04-10","2026-04-17","2026-04-24","2026-05-01","2026-05-08","2026-05-15","2026-05-22","2026-05-29","2026-06-05","2026-06-12","2026-06-18","2026-06-26","2026-07-02","2026-07-10","2026-07-17","2026-07-24","2026-07-31","2026-08-07","2026-08-14","2026-08-21","2026-08-28","2026-09-04","2026-09-11","2026-09-18","2026-09-25","2026-10-02","2026-10-09","2026-10-16","2026-10-23","2026-10-30","2026-11-06","2026-11-13","2026-11-20","2026-11-27","2026-12-01"];
/** WTI, last close of each week, $ (1 Dec: 86.50 at 17:56 Madrid). */
export const WTI = [57.32,59.12,59.44,61.07,65.21,63.55,62.89,66.39,67.02,90.9,98.71,98.32,99.64,111.54,96.57,83.85,94.4,101.94,95.42,105.42,96.6,87.36,90.54,84.88,76.6,69.23,68.69,71.41,82.49,89.31,84.67,78.18,82.4,87.06,83.4,91.48,100.05,100.3,92.41,91.11,91.85,101.41,103.27,104.12,90.83,88.56,83.98,83.08,86.5];
/** S&P 500, % under its highest close so far, last close of each week (1 Dec: at 18:06 Madrid). */
export const DD = [-1.06,0.0,-0.53,-0.88,-0.57,-0.66,-2.04,-0.99,-1.43,-3.42,-4.96,-6.77,-8.74,-5.67,-2.32,0.0,0.0,0.0,0.0,-1.24,-0.37,0.0,-2.97,-2.34,-1.43,-3.36,-1.66,-0.45,-2.0,-2.6,-1.58,0.0,-0.17,-1.6,-1.12,-1.03,-1.82,-1.9,-0.71,-0.98,-0.09,-2.04,-2.5,-3.05,-5.65,-3.29,-11.62,-6.67,-5.38];
/** Along the channel: 34 px a week, the week of 1 Dec at x = 0. Oil: 3.4 px a dollar, up. S&P: 26 px a point, down. */
export const WX = 34, OZ = 3.4, SZ = 26, YO = -150, YS = 150, PW = 24;
export const wx = (i: number) => (i - (WTI.length - 1)) * WX;
export const WEEK = (d: string) => DATES.indexOf(d);

/** The sea, the two banks and the seabed. */
const Sea: React.FC = () => {
  const film = useFilmSeconds();
  const x0 = wx(0) - 260, x1 = 900;
  return (
    <>
      <div className="face" style={{ left: x0, top: -560, width: x1 - x0, height: 1500, transform: "translateZ(-360px)",
        background: "radial-gradient(60% 50% at 70% 50%, #0a1a26, #03070c 100%)" }} />
      <div className="face" style={{ left: x0, top: -900, width: x1 - x0, height: 700, transform: "translateZ(14px)",
        background: ["repeating-linear-gradient(90deg, rgba(255,190,110,0.07) 0 1.5px, transparent 1.5px 136px)", "linear-gradient(180deg, #07090d, #10100c)"].join(", "),
        boxShadow: "inset 0 -3px 0 rgba(255,190,110,0.35)" }} />
      <div className="face" style={{ left: x0, top: -200, width: x1 - x0, height: 1000,
        background: [
          `repeating-linear-gradient(${(12 + Math.sin(film * 0.5) * 2).toFixed(2)}deg, rgba(160,220,255,0.05) 0 2px, transparent 2px 46px)`,
          "linear-gradient(180deg, rgba(20,70,100,0.42), rgba(10,40,70,0.26) 30%, rgba(10,40,70,0.18))"].join(", "),
        boxShadow: "inset 0 0 0 2px rgba(150,220,255,0.18)" }} />
    </>
  );
};

/** The two rows of pillars. `upto`: how many weeks stand (may be fractional); `oil`/`spx`: opacity;
 * `lit`: weeks [from, to] drawn bright, the rest dimmed (none: all bright). */
export const Channel: React.FC<{ upto?: number; oil?: number; spx?: number; lit?: [number, number] }> = ({ upto = 99, oil = 1, spx = 1, lit }) => (
  <>
    <Sea />
    {WTI.map((v, i) => {
      const g = clamp(upto - i);
      if (g <= 0) return null;
      const on = !lit || (i >= lit[0] && i <= lit[1]);
      const d = -Math.min(DD[i], -0.15);
      return (
        <React.Fragment key={i}>
          {oil > 0 && <Box x={wx(i) - PW / 2} y={YO - PW / 2} z={0} w={PW} d={PW} h={Math.max(0.01, v * OZ * ease(g))} opacity={oil * (on ? 1 : 0.28)}
            faces={{ top: OIL[0], front: `linear-gradient(180deg, ${OIL[1]}, ${OIL[2]})`, side: `linear-gradient(180deg, ${OIL[2]}, #06080d)` }} />}
          {spx > 0 && <Box x={wx(i) - PW / 2} y={YS - PW / 2} z={-d * SZ * ease(g)} w={PW} d={PW} h={Math.max(0.01, d * SZ * ease(g))} opacity={spx * (on ? 1 : 0.28)}
            faces={{ top: ICEC[0], front: `linear-gradient(0deg, ${ICEC[1]}, ${ICEC[2]})`, side: `linear-gradient(0deg, ${ICEC[2]}, #06080d)` }} />}
        </React.Fragment>
      );
    })}
    {[["ene", 0], ["mar", 9], ["may", 17], ["sep", 35], ["nov", 44]].map(([l, i]) => (
      <Bill key={l as string} x={wx(i as number)} y={-40} z={4} anchor="middle"><div className="gmark">{l}</div></Bill>
    ))}
  </>
);

/** A label over the oil pillar of week `i`, or under the S&P pillar. */
export const Over: React.FC<{ i: number; row: "oil" | "spx"; opacity?: number; children: React.ReactNode }> = ({ i, row, opacity = 1, children }) => (
  <Bill x={wx(i)} y={row === "oil" ? YO : YS} z={row === "oil" ? WTI[i] * OZ + 20 : 30} opacity={opacity}>
    <div className={`dtag ${row}`}>{children}</div>
  </Bill>
);

/** Three tankers leaving the channel, the last one on fire; `p` from 0 to 1 moves them on. */
export const Tankers: React.FC<{ p?: number; opacity?: number }> = ({ p = 0, opacity = 1 }) => {
  const film = useFilmSeconds();
  return (
    <>
      {[0, 1, 2].map((k) => {
        const x = 160 + k * 230 + p * 120, y = -60 + k * 55;
        const fire = k === 2;
        return (
          <React.Fragment key={k}>
            <Box x={x} y={y} z={0} w={150} d={38} h={26} opacity={opacity}
              faces={{ top: "linear-gradient(90deg, #3a3f48, #565c66)", front: "linear-gradient(180deg, #2b2f36, #14171c)", side: "#1a1d22" }}
              top={<div className="ship" />} />
            <Box x={x + 112} y={y + 6} z={26} w={28} d={26} h={22} opacity={opacity}
              faces={{ top: "#d9dde3", front: "linear-gradient(180deg, #c9ced6, #8d939c)", side: "#7a8089" }} />
            {fire && <Bill x={x + 60} y={y + 19} z={26} opacity={opacity}>
              <div style={{ width: 90, height: 120 + Math.sin(film * 9) * 10, borderRadius: "50% 50% 40% 40%",
                background: "radial-gradient(50% 60% at 50% 80%, #fff3c4 0%, #ffb547 35%, rgba(255,90,40,0.75) 60%, transparent 75%)",
                filter: "blur(2px)" }} />
            </Bill>}
          </React.Fragment>
        );
      })}
    </>
  );
};
