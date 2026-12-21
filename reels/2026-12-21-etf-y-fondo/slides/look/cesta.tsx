// "La cesta": the look of the Aprende reel on ETFs and funds (2026-12-21). Its machinery (World and its camera, Box, Bill,
// Frame, Head, Card, Src, between/glide/prog, Sign) comes from "La nave" (reels/2026-11-11-neoclouds) by way of "El umbral"
// (reels/2026-12-18-opciones-call-y-put), on the warm paper of the Aprende line. Its own world: an open crate standing on
// the floor (the fund) with one cube for each company inside, a ticket that lifts out of it (one share of the fund), and
// a row of thin towers on the floor, one for each five-minute bar of the QQQ today (Yahoo Finance), against a single
// tower with no figure for the classic fund, whose price comes at the close. Everything moves from the frame.
// (Yahoo Finance, 18:07 in Spain). The volume towers are the SPY's real ones. Everything moves from the frame.
// 15 December. In the example one cube is one share of a made-up company. Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./cesta.css";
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
        <filter id="cs-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0.10 0" /></filter>
        <rect width="100%" height="100%" filter="url(#cs-grain)" />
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




// ---------------------------------------------------------------- the crate

export type Faces3 = { top: string; front: string; side: string };
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const tone = (h: string, f: number) => {
  const [r, g, b] = hex(h).map((v) => Math.round(f >= 1 ? v + (255 - v) * (f - 1) : v * f));
  return `rgb(${r},${g},${b})`;
};
/** The three faces of a block of one colour: a lit top, a front that darkens downwards and a darker side. */
export const paint = (h: string): Faces3 => ({ top: tone(h, 1.35), front: `linear-gradient(180deg, ${tone(h, 1.05)}, ${tone(h, 0.82)})`, side: tone(h, 0.68) });

export const WOOD = { top: "#f7dca6", front: "linear-gradient(180deg, #e8b765, #c58a35)", side: "#9f6a22" };
const BASE = { top: "#efd3a0", front: "linear-gradient(180deg, #d9a656, #b07a2c)", side: "#8f5f1c" };
export const STONE = ["#cbbfa8", "#bfb29a", "#d6cbb6", "#b8ab92", "#c7baa1"];
export const ANT = "#e08a00", CRWV = "#3c5a86";

/** An open crate on the floor, `n` cells a side, its floor raised a little. Its inside starts at z = 16. */
export const Crate: React.FC<{ cx?: number; cy?: number; n: number; m?: number; cell: number; gap: number; wall?: number }> = ({ cx = 0, cy = 0, n, m, cell, gap, wall = 34 }) => {
  const W = n * cell + (n + 1) * gap, D = (m ?? n) * cell + ((m ?? n) + 1) * gap, t = 12;
  const x0 = cx - W / 2, y0 = cy - D / 2;
  return (
    <>
      <Box x={x0 - t} y={y0 - t} w={W + 2 * t} d={D + 2 * t} h={16} faces={BASE} />
      <Box x={x0 - t} y={y0 - t} z={16} w={W + 2 * t} d={t} h={wall} faces={WOOD} />
      <Box x={x0 - t} y={y0 + D} z={16} w={W + 2 * t} d={t} h={wall} faces={WOOD} />
      <Box x={x0 - t} y={y0} z={16} w={t} d={D} h={wall} faces={WOOD} />
      <Box x={x0 + W} y={y0} z={16} w={t} d={D} h={wall} faces={WOOD} />
    </>
  );
};

/** Where cell (i, j) of a crate starts. */
export const cellAt = (cx: number, cy: number, n: number, m: number, cell: number, gap: number, i: number, j: number) => ({
  x: cx - (n * cell + (n + 1) * gap) / 2 + gap + i * (cell + gap),
  y: cy - (m * cell + (m + 1) * gap) / 2 + gap + j * (cell + gap),
});

/** One company: a cube in a cell of the crate, `lift` pixels above its place, with a logo on top if it has one. */
export const Cube: React.FC<{ x: number; y: number; s: number; h?: number; color: string; lift?: number; logo?: string; opacity?: number }> = ({ x, y, s, h, color, lift = 0, logo, opacity = 1 }) => (
  <Box x={x} y={y} z={16 + lift} w={s} d={s} h={h ?? s} faces={paint(color)} opacity={opacity}
    top={logo ? <div className="ctop"><Img src={logoUrl(logo)} alt={logo} /></div> : undefined} />
);

/** The hundred companies of the Nasdaq 100 as a 10 x 10 crate; `special` paints some cells and moves them. */
export const Hundred: React.FC<{ cx?: number; cy?: number; cell?: number; gap?: number; special?: Record<number, { color: string; lift?: number; logo?: string; opacity?: number }> }> = ({
  cx = 0, cy = 0, cell = 54, gap = 10, special = {},
}) => {
  const cubes: React.ReactNode[] = [];
  for (let k = 0; k < 100; k++) {
    const i = k % 10, j = Math.floor(k / 10);
    const { x, y } = cellAt(cx, cy, 10, 10, cell, gap, i, j);
    const sp = special[k];
    cubes.push(<Cube key={k} x={x} y={y} s={cell} color={sp?.color ?? STONE[(i * 7 + j * 3) % STONE.length]} lift={sp?.lift} logo={sp?.logo} opacity={sp?.opacity} />);
  }
  return <><Crate cx={cx} cy={cy} n={10} cell={cell} gap={gap} />{cubes}</>;
};

/** A share of the fund: a ticket standing up, white with a dark band. */
export const Share: React.FC<{ x: number; y: number; z?: number; show?: number; band: React.ReactNode; children?: React.ReactNode }> = ({ x, y, z = 0, show = 1, band, children }) => (
  <Bill x={x} y={y} z={z} opacity={clamp(show * 1.5)} scale={0.7 + 0.3 * ease(show)}>
    <div className="share"><span className="band">{band}</span>{children}</div>
  </Bill>
);
