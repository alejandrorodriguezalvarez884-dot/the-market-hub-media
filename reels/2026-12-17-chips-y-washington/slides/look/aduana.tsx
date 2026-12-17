// "La aduana": the look of the A fondo reel on chips, Washington and Beijing (2026-12-17), on the
// machinery of "La nave" (2026-11-11) and "La obra" (2026-12-15). A border crossing at night in CSS
// 3D: Nvidia's closes since 1 September stand as a row of pillars beside a road (Yahoo Finance,
// read at 18:06 Madrid), crates of chips wait at a barrier on the line between "Washington" and
// "Pekín", and past it each day of this week stands as bars of how much the chip stocks moved.
// The crates, the road and the barrier are drawing only; every bar and pillar is a real figure.
// Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, useVideoConfig } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./aduana.css";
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
        <filter id="ad-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0" /></filter>
        <rect width="100%" height="100%" filter="url(#ad-grain)" />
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





// ---------------------------------------------------------------- the crossing

export const AMB = ["#ffe2b0", "#ffb547", "#8a4f0a"] as const;
export const GRN = ["#c4ffe6", "#3ee6a0", "#0d5a3c"] as const;
export const ICEC = ["#d9f7ff", "#5fc9ee", "#13506a"] as const;
export const RED = ["#ffc4bd", "#ff6a5e", "#6a1a14"] as const;
export const GREY = ["#dfe6f0", "#7d8796", "#2a313c"] as const;
export const faces = (c: readonly [string, string, string]) => ({ top: c[0], front: `linear-gradient(180deg, ${c[1]}, ${c[2]})`, side: `linear-gradient(180deg, ${c[2]}, #06080d)` });

/** Nvidia (NVDA), every daily close from 1 Sep 2026 to Wednesday 16 Dec, and today at 18:06
 * Madrid (136.49 $). Highest close 239.24 $ on 6 Oct; Tuesday 15 Dec, 119.22 $, the lowest close
 * of the year read (from 17 Dec 2025). Yahoo Finance. */
export const NV = [217.44, 224.41, 228.45, 230.36, 225.73, 223.67, 218.36, 218.29, 210.96, 212.17, 213.9, 219.34, 222.27, 227.38, 228.87, 225.51, 224.58, 225.07, 228.86, 227.21, 228.38, 230.86, 233.95, 238.9, 239.24, 237.47, 230.48, 229.28, 226.32, 228.52, 221.3, 217.23, 214.13, 217.09, 216.47, 221.97, 212.21, 210.96, 216.0, 217.94, 215.38, 213.66, 204.64, 202.06, 206.69, 200.13, 181.6, 186.64, 178.67, 168.89, 173.73, 166.19, 162.85, 156.14, 155.46, 150.96, 145.98, 125.53, 165.05, 155.38, 149.3, 150.49, 152.55, 156.67, 151.72, 150.57, 138.81, 130.87, 129.86, 132.82, 125.57, 127.53, 123.62, 119.22, 123.28, 136.49];
export const PEAK_I = 24, LOW_I = NV.length - 3, NOW_I = NV.length - 1;
export const YX0 = -2600, YW = 26, YK = 2.4;
export const yx = (i: number) => YX0 + i * YW;
export const yz = (v: number) => v * YK;

/** Nvidia's closes: a pillar a session. `upto`: how many stand; marks: the peak (ice), Tuesday (red), today (green). */
export const Closes: React.FC<{ upto?: number; opacity?: number; marks?: number }> = ({ upto = 999, opacity = 1, marks = 1 }) => (
  <>
    {NV.map((v, i) => {
      const g = clamp(upto - i);
      if (g <= 0) return null;
      const c = marks > 0 && i === NOW_I ? GRN : marks > 0 && i === PEAK_I ? ICEC : marks > 0 && i === LOW_I ? RED : AMB;
      return <Box key={i} x={yx(i) - 10} y={-10} w={20} d={20} h={Math.max(0.01, yz(v) * ease(g))} opacity={opacity} faces={faces(c)} />;
    })}
  </>
);

/** The road, the border line, the two names painted on the floor, the barrier (`open` 0 to 1:
 * how far it is lifted) and the crates of chips waiting before it. Drawing only. */
