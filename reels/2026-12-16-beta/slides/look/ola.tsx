// "La ola": the look of the Aprende reel on beta (2026-12-16). Its machinery (World and its camera, Box, Bill, Frame,
// Head, Card, Src, between/glide/prog, Sign) comes from "La nave" (reels/2026-11-11-neoclouds) by way of "La presa"
// (reels/2026-12-14-lock-up), on the warm paper of the Aprende line. Its own world: a harbour seen from above, a sea whose
// level is the market and three boats moored side by side, each with a gauge post behind it. The market's wave lifts them
// all; each one rises by its beta times the wave. In the example the betas are made up (1, 2, ~0); in the real scenes they
// are the ones computed from a year of Yahoo Finance closes (Nvidia 2.47, Coca-Cola -0.20), and the moves of a day are
// drawn at 22 px per 1 %. Everything moves from the frame.
// 15 December. In the example one cube is one share of a made-up company. Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./ola.css";
import profile from "../../../../channel/instagram-profile.jpg";

export const INK = "#17140f", AMBER = "#e08a00", AMBER2 = "#ffc85c", UP = "#13a067", DOWN = "#d6402f";

const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
export const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export const prog = (t: number, at: number, takes: number) => clamp((t - at) / Math.max(takes, 1e-6));
export const ease = (p: number) => OUT(clamp(p));
export const glide = (p: number) => INOUT(clamp(p));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const es = (n: number, decimals = 0) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: "always" as never }).replace("-", "−");

// ---------------------------------------------------------------- the frame