export const GX = 250, RY0 = 260, RY1 = 520;
export const Crossing: React.FC<{ open?: number; opacity?: number; roll?: number }> = ({ open = 0, opacity = 1, roll = 0 }) => {
  const film = useFilmSeconds();
  const ang = 82 * ease(open);
  const blink = 0.55 + 0.45 * Math.abs(Math.sin(film * 2.2));
  return (
    <>
      <div className="face" style={{ left: -3000, top: RY0, width: 5600, height: RY1 - RY0, opacity,
        background: "repeating-linear-gradient(90deg, rgba(255,210,122,0.55) 0 60px, transparent 60px 140px) 0 50% / 100% 6px no-repeat, linear-gradient(180deg, #121722, #0b0f17)" }} />
      <div className="face" style={{ left: GX - 6, top: -1300, width: 12, height: 2600, opacity,
        background: "repeating-linear-gradient(180deg, rgba(255,106,94,0.9) 0 40px, transparent 40px 70px)" }} />
      <div className="face fmark" style={{ left: GX - 1220, top: 640, width: 1100, opacity, textAlign: "right" }}>WASHINGTON</div>
      <div className="face fmark" style={{ left: GX + 120, top: 640, width: 1100, opacity }}>PEKÍN</div>
      {[0, 1, 2, 3, 4].map((k) => {
        const x = GX - 260 - k * 170 + roll * 160;
        return <Box key={k} x={x} y={RY0 + 50} w={130} d={RY1 - RY0 - 100} h={90} opacity={opacity * (x > GX - 160 ? clamp((GX + 200 - x) / 300) : 1)}
          faces={{ top: "repeating-linear-gradient(90deg, rgba(0,0,0,0.25) 0 3px, transparent 3px 22px), #3a4250", front: "linear-gradient(180deg, #4b5566, #262c37)", side: "linear-gradient(180deg, #2a313c, #0b0e14)" }}
          front={<div className="chipface" />} />;
      })}
      <Box x={GX - 18} y={RY0 - 40} w={36} d={36} h={150} opacity={opacity} faces={faces(GREY)} />
      <Box x={GX - 18} y={RY1 + 4} w={36} d={36} h={150} opacity={opacity} faces={faces(GREY)} />
      <div className="face" style={{ left: GX - 9, top: RY0 - 22, width: 18, height: RY1 - RY0 + 44, opacity,
        transformOrigin: "50% 0%", transform: `translateZ(140px) rotateX(${ang.toFixed(2)}deg)`,
        background: "repeating-linear-gradient(180deg, #ff6a5e 0 34px, #f3f6fb 34px 68px)" }} />
      <Box x={GX - 14} y={RY0 - 36} z={150} w={28} d={28} h={22} opacity={opacity}
        faces={{ top: open > 0.5 ? `rgba(62,230,160,${blink})` : `rgba(255,106,94,${blink})`, front: "#222", side: "#111" }} />
    </>
  );
};

/** How much the chip stocks moved, by day: from Friday's close to Tuesday's, Wednesday, and today
 * at 18:06 Madrid (Yahoo Finance). */
export const TICK = ["NVDA", "AMD", "MU", "SMH"] as const;
export const DAYS = [
  { lab: "Lun–mar", x: 820, v: [-6.5, -1.1, -1.8, -4.1] },
  { lab: "Miércoles", x: 1460, v: [3.4, 9.3, 7.9, 5.5] },
  { lab: "Hoy", x: 2100, v: [10.7, 9.1, 5.1, 6.9] },
];
export const BK = 30, BW2 = 80, BG2 = 140;
export const bx = (d: number, k: number) => DAYS[d].x + (k - 1.5) * BG2;
export const Day: React.FC<{ d: number; grow?: number; opacity?: number; only?: number }> = ({ d, grow = 1, opacity = 1, only }) => (
  <>
    <div className="face fday" style={{ left: DAYS[d].x - 280, top: 120, width: 560, opacity: opacity * clamp(grow * 3) }}>{DAYS[d].lab}</div>
    {DAYS[d].v.map((v, k) => {
      if (only !== undefined && k !== only) return null;
      return (
        <React.Fragment key={k}>
          <div className="face ftick" style={{ left: bx(d, k) - 50, top: 52, width: 100, opacity: opacity * clamp(grow * 3) }}>{TICK[k]}</div>
          <Box x={bx(d, k) - BW2 / 2} y={-BW2 / 2} w={BW2} d={BW2} h={Math.max(0.01, Math.abs(v) * BK * ease(grow))} opacity={opacity} faces={faces(v < 0 ? RED : GRN)} />
        </React.Fragment>
      );
    })}
  </>
);
/** The figure over a bar. */
export const DayTag: React.FC<{ d: number; k: number; opacity?: number }> = ({ d, k, opacity = 1 }) => {
  const v = DAYS[d].v[k];
  return <Tag x={bx(d, k)} z={Math.abs(v) * BK + 20} tone={v < 0 ? "red" : "grn"} opacity={opacity} small>{(v > 0 ? "+" : "") + es(v, 1)} %</Tag>;
};

/** The whole floor and what stands on it. */
export const Ground: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <>
    <Floor cx={-300} cy={0} w={5600} d={2600} />
    {children}
  </>
);

/** A label in the world. */
export const Tag: React.FC<{ x: number; y?: number; z: number; tone?: "amb" | "grn" | "ice" | "red"; opacity?: number; small?: boolean; children: React.ReactNode }> = ({ x, y = 0, z, tone = "amb", opacity = 1, small, children }) => (
  <Bill x={x} y={y} z={z} opacity={opacity}><div className={`dtag ${tone}${small ? " sm" : ""}`}>{children}</div></Bill>
);