export const Frame: React.FC<{ world?: React.ReactNode; haze?: number; children?: React.ReactNode }> = ({ world, haze = 0.9, children }) => {
  const t = useSeconds();
  const scene = useScene();
  const film = useFilmSeconds();
  const top = `linear-gradient(180deg, rgba(243,237,225,${haze}) 0%, rgba(243,237,225,${(haze * 0.85).toFixed(3)}) 22%, rgba(243,237,225,0) 40%)`;
  const bottom = `linear-gradient(0deg, rgba(243,237,225,0.96) 0%, rgba(243,237,225,0.96) 20%, rgba(243,237,225,0) 30%)`;
  const warm = `radial-gradient(60% 40% at ${50 + Math.sin(film * 0.3) * 6}% 60%, rgba(255,200,92,0.14), transparent 70%)`;
  return (
    <AbsoluteFill className="cm">
      <div className="world">{world}</div>
      <div className="haze" style={{ background: [top, bottom, warm].join(", ") }} />
      <svg className="grain" width="100%" height="100%">
        <filter id="cm-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0.10 0" /></filter>
        <rect width="100%" height="100%" filter="url(#cm-grain)" />
      </svg>
      <div className="over">
        <header className="hud">
          <div className="row">
            <span>The Market Hub · <b>Aprende</b></span>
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

export const Head: React.FC<{ kick?: React.ReactNode; style?: React.CSSProperties; children: React.ReactNode }> = ({ kick, style, children }) => {
  const t = useSeconds();
  const p = ease(prog(t, 0, 0.5));
  return (
    <div className="head" style={style}>
      {kick && <p className="kick" style={{ opacity: clamp(0.4 + p), transform: `translateY(${(1 - p) * 10}px)` }}>{kick}</p>}
      {children}
    </div>
  );
};

const LIT: Record<string, [string, string]> = { amber: [AMBER, "#f2a92c"], up: [UP, "#3cc58b"], down: [DOWN, "#ef6a55"] };
/** The words of the headline that carry it: amber sweeps over them when their cue is said (with no cue, lit from frame 0). */
export const Hi: React.FC<{ say?: string | number; tone?: "amber" | "up" | "down"; children: React.ReactNode }> = ({ say, tone = "amber", children }) => {
  const at = useSay(say);
  const t = useSeconds();
  const p = say === undefined ? 1 : ease(prog(t, at - 0.05, 0.6));
  const [a, b] = LIT[tone];
  const edge = (p * 100).toFixed(1);
  return <span className="hi" style={{ backgroundImage: `linear-gradient(90deg, ${a} 0%, ${b} ${edge}%, ${INK} ${edge}%)` }}>{children}</span>;
};

export const Card: React.FC<{ say?: string | number; gone?: string | number; tone?: "key" | "amber" | "up" | "down"; className?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({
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

export const Num: React.FC<{ to: number; from?: number; decimals?: number; prefix?: string; suffix?: string; say?: string | number; takes?: number; className?: string; style?: React.CSSProperties }> = ({
  to, from = 0, decimals = 0, prefix = "", suffix = "", say, takes = 1.2, className = "num", style,
}) => {
  const t = useSeconds();
  const at = useSay(say);
  const p = say === undefined ? 1 : ease(prog(t, at, takes));
  return <span className={className} style={style}>{prefix}{es(mix(from, to, p), decimals)}{suffix}</span>;
};

export const Logo: React.FC<{ name: string; h?: number; style?: React.CSSProperties }> = ({ name, h = 64, style }) => (
  <span className="logo" style={{ height: h, ...style }}><Img src={logoUrl(name)} alt={name} /></span>
);

export const Src: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <p className="src" style={style}>{children}</p>;
export const Ej: React.FC = () => <span className="ej">Ejemplo</span>;

// ---------------------------------------------------------------- the world

export type Cam = { rx: number; rz: number; x: number; y: number; z?: number; oy?: number };
const CamContext = createContext<Cam>({ rx: 60, rz: -30, x: 0, y: 0 });
export const useCam = () => useContext(CamContext);
export const between = (a: Cam, b: Cam, p: number): Cam => ({
  rx: mix(a.rx, b.rx, p), rz: mix(a.rz, b.rz, p), x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), z: mix(a.z ?? 0, b.z ?? 0, p), oy: mix(a.oy ?? 0, b.oy ?? 0, p),
});

export const World: React.FC<{ cam: Cam; children: React.ReactNode }> = ({ cam, children }) => (
  <CamContext.Provider value={cam}>
    <div className="cam" style={{ transform: `translate3d(0px, ${(cam.oy ?? 0).toFixed(2)}px, ${(cam.z ?? 0).toFixed(2)}px) rotateX(${cam.rx.toFixed(3)}deg) rotateZ(${cam.rz.toFixed(3)}deg) translate3d(${(-cam.x).toFixed(2)}px, ${(-cam.y).toFixed(2)}px, 0px)` }}>
      {children}
    </div>
  </CamContext.Provider>
);

type Faces = { top?: string; front?: string; side?: string };
export const Box: React.FC<{
  x: number; y: number; z?: number; w: number; d: number; h: number; faces: Faces;
  front?: React.ReactNode; top?: React.ReactNode; edge?: string; opacity?: number;
}> = ({ x, y, z = 0, w, d, h, faces, front, top, edge, opacity = 1 }) => {
  if (h <= 0.01 || opacity <= 0) return null;
  const f = (n: number) => n.toFixed(2);
  const base: React.CSSProperties = { opacity, boxShadow: edge };
  return (
    <>
      <div className="face" style={{ ...base, left: x, top: y, width: w, height: d, background: faces.top, transform: `translateZ(${f(z + h)}px)` }}>{top}</div>
      <div className="face" style={{ ...base, left: x, top: y + d - h, width: w, height: h, background: faces.front, transformOrigin: "50% 100%", transform: `translateZ(${f(z)}px) rotateX(-90deg)` }}>{front}</div>
      <div className="face" style={{ ...base, left: x + w - h, top: y, width: h, height: d, background: faces.side, transformOrigin: "100% 50%", transform: `translateZ(${f(z)}px) rotateY(90deg)` }} />
      <div className="face" style={{ ...base, left: x, top: y, width: h, height: d, background: faces.side, transformOrigin: "0% 50%", transform: `translateZ(${f(z)}px) rotateY(-90deg)` }} />
    </>
  );
};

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

/** The floor: warm paper with a fine grid of ink, centred on (cx, cy). */
export const Floor: React.FC<{ cx?: number; cy?: number; w?: number; d?: number; step?: number }> = ({ cx = 0, cy = 0, w = 3000, d = 3000, step = 60 }) => (
  <div className="face" style={{
    left: cx - w / 2, top: cy - d / 2, width: w, height: d,
    background: [
      "radial-gradient(50% 50% at 50% 50%, rgba(243,237,225,0) 40%, #f3ede1 78%)",
      `repeating-linear-gradient(0deg, rgba(23,20,15,0.08) 0 1.5px, transparent 1.5px ${step}px)`,
      `repeating-linear-gradient(90deg, rgba(23,20,15,0.08) 0 1.5px, transparent 1.5px ${step}px)`,
      "#efe7d7",
    ].join(", "),
  }} />
);


export const Sign: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div className="sign" style={style}><Img src={profile} alt="" /><span>{children}</span></div>
);



// ---------------------------------------------------------------- the harbour

export const PX = 22;            // px of height per 1 % of move
export const H0 = 380;           // the sea's level at rest
export const LANES = [-330, 0, 330];
export const HULL = {
  ink: { top: "#f3ead8", front: "linear-gradient(180deg, #3d382f, #17140f)", side: "#0f0d0a" },
  amber: { top: "#ffe0a3", front: "linear-gradient(180deg, #f2a92c, #c97a00)", side: "#9c5f00" },
  green: { top: "#d9f0b0", front: "linear-gradient(180deg, #8cc63f, #5a8f16)", side: "#41690e" },
  red: { top: "#ffd0cc", front: "linear-gradient(180deg, #ef4b3f, #b81d16)", side: "#86140f" },
  blue: { top: "#c9d9ee", front: "linear-gradient(180deg, #5b7aa6, #3c5a86)", side: "#2d466c" },
};
const POST = { top: "#f3ead8", front: "linear-gradient(180deg, #e9dfca, #cdbfa4)", side: "#b5a68a" };

/** The sea: a wide sheet of water at height z, under fine ripples that run with the film. */
const Sea: React.FC<{ z: number }> = ({ z }) => {
  const film = useFilmSeconds();
  const off = (film * 30) % 80;
  return (
    <div className="face" style={{
      left: -1000, top: -440, width: 2000, height: 1300, transform: `translateZ(${z.toFixed(2)}px)`,
      background: [
        "radial-gradient(50% 50% at 50% 40%, rgba(243,237,225,0) 55%, rgba(243,237,225,0.9) 100%)",
        `repeating-linear-gradient(0deg, rgba(60,90,134,0.16) 0 2px, transparent 2px 80px)`,
        "linear-gradient(180deg, #d4e1ee, #c3d4e6)",
      ].join(", "),
      backgroundPosition: `0 0, 0 ${off.toFixed(1)}px, 0 0`,
    }} />
  );
};

/** A gauge post: a pale pillar with a tick every 1 % (a long one every 5 %), the zero at the sea's rest level. */
const Gauge: React.FC<{ x: number; y: number; from: number; to: number; px: number; step: number }> = ({ x, y, from, to, px, step }) => {
  const h = H0 + to * px, base = H0 + from * px;
  const ticks: React.ReactNode[] = [];
  for (let p = Math.ceil(from / step) * step; p <= to + 1e-9; p += step) {
    const top = h - (H0 + p * px);
    const big = Math.abs(Math.round(p / step)) % 5 === 0;
    ticks.push(<i key={p} style={{ top: top - 1.5, width: big ? "100%" : "45%", background: p === 0 ? "#e08a00" : "rgba(23,20,15,0.55)", height: p === 0 ? 5 : 3 }} />);
  }
  return <Box x={x - 18} y={y - 18} z={base} w={36} d={36} h={h - base} faces={POST} front={<div className="ticks">{ticks}</div>} />;
};

/** One boat: its hull floats at the sea's rest level plus its move (in %), with a label over it. */
export type BoatProps = { move: number; hull: keyof typeof HULL; label?: React.ReactNode; show?: number };
export const Boat: React.FC<BoatProps & { x: number; y?: number; px: number }> = ({ x, y = 60, move, hull, label, show = 1, px }) => {
  const z = H0 + move * px - 26;
  return (
    <>
      <Box x={x - 120} y={y - 65} z={z} w={240} d={130} h={58} faces={HULL[hull]} opacity={show} />
      <Box x={x - 46} y={y - 36} z={z + 58} w={92} d={60} h={44} faces={HULL.ink} opacity={show} />
      {label && show > 0 && <Bill x={x} y={y} z={z + 130} scale={1.25} opacity={clamp(show)}>{label}</Bill>}
    </>
  );
};

/** The harbour: the sea at the market's move, a quay behind, a gauge behind each lane, and the boats. */
export const Harbour: React.FC<{ sea: number; boats: BoatProps[]; gauge?: [number, number]; px?: number; step?: number }> = ({ sea, boats, gauge = [-16, 6], px = PX, step = 1 }) => {
  // The water never drowns a boat: it lies at the lowest of the sea and the boats shown, so every hull stays in sight.
  const low = Math.min(sea, ...boats.filter((b) => (b.show ?? 1) > 0).map((b) => b.move));
  return (
  <>
    <Box x={-640} y={-300} w={1280} d={90} h={H0 + 160} faces={POST} />
    {LANES.map((x, i) => <Gauge key={i} x={x + 130} y={-150} from={gauge[0]} to={gauge[1]} px={px} step={step} />)}
    <Sea z={H0 + low * px - 6} />
    {boats.map((b, i) => <Boat key={i} x={LANES[i]} px={px} {...b} />)}
  </>
  );
};

/** The market's wave for the example: a swell of `amp` % that rises and falls with the scene's seconds. */
export const swell = (t: number, amp: number, period = 3.2) => amp * Math.sin((t / period) * Math.PI * 2);

/** A boat's label: its name on a coloured tag and, under it, a figure. */
export const Tag: React.FC<{ name: React.ReactNode; tone?: string; v?: React.ReactNode; vt?: string }> = ({ name, tone = "", v, vt = "" }) => (
  <span className="bt"><span className={`nm ${tone}`}>{name}</span>{v !== undefined && <span className={`v ${vt}`}>{v}</span>}</span>
);
